let state = null;

const el = (id) => document.getElementById(id);

function render(res) {
  state = res;
  const { settings, connectionState, lastStatusMessage, lastAction } = res;
  const dot = el("statusDot");
  dot.className = `dot ${connectionState}`;
  el("statusText").textContent = lastStatusMessage;
  el("toggleBtn").textContent = settings.enabled ? "Disconnect" : "Connect";
  el("lastAction").textContent = lastAction || "None yet";

  const isRelay = settings.mode === "relay";
  el("modeLocal").classList.toggle("active", !isRelay);
  el("modeRelay").classList.toggle("active", isRelay);
  el("localFields").classList.toggle("hidden", isRelay);
  el("relayFields").classList.toggle("hidden", !isRelay);

  el("localPort").value = settings.localPort || 43110;
  el("relayUrl").value = settings.relayUrl || "wss://fabermcp-jqic.onrender.com/ws/browser";
  el("tokenInput").value = settings.pairingToken || "";
  el("pauseToggle").checked = Boolean(settings.paused);
  el("splitToggle").checked = settings.autoSplit !== false;
  el("confirmToggle").checked = settings.confirmRisky !== false;
  el("blocklistInput").value = (settings.blocklist || []).join("\n");
}

function collectSettings(override = {}) {
  const mode = el("modeRelay").classList.contains("active") ? "relay" : "local";
  const blocklist = el("blocklistInput").value
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  return {
    mode,
    localPort: Number(el("localPort").value) || 43110,
    relayUrl: el("relayUrl").value.trim() || "wss://fabermcp-jqic.onrender.com/ws/browser",
    paused: el("pauseToggle").checked,
    autoSplit: el("splitToggle").checked,
    confirmRisky: el("confirmToggle").checked,
    blocklist,
    enabled: state?.settings?.enabled ?? false,
    ...override,
  };
}

function send(msg) {
  return new Promise((resolve) => chrome.runtime.sendMessage(msg, resolve));
}

async function init() {
  const res = await send({ type: "get_status" });
  render(res);

  el("modeLocal").addEventListener("click", () => {
    el("modeLocal").classList.add("active");
    el("modeRelay").classList.remove("active");
    el("localFields").classList.remove("hidden");
    el("relayFields").classList.add("hidden");
  });

  el("modeRelay").addEventListener("click", () => {
    el("modeRelay").classList.add("active");
    el("modeLocal").classList.remove("active");
    el("relayFields").classList.remove("hidden");
    el("localFields").classList.add("hidden");
  });

  el("toggleBtn").addEventListener("click", async () => {
    const nextEnabled = !(state?.settings?.enabled);
    const res = await send({ type: "save_settings", settings: collectSettings({ enabled: nextEnabled }) });
    render(res);
  });

  el("saveBtn").addEventListener("click", async () => {
    const res = await send({ type: "save_settings", settings: collectSettings() });
    render(res);
    el("saveBtn").textContent = "Saved";
    setTimeout(() => { el("saveBtn").textContent = "Save"; }, 1200);
  });

  el("pauseToggle").addEventListener("change", async () => {
    const res = await send({ type: "save_settings", settings: collectSettings() });
    render(res);
  });

  el("regenBtn").addEventListener("click", async () => {
    const res = await send({ type: "regenerate_token" });
    render(res);
  });

  el("copyTokenBtn").addEventListener("click", async () => {
    await navigator.clipboard.writeText(el("tokenInput").value);
    el("copyTokenBtn").textContent = "Copied";
    setTimeout(() => { el("copyTokenBtn").textContent = "Copy"; }, 1200);
  });

  el("copyMcpBtn").addEventListener("click", async () => {
    const url = "https://fabermcp-jqic.onrender.com/mcp/faber-browser";
    await navigator.clipboard.writeText(url);
    el("copyMcpBtn").textContent = "Copied Permanent Web MCP URL!";
    setTimeout(() => { el("copyMcpBtn").textContent = "Copy Permanent Web MCP URL (one-time setup)"; }, 1500);
  });

  setInterval(async () => {
    const latest = await send({ type: "get_status" });
    if (latest) {
      el("statusDot").className = `dot ${latest.connectionState}`;
      el("statusText").textContent = latest.lastStatusMessage;
      el("lastAction").textContent = latest.lastAction || "None yet";
    }
  }, 1500);
}

init();
