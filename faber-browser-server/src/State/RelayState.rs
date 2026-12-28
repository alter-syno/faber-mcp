use crate::models::{ActionCount, BrowserMetrics};
use axum::extract::ws::Message;
use serde_json::Value;
use std::{
    collections::{HashMap, VecDeque},
    sync::{
        atomic::{AtomicU64, Ordering},
        Arc,
    },
    time::Instant,
};
use tokio::sync::{mpsc, oneshot, Mutex, RwLock};

pub type ClientSender = mpsc::UnboundedSender<Message>;
pub type PendingSender = oneshot::Sender<Result<Value, String>>;

const MAX_LATENCY_SAMPLES: usize = 200;

pub enum CommandOutcome {
    Ok,
    Err,
    Timeout,
}

/// Anonymous in-memory relay metrics. Zero storage: no tokens, URLs, prompts, or IPs.
pub struct RelayMetrics {
    started_at: Instant,
    total_connections: AtomicU64,
    total_commands: AtomicU64,
    succeeded_commands: AtomicU64,
    failed_commands: AtomicU64,
    timed_out_commands: AtomicU64,
    latency_samples: Mutex<VecDeque<u64>>,
    action_counts: RwLock<HashMap<String, u64>>,
}

impl Default for RelayMetrics {
    fn default() -> Self {
        Self {
            started_at: Instant::now(),
            total_connections: AtomicU64::new(0),
            total_commands: AtomicU64::new(0),
            succeeded_commands: AtomicU64::new(0),
            failed_commands: AtomicU64::new(0),
            timed_out_commands: AtomicU64::new(0),
            latency_samples: Mutex::new(VecDeque::with_capacity(MAX_LATENCY_SAMPLES)),
            action_counts: RwLock::new(HashMap::new()),
        }
    }
}

impl RelayMetrics {
    pub fn record_connection(&self) {
        self.total_connections.fetch_add(1, Ordering::Relaxed);
    }

    pub async fn record_command(&self, action: &str, latency_ms: u64, outcome: CommandOutcome) {
        self.total_commands.fetch_add(1, Ordering::Relaxed);
        match outcome {
            CommandOutcome::Ok => {
                self.succeeded_commands.fetch_add(1, Ordering::Relaxed);
            }
            CommandOutcome::Err => {
                self.failed_commands.fetch_add(1, Ordering::Relaxed);
            }
            CommandOutcome::Timeout => {
                self.timed_out_commands.fetch_add(1, Ordering::Relaxed);
            }
        }

        let mut samples = self.latency_samples.lock().await;
        if samples.len() >= MAX_LATENCY_SAMPLES {
            samples.pop_front();
        }
        samples.push_back(latency_ms);
        drop(samples);

        let clean_action = action.trim();
        if !clean_action.is_empty() && clean_action.len() <= 48 {
            let mut counts = self.action_counts.write().await;
            if counts.len() < 100 || counts.contains_key(clean_action) {
                *counts.entry(clean_action.to_string()).or_insert(0) += 1;
            }
        }
    }

    pub async fn snapshot(&self) -> BrowserMetrics {
        let total_commands = self.total_commands.load(Ordering::Relaxed);
        let succeeded_commands = self.succeeded_commands.load(Ordering::Relaxed);
        let failed_commands = self.failed_commands.load(Ordering::Relaxed);
        let timed_out_commands = self.timed_out_commands.load(Ordering::Relaxed);
        let success_rate = if total_commands > 0 {
            ((succeeded_commands as f64 / total_commands as f64) * 100.0).round() as u64
        } else {
            100
        };

        let samples_vec: Vec<u64> = self.latency_samples.lock().await.iter().copied().collect();
        let samples_count = samples_vec.len();
        let (avg_latency_ms, p95_latency_ms, fastest_ms) = if samples_vec.is_empty() {
            (None, None, None)
        } else {
            let sum: u64 = samples_vec.iter().sum();
            let avg = (sum as f64 / samples_vec.len() as f64).round() as u64;
            let mut sorted = samples_vec;
            sorted.sort_unstable();
            let fastest = sorted[0];
            let p95_idx = ((sorted.len() as f64 * 0.95).ceil() as usize)
                .saturating_sub(1)
                .min(sorted.len() - 1);
            let p95 = sorted[p95_idx];
            (Some(avg), Some(p95), Some(fastest))
        };

        let mut actions: Vec<ActionCount> = self
            .action_counts
            .read()
            .await
            .iter()
            .map(|(k, v)| ActionCount {
                action: k.clone(),
                count: *v,
            })
            .collect();
        actions.sort_by(|a, b| b.count.cmp(&a.count).then_with(|| a.action.cmp(&b.action)));
        actions.truncate(10);

        BrowserMetrics {
            uptime_seconds: self.started_at.elapsed().as_secs(),
            total_connections: self.total_connections.load(Ordering::Relaxed),
            total_commands,
            succeeded_commands,
            failed_commands,
            timed_out_commands,
            success_rate,
            avg_latency_ms,
            p95_latency_ms,
            fastest_ms,
            samples_count,
            top_actions: actions,
        }
    }
}

/// Shared in-memory relay state. Zero storage: nothing is logged or persisted.
#[derive(Clone, Default)]
pub struct RelayState {
    pub clients: Arc<RwLock<HashMap<String, ClientSender>>>,
    pub pending: Arc<RwLock<HashMap<String, PendingSender>>>,
    pub metrics: Arc<RelayMetrics>,
    pub relay_api_key: Option<String>,
}

impl RelayState {
    pub fn new(relay_api_key: Option<String>) -> Self {
        Self {
            clients: Arc::new(RwLock::new(HashMap::new())),
            pending: Arc::new(RwLock::new(HashMap::new())),
            metrics: Arc::new(RelayMetrics::default()),
            relay_api_key,
        }
    }
}
