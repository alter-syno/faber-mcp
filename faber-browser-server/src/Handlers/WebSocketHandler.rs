use crate::{models::{ExtensionMessage, WsQuery}, state::RelayState, utils::is_valid_token};
use axum::{
    extract::{
        ws::{Message, WebSocket, WebSocketUpgrade},
        Query, State,
    },
    http::{HeaderMap, StatusCode},
    response::IntoResponse,
};
use futures_util::{SinkExt, StreamExt};
use serde_json::Value;
use std::time::Duration;
use tokio::sync::mpsc;

pub async fn ws_upgrade(
    ws: WebSocketUpgrade,
    Query(q): Query<WsQuery>,
    headers: HeaderMap,
    State(state): State<RelayState>,
) -> impl IntoResponse {
    let token = q.token.unwrap_or_default().trim().to_string();
    if !is_valid_token(&token) {
        return (StatusCode::UNAUTHORIZED, "Missing or invalid pairing token").into_response();
    }
    let query_browser = q
        .browser
        .map(|s| s.trim().to_string())
        .filter(|s| !s.is_empty());
    let ua_browser = headers
        .get("user-agent")
        .and_then(|v| v.to_str().ok())
        .map(|s| s.to_string());
    let initial_browser = query_browser.or(ua_browser);
    let has_explicit_browser = initial_browser.is_some();

    ws.max_message_size(10 * 1024 * 1024)
        .on_upgrade(move |socket| handle_socket(socket, token, initial_browser, has_explicit_browser, state))
        .into_response()
}

async fn handle_socket(
    socket: WebSocket,
    token: String,
    initial_browser: Option<String>,
    mut browser_recorded: bool,
    state: RelayState,
) {
    let (mut ws_tx, mut ws_rx) = socket.split();
    let (tx, mut rx) = mpsc::unbounded_channel::<Message>();

    state.clients.write().await.insert(token.clone(), tx.clone());
    state.metrics.record_connection();
    if let Some(ref b) = initial_browser {
        state.metrics.record_browser(b).await;
    }

    let writer = tokio::spawn(async move {
        while let Some(msg) = rx.recv().await {
            if ws_tx.send(msg).await.is_err() {
                break;
            }
        }
    });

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
        if matches!(parsed.msg_type.as_deref(), Some("hello")) {
            if !browser_recorded {
                if let Some(ref b) = parsed.browser {
                    if !b.trim().is_empty() {
                        state.metrics.record_browser(b).await;
                        browser_recorded = true;
                    }
                }
            }
            continue;
        }
        if matches!(parsed.msg_type.as_deref(), Some("ping")) {
            let _ = tx.send(Message::Text(r#"{"type":"pong"}"#.into()));
            continue;
        }
        if matches!(parsed.msg_type.as_deref(), Some("pong")) {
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
