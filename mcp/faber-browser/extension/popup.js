let state = null;
let activeMode = "local";

const el = (id) => document.getElementById(id);

function showConfirm(title, message, okLabel = "Confirm") {
  return new Promise((resolve) => {
    const overlay = el("confirmOverlay");
    el("confirmTitle").textContent = title;
    el("confirmMessage").textContent = message;
    el("confirmOkBtn").textContent = okLabel;
    overlay.classList.remove("hidden");

    const cleanup = (result) => {
      overlay.classList.add("hidden");
      el("confirmOkBtn").removeEventListener("click", onOk);
      el("confirmCancelBtn").removeEventListener("click", onCancel);
      resolve(result);
    };
    const onOk = () => cleanup(true);
    const onCancel = () => cleanup(false);
    el("confirmOkBtn").addEventListener("click", onOk);
    el("confirmCancelBtn").addEventListener("click", onCancel);
  });
}

function setFieldError(inputId, errId, msg) {
  const input = el(inputId);
  const err = el(errId);
  if (!err) return;
  if (msg) {
    err.textContent = msg;
    err.classList.remove("hidden");
    input?.classList.add("invalid");
  } else {
    err.textContent = "";
    err.classList.add("hidden");
    input?.classList.remove("invalid");
  }
}

function validateControls() {
  let ok = true;
  if (activeMode === "local") {
    const port = Number(el("localPort").value);
    if (!Number.isInteger(port) || port < 1024 || port > 65535) {
      setFieldError("localPort", "portError", "Enter a valid port between 1024 and 65535.");
      ok = false;
    } else {
      setFieldError("localPort", "portError", "");
    }
  }
  if (activeMode === "relay") {
    const raw = el("relayUrl").value.trim();
    if (!/^(https?|wss?):\/\/[^\s]+$/i.test(raw)) {
      setFieldError("relayUrl", "relayError", "Enter a valid https:// or wss:// URL.");
      ok = false;
    } else {
      setFieldError("relayUrl", "relayError", "");
    }
  }
  const lines = el("blocklistInput").value.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  if (lines.some((l) => /\s/.test(l))) {
    setFieldError("blocklistInput", "blocklistError", "One domain per line with no spaces.");
    ok = false;
  } else {
    setFieldError("blocklistInput", "blocklistError", "");
  }
  return ok;
}

function setModeUI(mode) {
  activeMode = mode === "relay" ? "relay" : "local";
  el("modeLocal").classList.toggle("active", activeMode === "local");
  el("modeRelay").classList.toggle("active", activeMode === "relay");
  el("localFields").classList.toggle("hidden", activeMode !== "local");
  el("relayFields").classList.toggle("hidden", activeMode !== "relay");
}

function render(res, preserveMode = false) {
  state = res;
  const { settings, connectionState, lastStatusMessage, lastAction } = res;
  setModeUI(preserveMode ? activeMode : (settings.mode === "relay" ? "relay" : "local"));

  el("statusDot").className = `dot ${connectionState}`;
  el("statusText").textContent = lastStatusMessage;
  el("toggleBtn").textContent = settings.enabled ? "Disconnect" : "Connect";
  el("lastAction").textContent = lastAction || "Idle";

  el("localPort").value = settings.localPort || 43110;
  el("relayUrl").value = settings.relayUrl || "https://fabermcp.vercel.app/api/browser";
  el("tokenInput").value = settings.pairingToken || "";
  el("pauseToggle").checked = Boolean(settings.paused);
  el("splitToggle").checked = settings.autoSplit !== false;
  el("confirmToggle").checked = settings.confirmRisky !== false;
  el("blocklistInput").value = (settings.blocklist || []).join("\n");
}

function collectSettings(override = {}) {
  const blocklist = el("blocklistInput").value.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  return {
    mode: activeMode,
    localPort: Number(el("localPort").value) || 43110,
    relayUrl: el("relayUrl").value.trim() || "https://fabermcp.vercel.app/api/browser",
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

  el("modeLocal").addEventListener("click", async () => {
    setModeUI("local");
    render(await send({ type: "save_settings", settings: collectSettings({ mode: "local" }) }), true);
  });
  el("modeRelay").addEventListener("click", async () => {
    setModeUI("relay");
    render(await send({ type: "save_settings", settings: collectSettings({ mode: "relay" }) }), true);
  });

  el("toggleBtn").addEventListener("click", async () => {
    if (!state?.settings?.enabled && !validateControls()) return;
    const nextEnabled = !(state?.settings?.enabled);
    render(await send({ type: "save_settings", settings: collectSettings({ enabled: nextEnabled }) }), true);
  });

  el("saveBtn").addEventListener("click", async () => {
    if (!validateControls()) return;
    render(await send({ type: "save_settings", settings: collectSettings() }), true);
    el("saveBtn").textContent = "Saved";
    setTimeout(() => { el("saveBtn").textContent = "Save"; }, 1200);
  });

  el("pauseToggle").addEventListener("change", async () => {
    render(await send({ type: "save_settings", settings: collectSettings() }), true);
  });

  el("regenBtn").addEventListener("click", async () => {
    const ok = await showConfirm(
      "Regenerate pairing token",
      "This revokes your current token immediately. Connected AI chats will need the new token.",
      "Regenerate",
    );
    if (!ok) return;
    render(await send({ type: "regenerate_token" }), true);
  });

  el("copyTokenBtn").addEventListener("click", async () => {
    await navigator.clipboard.writeText(el("tokenInput").value);
    el("copyTokenBtn").textContent = "Copied";
    setTimeout(() => { el("copyTokenBtn").textContent = "Copy"; }, 1200);
  });

  el("copyMcpBtn").addEventListener("click", async () => {
    await navigator.clipboard.writeText("https://fabermcp.vercel.app/mcp/faber-browser");
    el("copyMcpBtn").textContent = "Copied /mcp URL";
    setTimeout(() => { el("copyMcpBtn").textContent = "Copy /mcp Connector URL"; }, 1400);
  });

  setInterval(async () => {
    const latest = await send({ type: "get_status" });
    if (latest) {
      el("statusDot").className = `dot ${latest.connectionState}`;
      el("statusText").textContent = latest.lastStatusMessage;
      el("lastAction").textContent = latest.lastAction || "Idle";
    }
  }, 1500);
}

init();
