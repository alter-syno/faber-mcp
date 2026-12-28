use axum::extract::ws::Message;
use serde_json::Value;
use std::{collections::HashMap, sync::Arc};
use tokio::sync::{mpsc, oneshot, RwLock};

pub type ClientSender = mpsc::UnboundedSender<Message>;
pub type PendingSender = oneshot::Sender<Result<Value, String>>;

/// Shared in-memory relay state. Zero storage: nothing is logged or persisted.
#[derive(Clone, Default)]
pub struct RelayState {
    pub clients: Arc<RwLock<HashMap<String, ClientSender>>>,
    pub pending: Arc<RwLock<HashMap<String, PendingSender>>>,
    pub relay_api_key: Option<String>,
}

impl RelayState {
    pub fn new(relay_api_key: Option<String>) -> Self {
        Self {
            clients: Arc::new(RwLock::new(HashMap::new())),
            pending: Arc::new(RwLock::new(HashMap::new())),
            relay_api_key,
        }
    }
}
