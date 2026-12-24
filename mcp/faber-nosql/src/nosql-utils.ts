import net from "node:net";

export function probePort(host: string, port: number, timeoutMs = 400): Promise<boolean> {
  return new Promise((resolve) => {
    const socket = new net.Socket();
    let done = false;
    const finish = (ok: boolean) => {
      if (done) return;
      done = true;
      socket.destroy();
      resolve(ok);
    };
    socket.setTimeout(timeoutMs);
    socket.once("connect", () => finish(true));
    socket.once("timeout", () => finish(false));
    socket.once("error", () => finish(false));
    socket.connect(port, host);
  });
}

export function encodeRespCommand(args: string[]): string {
  const parts = [`*${args.length}\r\n`];
  for (const arg of args) {
    parts.push(`$${Buffer.byteLength(arg, "utf8")}\r\n${arg}\r\n`);
  }
  return parts.join("");
}

export function sendRedisCommand(host: string, port: number, args: string[], timeoutMs = 2000): Promise<string> {
  return new Promise((resolve, reject) => {
    const socket = net.createConnection({ host, port });
    let buffer = "";
    socket.setTimeout(timeoutMs);
    socket.once("connect", () => socket.write(encodeRespCommand(args)));
    socket.on("data", (chunk) => {
      buffer += chunk.toString("utf8");
      if (buffer.includes("\r\n")) {
        socket.end();
        resolve(buffer.trim());
      }
    });
    socket.once("timeout", () => { socket.destroy(); reject(new Error("Redis connection timed out")); });
    socket.once("error", (err) => { socket.destroy(); reject(err); });
  });
}

export function inferSchema(docs: Record<string, unknown>[]): Record<string, string[]> {
  const fields: Record<string, Set<string>> = {};
  for (const doc of docs) {
    for (const [k, v] of Object.entries(doc)) {
      const t = Array.isArray(v) ? "array" : v === null ? "null" : typeof v;
      if (!fields[k]) fields[k] = new Set();
      fields[k].add(t);
    }
  }
  return Object.fromEntries(Object.entries(fields).map(([k, s]) => [k, [...s].sort()]));
}
