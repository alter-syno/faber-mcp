use crate::{models::HealthResponse, state::RelayState};
use axum::{extract::State, Json};

pub async fn health_check(State(state): State<RelayState>) -> Json<HealthResponse> {
    let connected_browsers = state.clients.read().await.len();
    Json(HealthResponse {
        status: "ok",
        engine: "rust-axum",
        version: env!("CARGO_PKG_VERSION"),
        connected_browsers,
        zero_storage: true,
    })
}
