$ErrorActionPreference = 'Stop'
$port = if ($env:PORT) { $env:PORT } else { '3456' }
$dir = Split-Path -Parent $MyInvocation.MyCommand.Path

if (-not (Get-Command cloudflared -ErrorAction SilentlyContinue)) {
  Write-Host "cloudflared is not installed." -ForegroundColor Yellow
  Write-Host "Install with: winget install --id Cloudflare.cloudflared" -ForegroundColor Cyan
  exit 1
}

Write-Host "Starting Faber MCP HTTP server on http://127.0.0.1:$port ..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "Set-Location '$dir'; node dist/index.js"
Start-Sleep -Seconds 2
Write-Host "Opening HTTPS Cloudflare Tunnel (copy the https://*.trycloudflare.com/mcp URL)..." -ForegroundColor Green
cloudflared tunnel --url "http://127.0.0.1:$port"
