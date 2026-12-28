use serde::{Deserialize, Serialize};
use serde_json::Value;

#[derive(Deserialize)]
pub struct WsQuery {
    pub token: Option<String>,
    pub browser: Option<String>,
}

#[derive(Deserialize)]
pub struct CommandRequest {
    pub token: Option<String>,
    pub action: String,
    #[serde(default)]
    pub params: Value,
    #[serde(default = "default_timeout_ms")]
    pub timeout_ms: u64,
}

fn default_timeout_ms() -> u64 {
    20_000
}

#[derive(Serialize, Clone)]
pub struct ActionCount {
    pub action: String,
    pub count: u64,
}

#[derive(Serialize, Clone)]
pub struct BrowserCount {
    pub browser: String,
    pub count: u64,
    pub share_pct: u64,
}

#[derive(Serialize, Clone)]
pub struct BrowserMetrics {
    pub uptime_seconds: u64,
    pub total_connections: u64,
    pub total_commands: u64,
    pub succeeded_commands: u64,
    pub failed_commands: u64,
    pub timed_out_commands: u64,
    pub success_rate: u64,
    pub avg_latency_ms: Option<u64>,
    pub p95_latency_ms: Option<u64>,
    pub fastest_ms: Option<u64>,
    pub samples_count: usize,
    pub top_actions: Vec<ActionCount>,
    pub top_browsers: Vec<BrowserCount>,
}

#[derive(Serialize)]
pub struct HealthResponse {
    pub status: &'static str,
    pub engine: &'static str,
    pub version: &'static str,
    pub connected_browsers: usize,
    pub zero_storage: bool,
    pub metrics: BrowserMetrics,
}

#[derive(Deserialize)]
pub struct ExtensionMessage {
    #[serde(rename = "type")]
    pub msg_type: Option<String>,
    pub id: Option<String>,
    pub ok: Option<bool>,
    pub result: Option<Value>,
    pub error: Option<String>,
    pub browser: Option<String>,
}
