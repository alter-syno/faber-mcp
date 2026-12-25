#!/usr/bin/env bash
set -euo pipefail
PORT="${PORT:-3456}"
DIR="$(cd "$(dirname "$0")" && pwd)"

if ! command -v cloudflared >/dev/null 2>&1; then
  echo "cloudflared is not installed."
  echo "macOS: brew install cloudflared | Linux: https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/downloads/"
  exit 1
fi

echo "Starting Faber MCP HTTP server on http://127.0.0.1:$PORT ..."
(cd "$DIR" && node dist/index.js) &
SERVER_PID=$!
trap 'kill $SERVER_PID 2>/dev/null || true' EXIT
sleep 2
echo "Opening HTTPS Cloudflare Tunnel (use https://<your-tunnel-url>/mcp)..."
cloudflared tunnel --url "http://127.0.0.1:$PORT"
