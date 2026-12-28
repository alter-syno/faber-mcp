pub struct AppConfig {
    pub port: u16,
    pub relay_api_key: Option<String>,
}

impl AppConfig {
    pub fn from_env() -> Self {
        let port = std::env::var("PORT")
            .ok()
            .and_then(|p| p.parse().ok())
            .unwrap_or(8080);

        let relay_api_key = std::env::var("RELAY_API_KEY")
            .ok()
            .map(|k| k.trim().to_string())
            .filter(|k| !k.is_empty());

        Self { port, relay_api_key }
    }
}
