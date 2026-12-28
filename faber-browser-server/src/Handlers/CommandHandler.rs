use crate::{
    models::CommandRequest,
    state::{CommandOutcome, RelayState},
    utils::{extract_token, is_valid_token},
};
use axum::{
    extract::{ws::Message, State},
    http::{HeaderMap, StatusCode},
    response::IntoResponse,
    Json,
};
use serde_json::json;
use std::time::{Duration, Instant};
use tokio::sync::oneshot;
use uuid::Uuid;

pub async fn send_command(
    State(state): State<RelayState>,
    headers: HeaderMap,
    Json(req): Json<CommandRequest>,
) -> impl IntoResponse {
    if let Some(expected) = state.relay_api_key.as_deref() {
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

    let token = extract_token(req.token.as_deref(), &headers);
    if !is_valid_token(&token) {
        return (
            StatusCode::BAD_REQUEST,
            Json(json!({
                "ok": false,
                "error": "PAIRING_TOKEN_REQUIRED: Ask the user to paste their Pairing Token from the Faber Browser extension popup."
            })),
        );
    }

    let tx = state.clients.read().await.get(&token).cloned();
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

    let started = Instant::now();
    if tx.send(Message::Text(payload.into())).is_err() {
        state.pending.write().await.remove(&id);
        state
            .metrics
            .record_command(&req.action, started.elapsed().as_millis() as u64, CommandOutcome::Err)
            .await;
        return (
            StatusCode::BAD_GATEWAY,
            Json(json!({ "ok": false, "error": "Extension socket disconnected." })),
        );
    }

    let timeout = Duration::from_millis(req.timeout_ms.clamp(1_000, 60_000));
    match tokio::time::timeout(timeout, resp_rx).await {
        Ok(Ok(Ok(result))) => {
            state
                .metrics
                .record_command(&req.action, started.elapsed().as_millis() as u64, CommandOutcome::Ok)
                .await;
            (StatusCode::OK, Json(json!({ "ok": true, "result": result })))
        }
        Ok(Ok(Err(error))) => {
            state
                .metrics
                .record_command(&req.action, started.elapsed().as_millis() as u64, CommandOutcome::Err)
                .await;
            (
                StatusCode::UNPROCESSABLE_ENTITY,
                Json(json!({ "ok": false, "error": error })),
            )
        }
        Ok(Err(_)) => {
            state
                .metrics
                .record_command(&req.action, started.elapsed().as_millis() as u64, CommandOutcome::Err)
                .await;
            (
                StatusCode::BAD_GATEWAY,
                Json(json!({ "ok": false, "error": "Relay response channel closed." })),
            )
        }
        Err(_) => {
            state.pending.write().await.remove(&id);
            state
                .metrics
                .record_command(
                    &req.action,
                    started.elapsed().as_millis() as u64,
                    CommandOutcome::Timeout,
                )
                .await;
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
