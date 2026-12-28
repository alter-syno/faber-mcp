const DEFAULT_SETTINGS = {
  enabled: false,
  paused: false,
  mode: "local", // "local" | "relay"
  localPort: 43110,
  relayUrl: "wss://fabermcp-jqic.onrender.com/ws/browser",
  pairingToken: "",
  confirmRisky: true,
  blocklist: [
    "paypal.com",
    "1password.com",
    "bitwarden.com",
    "lastpass.com",
    "dashlane.com",
    "accounts.google.com",
    "bank",
  ],
};

let ws = null;
let reconnectTimer = null;
let reconnectAttempt = 0;
let connectionState = "disconnected"; // disconnected | connecting | connected | error
let lastStatusMessage = "Disconnected";
let lastAction = "None yet";

function generateToken() {
  const bytes = new Uint8Array(24);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

async function getSettings() {
  const stored = await chrome.storage.local.get(Object.keys(DEFAULT_SETTINGS));
  const merged = { ...DEFAULT_SETTINGS, ...stored };
  if (!merged.pairingToken) {
    merged.pairingToken = generateToken();
    await chrome.storage.local.set({ pairingToken: merged.pairingToken });
  }
  return merged;
}

async function setState(state, message) {
  connectionState = state;
  lastStatusMessage = message;
  const badge = state === "connected" ? "ON" : state === "connecting" ? "..." : "";
  const color = state === "connected" ? "#22c55e" : state === "error" ? "#ef4444" : "#71717a";
  try {
    await chrome.action.setBadgeText({ text: badge });
    await chrome.action.setBadgeBackgroundColor({ color });
  } catch {
    // ignore badge errors
  }
}

function getTargetWsUrl(settings) {
  const base =
    settings.mode === "relay"
      ? (settings.relayUrl || DEFAULT_SETTINGS.relayUrl).trim()
      : `ws://127.0.0.1:${Number(settings.localPort) || 43110}/ws`;
  const sep = base.includes("?") ? "&" : "?";
  return `${base}${sep}token=${encodeURIComponent(settings.pairingToken)}&role=extension`;
}

function isUrlBlocked(url, blocklist) {
  if (!url) return true;
  const lower = url.toLowerCase();
  if (
    lower.startsWith("chrome://") ||
    lower.startsWith("edge://") ||
    lower.startsWith("about:") ||
    lower.startsWith("chrome-extension://") ||
    lower.startsWith("https://chromewebstore.google.com")
  ) {
    return true;
  }
  try {
    const hostname = new URL(url).hostname.toLowerCase();
    return (blocklist || []).some((entry) => {
      const clean = String(entry || "").trim().toLowerCase();
      return clean && (hostname === clean || hostname.endsWith(`.${clean}`) || hostname.includes(clean));
    });
  } catch {
    return false;
  }
}

async function disconnect() {
  if (reconnectTimer) {
    clearTimeout(reconnectTimer);
    reconnectTimer = null;
  }
  if (ws) {
    try {
      ws.close(1000, "user_disconnect");
    } catch {
      // ignore
    }
    ws = null;
  }
  await setState("disconnected", "Disconnected");
}

function scheduleReconnect() {
  if (reconnectTimer) return;
  const delay = Math.min(30000, 1500 * Math.pow(1.6, reconnectAttempt++));
  reconnectTimer = setTimeout(async () => {
    reconnectTimer = null;
    const settings = await getSettings();
    if (settings.enabled && !settings.paused) {
      connect();
    }
  }, delay);
}

async function connect() {
  const settings = await getSettings();
  if (!settings.enabled || settings.paused) {
    await disconnect();
    if (settings.paused) await setState("disconnected", "Paused by user");
    return;
  }
  if (ws && (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING)) {
    return;
  }

  const targetUrl = getTargetWsUrl(settings);
  await setState("connecting", `Connecting (${settings.mode})...`);

  try {
    ws = new WebSocket(targetUrl);
  } catch (err) {
    await setState("error", String(err?.message || err));
    scheduleReconnect();
    return;
  }

  ws.onopen = async () => {
    reconnectAttempt = 0;
    await setState("connected", `Connected (${settings.mode})`);
    try {
      ws.send(JSON.stringify({ type: "hello", role: "extension", version: "1.0.0" }));
    } catch {
      // ignore
    }
  };

  ws.onmessage = async (event) => {
    let msg;
    try {
      msg = JSON.parse(String(event.data));
    } catch {
      return;
    }
    if (msg.type === "ping") {
      ws?.send(JSON.stringify({ type: "pong" }));
      return;
    }
    if (!msg.id || !msg.action) return;

    const currentSettings = await getSettings();
    if (currentSettings.paused || !currentSettings.enabled) {
      ws?.send(JSON.stringify({ id: msg.id, ok: false, error: "Faber Browser is paused by the user." }));
      return;
    }

    lastAction = msg.action;
    try {
      const result = await executeCommand(msg.action, msg.params || {}, currentSettings);
      ws?.send(JSON.stringify({ id: msg.id, ok: true, result }));
    } catch (err) {
      ws?.send(JSON.stringify({ id: msg.id, ok: false, error: String(err?.message || err) }));
    }
  };

  ws.onclose = async () => {
    ws = null;
    const current = await getSettings();
    if (current.enabled && !current.paused) {
      await setState("disconnected", "Reconnecting...");
      scheduleReconnect();
    } else {
      await setState("disconnected", current.paused ? "Paused by user" : "Disconnected");
    }
  };

  ws.onerror = async () => {
    await setState("error", `Connection error (${settings.mode})`);
  };
}

async function resolveTab(tabId, blocklist, allowBlocked = false) {
  let tab;
  if (typeof tabId === "number") {
    tab = await chrome.tabs.get(tabId);
  } else {
    const [active] = await chrome.tabs.query({ active: true, currentWindow: true });
    tab = active;
  }
  if (!tab || typeof tab.id !== "number") {
    throw new Error("No active browser tab found.");
  }
  if (!allowBlocked && isUrlBlocked(tab.url, blocklist)) {
    throw new Error(`USER_ACTION_REQUIRED: This page is blocked for your safety (${tab.url}). Inform the user clearly that you cannot act on this page, ask them to complete the step directly in their browser first, and wait for them to reply 'done' or 'proceed' before continuing.`);
  }
  return tab;
}

async function flashTabIndicator(tabId, label) {
  try {
    await chrome.scripting.executeScript({
      target: { tabId },
      args: [label],
      func: (text) => {
        const id = "__faber_browser_indicator__";
        let el = document.getElementById(id);
        if (!el) {
          el = document.createElement("div");
          el.id = id;
          Object.assign(el.style, {
            position: "fixed",
            top: "12px",
            right: "12px",
            zIndex: "2147483647",
            background: "#111113",
            color: "#f4f4f5",
            border: "1px solid #22c55e",
            borderRadius: "999px",
            padding: "5px 11px",
            fontSize: "11px",
            fontFamily: "system-ui, sans-serif",
            boxShadow: "0 4px 18px rgba(0,0,0,0.4)",
            pointerEvents: "none",
            transition: "opacity 220ms ease",
          });
          document.documentElement.appendChild(el);
        }
        el.textContent = `Faber Browser · ${text}`;
        el.style.opacity = "1";
        clearTimeout(window.__faberIndicatorTimer);
        window.__faberIndicatorTimer = setTimeout(() => {
          if (el) el.style.opacity = "0";
        }, 1800);
      },
    });
  } catch {
    // ignore on pages that forbid script injection
  }
}

async function executeCommand(action, params, settings) {
  if (action === "list_tabs") {
    const tabs = await chrome.tabs.query({});
    return tabs.map((t) => ({
      id: t.id,
      windowId: t.windowId,
      active: t.active,
      title: t.title || "",
      url: t.url || "",
      blocked: isUrlBlocked(t.url, settings.blocklist),
    }));
  }

  if (action === "open_tab") {
    const url = String(params.url || "about:blank");
    if (url !== "about:blank" && isUrlBlocked(url, settings.blocklist)) {
      throw new Error(`Blocked URL for safety: ${url}`);
    }
    const tab = await chrome.tabs.create({ url, active: params.active !== false });
    return { id: tab.id, url: tab.url || url, title: tab.title || "" };
  }

  if (action === "close_tab") {
    const tab = await resolveTab(params.tabId, settings.blocklist, true);
    await chrome.tabs.remove(tab.id);
    return { closed: tab.id };
  }

  if (action === "focus_tab") {
    const tab = await resolveTab(params.tabId, settings.blocklist, true);
    await chrome.tabs.update(tab.id, { active: true });
    await chrome.windows.update(tab.windowId, { focused: true });
    return { focused: tab.id, url: tab.url };
  }

  if (action === "navigate") {
    const url = String(params.url || "");
    if (!/^https?:\/\//i.test(url)) throw new Error("Only http:// and https:// URLs are allowed.");
    if (isUrlBlocked(url, settings.blocklist)) throw new Error(`Blocked URL for safety: ${url}`);
    const tab = await resolveTab(params.tabId, settings.blocklist, true);
    await chrome.tabs.update(tab.id, { url });
    return { tabId: tab.id, url };
  }

  if (action === "go_back") {
    const tab = await resolveTab(params.tabId, settings.blocklist, true);
    await chrome.tabs.goBack(tab.id);
    return { tabId: tab.id };
  }

  if (action === "go_forward") {
    const tab = await resolveTab(params.tabId, settings.blocklist, true);
    await chrome.tabs.goForward(tab.id);
    return { tabId: tab.id };
  }

  if (action === "reload") {
    const tab = await resolveTab(params.tabId, settings.blocklist, true);
    await chrome.tabs.reload(tab.id, { bypassCache: Boolean(params.bypassCache) });
    return { tabId: tab.id };
  }

  if (action === "screenshot") {
    const tab = await resolveTab(params.tabId, settings.blocklist);
    await chrome.tabs.update(tab.id, { active: true });
    const dataUrl = await chrome.tabs.captureVisibleTab(tab.windowId, {
      format: params.format === "png" ? "png" : "jpeg",
      quality: params.format === "png" ? undefined : 75,
    });
    return { tabId: tab.id, url: tab.url, title: tab.title, dataUrl };
  }

  if (action === "get_page_snapshot") {
    const tab = await resolveTab(params.tabId, settings.blocklist);
    await flashTabIndicator(tab.id, "reading page");
    const maxItems = Math.min(200, Math.max(20, Number(params.maxElements) || 120));
    const maxText = Math.min(12000, Math.max(500, Number(params.maxTextChars) || 4000));
    const [{ result }] = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      args: [maxItems, maxText],
      func: (limit, textLimit) => {
        const isVisible = (el) => {
          const rect = el.getBoundingClientRect();
          const style = getComputedStyle(el);
          return rect.width > 0 && rect.height > 0 && style.visibility !== "hidden" && style.display !== "none";
        };
        const selector = "a, button, input, textarea, select, [role='button'], [role='link'], [contenteditable='true']";
        const nodes = Array.from(document.querySelectorAll(selector)).filter(isVisible).slice(0, limit);
        const elements = nodes.map((el, idx) => {
          const ref = `f${idx + 1}`;
          el.setAttribute("data-faber-ref", ref);
          const tag = el.tagName.toLowerCase();
          const text = (el.innerText || el.getAttribute("aria-label") || el.getAttribute("placeholder") || el.getAttribute("title") || "").trim().replace(/\s+/g, " ").slice(0, 120);
          return {
            ref,
            tag,
            type: el.getAttribute("type") || undefined,
            role: el.getAttribute("role") || undefined,
            text,
            href: tag === "a" ? el.getAttribute("href") || undefined : undefined,
            value: tag === "input" || tag === "textarea" || tag === "select" ? (el.getAttribute("type") === "password" ? "[hidden]" : String(el.value || "").slice(0, 80)) : undefined,
          };
        });
        const bodyText = (document.body?.innerText || "").replace(/\s+/g, " ").trim().slice(0, textLimit);
        return {
          title: document.title,
          url: location.href,
          interactiveCount: elements.length,
          elements,
          textExcerpt: bodyText,
        };
      },
    });
    return result;
  }

  if (action === "click") {
    const tab = await resolveTab(params.tabId, settings.blocklist);
    await flashTabIndicator(tab.id, "clicking");
    const targetRef = params.ref ? String(params.ref) : "";
    const targetSelector = params.selector ? String(params.selector) : "";
    const targetText = params.text ? String(params.text) : "";
    const [{ result }] = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      args: [targetRef, targetSelector, targetText],
      func: (ref, sel, txt) => {
        let el = null;
        if (ref) el = document.querySelector(`[data-faber-ref="${CSS.escape(ref)}"]`);
        if (!el && sel) el = document.querySelector(sel);
        if (!el && txt) {
          const lower = txt.toLowerCase();
          const candidates = Array.from(document.querySelectorAll("button, a, [role='button'], input[type='submit']"));
          el = candidates.find((c) => (c.innerText || c.value || c.getAttribute("aria-label") || "").toLowerCase().includes(lower));
        }
        if (!el) return { clicked: false, error: "Element not found." };
        el.scrollIntoView({ behavior: "instant", block: "center" });
        el.click();
        return { clicked: true, tag: el.tagName.toLowerCase(), text: (el.innerText || "").trim().slice(0, 80) };
      },
    });
    if (!result?.clicked) throw new Error(result?.error || "Click failed.");
    return result;
  }

  if (action === "type_text") {
    const tab = await resolveTab(params.tabId, settings.blocklist);
    await flashTabIndicator(tab.id, "typing");
    const [{ result }] = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      args: [params.ref || "", params.selector || "", String(params.text || ""), Boolean(params.clear !== false), Boolean(params.pressEnter)],
      func: (ref, sel, text, clear, pressEnter) => {
        let el = null;
        if (ref) el = document.querySelector(`[data-faber-ref="${CSS.escape(ref)}"]`);
        if (!el && sel) el = document.querySelector(sel);
        if (!el) el = document.activeElement;
        if (!el) return { typed: false, error: "No input element found." };
        if (el.getAttribute?.("type") === "password") {
          return { typed: false, error: "USER_ACTION_REQUIRED: Cannot type into password fields. Inform the user to enter their password/login directly in the browser first, then reply 'done' or 'proceed' so you can continue." };
        }
        el.scrollIntoView?.({ behavior: "instant", block: "center" });
        el.focus?.();
        if (el.isContentEditable) {
          if (clear) el.textContent = "";
          document.execCommand("insertText", false, text);
        } else if ("value" in el) {
          const proto = el.tagName === "TEXTAREA" ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
          const setter = Object.getOwnPropertyDescriptor(proto, "value")?.set;
          const next = clear ? text : String(el.value || "") + text;
          if (setter) setter.call(el, next);
          else el.value = next;
          el.dispatchEvent(new Event("input", { bubbles: true }));
          el.dispatchEvent(new Event("change", { bubbles: true }));
        } else {
          return { typed: false, error: "Target element is not editable." };
        }
        if (pressEnter) {
          el.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", code: "Enter", keyCode: 13, bubbles: true }));
          el.dispatchEvent(new KeyboardEvent("keyup", { key: "Enter", code: "Enter", keyCode: 13, bubbles: true }));
        }
        return { typed: true, length: text.length };
      },
    });
    if (!result?.typed) throw new Error(result?.error || "Typing failed.");
    return result;
  }

  if (action === "scroll") {
    const tab = await resolveTab(params.tabId, settings.blocklist);
    const dx = Number(params.dx) || 0;
    const dy = Number(params.dy) || 500;
    const [{ result }] = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      args: [dx, dy],
      func: (x, y) => {
        window.scrollBy({ left: x, top: y, behavior: "instant" });
        return { scrollX: window.scrollX, scrollY: window.scrollY };
      },
    });
    return result;
  }

  if (action === "press_key") {
    const tab = await resolveTab(params.tabId, settings.blocklist);
    const key = String(params.key || "Enter");
    const [{ result }] = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      args: [key],
      func: (k) => {
        const target = document.activeElement || document.body;
        target.dispatchEvent(new KeyboardEvent("keydown", { key: k, bubbles: true }));
        target.dispatchEvent(new KeyboardEvent("keyup", { key: k, bubbles: true }));
        return { pressed: k };
      },
    });
    return result;
  }

  if (action === "extract_text") {
    const tab = await resolveTab(params.tabId, settings.blocklist);
    const selector = params.selector ? String(params.selector) : "body";
    const maxChars = Math.min(20000, Math.max(200, Number(params.maxChars) || 8000));
    const [{ result }] = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      args: [selector, maxChars],
      func: (sel, limit) => {
        const el = document.querySelector(sel);
        if (!el) return { found: false, text: "" };
        return { found: true, text: (el.innerText || "").trim().slice(0, limit) };
      },
    });
    return result;
  }

  if (action === "eval_js") {
    if (settings.confirmRisky && params.confirmed !== true) {
      throw new Error("CONFIRM_REQUIRED: Arbitrary JS execution requires explicit user confirmation (pass confirmed: true after the user approves).");
    }
    const tab = await resolveTab(params.tabId, settings.blocklist);
    await flashTabIndicator(tab.id, "running script");
    const [{ result }] = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      world: "MAIN",
      args: [String(params.code || "")],
      func: (code) => {
        try {
          // eslint-disable-next-line no-eval
          const out = window.eval(code);
          return { ok: true, value: out === undefined ? null : JSON.parse(JSON.stringify(out)) };
        } catch (err) {
          return { ok: false, error: String(err?.message || err) };
        }
      },
    });
    if (!result?.ok) throw new Error(result?.error || "Script evaluation failed.");
    return result.value;
  }

  throw new Error(`Unknown action: ${action}`);
}

chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  (async () => {
    if (msg.type === "get_status") {
      const settings = await getSettings();
      sendResponse({ settings, connectionState, lastStatusMessage, lastAction });
      return;
    }
    if (msg.type === "save_settings") {
      await chrome.storage.local.set(msg.settings || {});
      await disconnect();
      const updated = await getSettings();
      if (updated.enabled && !updated.paused) connect();
      sendResponse({ settings: updated, connectionState, lastStatusMessage, lastAction });
      return;
    }
    if (msg.type === "regenerate_token") {
      const pairingToken = generateToken();
      await chrome.storage.local.set({ pairingToken });
      await disconnect();
      const updated = await getSettings();
      if (updated.enabled && !updated.paused) connect();
      sendResponse({ settings: updated, connectionState, lastStatusMessage, lastAction });
      return;
    }
    sendResponse({ ok: false });
  })();
  return true;
});

chrome.alarms.create("faber-browser-keepalive", { periodInMinutes: 0.5 });
chrome.alarms.onAlarm.addListener(async (alarm) => {
  if (alarm.name !== "faber-browser-keepalive") return;
  const settings = await getSettings();
  if (settings.enabled && !settings.paused && (!ws || ws.readyState === WebSocket.CLOSED)) {
    connect();
  }
});

chrome.runtime.onStartup.addListener(() => connect());
chrome.runtime.onInstalled.addListener(() => getSettings());
connect();
