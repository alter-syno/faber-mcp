let state = null;
let chatHistory = [];
let activeMode = "local";
let activeProvider = "air-gpt";
const CHAT_API_URL = "https://fabermcp.vercel.app/api/chat";
const RISKY_TEXT_RE = /\b(send|post|publish|delete|remove|pay|purchase|buy|submit order|confirm order)\b/i;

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
  activeMode = mode === "chat" ? "chat" : mode === "relay" ? "relay" : "local";
  const isLocal = activeMode === "local";
  const isRelay = activeMode === "relay";
  const isChat = activeMode === "chat";

  el("modeLocal").classList.toggle("active", isLocal);
  el("modeRelay").classList.toggle("active", isRelay);
  el("modeChat").classList.toggle("active", isChat);

  el("localFields").classList.toggle("hidden", !isLocal);
  el("relayFields").classList.toggle("hidden", !isRelay);
  el("chatView").classList.toggle("hidden", !isChat);
  el("controlSections").classList.toggle("hidden", isChat);
  el("toggleBtn").classList.toggle("hidden", isChat);

  if (isChat) {
    el("statusDot").className = "dot connected";
    el("statusText").textContent = "Faber AI ready";
  }
}

function render(res, preserveMode = false) {
  state = res;
  const { settings, connectionState, lastStatusMessage, lastAction } = res;
  const targetMode = preserveMode ? activeMode : (settings.mode || "local");
  setModeUI(targetMode);

  if (targetMode !== "chat") {
    el("statusDot").className = `dot ${connectionState}`;
    el("statusText").textContent = lastStatusMessage;
  }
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

let editingIndex = -1;
let activeAbort = null;
let stopRequested = false;

function renderChat() {
  const box = el("chatMessages");
  box.innerHTML = "";
  if (chatHistory.length === 0) {
    const empty = document.createElement("div");
    empty.className = "chat-empty";
    empty.textContent = "Ask Faber AI to complete a multi-step task on this page (search, draft emails, download images, scroll, or summarize).";
    box.appendChild(empty);
    return;
  }
  chatHistory.forEach((m, idx) => {
    if (m.role === "user") {
      const wrap = document.createElement("div");
      wrap.className = "msg-wrap";
      if (editingIndex === idx) {
        const form = document.createElement("form");
        form.className = "msg-edit-form";
        const ta = document.createElement("textarea");
        ta.rows = 2;
        ta.value = m.content;
        const actions = document.createElement("div");
        actions.className = "msg-edit-actions";
        const cancelBtn = document.createElement("button");
        cancelBtn.type = "button";
        cancelBtn.className = "btn-outline";
        cancelBtn.textContent = "Cancel";
        cancelBtn.onclick = () => { editingIndex = -1; renderChat(); };
        const saveBtn = document.createElement("button");
        saveBtn.type = "submit";
        saveBtn.className = "btn-solid";
        saveBtn.textContent = "Save & Resend";
        actions.append(cancelBtn, saveBtn);
        form.append(ta, actions);
        form.onsubmit = async (ev) => {
          ev.preventDefault();
          const updated = ta.value.trim();
          if (!updated) return;
          editingIndex = -1;
          chatHistory = chatHistory.slice(0, idx);
          await saveChatHistory();
          el("chatInput").value = updated;
          await runPrompt(updated);
        };
        wrap.appendChild(form);
        box.appendChild(wrap);
        setTimeout(() => ta.focus(), 0);
        return;
      }
      const div = document.createElement("div");
      div.className = "msg user";
      div.textContent = m.content;
      const editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.className = "msg-edit-btn";
      editBtn.textContent = "Edit & resend";
      editBtn.onclick = () => { editingIndex = idx; renderChat(); };
      wrap.append(div, editBtn);
      box.appendChild(wrap);
      return;
    }

    const div = document.createElement("div");
    div.className = `msg ${m.role}`;
    if (m.role === "loading") {
      const gem = document.createElement("span");
      gem.className = "loading-diamond";
      const txt = document.createElement("span");
      txt.textContent = m.content;
      div.appendChild(gem);
      div.appendChild(txt);
    } else {
      div.textContent = m.content;
    }
    box.appendChild(div);
  });
  box.scrollTop = box.scrollHeight;
}

async function saveChatHistory() {
  const clean = chatHistory.filter((m) => m.role !== "loading").slice(-30);
  await chrome.storage.local.set({ faberAiChatHistory: clean });
}

async function captureCompactSnapshot() {
  const res = await send({ type: "run_local_action", action: "get_page_snapshot", params: { maxElements: 85, maxTextChars: 2400 } });
  if (res?.ok && res.result) return res.result;
  return undefined;
}

async function executeAgentAction(actionObj) {
  const action = String(actionObj?.action || "");
  if (!action) return { ok: false, note: "Missing action." };

  const confirmRisky = state?.settings?.confirmRisky !== false;
  if (action === "click") {
    const targetText = actionObj.text ? String(actionObj.text) : "";
    if (confirmRisky && RISKY_TEXT_RE.test(targetText)) {
      const ok = await showConfirm("Confirm Action", `Continue clicking "${targetText}"?`, "Click");
      if (!ok) return { ok: false, aborted: true, note: "Cancelled by user." };
    }
  }

  // Handle convenience helper for top image download directly using real engine
  if (action === "download_first_image") {
    const imgRes = await send({ type: "run_local_action", action: "list_images", params: { maxImages: 10 } });
    const first = imgRes?.result?.images?.find((i) => i.src && i.src !== "inline-svg" && i.src !== "canvas" && (i.width * i.height >= 4000));
    if (!first?.ref) return { ok: false, note: "No large image found on page." };
    const dl = await send({ type: "run_local_action", action: "download", params: { ref: first.ref } });
    return { ok: Boolean(dl?.ok), note: dl?.ok ? `Downloaded ${first.alt || first.ref}` : (dl?.error || "Download failed.") };
  }

  // Map every other action directly through background.js's REAL executeCommand() engine
  // (gives Faber AI & Air GPT the EXACT same rose-crimson Bezier cursor, HUD pill, edge glow, keyboard shortcuts, and image reading!)
  const { action: _ignored, ...params } = actionObj;
  const res = await send({ type: "run_local_action", action, params: { ...params, fromPopup: true } });
  if (!res?.ok) {
    return { ok: false, note: res?.error || `${action} failed.` };
  }
  const r = res.result || {};
  if (action === "click") return { ok: true, note: `Clicked "${r.text || params.text || params.ref || "element"}"` };
  if (action === "type_text") {
    const actual = String(r.valueAfter || params.text || "");
    const shown = actual.length > 140 ? `${actual.slice(0, 140)}…` : actual;
    return { ok: true, note: `Typed full ${actual.length} chars: "${shown}"` };
  }
  if (action === "navigate") return { ok: true, note: `Navigated to ${params.url}` };
  if (action === "scroll") return { ok: true, note: `Scrolled ${params.dy || 500}px` };
  if (action === "press_key" || action === "shortcut") return { ok: true, note: `Pressed ${params.shortcut || params.key}` };
  if (action === "move_mouse" || action === "hover") return { ok: true, note: `Moved cursor to ${r.label || params.ref || params.text}` };
  if (action === "list_images") return { ok: true, note: `Found ${r.count ?? 0} images` };
  if (action === "read_image") return { ok: true, note: `Inspected image (${r.mimeType || "image"})` };
  if (action === "download") return { ok: true, note: `Downloaded ${r.filename || "asset"}` };
  return { ok: true, note: `Completed ${action}` };
}

async function runPrompt(prompt) {
  const input = el("chatInput");
  const sendBtn = el("chatSendBtn");
  const stepLabel = el("chatStepStatus");
  if (!prompt) {
    setFieldError("chatInput", "chatError", "Enter a message or task first.");
    return;
  }
  setFieldError("chatInput", "chatError", "");
  if (sendBtn.disabled) return;

  input.value = "";
  await chrome.storage.local.remove("faberAiDraft");
  chatHistory.push({ role: "user", content: prompt });
  renderChat();
  await saveChatHistory();

  stopRequested = false;
  activeAbort = new AbortController();
  sendBtn.textContent = "Stop";
  sendBtn.classList.remove("btn-solid");
  sendBtn.classList.add("btn-danger");
  sendBtn.dataset.mode = "stop";

  const MAX_STEPS = 8;
  // Isolate the current task loop so old unrelated tasks (e.g. previous Gmail prompts) NEVER pollute this task!
  const loopMessages = [{ role: "user", content: prompt }];

  try {
    for (let step = 1; step <= MAX_STEPS; step++) {
      if (stopRequested) break;
      stepLabel.textContent = `${step}/${MAX_STEPS} · Generating...`;
      const loadingBubble = { role: "loading", content: `Generating response (step ${step}/${MAX_STEPS})...` };
      chatHistory.push(loadingBubble);
      renderChat();

      const pageContext = el("attachPageToggle").checked ? await captureCompactSnapshot() : undefined;
      if (stopRequested) {
        chatHistory = chatHistory.filter((m) => m !== loadingBubble);
        break;
      }

      const resp = await fetch(CHAT_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: loopMessages, pageContext, step, provider: activeProvider }),
        signal: activeAbort.signal,
      });
      chatHistory = chatHistory.filter((m) => m !== loadingBubble);
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok || !data.reply) {
        chatHistory.push({ role: "error", content: data.error || "Could not generate response." });
        await saveChatHistory();
        break;
      }

      chatHistory.push({ role: "assistant", content: data.reply });
      loopMessages.push({ role: "assistant", content: data.reply });
      renderChat();
      await saveChatHistory();

      if (!data.browserAction || data.done || stopRequested) {
        break;
      }

      const outcome = await executeAgentAction(data.browserAction);
      chatHistory.push({
        role: outcome.ok ? "step" : "error",
        content: `${step}/${MAX_STEPS} · ${outcome.note}`,
      });
      renderChat();
      await saveChatHistory();
      if (outcome.aborted || stopRequested) break;

      loopMessages.push({
        role: "user",
        content: `Action result: ${outcome.ok ? "OK" : "FAILED"} — ${outcome.note}. Continue the remaining steps or emit done if complete.`,
      });
      const waitMs = data.browserAction.action === "navigate" ? 1200 : 420;
      await new Promise((r) => setTimeout(r, waitMs));
    }
    if (stopRequested) {
      chatHistory.push({ role: "step", content: "Stopped by user." });
      await saveChatHistory();
    }
  } catch (err) {
    if (err?.name === "AbortError" || stopRequested) {
      chatHistory.push({ role: "step", content: "Stopped by user." });
    } else {
      chatHistory.push({ role: "error", content: "Network error reaching AI." });
    }
    await saveChatHistory();
  } finally {
    activeAbort = null;
    stopRequested = false;
    chatHistory = chatHistory.filter((m) => m.role !== "loading");
    sendBtn.textContent = "Run";
    sendBtn.classList.remove("btn-danger");
    sendBtn.classList.add("btn-solid");
    sendBtn.dataset.mode = "run";
    sendBtn.disabled = false;
    stepLabel.textContent = "Ready";
    renderChat();
    await saveChatHistory();
  }
}

async function handleChatSubmit(e) {
  e.preventDefault();
  const sendBtn = el("chatSendBtn");
  if (sendBtn.dataset.mode === "stop") {
    stopRequested = true;
    activeAbort?.abort();
    return;
  }
  await runPrompt(el("chatInput").value.trim());
}

async function init() {
  const saved = await chrome.storage.local.get(["faberAiChatHistory", "faberAiProvider", "faberAiDraft"]);
  if (Array.isArray(saved.faberAiChatHistory)) chatHistory = saved.faberAiChatHistory;
  if (typeof saved.faberAiDraft === "string") el("chatInput").value = saved.faberAiDraft;
  el("chatInput").addEventListener("input", (ev) => {
    chrome.storage.local.set({ faberAiDraft: ev.target.value });
  });
  if (saved.faberAiProvider === "faber-ai" || saved.faberAiProvider === "air-gpt") {
    activeProvider = saved.faberAiProvider;
  }
  const syncProviderUI = () => {
    el("modelFaberBtn").classList.toggle("active", activeProvider === "faber-ai");
    el("modelAirBtn").classList.toggle("active", activeProvider === "air-gpt");
  };
  syncProviderUI();
  el("modelFaberBtn").addEventListener("click", async () => {
    activeProvider = "faber-ai";
    syncProviderUI();
    await chrome.storage.local.set({ faberAiProvider: activeProvider });
  });
  el("modelAirBtn").addEventListener("click", async () => {
    activeProvider = "air-gpt";
    syncProviderUI();
    await chrome.storage.local.set({ faberAiProvider: activeProvider });
  });
  renderChat();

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
  el("modeChat").addEventListener("click", async () => {
    setModeUI("chat");
    render(await send({ type: "save_settings", settings: collectSettings({ mode: "chat" }) }), true);
    el("chatInput").focus();
  });

  el("chatForm").addEventListener("submit", handleChatSubmit);
  el("clearChatBtn").addEventListener("click", async () => {
    if (chatHistory.length === 0) return;
    const ok = await showConfirm("Clear chat", "Remove your Faber AI conversation history from this popup?", "Clear");
    if (!ok) return;
    chatHistory = [];
    renderChat();
    await saveChatHistory();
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
    const ok = await showConfirm("Regenerate pairing token", "This revokes your current token immediately. Connected AI chats will need the new token.", "Regenerate");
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
    if (activeMode === "chat") return;
    const latest = await send({ type: "get_status" });
    if (latest && activeMode !== "chat") {
      el("statusDot").className = `dot ${latest.connectionState}`;
      el("statusText").textContent = latest.lastStatusMessage;
      el("lastAction").textContent = latest.lastAction || "Idle";
    }
  }, 1500);
}

init();
