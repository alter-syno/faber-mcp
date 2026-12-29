const DEFAULT_SETTINGS = {
  enabled: false,
  paused: false,
  mode: "local", // "local" | "relay"
  localPort: 43110,
  relayUrl: "https://fabermcp.vercel.app/api/browser",
  pairingToken: "",
  autoSplit: true,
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
let lastServerMessageAt = 0;
let heartbeatTimer = null;
let connectionState = "disconnected"; // disconnected | connecting | connected | error
let lastStatusMessage = "Disconnected";
let lastAction = "None yet";
let splitWindowId = null;
let splitOriginWindowId = null;
const lastCursorByTab = new Map();
// Zero-infobar mode: never attach chrome.debugger (eliminates Chrome's "started debugging [Cancel]" bar and viewport shift).
async function ensureDebuggerAttached() {
  throw new Error("DEBUGGER_DISABLED");
}
async function detachDebugger() {}
async function withDebugger() {
  throw new Error("DEBUGGER_DISABLED");
}

async function setEdgeGlow(tabId, active = true) {
  try {
    await chrome.scripting.executeScript({
      target: { tabId },
      args: [Boolean(active)],
      func: (on) => {
        const id = "__faber_edge_glow__";
        const styleId = "__faber_edge_glow_style__";
        if (!document.getElementById(styleId)) {
          const st = document.createElement("style");
          st.id = styleId;
          st.textContent = `@keyframes faberGlowPulse{0%,100%{box-shadow:inset 0 0 28px 4px rgba(225,29,72,0.28),inset 0 0 64px 2px rgba(253,164,175,0.16)}50%{box-shadow:inset 0 0 42px 8px rgba(225,29,72,0.4),inset 0 0 88px 4px rgba(253,164,175,0.22)}}`;
          document.head.appendChild(st);
        }
        let el = document.getElementById(id);
        if (!el) {
          el = document.createElement("div");
          el.id = id;
          Object.assign(el.style, {
            position: "fixed",
            inset: "0",
            zIndex: "2147483644",
            pointerEvents: "none",
            borderRadius: "4px",
            opacity: "0",
            transition: "opacity 280ms ease",
            animation: "faberGlowPulse 2.4s ease-in-out infinite",
          });
          document.documentElement.appendChild(el);
        }
        el.style.opacity = on ? "1" : "0";
        clearTimeout(window.__faberGlowTimer);
        if (on) {
          window.__faberGlowTimer = setTimeout(() => {
            const g = document.getElementById(id);
            if (g) g.style.opacity = "0";
          }, 4500);
        }
      },
    });
  } catch {
    // ignore on restricted pages
  }
}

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

async function resolveRelayWsUrl(settings) {
  const raw = (settings.relayUrl || DEFAULT_SETTINGS.relayUrl).trim().replace(/\/+$/, "");
  // If user configured a direct ws:// or wss:// URL, use it as-is
  if (/^wss?:\/\//i.test(raw)) {
    return raw;
  }
  // Accept either https://fabermcp.vercel.app/api/browser or base https://fabermcp.vercel.app
  const configEndpoint = /\/api\/browser(?:-relay)?$/i.test(raw)
    ? raw
    : `${raw}/api/browser`;
  const resp = await fetch(configEndpoint, { cache: "no-store" });
  const data = await resp.json().catch(() => ({}));
  if (!resp.ok || !data.wsUrl) {
    throw new Error(data.error || `Relay config endpoint failed (${resp.status}).`);
  }
  return String(data.wsUrl).trim();
}

async function getTargetWsUrl(settings) {
  const base =
    settings.mode === "relay"
      ? await resolveRelayWsUrl(settings)
      : `ws://127.0.0.1:${Number(settings.localPort) || 43110}/ws`;
async function detectBrowserName() {
  try {
    if (navigator.brave && typeof navigator.brave.isBrave === "function") {
      if (await navigator.brave.isBrave()) return "Brave";
    }
  } catch {
    // ignore
  }
  const brands = (navigator.userAgentData && Array.isArray(navigator.userAgentData.brands))
    ? navigator.userAgentData.brands.map((b) => String(b.brand || "").toLowerCase()).join(" ")
    : "";
  const ua = String(navigator.userAgent || "").toLowerCase();
  if (brands.includes("brave") || ua.includes("brave")) return "Brave";
  if (brands.includes("edge") || ua.includes("edg/")) return "Edge";
  if (brands.includes("opera") || ua.includes("opr/") || ua.includes("opera")) return "Opera";
  if (ua.includes("vivaldi")) return "Vivaldi";
  if (ua.includes("firefox")) return "Firefox";
  if (ua.includes("arc")) return "Arc";
  if (brands.includes("chrome") || ua.includes("chrome")) return "Chrome";
  if (ua.includes("safari")) return "Safari";
  return "Other";
}

  const sep = base.includes("?") ? "&" : "?";
  const browser = await detectBrowserName();
  return `${base}${sep}token=${encodeURIComponent(settings.pairingToken)}&role=extension&browser=${encodeURIComponent(browser)}`;
}

function normalizeUrl(raw) {
  let s = String(raw || "").trim();
  // Unwrap Markdown links like [https://claude.ai/new](https://claude.ai/new) or [Claude](https://claude.ai/new)
  const mdMatch = s.match(/\[[^\]]*\]\((https?:\/\/[^\s)]+)\)/i);
  if (mdMatch) return mdMatch[1].trim();
  // Unwrap angle brackets <https://...> or surrounding quotes
  s = s.replace(/^<(.+)>$/, "$1").replace(/^["'`]+|["'`]+$/g, "").trim();
  return s;
}

function isUrlBlocked(url, blocklist) {
  if (!url) return true;
  url = normalizeUrl(url);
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

async function clearVisualOverlays(tabId) {
  if (typeof tabId !== "number") return;
  try {
    await chrome.scripting.executeScript({
      target: { tabId },
      func: () => {
        clearTimeout(window.__faberCursorIdleTimer);
        clearTimeout(window.__faberCursorRemoveTimer);
        clearTimeout(window.__faberGlowTimer);
        const cur = document.getElementById("__faber_ai_cursor__");
        if (cur) {
          cur.style.opacity = "0";
          setTimeout(() => cur.remove(), 220);
        }
        const glow = document.getElementById("__faber_edge_glow__");
        if (glow) glow.style.opacity = "0";
      },
    });
  } catch {
    // ignore on restricted pages
  }
}

async function disconnect() {
  if (reconnectTimer) {
    clearTimeout(reconnectTimer);
    reconnectTimer = null;
  }
  try {
    const [active] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (active && typeof active.id === "number") {
      await clearVisualOverlays(active.id);
    }
  } catch {
    // ignore
  }
  lastCursorByTab.clear();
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

function stopHeartbeat() {
  if (heartbeatTimer) {
    clearInterval(heartbeatTimer);
    heartbeatTimer = null;
  }
}

function startHeartbeat() {
  stopHeartbeat();
  heartbeatTimer = setInterval(async () => {
    if (!ws || ws.readyState !== WebSocket.OPEN) return;
    if (lastServerMessageAt > 0 && Date.now() - lastServerMessageAt > 50_000) {
      const stale = ws;
      ws = null;
      try { stale.close(); } catch {}
      const s = await getSettings();
      if (s.enabled && !s.paused) connect();
      return;
    }
    try {
      ws.send(JSON.stringify({ type: "ping" }));
    } catch {
      const stale = ws;
      ws = null;
      try { stale.close(); } catch {}
      const s = await getSettings();
      if (s.enabled && !s.paused) connect();
    }
  }, 18_000);
}

async function safeSendReply(socket, payloadObj) {
  const encoded = JSON.stringify(payloadObj);
  if (socket && socket.readyState === WebSocket.OPEN) {
    try {
      socket.send(encoded);
      return true;
    } catch {
      // fall through to active socket / reconnect
    }
  }
  if (ws && ws !== socket && ws.readyState === WebSocket.OPEN) {
    try {
      ws.send(encoded);
      return true;
    } catch {
      // fall through to reconnect wait
    }
  }
  const s = await getSettings();
  if (!s.enabled || s.paused) return false;
  if (!ws || ws.readyState === WebSocket.CLOSED) connect();
  const deadline = Date.now() + 2500;
  while (Date.now() < deadline) {
    if (ws && ws.readyState === WebSocket.OPEN) {
      try {
        ws.send(encoded);
        return true;
      } catch {
        // keep trying until deadline
      }
    }
    await new Promise((r) => setTimeout(r, 120));
  }
  return false;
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

  let targetUrl;
  try {
    targetUrl = await getTargetWsUrl(settings);
  } catch (err) {
    await setState("error", String(err?.message || err));
    scheduleReconnect();
    return;
  }
  await setState("connecting", `Connecting (${settings.mode})...`);

  let socket;
  try {
    socket = new WebSocket(targetUrl);
    ws = socket;
  } catch (err) {
    await setState("error", String(err?.message || err));
    scheduleReconnect();
    return;
  }

  socket.onopen = async () => {
    if (ws !== socket) {
      try { socket.close(); } catch {}
      return;
    }
    reconnectAttempt = 0;
    lastServerMessageAt = Date.now();
    startHeartbeat();
    await setState("connected", `Connected (${settings.mode})`);
    try {
      const browser = await detectBrowserName();
      if (socket.readyState === WebSocket.OPEN) {
        socket.send(JSON.stringify({ type: "hello", role: "extension", version: "4.2.0", browser }));
      }
    } catch {
      // ignore
    }
  };

  socket.onmessage = async (event) => {
    if (ws !== socket) return;
    lastServerMessageAt = Date.now();
    let msg;
    try {
      msg = JSON.parse(String(event.data));
    } catch {
      return;
    }
    if (msg.type === "ping") {
      try {
        if (socket.readyState === WebSocket.OPEN) socket.send(JSON.stringify({ type: "pong" }));
      } catch {}
      return;
    }
    if (msg.type === "pong") {
      return;
    }
    if (!msg.id || !msg.action) return;

    const currentSettings = await getSettings();
    if (currentSettings.paused || !currentSettings.enabled) {
      await safeSendReply(socket, { id: msg.id, ok: false, error: "Faber Browser is paused by the user." });
      return;
    }

    lastAction = msg.action;
    try {
      const result = await executeCommand(msg.action, msg.params || {}, currentSettings);
      await safeSendReply(socket, { id: msg.id, ok: true, result });
    } catch (err) {
      await safeSendReply(socket, { id: msg.id, ok: false, error: String(err?.message || err) });
    }
  };

  socket.onclose = async () => {
    if (ws !== socket) return;
    ws = null;
    stopHeartbeat();
    const current = await getSettings();
    if (current.enabled && !current.paused) {
      await setState("disconnected", "Reconnecting...");
      scheduleReconnect();
    } else {
      await setState("disconnected", current.paused ? "Paused by user" : "Disconnected");
    }
  };

  socket.onerror = async () => {
    if (ws !== socket) return;
    await setState("error", `Connection error (${settings.mode})`);
  };
}

async function waitForTabComplete(tabId, timeoutMs = 6000) {
  try {
    const current = await chrome.tabs.get(tabId);
    if (current?.status === "complete") return current;
  } catch {
    return null;
  }
  return new Promise((resolve) => {
    let settled = false;
    const finish = (tab) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      chrome.tabs.onUpdated.removeListener(onUpdated);
      resolve(tab);
    };
    const onUpdated = (updatedId, changeInfo, tab) => {
      if (updatedId === tabId && changeInfo.status === "complete") {
        finish(tab);
      }
    };
    const timer = setTimeout(async () => {
      try {
        const latest = await chrome.tabs.get(tabId);
        finish(latest);
      } catch {
        finish(null);
      }
    }, Math.max(500, timeoutMs));
    chrome.tabs.onUpdated.addListener(onUpdated);
  });
}

function withTimeout(promise, ms, fallbackValue = null) {
  return Promise.race([
    promise,
    new Promise((resolve) => setTimeout(() => resolve(fallbackValue), ms)),
  ]);
}

async function isTabDomInteractive(tabId) {
  try {
    const res = await withTimeout(
      chrome.scripting.executeScript({
        target: { tabId },
        func: () => Boolean(document.body && (document.readyState === "interactive" || document.readyState === "complete") && document.body.children.length > 0),
      }),
      600,
      null,
    );
    return Boolean(res?.[0]?.result);
  } catch {
    return false;
  }
}

async function ensureTabReady(tab, { waitMs = 2500 } = {}) {
  if (!tab || typeof tab.id !== "number") return tab;
  if (tab.status !== "loading") return tab;

  // Heavy SPAs (Facebook, YouTube, Gmail) often keep tab.status === "loading"
  // while streaming background assets even though the DOM is already fully usable.
  // Never auto-reload a tab here; proceed immediately once the DOM is interactive.
  if (await isTabDomInteractive(tab.id)) {
    return tab;
  }

  const updated = await waitForTabComplete(tab.id, waitMs);
  return updated || tab;
}

async function resolveTab(tabId, blocklist, allowBlocked = false, waitIfLoading = !allowBlocked) {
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
  if (waitIfLoading && tab.status === "loading") {
    tab = await ensureTabReady(tab);
  }
  return tab;
}

async function flashTabIndicator(tabId, label) {
  await setEdgeGlow(tabId, true);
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
            background: "#141413",
            color: "#f3f2ee",
            border: "1px solid #403e39",
            borderRadius: "999px",
            padding: "5px 12px",
            fontSize: "11px",
            fontWeight: "500",
            fontFamily: "Inter, system-ui, sans-serif",
            boxShadow: "0 8px 24px rgba(0,0,0,0.45)",
            pointerEvents: "none",
            transition: "opacity 220ms ease",
          });
          document.documentElement.appendChild(el);
        }
        el.innerHTML = `<span style="display:inline-block;width:6px;height:6px;background:#e11d48;transform:rotate(45deg);margin-right:7px;vertical-align:middle"></span>Faber · ${text}`;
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

async function updateVisualCursor(tabId, x, y, options = {}) {
  try {
    await chrome.scripting.executeScript({
      target: { tabId },
      args: [x, y, Boolean(options.click), String(options.label || ""), Boolean(options.typing)],
      func: (px, py, isClick, label, isTyping) => {
        const id = "__faber_ai_cursor__";
        let el = document.getElementById(id);
        if (!el) {
          el = document.createElement("div");
          el.id = id;
          Object.assign(el.style, {
            position: "fixed",
            left: "0px",
            top: "0px",
            zIndex: "2147483647",
            pointerEvents: "none",
            willChange: "transform",
            transform: `translate3d(${px}px, ${py}px, 0)`,
            transition: "transform 130ms cubic-bezier(0.22, 1, 0.36, 1)",
          });
          el.innerHTML = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" style="filter:drop-shadow(0 3px 8px rgba(0,0,0,0.5))"><path d="M5 3l14 8.5-6.2 1.7L9.8 19 5 3z" fill="#e11d48" stroke="#f3f2ee" stroke-width="1.5" stroke-linejoin="round"/></svg><span id="__faber_ai_cursor_label__" style="margin-left:14px;margin-top:-12px;display:inline-block;background:#141413;color:#f3f2ee;border:1px solid #403e39;border-radius:999px;padding:2px 8px;font:500 10px Inter,system-ui,sans-serif;white-space:nowrap;opacity:0;box-shadow:0 4px 14px rgba(0,0,0,0.45);transition:opacity 120ms ease"></span>`;
          document.documentElement.appendChild(el);
        }
        // Subtle trail dot along path
        const prevX = Number(el.dataset.x || px);
        const prevY = Number(el.dataset.y || py);
        if (Math.hypot(px - prevX, py - prevY) > 18) {
          const trail = document.createElement("div");
          Object.assign(trail.style, {
            position: "fixed",
            left: `${(prevX + px) / 2 - 3}px`,
            top: `${(prevY + py) / 2 - 3}px`,
            width: "6px",
            height: "6px",
            borderRadius: "999px",
            background: "rgba(225,29,72,0.55)",
            pointerEvents: "none",
            zIndex: "2147483645",
            transition: "opacity 240ms ease, transform 240ms ease",
          });
          document.documentElement.appendChild(trail);
          requestAnimationFrame(() => {
            trail.style.opacity = "0";
            trail.style.transform = "scale(0.3)";
          });
          setTimeout(() => trail.remove(), 260);
        }
        el.dataset.x = String(px);
        el.dataset.y = String(py);
        el.style.transition = "transform 130ms cubic-bezier(0.22, 1, 0.36, 1), opacity 300ms ease";
        el.style.opacity = "1";
        el.style.transform = `translate3d(${px}px, ${py}px, 0)`;

        // Auto-hide and remove cursor once AI actions stop so it never lingers on the page
        clearTimeout(window.__faberCursorIdleTimer);
        clearTimeout(window.__faberCursorRemoveTimer);
        window.__faberCursorIdleTimer = setTimeout(() => {
          const cur = document.getElementById(id);
          if (!cur) return;
          cur.style.opacity = "0";
          const curLbl = document.getElementById("__faber_ai_cursor_label__");
          if (curLbl) curLbl.style.opacity = "0";
          window.__faberCursorRemoveTimer = setTimeout(() => {
            const stale = document.getElementById(id);
            if (stale && stale.style.opacity === "0") stale.remove();
          }, 340);
        }, 3200);

        const lbl = document.getElementById("__faber_ai_cursor_label__");
        if (lbl) {
          if (label) {
            lbl.textContent = label;
            lbl.style.opacity = "1";
            lbl.style.borderColor = isTyping ? "#fda4af" : "#e11d48";
          } else {
            lbl.style.opacity = "0";
          }
        }
        if (isClick || isTyping) {
          const ripple = document.createElement("div");
          Object.assign(ripple.style, {
            position: "fixed",
            left: `${px - 9}px`,
            top: `${py - 9}px`,
            width: "18px",
            height: "18px",
            borderRadius: "999px",
            border: `2px solid ${isTyping ? "#fda4af" : "#e11d48"}`,
            pointerEvents: "none",
            zIndex: "2147483646",
            transform: "scale(0.55)",
            opacity: "0.9",
            transition: "transform 280ms ease-out, opacity 280ms ease-out",
          });
          document.documentElement.appendChild(ripple);
          requestAnimationFrame(() => {
            ripple.style.transform = isTyping ? "scale(1.6)" : "scale(2.0)";
            ripple.style.opacity = "0";
          });
          setTimeout(() => ripple.remove(), 310);
        }
      },
    });
  } catch {
    // ignore on restricted pages
  }
}

async function moveCursorSmooth(tabId, toX, toY, label = "", typing = false) {
  const from = lastCursorByTab.get(tabId) || {
    x: Math.max(24, toX - 220),
    y: Math.max(24, toY - 120),
  };
  const dist = Math.hypot(toX - from.x, toY - from.y);
  const durationMs = Math.min(240, Math.max(90, Math.round(dist * 0.25)));
  const midX = (from.x + toX) / 2;
  const midY = (from.y + toY) / 2;
  const arcOffset = Math.min(48, dist * 0.14) * (toX >= from.x ? -1 : 1);
  const ctrlX = midX + arcOffset * 0.4;
  const ctrlY = midY + arcOffset;

  try {
    await withTimeout(
      chrome.scripting.executeScript({
        target: { tabId },
        args: [from.x, from.y, ctrlX, ctrlY, toX, toY, durationMs, String(label || ""), Boolean(typing)],
        func: (fx, fy, cx, cy, tx, ty, dur, lblText, isTyping) => {
          return new Promise((resolve) => {
            const id = "__faber_ai_cursor__";
            let el = document.getElementById(id);
            if (!el) {
              el = document.createElement("div");
              el.id = id;
              Object.assign(el.style, {
                position: "fixed",
                left: "0px",
                top: "0px",
                zIndex: "2147483647",
                pointerEvents: "none",
                willChange: "transform",
                transform: `translate3d(${fx}px, ${fy}px, 0)`,
              });
              el.innerHTML = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" style="filter:drop-shadow(0 3px 8px rgba(0,0,0,0.5))"><path d="M5 3l14 8.5-6.2 1.7L9.8 19 5 3z" fill="#e11d48" stroke="#f3f2ee" stroke-width="1.5" stroke-linejoin="round"/></svg><span id="__faber_ai_cursor_label__" style="margin-left:14px;margin-top:-12px;display:inline-block;background:#141413;color:#f3f2ee;border:1px solid #403e39;border-radius:999px;padding:2px 8px;font:500 10px Inter,system-ui,sans-serif;white-space:nowrap;opacity:0;box-shadow:0 4px 14px rgba(0,0,0,0.45);transition:opacity 120ms ease"></span>`;
              document.documentElement.appendChild(el);
            }
            el.style.transition = "opacity 200ms ease";
            el.style.opacity = "1";
            const start = performance.now();
            const step = (now) => {
              const rawT = Math.min(1, (now - start) / Math.max(1, dur));
              const t = rawT < 0.5 ? 4 * rawT * rawT * rawT : 1 - Math.pow(-2 * rawT + 2, 3) / 2;
              const inv = 1 - t;
              const x = Math.round(inv * inv * fx + 2 * inv * t * cx + t * t * tx);
              const y = Math.round(inv * inv * fy + 2 * inv * t * cy + t * t * ty);
              el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
              el.dataset.x = String(x);
              el.dataset.y = String(y);
              if (rawT < 1) {
                requestAnimationFrame(step);
              } else {
                const lbl = document.getElementById("__faber_ai_cursor_label__");
                if (lbl) {
                  if (lblText) {
                    lbl.textContent = lblText;
                    lbl.style.opacity = "1";
                    lbl.style.borderColor = isTyping ? "#fda4af" : "#e11d48";
                  } else {
                    lbl.style.opacity = "0";
                  }
                }
                clearTimeout(window.__faberCursorIdleTimer);
                clearTimeout(window.__faberCursorRemoveTimer);
                window.__faberCursorIdleTimer = setTimeout(() => {
                  const cur = document.getElementById(id);
                  if (!cur) return;
                  cur.style.opacity = "0";
                  const curLbl = document.getElementById("__faber_ai_cursor_label__");
                  if (curLbl) curLbl.style.opacity = "0";
                  window.__faberCursorRemoveTimer = setTimeout(() => {
                    const stale = document.getElementById(id);
                    if (stale && stale.style.opacity === "0") stale.remove();
                  }, 340);
                }, 3200);
                resolve(true);
              }
            };
            requestAnimationFrame(step);
          });
        },
      }),
      600,
      null,
    );
  } catch {
    // ignore on restricted pages
  }
  lastCursorByTab.set(tabId, { x: toX, y: toY });
}

const KEY_DEFS = {
  enter: { key: "Enter", code: "Enter", vk: 13 },
  return: { key: "Enter", code: "Enter", vk: 13 },
  tab: { key: "Tab", code: "Tab", vk: 9 },
  escape: { key: "Escape", code: "Escape", vk: 27 },
  esc: { key: "Escape", code: "Escape", vk: 27 },
  backspace: { key: "Backspace", code: "Backspace", vk: 8 },
  delete: { key: "Delete", code: "Delete", vk: 46 },
  del: { key: "Delete", code: "Delete", vk: 46 },
  space: { key: " ", code: "Space", vk: 32 },
  arrowup: { key: "ArrowUp", code: "ArrowUp", vk: 38 },
  up: { key: "ArrowUp", code: "ArrowUp", vk: 38 },
  arrowdown: { key: "ArrowDown", code: "ArrowDown", vk: 40 },
  down: { key: "ArrowDown", code: "ArrowDown", vk: 40 },
  arrowleft: { key: "ArrowLeft", code: "ArrowLeft", vk: 37 },
  left: { key: "ArrowLeft", code: "ArrowLeft", vk: 37 },
  arrowright: { key: "ArrowRight", code: "ArrowRight", vk: 39 },
  right: { key: "ArrowRight", code: "ArrowRight", vk: 39 },
  home: { key: "Home", code: "Home", vk: 36 },
  end: { key: "End", code: "End", vk: 35 },
  pageup: { key: "PageUp", code: "PageUp", vk: 33 },
  pagedown: { key: "PageDown", code: "PageDown", vk: 34 },
};

function parseShortcut(raw) {
  const parts = String(raw || "Enter").split("+").map((p) => p.trim()).filter(Boolean);
  let modifiers = 0;
  let mainPart = parts[parts.length - 1] || "Enter";
  for (let i = 0; i < parts.length - 1; i++) {
    const mod = parts[i].toLowerCase();
    if (mod === "alt" || mod === "option") modifiers |= 1;
    else if (mod === "ctrl" || mod === "control") modifiers |= 2;
    else if (mod === "meta" || mod === "cmd" || mod === "command" || mod === "win") modifiers |= 4;
    else if (mod === "shift") modifiers |= 8;
  }
  const lower = mainPart.toLowerCase();
  if (KEY_DEFS[lower]) return { ...KEY_DEFS[lower], modifiers, label: parts.join(" + ") };
  if (/^[a-z]$/i.test(mainPart)) {
    const upper = mainPart.toUpperCase();
    return {
      key: modifiers & 8 ? upper : lower,
      code: `Key${upper}`,
      vk: upper.charCodeAt(0),
      modifiers,
      label: parts.join(" + "),
    };
  }
  if (/^[0-9]$/.test(mainPart)) {
    return { key: mainPart, code: `Digit${mainPart}`, vk: mainPart.charCodeAt(0), modifiers, label: parts.join(" + ") };
  }
  return { key: mainPart, code: mainPart, vk: 0, modifiers, label: parts.join(" + ") };
}

async function showKeyBadge(tabId, text) {
  const pos = lastCursorByTab.get(tabId) || { x: 40, y: 40 };
  await updateVisualCursor(tabId, pos.x, pos.y, { label: `⌨ ${text}`, typing: true });
}

async function dispatchShortcut(tabId, rawShortcut) {
  const def = parseShortcut(rawShortcut);
  await showKeyBadge(tabId, def.label);
  await withDebugger(tabId, async (target) => {
    await chrome.debugger.sendCommand(target, "Input.dispatchKeyEvent", {
      type: "keyDown",
      key: def.key,
      code: def.code,
      windowsVirtualKeyCode: def.vk,
      nativeVirtualKeyCode: def.vk,
      modifiers: def.modifiers,
    });
    await chrome.debugger.sendCommand(target, "Input.dispatchKeyEvent", {
      type: "keyUp",
      key: def.key,
      code: def.code,
      windowsVirtualKeyCode: def.vk,
      nativeVirtualKeyCode: def.vk,
      modifiers: def.modifiers,
    });
  });
  return { pressed: def.label, modifiers: def.modifiers, mode: "cdp_keyboard" };
}

async function trustedClickAt(tabId, x, y, label = "") {
  await moveCursorSmooth(tabId, x, y, label);
  await updateVisualCursor(tabId, x, y, { click: true, label });
  await withDebugger(tabId, async (target) => {
    await chrome.debugger.sendCommand(target, "Input.dispatchMouseEvent", {
      type: "mouseMoved",
      x,
      y,
    });
    await chrome.debugger.sendCommand(target, "Input.dispatchMouseEvent", {
      type: "mousePressed",
      x,
      y,
      button: "left",
      clickCount: 1,
    });
    await chrome.debugger.sendCommand(target, "Input.dispatchMouseEvent", {
      type: "mouseReleased",
      x,
      y,
      button: "left",
      clickCount: 1,
    });
  });
}

async function trustedHoverAt(tabId, x, y, label = "") {
  await moveCursorSmooth(tabId, x, y, label);
  await withDebugger(tabId, async (target) => {
    await chrome.debugger.sendCommand(target, "Input.dispatchMouseEvent", {
      type: "mouseMoved",
      x,
      y,
    });
  });
}

async function arrangeSplitScreen(targetTabId, enabled = true) {
  if (!enabled) {
    if (splitWindowId !== null && splitOriginWindowId !== null) {
      try {
        const tabs = await chrome.tabs.query({ windowId: splitWindowId });
        for (const t of tabs) {
          if (typeof t.id === "number") {
            await chrome.tabs.move(t.id, { windowId: splitOriginWindowId, index: -1 });
          }
        }
        splitWindowId = null;
        return { split: false, mergedIntoWindowId: splitOriginWindowId };
      } catch {
        splitWindowId = null;
      }
    }
    return { split: false };
  }

  const targetTab = await chrome.tabs.get(targetTabId);
  const allWindows = await chrome.windows.getAll({ populate: false });
  const originWin = await chrome.windows.get(targetTab.windowId);
  const screenLeft = typeof originWin.left === "number" ? originWin.left : 0;
  const screenTop = typeof originWin.top === "number" ? originWin.top : 0;
  const totalWidth = Math.max(960, originWin.width || 1280);
  const totalHeight = Math.max(600, originWin.height || 800);
  const halfWidth = Math.floor(totalWidth / 2);

  // If already in a separate split window, just ensure positioning
  if (splitWindowId && allWindows.some((w) => w.id === splitWindowId)) {
    if (targetTab.windowId !== splitWindowId) {
      await chrome.tabs.move(targetTab.id, { windowId: splitWindowId, index: -1 });
    }
    await chrome.windows.update(splitWindowId, { focused: true });
    await chrome.tabs.update(targetTab.id, { active: true });
    return { split: true, windowId: splitWindowId, tabId: targetTab.id };
  }

  // Only split if the target tab shares a window with another tab (e.g. AI chat + target site)
  const siblingTabs = await chrome.tabs.query({ windowId: targetTab.windowId });
  if (siblingTabs.length <= 1) {
    return { split: false, reason: "Single tab window — no need to split." };
  }

  splitOriginWindowId = targetTab.windowId;
  await chrome.windows.update(splitOriginWindowId, {
    state: "normal",
    left: screenLeft,
    top: screenTop,
    width: halfWidth,
    height: totalHeight,
  });

  const newWin = await chrome.windows.create({
    tabId: targetTab.id,
    type: "normal",
    focused: true,
    left: screenLeft + halfWidth,
    top: screenTop,
    width: totalWidth - halfWidth,
    height: totalHeight,
  });
  splitWindowId = newWin.id;
  return { split: true, aiWindowId: splitOriginWindowId, siteWindowId: splitWindowId, tabId: targetTab.id };
}

async function executeCommand(action, params, settings) {
  if (action === "batch") {
    const steps = Array.isArray(params.steps) ? params.steps.slice(0, 25) : [];
    const results = [];
    for (let i = 0; i < steps.length; i++) {
      const step = steps[i] || {};
      const stepAction = String(step.action || "");
      if (!stepAction || stepAction === "batch") continue;
      if (step.delayMs > 0) {
        await new Promise((r) => setTimeout(r, Math.min(3000, Number(step.delayMs))));
      }
      try {
        const res = await executeCommand(stepAction, step.params || step, settings);
        results.push({ index: i, action: stepAction, ok: true, result: res });
      } catch (err) {
        results.push({ index: i, action: stepAction, ok: false, error: String(err?.message || err) });
        if (params.stopOnError !== false) break;
      }
    }
    return { completed: results.length, total: steps.length, results };
  }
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
    const rawUrl = String(params.url || "about:blank");
    const url = rawUrl === "about:blank" ? "about:blank" : normalizeUrl(rawUrl);
    if (url !== "about:blank" && isUrlBlocked(url, settings.blocklist)) {
      throw new Error(`USER_ACTION_REQUIRED: This page is blocked for your safety (${url}).`);
    }
    const tab = await chrome.tabs.create({ url, active: params.active !== false });
    let splitResult = { split: false };
    if (settings.autoSplit !== false && url !== "about:blank" && typeof tab.id === "number") {
      try {
        splitResult = await withTimeout(
          arrangeSplitScreen(tab.id, true),
          1500,
          { split: "pending", note: "Split screen is still arranging in the background." },
        );
      } catch {
        splitResult = { split: false };
      }
    }
    return {
      id: tab.id,
      url: tab.url || url,
      title: tab.title || "",
      split: splitResult?.split ?? false,
    };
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
    const url = normalizeUrl(params.url);
    if (!/^https?:\/\//i.test(url)) throw new Error("Only http:// and https:// URLs are allowed.");
    if (isUrlBlocked(url, settings.blocklist)) throw new Error(`Blocked URL for safety: ${url}`);
    const tab = await resolveTab(params.tabId, settings.blocklist, true);
    await chrome.tabs.update(tab.id, { url });
    await waitForTabComplete(tab.id, 6000);
    return { tabId: tab.id, url };
  }

  if (action === "clear_cursor" || action === "hide_cursor") {
    const tab = await resolveTab(params.tabId, settings.blocklist, true);
    await clearVisualOverlays(tab.id);
    lastCursorByTab.delete(tab.id);
    return { cleared: true, tabId: tab.id };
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
    await waitForTabComplete(tab.id, 7000);
    return { tabId: tab.id, status: "complete" };
  }

  if (action === "screenshot") {
    const tab = await resolveTab(params.tabId, settings.blocklist);
    await chrome.tabs.update(tab.id, { active: true });
    // Let Chrome finish painting after tab switch & temporarily hide AI overlays for a clean capture
    try {
      await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: () => {
          const cur = document.getElementById("__faber_ai_cursor__");
          const glow = document.getElementById("__faber_edge_glow__");
          if (cur) cur.dataset.prevOpacity = cur.style.opacity || "1";
          if (cur) cur.style.opacity = "0";
          if (glow) glow.dataset.prevOpacity = glow.style.opacity || "0";
          if (glow) glow.style.opacity = "0";
        },
      });
    } catch {
      // ignore on restricted pages
    }
    await new Promise((r) => setTimeout(r, 120));
    const fmt = params.format === "png" || params.download ? "png" : "jpeg";
    const quality = fmt === "png" ? undefined : Math.min(100, Math.max(40, Number(params.quality) || 80));
    const dataUrl = await chrome.tabs.captureVisibleTab(tab.windowId, {
      format: fmt,
      quality,
    });
    try {
      await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: () => {
          const cur = document.getElementById("__faber_ai_cursor__");
          const glow = document.getElementById("__faber_edge_glow__");
          if (cur && cur.dataset.prevOpacity != null) {
            cur.style.opacity = cur.dataset.prevOpacity;
            delete cur.dataset.prevOpacity;
          }
          if (glow && glow.dataset.prevOpacity != null) {
            glow.style.opacity = glow.dataset.prevOpacity;
            delete glow.dataset.prevOpacity;
          }
        },
      });
    } catch {
      // ignore
    }

    let downloaded = false;
    let savedFilename = null;
    if (params.download && dataUrl) {
      const slug = String(tab.title || "page")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 40) || "page";
      const ext = fmt === "png" ? "png" : "jpg";
      savedFilename = String(params.filename || `faber-screenshot-${slug}-${Date.now()}.${ext}`)
        .replace(/[<>:"/\\|?*]+/g, "-");
      try {
        await chrome.downloads.download({
          url: dataUrl,
          filename: savedFilename,
          saveAs: false,
        });
        downloaded = true;
      } catch {
        // leave downloaded = false; still return image to AI
      }
    }
    return {
      tabId: tab.id,
      url: tab.url,
      title: tab.title,
      format: fmt,
      downloaded,
      filename: savedFilename,
      dataUrl,
    };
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
        // Always clear previous snapshot refs so document.querySelector can NEVER match a stale element
        document.querySelectorAll("[data-faber-ref]").forEach((n) => n.removeAttribute("data-faber-ref"));
        window.__faberRefGen = (window.__faberRefGen || 0) + 1;
        const gen = window.__faberRefGen;
        const selector = "a, button, input, textarea, select, [role='button'], [role='link'], [role='textbox'], [contenteditable='true']";
        const seen = new Set();
        const collected = [];
        const addEl = (n) => {
          if (collected.length >= limit || seen.has(n) || !isVisible(n)) return;
          seen.add(n);
          collected.push(n);
        };
        // Prioritize open dialogs/compose modals FIRST so Gmail To/Subject/Body/Send are never truncated
        for (const dlg of Array.from(document.querySelectorAll("[role='dialog'], dialog, .nH.Hd"))) {
          for (const n of Array.from(dlg.querySelectorAll(selector))) addEl(n);
        }
        // Then editable inputs anywhere
        for (const n of Array.from(document.querySelectorAll("input, textarea, select, [role='textbox'], [contenteditable='true']"))) addEl(n);
        // Then remaining visible controls
        for (const n of Array.from(document.querySelectorAll(selector))) addEl(n);
        const nodes = collected;
        const elements = nodes.map((el, idx) => {
          const ref = `g${gen}f${idx + 1}`;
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
    // Do NOT steal window focus when triggered from the extension popup (focusing closes Chrome popups!)
    if (!params.fromPopup) {
      await chrome.windows.update(tab.windowId, { focused: true }).catch(() => {});
    }
    await chrome.tabs.update(tab.id, { active: true }).catch(() => {});
    await flashTabIndicator(tab.id, "clicking");
    const targetRef = params.ref ? String(params.ref) : "";
    const targetSelector = params.selector ? String(params.selector) : "";
    const targetText = params.text ? String(params.text) : "";
    const [{ result: info }] = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      args: [targetRef, targetSelector, targetText],
      func: (ref, sel, txt) => {
        let el = null;
        if (ref) el = document.querySelector(`[data-faber-ref="${CSS.escape(ref)}"]`);
        if (!el && sel) el = document.querySelector(sel);
        if (!el && txt) {
          const lower = txt.trim().toLowerCase();
          const candidates = Array.from(document.querySelectorAll("button, a, [role='button'], [role='menuitem'], [role='option'], [role='radio'], [role='tab'], input[type='submit'], [aria-label]"));
          const labelOf = (c) => (c.getAttribute("aria-label") || c.innerText || c.value || "").trim().toLowerCase();
          const visible = (c) => {
            const r = c.getBoundingClientRect();
            return r.width > 2 && r.height > 2;
          };
          el =
            candidates.find((c) => visible(c) && labelOf(c) === lower) ||
            candidates.find((c) => visible(c) && labelOf(c).includes(lower)) ||
            candidates.find((c) => labelOf(c).includes(lower));
        }
        if (!el) return { found: false, error: "Element not found." };
        let node = el;
        let rect = el.getBoundingClientRect();
        while ((rect.width < 4 || rect.height < 4) && node.parentElement && node.parentElement !== document.body) {
          node = node.parentElement;
          rect = node.getBoundingClientRect();
        }
        const inViewport = rect.top >= 0 && rect.left >= 0 && rect.bottom <= window.innerHeight && rect.right <= window.innerWidth;
        if (!inViewport) {
          el.scrollIntoView({ behavior: "instant", block: "center" });
          rect = node.getBoundingClientRect();
        }
        return {
          found: true,
          tag: el.tagName.toLowerCase(),
          text: (el.getAttribute("aria-label") || el.innerText || "").trim().slice(0, 80),
          x: Math.round(rect.left + rect.width / 2),
          y: Math.round(rect.top + rect.height / 2),
        };
      },
    });
    if (!info?.found) throw new Error(info?.error || "Click failed.");
    if (info.x > 2 || info.y > 2) {
      await moveCursorSmooth(tab.id, info.x, info.y, info.text.slice(0, 24) || "click", false);
      await updateVisualCursor(tab.id, info.x, info.y, { click: true, label: info.text.slice(0, 24) || "click" });
    }
    // Always dispatch directly on the exact target element (zero infobar, never misses by even 1px)
    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      args: [targetRef, targetSelector, targetText],
      func: (ref, sel, txt) => {
        let el = null;
        if (ref) el = document.querySelector(`[data-faber-ref="${CSS.escape(ref)}"]`);
        if (!el && sel) el = document.querySelector(sel);
        if (!el && txt) {
          const lower = txt.trim().toLowerCase();
          const candidates = Array.from(document.querySelectorAll("button, a, [role='button'], [role='menuitem'], [role='option'], [role='radio'], [role='tab'], input[type='submit'], [aria-label]"));
          const labelOf = (c) => (c.getAttribute("aria-label") || c.innerText || c.value || "").trim().toLowerCase();
          const visible = (c) => {
            const r = c.getBoundingClientRect();
            return r.width > 2 && r.height > 2;
          };
          el =
            candidates.find((c) => visible(c) && labelOf(c) === lower) ||
            candidates.find((c) => visible(c) && labelOf(c).includes(lower)) ||
            candidates.find((c) => labelOf(c).includes(lower));
        }
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const cx = Math.round(rect.left + rect.width / 2);
        const cy = Math.round(rect.top + rect.height / 2);
        const hit = document.elementFromPoint(cx, cy);
        const target = hit && el.contains(hit) ? hit : el;
        const baseOpts = {
          bubbles: true,
          cancelable: true,
          composed: true,
          view: window,
          clientX: cx,
          clientY: cy,
          screenX: Math.round(window.screenX + cx),
          screenY: Math.round(window.screenY + cy),
          button: 0,
        };
        const ptrBase = { ...baseOpts, pointerId: 1, pointerType: "mouse", isPrimary: true };
        target.dispatchEvent(new PointerEvent("pointerover", ptrBase));
        target.dispatchEvent(new MouseEvent("mouseover", baseOpts));
        target.dispatchEvent(new PointerEvent("pointerenter", { ...ptrBase, bubbles: false }));
        target.dispatchEvent(new MouseEvent("mouseenter", { ...baseOpts, bubbles: false }));
        target.dispatchEvent(new PointerEvent("pointermove", ptrBase));
        target.dispatchEvent(new MouseEvent("mousemove", baseOpts));
        target.dispatchEvent(new PointerEvent("pointerdown", { ...ptrBase, buttons: 1 }));
        target.dispatchEvent(new MouseEvent("mousedown", { ...baseOpts, buttons: 1, detail: 1 }));
        el.focus?.();
        target.dispatchEvent(new PointerEvent("pointerup", { ...ptrBase, buttons: 0 }));
        target.dispatchEvent(new MouseEvent("mouseup", { ...baseOpts, buttons: 0, detail: 1 }));
        target.dispatchEvent(new MouseEvent("click", { ...baseOpts, buttons: 0, detail: 1 }));
        if (target !== el && typeof el.click === "function") {
          el.click();
        }
      },
    });
    return { clicked: true, mode: "exact_element", tag: info.tag, text: info.text, x: info.x, y: info.y };
  }

  if (action === "move_mouse" || action === "hover") {
    const tab = await resolveTab(params.tabId, settings.blocklist);
    let x = typeof params.x === "number" ? Math.round(params.x) : null;
    let y = typeof params.y === "number" ? Math.round(params.y) : null;
    let label = "";

    if (x === null || y === null) {
      const targetRef = params.ref ? String(params.ref) : "";
      const targetSelector = params.selector ? String(params.selector) : "";
      const targetText = params.text ? String(params.text) : "";
      const [{ result: info }] = await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        args: [targetRef, targetSelector, targetText],
        func: (ref, sel, txt) => {
          let el = null;
          if (ref) el = document.querySelector(`[data-faber-ref="${CSS.escape(ref)}"]`);
          if (!el && sel) el = document.querySelector(sel);
          if (!el && txt) {
            const lower = txt.toLowerCase();
            const candidates = Array.from(document.querySelectorAll("button, a, [role='button'], [role='menuitem'], li, span"));
            el = candidates.find((c) => (c.innerText || c.getAttribute("aria-label") || "").toLowerCase().includes(lower));
          }
          if (!el) return { found: false, error: "Target element not found for cursor move." };
          let rect = el.getBoundingClientRect();
          const inViewport = rect.top >= 0 && rect.left >= 0 && rect.bottom <= window.innerHeight && rect.right <= window.innerWidth;
          if (!inViewport) {
            el.scrollIntoView({ behavior: "instant", block: "center" });
            rect = el.getBoundingClientRect();
          }
          return {
            found: true,
            x: Math.round(rect.left + rect.width / 2),
            y: Math.round(rect.top + rect.height / 2),
            label: (el.innerText || el.getAttribute("aria-label") || "").trim().slice(0, 24),
          };
        },
      });
      if (!info?.found) throw new Error(info?.error || "Cursor target not found.");
      x = info.x;
      y = info.y;
      label = info.label || action;
    }

    await flashTabIndicator(tab.id, action === "hover" ? "hovering" : "moving cursor");
    await moveCursorSmooth(tab.id, x, y, label || "cursor", false);
    // Dispatch real DOM hover/move events directly on the element at (x, y) — zero debug bar needed
    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      args: [x, y],
      func: (px, py) => {
        const el = document.elementFromPoint(px, py);
        if (!el) return;
        const opts = { bubbles: true, cancelable: true, view: window, clientX: px, clientY: py };
        el.dispatchEvent(new PointerEvent("pointerover", opts));
        el.dispatchEvent(new PointerEvent("pointerenter", { ...opts, bubbles: false }));
        el.dispatchEvent(new MouseEvent("mouseover", opts));
        el.dispatchEvent(new MouseEvent("mouseenter", { ...opts, bubbles: false }));
        el.dispatchEvent(new MouseEvent("mousemove", opts));
      },
    });
    return { moved: true, mode: "bezier_dom_hover", x, y, label };
  }

  if (action === "copy_to_clipboard") {
    const tab = await resolveTab(params.tabId, settings.blocklist);
    await flashTabIndicator(tab.id, "copying");
    const [{ result }] = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      args: [params.text !== undefined ? String(params.text) : null, params.selector || "", params.ref || ""],
      func: async (explicitText, sel, ref) => {
        let value = explicitText;
        if (value === null) {
          let el = null;
          if (ref) el = document.querySelector(`[data-faber-ref="${CSS.escape(ref)}"]`);
          if (!el && sel) el = document.querySelector(sel);
          value = el ? (el.value ?? el.innerText ?? "").trim() : String(window.getSelection?.() || "");
        }
        try {
          await navigator.clipboard.writeText(value);
          return { copied: true, method: "clipboard_api", length: value.length, preview: value.slice(0, 120) };
        } catch {
          const ta = document.createElement("textarea");
          ta.value = value;
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          const ok = document.execCommand("copy");
          ta.remove();
          return { copied: ok, method: "exec_command", length: value.length, preview: value.slice(0, 120) };
        }
      },
    });
    if (!result?.copied) throw new Error("Failed to copy to clipboard.");
    return result;
  }

  if (action === "paste_from_clipboard") {
    const tab = await resolveTab(params.tabId, settings.blocklist);
    await flashTabIndicator(tab.id, "pasting");
    const [{ result }] = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      args: [params.ref || "", params.selector || "", Boolean(params.pressEnter)],
      func: async (ref, sel, pressEnter) => {
        let text = "";
        try {
          text = await navigator.clipboard.readText();
        } catch (err) {
          return { pasted: false, error: `Clipboard read blocked: ${err?.message || err}` };
        }
        let el = null;
        if (ref) el = document.querySelector(`[data-faber-ref="${CSS.escape(ref)}"]`);
        if (!el && sel) el = document.querySelector(sel);
        // Never silently fall back to activeElement if ref/selector was explicitly supplied (prevents typing Body into Recipients!)
        if (!el && (ref || sel)) {
          return { found: false, error: `STALE_TARGET: Element not found for ${ref ? `ref="${ref}"` : `selector="${sel}"`}. Call get_page_snapshot again to get fresh [ref] IDs before typing.` };
        }
        if (!el) el = document.activeElement;
        if (!el) return { pasted: false, error: "No target element to paste into." };
        if (el.getAttribute?.("type") === "password") {
          return { pasted: false, error: "USER_ACTION_REQUIRED: Cannot paste into password fields. Ask the user to paste directly." };
        }
        el.focus?.();
        let insertMethod = "input_value";
        const normalized = String(text || "").replace(/\r\n?/g, "\n");
        if (el.isContentEditable) {
          if (normalized.includes("\n")) {
            let pasteWorked = false;
            try {
              const dt = new DataTransfer();
              dt.setData("text/plain", normalized);
              const pasteEv = new ClipboardEvent("paste", {
                bubbles: true,
                cancelable: true,
                clipboardData: dt,
              });
              const beforePaste = String(el.innerText || "");
              const notCanceled = el.dispatchEvent(pasteEv);
              await new Promise((r) => setTimeout(r, 90));
              const afterPaste = String(el.innerText || "").replace(/\r\n?/g, "\n");
              const firstLine = normalized.split("\n").find((l) => l.trim().length > 0) || "";
              if ((!notCanceled || afterPaste !== beforePaste) && (!firstLine || afterPaste.includes(firstLine.trim().slice(0, 24)))) {
                pasteWorked = true;
                insertMethod = "synthetic_paste";
              }
            } catch {
              pasteWorked = false;
            }
            if (!pasteWorked) {
              insertMethod = "line_by_line";
              const lines = normalized.split("\n");
              for (let i = 0; i < lines.length; i++) {
                const line = lines[i];
                if (line.length > 0) document.execCommand("insertText", false, line);
                if (i < lines.length - 1) {
                  const beforeBr = String(el.innerText || "");
                  const okPara = document.execCommand("insertParagraph", false);
                  if (!okPara || String(el.innerText || "") === beforeBr) {
                    const okBr = document.execCommand("insertLineBreak", false);
                    if (!okBr || String(el.innerText || "") === beforeBr) {
                      el.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", code: "Enter", keyCode: 13, which: 13, bubbles: true, cancelable: true }));
                      el.dispatchEvent(new KeyboardEvent("keyup", { key: "Enter", code: "Enter", keyCode: 13, which: 13, bubbles: true }));
                    }
                  }
                }
              }
            }
          } else {
            insertMethod = "exec_insert_text";
            document.execCommand("insertText", false, normalized);
          }
        } else if ("value" in el) {
          const proto = el.tagName === "TEXTAREA" ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
          const setter = Object.getOwnPropertyDescriptor(proto, "value")?.set;
          if (setter) setter.call(el, normalized);
          else el.value = normalized;
          el.dispatchEvent(new Event("input", { bubbles: true }));
          el.dispatchEvent(new Event("change", { bubbles: true }));
        }
        if (pressEnter) {
          el.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", code: "Enter", keyCode: 13, bubbles: true }));
          el.dispatchEvent(new KeyboardEvent("keyup", { key: "Enter", code: "Enter", keyCode: 13, bubbles: true }));
        }
        await new Promise((r) => setTimeout(r, 60));
        const actualText = String(el.isContentEditable ? (el.innerText || "") : (el.value || "")).replace(/\r\n?/g, "\n");
        const expectedNewlines = (normalized.match(/\n/g) || []).length;
        const actualNewlines = (actualText.match(/\n/g) || []).length;
        const expectedNonEmptyLines = normalized.split("\n").filter((l) => l.trim().length > 0).length;
        const actualNonEmptyLines = actualText.split("\n").filter((l) => l.trim().length > 0).length;
        const formatPreserved = expectedNewlines === 0
          ? actualText.trim().length > 0
          : actualNewlines >= Math.min(expectedNewlines, Math.max(0, expectedNonEmptyLines - 1)) || actualNonEmptyLines >= expectedNonEmptyLines;
        return {
          pasted: true,
          insertMethod,
          length: normalized.length,
          valueAfter: actualText.trim().slice(0, 1500),
          expectedNewlines,
          actualNewlines,
          expectedLines: expectedNonEmptyLines,
          actualLines: actualNonEmptyLines,
          formatPreserved,
          ...(formatPreserved ? {} : {
            formatWarning: "FORMATTING_CHECK_FAILED: Line breaks or paragraph spacing may have been stripped. Check valueAfter and call browser_snapshot or browser_screenshot before posting or sending.",
          }),
          verifyHint: "Verify paragraph breaks, line breaks, and spacing in valueAfter (and call browser_screenshot or browser_snapshot for rich editors) before asking to post or send.",
        };
      },
    });
    if (!result?.pasted) throw new Error(result?.error || "Paste failed.");
    return result;
  }

  if (action === "split_screen") {
    const enabled = params.enabled !== false;
    const tab = await resolveTab(params.tabId, settings.blocklist, true);
    return withTimeout(
      arrangeSplitScreen(tab.id, enabled),
      3500,
      { split: "pending", tabId: tab.id },
    );
  }

  if (action === "type_text") {
    const tab = await resolveTab(params.tabId, settings.blocklist);
    await flashTabIndicator(tab.id, "typing");
    try {
      await ensureDebuggerAttached(tab.id);
    } catch {
      // fall back to DOM typing below
    }
    const targetRef = params.ref || "";
    const targetSelector = params.selector || "";
    const text = String(params.text || "");
    const shouldClear = params.clear !== false;
    const pressEnter = Boolean(params.pressEnter);

    // Find target coordinates and focus cleanly
    const [{ result: info }] = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      args: [targetRef, targetSelector],
      func: (ref, sel) => {
        let el = null;
        if (ref) el = document.querySelector(`[data-faber-ref="${CSS.escape(ref)}"]`);
        if (!el && sel) el = document.querySelector(sel);
        // Never silently fall back to activeElement if ref/selector was explicitly supplied (prevents typing Body into Recipients!)
        if (!el && (ref || sel)) {
          return { found: false, error: `STALE_TARGET: Element not found for ${ref ? `ref="${ref}"` : `selector="${sel}"`}. Call get_page_snapshot again to get fresh [ref] IDs before typing.` };
        }
        if (!el) el = document.activeElement;
        if (!el) return { found: false, error: "No input element found." };
        if (el.getAttribute?.("type") === "password") {
          return { found: false, error: "USER_ACTION_REQUIRED: Cannot type into password fields. Inform the user to enter their password/login directly in the browser first, then reply 'done' or 'proceed' so you can continue." };
        }
        el.scrollIntoView?.({ behavior: "instant", block: "center" });
        let node = el;
        let rect = el.getBoundingClientRect();
        while ((rect.width < 4 || rect.height < 4) && node.parentElement && node.parentElement !== document.body) {
          node = node.parentElement;
          rect = node.getBoundingClientRect();
        }
        const tx = Math.round(rect.left + Math.min(rect.width * 0.5, 160));
        const ty = Math.round(rect.top + rect.height / 2);
        if (rect.width < 4 || rect.height < 4 || (tx <= 2 && ty <= 2)) {
          return { found: false, error: "Input element is hidden or collapsed (0x0 rect). Click its visible container label (e.g. 'Recipients') first." };
        }
        return {
          found: true,
          x: tx,
          y: ty,
          label: el.getAttribute("placeholder") || el.getAttribute("aria-label") || "typing",
        };
      },
    });
    if (!info?.found) throw new Error(info?.error || "Typing target not found.");

    // Glide animated cursor right onto the input and show typing pulse
    await moveCursorSmooth(tab.id, info.x, info.y, `⌨ ${info.label.slice(0, 18)}`, true);

    try {
      await withDebugger(tab.id, async (target) => {
        await chrome.debugger.sendCommand(target, "Input.dispatchMouseEvent", { type: "mousePressed", x: info.x, y: info.y, button: "left", clickCount: 1 });
        await chrome.debugger.sendCommand(target, "Input.dispatchMouseEvent", { type: "mouseReleased", x: info.x, y: info.y, button: "left", clickCount: 1 });
        if (shouldClear) {
          const defA = parseShortcut("Ctrl+A");
          await chrome.debugger.sendCommand(target, "Input.dispatchKeyEvent", { type: "keyDown", key: defA.key, code: defA.code, windowsVirtualKeyCode: defA.vk, modifiers: defA.modifiers });
          await chrome.debugger.sendCommand(target, "Input.dispatchKeyEvent", { type: "keyUp", key: defA.key, code: defA.code, windowsVirtualKeyCode: defA.vk, modifiers: defA.modifiers });
          await chrome.debugger.sendCommand(target, "Input.dispatchKeyEvent", { type: "keyDown", key: "Backspace", code: "Backspace", windowsVirtualKeyCode: 8 });
          await chrome.debugger.sendCommand(target, "Input.dispatchKeyEvent", { type: "keyUp", key: "Backspace", code: "Backspace", windowsVirtualKeyCode: 8 });
        }
        await chrome.debugger.sendCommand(target, "Input.insertText", { text });
        if (pressEnter) {
          await new Promise((r) => setTimeout(r, 80));
          await chrome.debugger.sendCommand(target, "Input.dispatchKeyEvent", { type: "keyDown", key: "Enter", code: "Enter", windowsVirtualKeyCode: 13 });
          await chrome.debugger.sendCommand(target, "Input.dispatchKeyEvent", { type: "keyUp", key: "Enter", code: "Enter", windowsVirtualKeyCode: 13 });
        }
      });
      // Read back actual field value so AI can immediately verify text stuck (e.g. Gmail To chip)
      const [{ result: readback }] = await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        args: [targetRef, targetSelector],
        func: (ref, sel) => {
          let el = null;
          if (ref) el = document.querySelector(`[data-faber-ref="${CSS.escape(ref)}"]`);
          if (!el && sel) el = document.querySelector(sel);
          if (!el && (ref || sel)) {
            return { typed: false, error: `STALE_TARGET: Element not found for ${ref ? `ref="${ref}"` : `selector="${sel}"`}. Call get_page_snapshot to refresh refs.` };
          }
          if (!el) el = document.activeElement;
          if (!el) return "";
          const raw = el.isContentEditable ? el.innerText : el.value;
          return String(raw || "").trim().slice(0, 140);
        },
      }).catch(() => [{ result: "" }]);
      return {
        typed: true,
        mode: "cdp_keyboard",
        length: text.length,
        valueAfter: readback || "",
        verifyHint: "ALWAYS call browser_snapshot or browser_screenshot after filling all fields to verify every value (especially chips/recipients like Gmail To) actually appears before asking to send or claiming done.",
      };
    } catch {
      const [{ result }] = await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        args: [targetRef, targetSelector, text, shouldClear, pressEnter],
        func: async (ref, sel, txt, clear, enter) => {
          let el = null;
          if (ref) el = document.querySelector(`[data-faber-ref="${CSS.escape(ref)}"]`);
          if (!el && sel) el = document.querySelector(sel);
          if (!el && (ref || sel)) {
            return { typed: false, error: `STALE_TARGET: Element not found for ${ref ? `ref="${ref}"` : `selector="${sel}"`}. Call get_page_snapshot to refresh refs.` };
          }
          if (!el) el = document.activeElement;
          if (!el) return { typed: false, error: "No input element found." };
          el.focus?.();
          const normalized = String(txt || "").replace(/\r\n?/g, "\n");
          let insertMethod = "input_value";
          if (el.isContentEditable) {
            if (clear) {
              // Use Selection + execCommand delete so Lexical/Draft.js/ProseMirror internal state stays in sync
              try {
                const range = document.createRange();
                range.selectNodeContents(el);
                const selection = window.getSelection();
                if (selection) {
                  selection.removeAllRanges();
                  selection.addRange(range);
                }
                document.execCommand("delete", false);
              } catch {
                document.execCommand("selectAll", false);
                document.execCommand("delete", false);
              }
              await new Promise((r) => setTimeout(r, 40));
            }
            if (normalized.includes("\n")) {
              // 1) Try synthetic paste event first — Facebook (Lexical), X (Draft.js), LinkedIn, Notion handle it natively
              let pasteWorked = false;
              try {
                const dt = new DataTransfer();
                dt.setData("text/plain", normalized);
                const pasteEv = new ClipboardEvent("paste", {
                  bubbles: true,
                  cancelable: true,
                  clipboardData: dt,
                });
                const beforePaste = String(el.innerText || "");
                const notCanceled = el.dispatchEvent(pasteEv);
                await new Promise((r) => setTimeout(r, 90));
                const afterPaste = String(el.innerText || "").replace(/\r\n?/g, "\n");
                const firstLine = normalized.split("\n").find((l) => l.trim().length > 0) || "";
                if ((!notCanceled || afterPaste !== beforePaste) && (!firstLine || afterPaste.includes(firstLine.trim().slice(0, 24)))) {
                  pasteWorked = true;
                  insertMethod = "synthetic_paste";
                }
              } catch {
                pasteWorked = false;
              }
              // 2) Fallback: line-by-line insertion with real paragraph/line breaks
              if (!pasteWorked) {
                insertMethod = "line_by_line";
                const lines = normalized.split("\n");
                for (let i = 0; i < lines.length; i++) {
                  const line = lines[i];
                  if (line.length > 0) {
                    document.execCommand("insertText", false, line);
                  }
                  if (i < lines.length - 1) {
                    const beforeBr = String(el.innerText || "");
                    const okPara = document.execCommand("insertParagraph", false);
                    if (!okPara || String(el.innerText || "") === beforeBr) {
                      const okBr = document.execCommand("insertLineBreak", false);
                      if (!okBr || String(el.innerText || "") === beforeBr) {
                        el.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", code: "Enter", keyCode: 13, which: 13, bubbles: true, cancelable: true }));
                        el.dispatchEvent(new KeyboardEvent("keyup", { key: "Enter", code: "Enter", keyCode: 13, which: 13, bubbles: true }));
                      }
                    }
                  }
                }
              }
            } else {
              insertMethod = "exec_insert_text";
              document.execCommand("insertText", false, normalized);
            }
          } else if ("value" in el) {
            const proto = el.tagName === "TEXTAREA" ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
            const setter = Object.getOwnPropertyDescriptor(proto, "value")?.set;
            const next = clear ? normalized : String(el.value || "") + normalized;
            if (setter) setter.call(el, next);
            else el.value = next;
            el.dispatchEvent(new Event("input", { bubbles: true }));
            el.dispatchEvent(new Event("change", { bubbles: true }));
          }
          if (enter) {
            el.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", code: "Enter", keyCode: 13, bubbles: true }));
            el.dispatchEvent(new KeyboardEvent("keyup", { key: "Enter", code: "Enter", keyCode: 13, bubbles: true }));
          }
          await new Promise((r) => setTimeout(r, 60));
          const actualText = String(el.isContentEditable ? (el.innerText || "") : (el.value || "")).replace(/\r\n?/g, "\n");
          const expectedNewlines = (normalized.match(/\n/g) || []).length;
          const actualNewlines = (actualText.match(/\n/g) || []).length;
          const expectedNonEmptyLines = normalized.split("\n").filter((l) => l.trim().length > 0).length;
          const actualNonEmptyLines = actualText.split("\n").filter((l) => l.trim().length > 0).length;
          const formatPreserved = expectedNewlines === 0
            ? actualText.trim().length > 0
            : actualNewlines >= Math.min(expectedNewlines, Math.max(0, expectedNonEmptyLines - 1)) || actualNonEmptyLines >= expectedNonEmptyLines;
          return {
            typed: true,
            mode: "dom_fallback",
            insertMethod,
            length: normalized.length,
            valueAfter: actualText.trim().slice(0, 1500),
            expectedNewlines,
            actualNewlines,
            expectedLines: expectedNonEmptyLines,
            actualLines: actualNonEmptyLines,
            formatPreserved,
            ...(formatPreserved ? {} : {
              formatWarning: "FORMATTING_CHECK_FAILED: Line breaks or paragraph spacing may have been stripped. Inspect valueAfter and call browser_snapshot or browser_screenshot to verify before posting or sending.",
            }),
            verifyHint: "Verify paragraph breaks, line breaks, and spacing in valueAfter (and call browser_screenshot or browser_snapshot for rich editors) before asking to post or send.",
          };
        },
      });
      if (!result?.typed) throw new Error(result?.error || "Typing failed.");
      return result;
    }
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

  if (action === "press_key" || action === "shortcut") {
    const tab = await resolveTab(params.tabId, settings.blocklist);
    const keySpec = String(params.shortcut || params.key || "Enter");
    try {
      return await dispatchShortcut(tab.id, keySpec);
    } catch {
      const def = parseShortcut(keySpec);
      const [{ result }] = await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        args: [def.key, def.code, def.modifiers],
        func: (k, code, mods) => {
          const target = document.activeElement || document.body;
          const opts = {
            key: k,
            code,
            bubbles: true,
            cancelable: true,
            altKey: Boolean(mods & 1),
            ctrlKey: Boolean(mods & 2),
            metaKey: Boolean(mods & 4),
            shiftKey: Boolean(mods & 8),
          };
          target.dispatchEvent(new KeyboardEvent("keydown", opts));
          target.dispatchEvent(new KeyboardEvent("keyup", opts));
          return { pressed: k, mode: "dom_fallback" };
        },
      });
      return result;
    }
  }

  if (action === "list_images") {
    const tab = await resolveTab(params.tabId, settings.blocklist);
    await flashTabIndicator(tab.id, "scanning images");
    const maxItems = Math.min(80, Math.max(5, Number(params.maxImages) || 40));
    const [{ result }] = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      args: [maxItems],
      func: (limit) => {
        const items = [];
        const isVisible = (el) => {
          const r = el.getBoundingClientRect();
          const s = getComputedStyle(el);
          return r.width >= 16 && r.height >= 16 && s.visibility !== "hidden" && s.display !== "none" && s.opacity !== "0";
        };
        document.querySelectorAll("[data-faber-img-ref]").forEach((n) => n.removeAttribute("data-faber-img-ref"));

        // 1. <img> elements (PNG, JPEG, WebP, GIF, AVIF, BMP, ICO, SVG)
        for (const img of Array.from(document.querySelectorAll("img"))) {
          if (items.length >= limit) break;
          if (!isVisible(img)) continue;
          const src = img.currentSrc || img.getAttribute("src") || "";
          if (!src) continue;
          const ref = `img${items.length + 1}`;
          img.setAttribute("data-faber-img-ref", ref);
          const r = img.getBoundingClientRect();
          items.push({
            ref,
            kind: "img",
            src: src.startsWith("data:") ? `${src.slice(0, 48)}...[data-url]` : src.slice(0, 300),
            alt: (img.getAttribute("alt") || img.getAttribute("title") || "").trim().slice(0, 120),
            width: Math.round(r.width),
            height: Math.round(r.height),
            naturalWidth: img.naturalWidth || 0,
            naturalHeight: img.naturalHeight || 0,
          });
        }

        // 2. Inline <svg> graphics
        for (const svg of Array.from(document.querySelectorAll("svg"))) {
          if (items.length >= limit) break;
          if (!isVisible(svg)) continue;
          const r = svg.getBoundingClientRect();
          if (r.width < 28 || r.height < 28) continue;
          const ref = `img${items.length + 1}`;
          svg.setAttribute("data-faber-img-ref", ref);
          items.push({
            ref,
            kind: "svg",
            src: "inline-svg",
            alt: (svg.getAttribute("aria-label") || svg.querySelector("title")?.textContent || "").trim().slice(0, 120),
            width: Math.round(r.width),
            height: Math.round(r.height),
          });
        }

        // 3. <canvas> elements
        for (const canvas of Array.from(document.querySelectorAll("canvas"))) {
          if (items.length >= limit) break;
          if (!isVisible(canvas)) continue;
          const ref = `img${items.length + 1}`;
          canvas.setAttribute("data-faber-img-ref", ref);
          const r = canvas.getBoundingClientRect();
          items.push({
            ref,
            kind: "canvas",
            src: "canvas",
            alt: (canvas.getAttribute("aria-label") || "").trim().slice(0, 120),
            width: Math.round(r.width),
            height: Math.round(r.height),
          });
        }

        // 4. CSS background-image URLs
        if (items.length < limit) {
          for (const el of Array.from(document.querySelectorAll("div, section, header, figure, a, span"))) {
            if (items.length >= limit) break;
            if (!isVisible(el)) continue;
            const bg = getComputedStyle(el).backgroundImage || "";
            const m = /url\(["']?([^"')]+)["']?\)/.exec(bg);
            if (!m || !m[1] || m[1].startsWith("data:")) continue;
            const ref = `img${items.length + 1}`;
            el.setAttribute("data-faber-img-ref", ref);
            const r = el.getBoundingClientRect();
            items.push({
              ref,
              kind: "background-image",
              src: m[1].slice(0, 300),
              alt: (el.getAttribute("aria-label") || "").trim().slice(0, 120),
              width: Math.round(r.width),
              height: Math.round(r.height),
            });
          }
        }

        return { url: location.href, count: items.length, images: items };
      },
    });
    return result;
  }

  if (action === "read_image") {
    const tab = await resolveTab(params.tabId, settings.blocklist);
    await flashTabIndicator(tab.id, "reading image");
    const explicitUrl = params.url ? String(params.url).trim() : "";
    const imgRef = params.ref ? String(params.ref).trim() : "";
    const selector = params.selector ? String(params.selector).trim() : "";

    let resolvedUrl = explicitUrl;
    let inlineResult = null;

    if (!resolvedUrl) {
      const [{ result: info }] = await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        args: [imgRef, selector],
        func: (ref, sel) => {
          let el = null;
          if (ref) el = document.querySelector(`[data-faber-img-ref="${CSS.escape(ref)}"]`) || document.querySelector(`[data-faber-ref="${CSS.escape(ref)}"]`);
          if (!el && sel) el = document.querySelector(sel);
          if (!el) el = document.querySelector("img, svg, canvas");
          if (!el) return { found: false, error: "No image element found on page." };

          const tag = el.tagName.toLowerCase();
          const alt = (el.getAttribute("alt") || el.getAttribute("aria-label") || el.getAttribute("title") || "").trim();
          const r = el.getBoundingClientRect();

          if (tag === "svg") {
            const markup = new XMLSerializer().serializeToString(el);
            const b64 = btoa(unescape(encodeURIComponent(markup)));
            return { found: true, kind: "svg", alt, mimeType: "image/svg+xml", data: b64, markup: markup.slice(0, 6000) };
          }
          if (tag === "canvas") {
            try {
              const dataUrl = el.toDataURL("image/png");
              const m = /^data:([^;]+);base64,(.+)$/.exec(dataUrl);
              if (m) return { found: true, kind: "canvas", alt, mimeType: m[1], data: m[2] };
            } catch {
              return { found: true, kind: "tainted_canvas", alt, rect: { x: r.left, y: r.top, w: r.width, h: r.height } };
            }
          }
          if (tag === "img") {
            const src = el.currentSrc || el.getAttribute("src") || "";
            if (src.startsWith("data:")) {
              const m = /^data:([^;]+);base64,(.+)$/.exec(src);
              if (m) return { found: true, kind: "img_data", alt, mimeType: m[1], data: m[2] };
            }
            return { found: true, kind: "img", alt, url: src };
          }
          const bg = getComputedStyle(el).backgroundImage || "";
          const m = /url\(["']?([^"')]+)["']?\)/.exec(bg);
          if (m && m[1]) {
            return { found: true, kind: "background-image", alt, url: m[1] };
          }
          return { found: false, error: `Element <${tag}> does not contain an image.` };
        },
      });
      if (!info?.found) throw new Error(info?.error || "Image not found.");
      if (info.data && info.mimeType) {
        return { mimeType: info.mimeType, data: info.data, alt: info.alt || "", kind: info.kind, markup: info.markup };
      }
      if (info.url) resolvedUrl = info.url;
      else inlineResult = info;
    }

    if (!resolvedUrl && inlineResult) {
      // Fallback: capture visible tab for tainted canvas
      const dataUrl = await chrome.tabs.captureVisibleTab(tab.windowId, { format: "png" });
      const m = /^data:([^;]+);base64,(.+)$/.exec(dataUrl || "");
      if (!m) throw new Error("Failed to capture tainted canvas screenshot.");
      return { mimeType: m[1], data: m[2], alt: inlineResult.alt || "", kind: "tab_capture_fallback" };
    }

    // Fetch image directly from extension background worker (bypasses page CORS for all image formats)
    const resp = await fetch(resolvedUrl);
    if (!resp.ok) throw new Error(`Failed to fetch image (HTTP ${resp.status}): ${resolvedUrl}`);
    const contentType = (resp.headers.get("content-type") || "image/png").split(";")[0].trim();
    const buf = await resp.arrayBuffer();
    if (buf.byteLength > 4 * 1024 * 1024) {
      throw new Error(`Image is too large (${Math.round(buf.byteLength / 1024)} KB, max 4096 KB). Try browser_screenshot instead.`);
    }
    const bytes = new Uint8Array(buf);
    let binary = "";
    const chunkSize = 0x8000;
    for (let i = 0; i < bytes.length; i += chunkSize) {
      binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
    }
    return {
      mimeType: contentType.startsWith("image/") ? contentType : "image/png",
      data: btoa(binary),
      url: resolvedUrl,
      bytes: buf.byteLength,
      kind: "fetched_image",
    };
  }

  if (action === "download") {
    const tab = await resolveTab(params.tabId, settings.blocklist);
    await flashTabIndicator(tab.id, "downloading");
    let downloadUrl = params.url ? String(params.url).trim() : "";
    let suggestedName = params.filename ? String(params.filename).trim() : "";

    // Sanitize optional filename (prevent path traversal / absolute paths)
    if (suggestedName) {
      suggestedName = suggestedName.replace(/^[\\/]+/, "").replace(/\.\.[\\/]+/g, "").replace(/[<>:"|?*]/g, "_").slice(0, 180);
    }

    if (!downloadUrl) {
      const [{ result: info }] = await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        args: [params.ref || "", params.selector || ""],
        func: (ref, sel) => {
          let el = null;
          if (ref) {
            el =
              document.querySelector(`[data-faber-img-ref="${CSS.escape(ref)}"]`) ||
              document.querySelector(`[data-faber-ref="${CSS.escape(ref)}"]`);
          }
          if (!el && sel) el = document.querySelector(sel);
          if (!el) return { found: false, error: "Element not found for download. Pass a valid url, ref, or selector." };
          const tag = el.tagName.toLowerCase();
          if (tag === "a") return { found: true, url: el.href || el.getAttribute("href") || "", name: el.getAttribute("download") || "" };
          if (tag === "img") return { found: true, url: el.currentSrc || el.getAttribute("src") || "", name: (el.getAttribute("alt") || "").trim() };
          if (tag === "video" || tag === "audio" || tag === "source") {
            return { found: true, url: el.currentSrc || el.getAttribute("src") || el.querySelector("source")?.src || "", name: "" };
          }
          if (tag === "svg") {
            const markup = new XMLSerializer().serializeToString(el);
            const b64 = btoa(unescape(encodeURIComponent(markup)));
            return { found: true, url: `data:image/svg+xml;base64,${b64}`, name: "graphic.svg" };
          }
          if (tag === "canvas") {
            try {
              return { found: true, url: el.toDataURL("image/png"), name: "canvas.png" };
            } catch {
              return { found: false, error: "Canvas is cross-origin tainted and cannot be exported directly." };
            }
          }
          const bg = getComputedStyle(el).backgroundImage || "";
          const m = /url\(["']?([^"')]+)["']?\)/.exec(bg);
          if (m && m[1]) return { found: true, url: m[1], name: "" };
          return { found: false, error: `Element <${tag}> does not have a downloadable URL.` };
        },
      });
      if (!info?.found || !info?.url) throw new Error(info?.error || "Could not resolve downloadable URL.");
      downloadUrl = info.url;
      if (!suggestedName && info.name) {
        suggestedName = String(info.name).replace(/^[\\/]+/, "").replace(/\.\.[\\/]+/g, "").replace(/[<>:"|?*]/g, "_").slice(0, 120);
      }
    }

    if (!/^(https?:|data:|blob:)/i.test(downloadUrl)) {
      throw new Error(`Unsupported download URL scheme: ${downloadUrl.slice(0, 32)}`);
    }

    const opts = {
      url: downloadUrl,
      saveAs: Boolean(params.saveAs),
      conflictAction: "uniquify",
    };
    if (suggestedName) opts.filename = suggestedName;

    const downloadId = await chrome.downloads.download(opts);
    return {
      started: true,
      downloadId,
      filename: suggestedName || "(browser default)",
      url: downloadUrl.startsWith("data:") ? `${downloadUrl.slice(0, 48)}...[data-url]` : downloadUrl,
    };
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
    if (msg.type === "run_local_action") {
      const settings = await getSettings();
      if (settings.paused) {
        sendResponse({ ok: false, error: "Faber Browser is paused by the user." });
        return;
      }
      lastAction = String(msg.action || "action");
      try {
        const result = await executeCommand(msg.action, msg.params || {}, settings);
        sendResponse({ ok: true, result });
      } catch (err) {
        sendResponse({ ok: false, error: String(err?.message || err) });
      }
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
  if (!settings.enabled || settings.paused) return;
  if (!ws || ws.readyState === WebSocket.CLOSED) {
    connect();
    return;
  }
  if (ws.readyState === WebSocket.OPEN) {
    if (lastServerMessageAt > 0 && Date.now() - lastServerMessageAt > 50_000) {
      const stale = ws;
      ws = null;
      stopHeartbeat();
      try { stale.close(); } catch {}
      connect();
      return;
    }
    try {
      ws.send(JSON.stringify({ type: "ping" }));
    } catch {
      const stale = ws;
      ws = null;
      stopHeartbeat();
      try { stale.close(); } catch {}
      connect();
    }
  }
});

chrome.runtime.onStartup.addListener(() => connect());
chrome.runtime.onInstalled.addListener(() => getSettings());
connect();
