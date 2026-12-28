use axum::http::HeaderMap;

pub fn extract_token(query_token: Option<&str>, headers: &HeaderMap) -> String {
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
            if let Some(rest) = s
                .strip_prefix("Bearer ")
                .or_else(|| s.strip_prefix("bearer "))
            {
                return rest.trim().to_string();
            }
        }
    }
    String::new()
}

pub fn is_valid_token(token: &str) -> bool {
    token.len() >= 16
}
