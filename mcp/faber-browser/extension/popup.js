let state = null;
let chatHistory = [];
const CHAT_API_URL = "https://fabermcp.vercel.app/api/chat";

const el = (id) => document.getElementById(id);

function setModeUI(mode) {
  const isLocal = mode === "local";
  const isRelay = mode === "relay";
  const isChat = mode === "chat";

  el("modeLocal").classList.toggle("active", isLocal);
  el("modeRelay").classList.toggle("active", isRelay);
  el("modeChat").classList.toggle("active", isChat);

  el("localFields").classList.toggle("hidden", !isLocal);
  el("relayFields").classList.toggle("hidden", !isRelay);
  el("chatView").classList.toggle("hidden", !isChat);
  el("controlSections").classList.toggle("hidden", isChat);
  el("toggleBtn").classList.toggle("hidden", isChat);
}

function render(res) {
  state = res;
  const { settings, connectionState, lastStatusMessage, lastAction } = res;
  const dot = el("statusDot");
  dot.className = `dot ${settings.mode === "chat" ? "connected" : connectionState}`;
  el("statusText").textContent = settings.mode === "chat" ? "Faber AI ready" : lastStatusMessage;
  el("toggleBtn").textContent = settings.enabled ? "Disconnect" : "Connect";
  el("lastAction").textContent = lastAction || "Idle";

  setModeUI(settings.mode || "local");

  el("localPort").value = settings.localPort || 43110;
  el("relayUrl").value = settings.relayUrl || "https://fabermcp.vercel.app/api/browser";
  el("tokenInput").value = settings.pairingToken || "";
  el("pauseToggle").checked = Boolean(settings.paused);
  el("splitToggle").checked = settings.autoSplit !== false;
  el("confirmToggle").checked = settings.confirmRisky !== false;
  el("blocklistInput").value = (settings.blocklist || []).join("\n");
}

function collectSettings(override = {}) {
  const mode = el("modeChat").classList.contains("active")
    ? "chat"
    : el("modeRelay").classList.contains("active")
      ? "relay"
      : "local";
  const blocklist = el("blocklistInput").value
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  return {
    mode,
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

function renderChat() {
  const box = el("chatMessages");
  box.innerHTML = "";
  if (chatHistory.length === 0) {
    const empty = document.createElement("div");
    empty.className = "chat-empty";
    empty.innerHTML = "Ask <strong>Faber AI</strong> anything about this page or any topic — no new tab needed.";
    box.appendChild(empty);
    return;
  }
  for (const m of chatHistory) {
    const div = document.createElement("div");
    div.className = `chat-bubble ${m.role}`;
    div.textContent = m.content;
    box.appendChild(div);
  }
  box.scrollTop = box.scrollHeight;
}

async function saveChatHistory() {
  await chrome.storage.local.set({ faberAiChatHistory: chatHistory.slice(-24) });
}

async function readActivePageContext() {
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab?.id || !/^https?:/i.test(tab.url || "")) return undefined;
    const [{ result }] = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => ({
        title: document.title || "",
        url: location.href || "",
        textExcerpt: (document.body?.innerText || "").replace(/\s+/g, " ").trim().slice(0, 4000),
      }),
    });
    return result;
  } catch {
    return undefined;
  }
}

async function handleChatSubmit(e) {
  e.preventDefault();
  const input = el("chatInput");
  const sendBtn = el("chatSendBtn");
  const prompt = input.value.trim();
  if (!prompt || sendBtn.disabled) return;

  input.value = "";
  chatHistory.push({ role: "user", content: prompt });
  const thinkingMsg = { role: "assistant", content: "Faber AI is thinking..." };
  chatHistory.push(thinkingMsg);
  renderChat();
  sendBtn.disabled = true;

  try {
    const pageContext = el("attachPageToggle").checked ? await readActivePageContext() : undefined;
    const messagesToSend = chatHistory.filter((m) => m !== thinkingMsg && (m.role === "user" || m.role === "assistant"));
    const resp = await fetch(CHAT_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: messagesToSend, pageContext }),
    });
    const data = await resp.json().catch(() => ({}));
    chatHistory.pop();
    if (!resp.ok || !data.reply) {
      chatHistory.push({ role: "error", content: data.error || "Faber AI could not respond right now." });
    } else {
      chatHistory.push({ role: "assistant", content: data.reply });
    }
  } catch {
    chatHistory.pop();
    chatHistory.push({ role: "error", content: "Network error reaching Faber AI." });
  } finally {
    sendBtn.disabled = false;
    renderChat();
    await saveChatHistory();
  }
}

async function init() {
  const saved = await chrome.storage.local.get(["faberAiChatHistory"]);
  if (Array.isArray(saved.faberAiChatHistory)) {
    chatHistory = saved.faberAiChatHistory;
  }
  renderChat();

  const res = await send({ type: "get_status" });
  render(res);

  el("modeLocal").addEventListener("click", async () => {
    setModeUI("local");
    const updated = await send({ type: "save_settings", settings: collectSettings({ mode: "local" }) });
    render(updated);
  });

  el("modeRelay").addEventListener("click", async () => {
    setModeUI("relay");
    const updated = await send({ type: "save_settings", settings: collectSettings({ mode: "relay" }) });
    render(updated);
  });

  el("modeChat").addEventListener("click", async () => {
    setModeUI("chat");
    const updated = await send({ type: "save_settings", settings: collectSettings({ mode: "chat" }) });
    render(updated);
    el("chatInput").focus();
  });

  el("chatForm").addEventListener("submit", handleChatSubmit);
  el("clearChatBtn").addEventListener("click", async () => {
    chatHistory = [];
    renderChat();
    await saveChatHistory();
  });

  el("toggleBtn").addEventListener("click", async () => {
    const nextEnabled = !(state?.settings?.enabled);
    const updated = await send({ type: "save_settings", settings: collectSettings({ enabled: nextEnabled }) });
    render(updated);
  });

  el("saveBtn").addEventListener("click", async () => {
    const updated = await send({ type: "save_settings", settings: collectSettings() });
    render(updated);
    el("saveBtn").textContent = "Saved";
    setTimeout(() => { el("saveBtn").textContent = "Save"; }, 1200);
  });

  el("pauseToggle").addEventListener("change", async () => {
    const updated = await send({ type: "save_settings", settings: collectSettings() });
    render(updated);
  });

  el("regenBtn").addEventListener("click", async () => {
    const updated = await send({ type: "regenerate_token" });
    render(updated);
  });

  el("copyTokenBtn").addEventListener("click", async () => {
    await navigator.clipboard.writeText(el("tokenInput").value);
    el("copyTokenBtn").textContent = "Copied";
    setTimeout(() => { el("copyTokenBtn").textContent = "Copy"; }, 1200);
  });

  el("copyMcpBtn").addEventListener("click", async () => {
    const url = "https://fabermcp.vercel.app/mcp/faber-browser";
    await navigator.clipboard.writeText(url);
    el("copyMcpBtn").textContent = "Copied /mcp URL!";
    setTimeout(() => { el("copyMcpBtn").textContent = "Copy Permanent /mcp URL"; }, 1500);
  });

  setInterval(async () => {
    if (el("modeChat").classList.contains("active")) return;
    const latest = await send({ type: "get_status" });
    if (latest) {
      el("statusDot").className = `dot ${latest.connectionState}`;
      el("statusText").textContent = latest.lastStatusMessage;
      el("lastAction").textContent = latest.lastAction || "Idle";
    }
  }, 1500);
}

init();
