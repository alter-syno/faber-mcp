use axum::{
    extract::{
        ws::{Message, WebSocket, WebSocketUpgrade},
        Query, State,
    },
    http::{HeaderMap, StatusCode},
    response::IntoResponse,
    routing::{get, post},
    Json, Router,
};
use futures_util::{SinkExt, StreamExt};
use serde::{Deserialize, Serialize};
use serde_json::{json, Value};
use std::{
    collections::HashMap,
    net::SocketAddr,
    sync::Arc,
    time::Duration,
};
use tokio::sync::{mpsc, oneshot, RwLock};
use tower_http::cors::{Any, CorsLayer};
use uuid::Uuid;

#[derive(Clone, Default)]
struct RelayState {
    /// Active browser extensions keyed by pairing token.
    /// Zero-storage: in memory only, dropped immediately on disconnect.
    clients: Arc<RwLock<HashMap<String, mpsc::UnboundedSender<Message>>>>,
    /// In-flight RPC calls keyed by request UUID.
    pending: Arc<RwLock<HashMap<String, oneshot::Sender<Result<Value, String>>>>>,
}

#[derive(Deserialize)]
struct WsQuery {
    token: Option<String>,
}

#[derive(Deserialize)]
struct CommandRequest {
    token: Option<String>,
    action: String,
    #[serde(default)]
    params: Value,
    #[serde(default = "default_timeout_ms")]
    timeout_ms: u64,
}

fn default_timeout_ms() -> u64 {
    20_000
}

#[derive(Serialize)]
struct HealthResponse {
    status: &'static str,
    engine: &'static str,
    version: &'static str,
    connected_browsers: usize,
    zero_storage: bool,
}

#[derive(Deserialize)]
struct ExtensionMessage {
    #[serde(rename = "type")]
    msg_type: Option<String>,
    id: Option<String>,
    ok: Option<bool>,
    result: Option<Value>,
    error: Option<String>,
}

async fn health(State(state): State<RelayState>) -> Json<HealthResponse> {
    let connected = state.clients.read().await.len();
    Json(HealthResponse {
        status: "ok",
        engine: "rust-axum",
        version: env!("CARGO_PKG_VERSION"),
        connected_browsers: connected,
        zero_storage: true,
    })
}

async fn status(
    State(state): State<RelayState>,
    Query(q): Query<WsQuery>,
    headers: HeaderMap,
) -> Json<Value> {
    let token = extract_token(q.token.as_deref(), &headers);
    let connected = if token.len() >= 16 {
        state.clients.read().await.contains_key(&token)
    } else {
        false
    };
    Json(json!({ "connected": connected }))
}

fn extract_token(query_token: Option<&str>, headers: &HeaderMap) -> String {
    if let Some(t) = query_token {
        let trimmed = t.trim();
        if !trimmed.is_empty() {
            return trimmed.to_string();
        }
    }
    if let Some(v) = headers.get("x-faber-browser-token") {
        if let Ok(s) = v.to_str() {
            let trimmed = s.trim();
            if !trimmed.is_empty() {
                return trimmed.to_string();
            }
        }
    }
    if let Some(v) = headers.get("authorization") {
        if let Ok(s) = v.to_str() {
            if let Some(rest) = s.strip_prefix("Bearer ").or_else(|| s.strip_prefix("bearer ")) {
                return rest.trim().to_string();
            }
        }
    }
    String::new()
}

async fn ws_handler(
    ws: WebSocketUpgrade,
    Query(q): Query<WsQuery>,
    State(state): State<RelayState>,
) -> impl IntoResponse {
    let token = q.token.unwrap_or_default().trim().to_string();
    if token.len() < 16 {
        return (StatusCode::UNAUTHORIZED, "Missing or invalid pairing token").into_response();
    }
    ws.max_message_size(10 * 1024 * 1024)
        .on_upgrade(move |socket| handle_socket(socket, token, state))
        .into_response()
}

async fn handle_socket(socket: WebSocket, token: String, state: RelayState) {
    let (mut ws_tx, mut ws_rx) = socket.split();
    let (tx, mut rx) = mpsc::unbounded_channel::<Message>();

    // Register extension socket (replaces any stale socket for this token)
    state.clients.write().await.insert(token.clone(), tx.clone());

    let writer = tokio::spawn(async move {
        while let Some(msg) = rx.recv().await {
            if ws_tx.send(msg).await.is_err() {
                break;
            }
        }
    });

    // Keepalive ping every 20s so proxies/Render never drop idle sockets
    let ping_tx = tx.clone();
    let pinger = tokio::spawn(async move {
        let mut interval = tokio::time::interval(Duration::from_secs(20));
        loop {
            interval.tick().await;
            if ping_tx
                .send(Message::Text(r#"{"type":"ping"}"#.into()))
                .is_err()
            {
                break;
            }
        }
    });

    while let Some(Ok(msg)) = ws_rx.next().await {
        let Message::Text(text) = msg else {
            if matches!(msg, Message::Close(_)) {
                break;
            }
            continue;
        };
        let Ok(parsed) = serde_json::from_str::<ExtensionMessage>(&text) else {
            continue;
        };
        if matches!(parsed.msg_type.as_deref(), Some("hello" | "pong")) {
            continue;
        }
        let Some(id) = parsed.id else {
            continue;
        };
        if let Some(waiter) = state.pending.write().await.remove(&id) {
            if parsed.ok.unwrap_or(false) {
                let _ = waiter.send(Ok(parsed.result.unwrap_or(Value::Null)));
            } else {
                let err = parsed
                    .error
                    .unwrap_or_else(|| "Browser command failed.".to_string());
                let _ = waiter.send(Err(err));
            }
        }
    }

    pinger.abort();
    writer.abort();
    let mut clients = state.clients.write().await;
    if clients.get(&token).is_some_and(|cur| cur.same_channel(&tx)) {
        clients.remove(&token);
    }
}

async fn send_command(
    State(state): State<RelayState>,
    headers: HeaderMap,
    Json(req): Json<CommandRequest>,
) -> impl IntoResponse {
    // Optional shared relay secret for server-to-relay calls
    if let Ok(expected) = std::env::var("RELAY_API_KEY") {
        let expected = expected.trim();
        if !expected.is_empty() {
            let provided = headers
                .get("x-relay-key")
                .and_then(|v| v.to_str().ok())
                .unwrap_or("")
                .trim();
            if provided != expected {
                return (
                    StatusCode::UNAUTHORIZED,
                    Json(json!({ "ok": false, "error": "Unauthorized relay call." })),
                );
            }
        }
    }

    let token = extract_token(req.token.as_deref(), &headers);
    if token.len() < 16 {
        return (
            StatusCode::BAD_REQUEST,
            Json(json!({
                "ok": false,
                "error": "PAIRING_TOKEN_REQUIRED: Ask the user to paste their Pairing Token from the Faber Browser extension popup."
            })),
        );
    }

    let tx = {
        let clients = state.clients.read().await;
        clients.get(&token).cloned()
    };
    let Some(tx) = tx else {
        return (
            StatusCode::NOT_FOUND,
            Json(json!({
                "ok": false,
                "error": "Faber Browser extension is not connected for this pairing token. Open the extension popup, select Web Relay, and click Connect."
            })),
        );
    };

    let id = Uuid::new_v4().to_string();
    let (resp_tx, resp_rx) = oneshot::channel();
    state.pending.write().await.insert(id.clone(), resp_tx);

    let payload = json!({
        "id": id,
        "action": req.action,
        "params": req.params,
    })
    .to_string();

    if tx.send(Message::Text(payload.into())).is_err() {
        state.pending.write().await.remove(&id);
        return (
            StatusCode::BAD_GATEWAY,
            Json(json!({ "ok": false, "error": "Extension socket disconnected." })),
        );
    }

    let timeout = Duration::from_millis(req.timeout_ms.clamp(1_000, 60_000));
    match tokio::time::timeout(timeout, resp_rx).await {
        Ok(Ok(Ok(result))) => (StatusCode::OK, Json(json!({ "ok": true, "result": result }))),
        Ok(Ok(Err(error))) => (
            StatusCode::UNPROCESSABLE_ENTITY,
            Json(json!({ "ok": false, "error": error })),
        ),
        Ok(Err(_)) => (
            StatusCode::BAD_GATEWAY,
            Json(json!({ "ok": false, "error": "Relay response channel closed." })),
        ),
        Err(_) => {
            state.pending.write().await.remove(&id);
            (
                StatusCode::GATEWAY_TIMEOUT,
                Json(json!({
                    "ok": false,
                    "error": format!("Timed out waiting for browser response to '{}'.", req.action)
                })),
            )
        }
    }
}

#[tokio::main]
async fn main() {
    let port: u16 = std::env::var("PORT")
        .ok()
        .and_then(|p| p.parse().ok())
        .unwrap_or(8080);

    let state = RelayState::default();
    let cors = CorsLayer::new()
        .allow_origin(Any)
        .allow_methods(Any)
        .allow_headers(Any);

    let app = Router::new()
        .route("/health", get(health))
        .route("/status", get(status))
        .route("/ws/browser", get(ws_handler))
        .route("/command", post(send_command))
        .layer(cors)
        .with_state(state);

    let addr = SocketAddr::from(([0, 0, 0, 0], port));
    println!("faber-browser-relay (Rust/Axum) listening on http://{addr}");
    let listener = tokio::net::TcpListener::bind(addr)
        .await
        .expect("Failed to bind relay port");
    axum::serve(listener, app).await.expect("Relay server error");
}
