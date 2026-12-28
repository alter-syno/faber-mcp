<p align="center">
  <img src="../icons/logo.svg" alt="Faber Browser Relay" width="56" height="56" />
</p>

<h1 align="center">Faber Browser Relay (<code>faber-browser-server/</code>)</h1>

<p align="center">
  Ultra-fast, zero-storage <strong>Rust + Axum + Tokio</strong> WebSocket &amp; HTTP relay powering remote browser control for <strong>Faber Browser</strong> (Chrome, Edge, Brave, Arc, Vivaldi) via <code>https://fabermcp.vercel.app/mcp</code>.
</p>

---

## Architecture (PascalCase Modular Layout)

```text
faber-browser-server/
├── Cargo.toml
├── Dockerfile
├── render.yaml
├── .env.example
└── src/
    ├── main.rs                    # Axum router & TCP listener entrypoint
    ├── Config/
    │   └── AppConfig.rs           # Environment config (PORT, RELAY_API_KEY)
    ├── Models/
    │   └── RelayModels.rs         # Request/response & WebSocket message structs
    ├── State/
    │   └── RelayState.rs          # In-memory HashMap client & pending RPC state
    ├── Handlers/
    │   ├── HealthHandler.rs       # GET /health
    │   ├── StatusHandler.rs       # GET /status
    │   ├── CommandHandler.rs      # POST /command
    │   └── WebSocketHandler.rs    # GET /ws/browser (20s keepalive ping)
    └── Utils/
        └── TokenUtils.rs          # Pairing token extraction & validation
```

## Endpoints

| Method & Path | Purpose |
| :--- | :--- |
| `GET /health` | Service status, engine (`rust-axum`), version, `connected_browsers`, `zero_storage: true` |
| `GET /status?token=<CODE>` | Check whether a pairing token's browser extension is connected |
| `GET /ws/browser?token=<CODE>` | Outbound WebSocket endpoint opened by the Faber Browser MV3 extension |
| `POST /command` | Forward an RPC action to a paired browser extension (`x-relay-key` optional) |

## Deploy on Render (Free Docker Tier)

1. Render Dashboard → **New → Web Service → `alter-syno/faber-mcp`**
2. Set:
   - **Root Directory:** `faber-browser-server`
   - **Runtime:** `Docker`
   - **Health Check Path:** `/health`
3. Environment variables:
   - `PORT=8080` *(set automatically by Render)*
   - `RELAY_API_KEY=<optional-secret>` *(match with `FABER_BROWSER_RELAY_KEY` on `server/`)*
4. On your main Node gateway (`server/`), set:
   - `FABER_BROWSER_RELAY_URL=https://<your-rust-relay>.onrender.com`
   - `FABER_BROWSER_RELAY_KEY=<same-optional-secret>`
5. In the **Faber Browser** extension popup, set **Web Relay URL** to:
   - `wss://<your-rust-relay>.onrender.com/ws/browser`

## Privacy Guarantee
Strictly **zero storage**: commands, DOM snapshots, screenshots, and pairing tokens stay in memory only for the lifetime of a single request and are never written to disk or logged.

## Local Run

```bash
cd faber-browser-server
cargo run --release
```
