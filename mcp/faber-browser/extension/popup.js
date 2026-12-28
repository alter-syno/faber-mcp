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
  for (const m of chatHistory) {
    const div = document.createElement("div");
    div.className = `msg ${m.role}`;
    div.textContent = m.content;
    box.appendChild(div);
  }
  box.scrollTop = box.scrollHeight;
}

async function saveChatHistory() {
  await chrome.storage.local.set({ faberAiChatHistory: chatHistory.slice(-30) });
}

async function captureCompactSnapshot() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.id || !/^https?:/i.test(tab.url || "")) return undefined;
  try {
    const [{ result }] = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => {
        document.querySelectorAll("[data-faber-ai-ref]").forEach((n) => n.removeAttribute("data-faber-ai-ref"));
        const isVis = (node) => {
          const r = node.getBoundingClientRect();
          const s = getComputedStyle(node);
          return r.width >= 6 && r.height >= 6 && s.visibility !== "hidden" && s.display !== "none";
        };
        const sel = "a, button, input, textarea, select, [role='button'], [role='textbox'], [contenteditable='true']";
        const seen = new Set();
        const collected = [];
        const addNode = (node) => {
          if (collected.length >= 85 || seen.has(node) || !isVis(node)) return;
          seen.add(node);
          collected.push(node);
        };
        // 1. Prioritize open dialogs/modals FIRST (so Gmail Compose To/Subject/Body/Send are ALWAYS captured!)
        for (const dlg of Array.from(document.querySelectorAll("[role='dialog'], dialog, .nH.Hd"))) {
          for (const node of Array.from(dlg.querySelectorAll(sel))) addNode(node);
        }
        // 2. Then prioritize inputs/textareas/editable fields anywhere on the page
        for (const node of Array.from(document.querySelectorAll("input, textarea, select, [role='textbox'], [contenteditable='true']"))) {
          addNode(node);
        }
        // 3. Finally fill remaining slots with visible buttons/links
        for (const node of Array.from(document.querySelectorAll("button, [role='button'], a"))) {
          addNode(node);
        }
        const elements = [];
        for (const node of collected) {
          const ref = `e${elements.length + 1}`;
          node.setAttribute("data-faber-ai-ref", ref);
          const tag = node.tagName.toLowerCase();
          const value = tag === "input" || tag === "textarea"
            ? (node.getAttribute("type") === "password" ? "[hidden]" : String(node.value || "").slice(0, 60))
            : (node.isContentEditable ? String(node.innerText || "").trim().slice(0, 60) : undefined);
          elements.push({
            ref,
            tag,
            type: node.getAttribute("type") || undefined,
            ariaLabel: (node.getAttribute("aria-label") || "").slice(0, 60) || undefined,
            placeholder: (node.getAttribute("placeholder") || "").slice(0, 50) || undefined,
            text: (node.innerText || "").replace(/\s+/g, " ").trim().slice(0, 60) || undefined,
            value,
          });
        }
        return {
          title: document.title || "",
          url: location.href || "",
          textExcerpt: (document.body?.innerText || "").replace(/\s+/g, " ").trim().slice(0, 2200),
          elements,
        };
      },
    });
    return result;
  } catch {
    return undefined;
  }
}

async function executeAgentAction(actionObj) {
  const action = String(actionObj?.action || "");
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.id) return { ok: false, note: "No active tab." };

  const confirmRisky = state?.settings?.confirmRisky !== false;

  if (action === "navigate" && typeof actionObj.url === "string" && /^https?:\/\//i.test(actionObj.url)) {
    await chrome.tabs.update(tab.id, { url: actionObj.url });
    return { ok: true, note: `Navigated to ${actionObj.url}` };
  }
  if (action === "go_back") {
    await chrome.tabs.goBack(tab.id);
    return { ok: true, note: "Went back" };
  }
  if (action === "go_forward") {
    await chrome.tabs.goForward(tab.id);
    return { ok: true, note: "Went forward" };
  }
  if (action === "reload") {
    await chrome.tabs.reload(tab.id);
    return { ok: true, note: "Reloaded page" };
  }
  if (action === "scroll") {
    const dy = Number(actionObj.dy) || 600;
    await chrome.scripting.executeScript({ target: { tabId: tab.id }, args: [dy], func: (o) => window.scrollBy({ top: o, behavior: "smooth" }) });
    return { ok: true, note: `Scrolled ${dy}px` };
  }
  if (action === "download" && typeof actionObj.url === "string" && /^(https?:|data:)/i.test(actionObj.url)) {
    const opts = { url: actionObj.url, conflictAction: "uniquify", saveAs: false };
    if (actionObj.filename) opts.filename = String(actionObj.filename).replace(/^[\\/]+/, "").replace(/[<>:"|?*]/g, "_").slice(0, 120);
    await chrome.downloads.download(opts);
    return { ok: true, note: "Download started" };
  }
  if (action === "download_first_image") {
    const [{ result: imgUrl }] = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => {
        const imgs = Array.from(document.querySelectorAll("img"))
          .map((i) => ({ src: i.currentSrc || i.src || "", area: i.getBoundingClientRect().width * i.getBoundingClientRect().height }))
          .filter((i) => i.area >= 6000 && /^(https?:|data:)/i.test(i.src))
          .sort((a, b) => b.area - a.area);
        return imgs[0]?.src || "";
      },
    });
    if (!imgUrl) return { ok: false, note: "No large image found on page." };
    await chrome.downloads.download({ url: imgUrl, conflictAction: "uniquify", saveAs: false });
    return { ok: true, note: "Downloaded top image" };
  }
  if (action === "click") {
    const targetRef = actionObj.ref ? String(actionObj.ref) : "";
    const targetText = actionObj.text ? String(actionObj.text) : "";
    if (confirmRisky && RISKY_TEXT_RE.test(targetText)) {
      const ok = await showConfirm("Confirm Action", `Faber AI wants to click "${targetText}". Continue?`, "Click");
      if (!ok) return { ok: false, aborted: true, note: "Cancelled by user." };
    }
    const [{ result }] = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      args: [targetRef, targetText, confirmRisky],
      func: (ref, txt) => {
        let node = ref ? document.querySelector(`[data-faber-ai-ref="${CSS.escape(ref)}"]`) : null;
        if (!node && txt) {
          const low = txt.toLowerCase();
          node = Array.from(document.querySelectorAll("button, a, [role='button'], input[type='submit']"))
            .find((c) => (c.innerText || c.value || c.getAttribute("aria-label") || "").toLowerCase().includes(low));
        }
        if (!node) return { ok: false, label: "" };
        const label = (node.innerText || node.getAttribute("aria-label") || txt || "element").trim().slice(0, 40);
        node.scrollIntoView({ behavior: "instant", block: "center" });
        node.focus?.();
        node.click();
        return { ok: true, label };
      },
    });
    return { ok: Boolean(result?.ok), note: result?.ok ? `Clicked "${result.label}"` : `Target not found (${targetRef || targetText})` };
  }
  if (action === "type_text") {
    const targetRef = actionObj.ref ? String(actionObj.ref) : "";
    const text = String(actionObj.text || "");
    const pressEnter = Boolean(actionObj.pressEnter);
    const [{ result }] = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      args: [targetRef, text, pressEnter],
      func: (ref, txt, enter) => {
        const node = ref ? document.querySelector(`[data-faber-ai-ref="${CSS.escape(ref)}"]`) : null;
        if (!node) return { ok: false, error: `Ref ${ref} not found.` };
        if (node.getAttribute?.("type") === "password") {
          return { ok: false, error: "Password field blocked — enter it manually." };
        }
        node.scrollIntoView({ behavior: "instant", block: "center" });
        node.focus();
        if (node.isContentEditable) {
          document.execCommand("selectAll", false, null);
          document.execCommand("insertText", false, txt);
        } else if ("value" in node) {
          const proto = node.tagName === "TEXTAREA" ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
          const setter = Object.getOwnPropertyDescriptor(proto, "value")?.set;
          if (setter) setter.call(node, txt);
          else node.value = txt;
          node.dispatchEvent(new Event("input", { bubbles: true }));
          node.dispatchEvent(new Event("change", { bubbles: true }));
        }
        if (enter) {
          node.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", code: "Enter", keyCode: 13, bubbles: true }));
          node.dispatchEvent(new KeyboardEvent("keyup", { key: "Enter", code: "Enter", keyCode: 13, bubbles: true }));
        }
        return { ok: true };
      },
    });
    return { ok: Boolean(result?.ok), note: result?.ok ? `Typed "${text.slice(0, 28)}"${pressEnter ? " + Enter" : ""}` : (result?.error || "Typing failed.") };
  }
  return { ok: false, note: `Unsupported action: ${action}` };
}

async function handleChatSubmit(e) {
  e.preventDefault();
  const input = el("chatInput");
  const sendBtn = el("chatSendBtn");
  const stepLabel = el("chatStepStatus");
  const prompt = input.value.trim();

  if (!prompt) {
    setFieldError("chatInput", "chatError", "Enter a message or task first.");
    return;
  }
  setFieldError("chatInput", "chatError", "");
  if (sendBtn.disabled) return;

  input.value = "";
  chatHistory.push({ role: "user", content: prompt });
  renderChat();
  sendBtn.disabled = true;

  const MAX_STEPS = 8;
  const loopMessages = chatHistory
    .filter((m) => m.role === "user" || m.role === "assistant")
    .slice(-10)
    .map((m) => ({ role: m.role, content: m.content }));

  try {
    for (let step = 1; step <= MAX_STEPS; step++) {
      stepLabel.textContent = `${step}/${MAX_STEPS}...`;
      const pageContext = el("attachPageToggle").checked ? await captureCompactSnapshot() : undefined;

      const resp = await fetch(CHAT_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: loopMessages, pageContext, step, provider: activeProvider }),
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok || !data.reply) {
        chatHistory.push({ role: "error", content: data.error || "Faber AI could not respond." });
        break;
      }

      chatHistory.push({ role: "assistant", content: data.reply });
      loopMessages.push({ role: "assistant", content: data.reply });
      renderChat();

      if (!data.browserAction || data.done) {
        break;
      }

      const outcome = await executeAgentAction(data.browserAction);
      chatHistory.push({
        role: outcome.ok ? "step" : "error",
        content: `${step}/${MAX_STEPS} · ${outcome.note}`,
      });
      renderChat();
      if (outcome.aborted) break;

      loopMessages.push({
        role: "user",
        content: `Action result: ${outcome.ok ? "OK" : "FAILED"} — ${outcome.note}. Continue the remaining steps or emit done if complete.`,
      });
      await new Promise((r) => setTimeout(r, 450));
    }
  } catch {
    chatHistory.push({ role: "error", content: "Network error reaching Faber AI." });
  } finally {
    sendBtn.disabled = false;
    stepLabel.textContent = "Ready";
    renderChat();
    await saveChatHistory();
  }
}

async function init() {
  const saved = await chrome.storage.local.get(["faberAiChatHistory", "faberAiProvider"]);
  if (Array.isArray(saved.faberAiChatHistory)) chatHistory = saved.faberAiChatHistory;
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
