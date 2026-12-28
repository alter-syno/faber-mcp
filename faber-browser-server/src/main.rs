#[path = "Config/AppConfig.rs"]
mod config;
#[path = "Models/RelayModels.rs"]
mod models;
#[path = "State/RelayState.rs"]
mod state;
#[path = "Utils/TokenUtils.rs"]
mod utils;

#[path = "Handlers"]
mod handlers {
    #[path = "HealthHandler.rs"]
    pub mod health;
    #[path = "StatusHandler.rs"]
    pub mod status;
    #[path = "CommandHandler.rs"]
    pub mod command;
    #[path = "WebSocketHandler.rs"]
    pub mod websocket;
}

use axum::{
    routing::{get, post},
    Router,
};
use config::AppConfig;
use state::RelayState;
use std::net::SocketAddr;
use tower_http::cors::{Any, CorsLayer};

#[tokio::main]
async fn main() {
    let cfg = AppConfig::from_env();
    let relay_state = RelayState::new(cfg.relay_api_key);

    let cors = CorsLayer::new()
        .allow_origin(Any)
        .allow_methods(Any)
        .allow_headers(Any);

    let app = Router::new()
        .route("/health", get(handlers::health::health_check))
        .route("/status", get(handlers::status::browser_status))
        .route("/ws/browser", get(handlers::websocket::ws_upgrade))
        .route("/command", post(handlers::command::send_command))
        .layer(cors)
        .with_state(relay_state);

    let addr = SocketAddr::from(([0, 0, 0, 0], cfg.port));
    println!("faber-browser-relay (Rust/Axum) listening on http://{addr}");
    let listener = tokio::net::TcpListener::bind(addr)
        .await
        .expect("Failed to bind relay port");
    axum::serve(listener, app).await.expect("Relay server error");
}
