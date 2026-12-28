use crate::{
    models::WsQuery,
    state::RelayState,
    utils::{extract_token, is_valid_token},
};
use axum::{
    extract::{Query, State},
    http::HeaderMap,
    Json,
};
use serde_json::{json, Value};

pub async fn browser_status(
    State(state): State<RelayState>,
    Query(q): Query<WsQuery>,
    headers: HeaderMap,
) -> Json<Value> {
    let token = extract_token(q.token.as_deref(), &headers);
    let connected = if is_valid_token(&token) {
        state.clients.read().await.contains_key(&token)
    } else {
        false
    };
    Json(json!({ "connected": connected }))
}
