import fs from "node:fs";
import path from "node:path";
import net from "node:net";

export interface DetectedStack {
  id: string;
  name: string;
  type: "xampp" | "laragon" | "wamp" | "mamp" | "herd" | "homebrew" | "standalone" | "custom";
  installed: boolean;
  mysqlBin?: string;
  mysqldumpBin?: string;
  configFile?: string;
  host: string;
  port: number;
  defaultUser: string;
  defaultPassword: string;
  socketPath?: string;
  reachable?: boolean;
  version?: string;
}

function readPortFromConfig(configPath: string): number | undefined {
  try {
    const content = fs.readFileSync(configPath, "utf8");
    const sectionMatch = content.match(/\[mysqld\]([\s\S]*?)(?=\n\[|$)/i);
    const scope = sectionMatch ? sectionMatch[1] : content;
    const portMatch = scope.match(/^\s*port\s*=\s*(\d+)/im);
    if (portMatch) {
      const p = Number.parseInt(portMatch[1], 10);
      if (p > 0 && p <= 65535) return p;
    }
  } catch {
  }
  return undefined;
}

function probePort(host: string, port: number, timeoutMs = 450): Promise<boolean> {
  return new Promise((resolve) => {
    const socket = new net.Socket();
    let settled = false;
    const done = (ok: boolean) => {
      if (settled) return;
      settled = true;
      socket.destroy();
      resolve(ok);
    };
    socket.setTimeout(timeoutMs);
    socket.once("connect", () => done(true));
    socket.once("timeout", () => done(false));
    socket.once("error", () => done(false));
    socket.connect(port, host);
  });
}

function exists(p: string): boolean {
  try {
    return fs.existsSync(p);
  } catch {
    return false;
  }
}

function findFirstExisting(paths: string[]): string | undefined {
  return paths.find(exists);
}

function listSubdirs(dir: string): string[] {
  try {
    return fs
      .readdirSync(dir, { withFileTypes: true })
      .filter((d) => d.isDirectory())
      .map((d) => path.join(dir, d.name));
  } catch {
    return [];
  }
}

export async function detectLocalStacks(): Promise<DetectedStack[]> {
  const stacks: DetectedStack[] = [];
  const isWin = process.platform === "win32";
  const exe = isWin ? ".exe" : "";

  if (isWin) {
    for (const root of ["C:\\xampp", "D:\\xampp", "E:\\xampp"]) {
      const mysqlBin = path.join(root, "mysql", "bin", `mysql${exe}`);
      if (exists(mysqlBin)) {
        const dumpBin = path.join(root, "mysql", "bin", `mysqldump${exe}`);
        const cfg = path.join(root, "mysql", "bin", "my.ini");
        stacks.push({
          id: `xampp-${root[0].toLowerCase()}`,
          name: `XAMPP (${root})`,
          type: "xampp",
          installed: true,
          mysqlBin,
          mysqldumpBin: exists(dumpBin) ? dumpBin : undefined,
          configFile: exists(cfg) ? cfg : undefined,
          host: "127.0.0.1",
          port: (exists(cfg) ? readPortFromConfig(cfg) : undefined) ?? 3306,
          defaultUser: "root",
          defaultPassword: "",
        });
      }
    }

    for (const root of ["C:\\laragon", "D:\\laragon", "E:\\laragon"]) {
      const mysqlParent = path.join(root, "bin", "mysql");
      if (!exists(mysqlParent)) continue;
      for (const dir of listSubdirs(mysqlParent)) {
        const mysqlBin = path.join(dir, "bin", `mysql${exe}`);
        if (!exists(mysqlBin)) continue;
        const dumpBin = path.join(dir, "bin", `mysqldump${exe}`);
        const cfg = path.join(dir, "my.ini");
        const ver = path.basename(dir);
        stacks.push({
          id: `laragon-${ver}`,
          name: `Laragon (${ver})`,
          type: "laragon",
          installed: true,
          mysqlBin,
          mysqldumpBin: exists(dumpBin) ? dumpBin : undefined,
          configFile: exists(cfg) ? cfg : undefined,
          host: "127.0.0.1",
          port: (exists(cfg) ? readPortFromConfig(cfg) : undefined) ?? 3306,
          defaultUser: "root",
          defaultPassword: "",
          version: ver,
        });
      }
    }

    for (const root of ["C:\\wamp64", "C:\\wamp", "D:\\wamp64"]) {
      for (const family of ["mysql", "mariadb"]) {
        const parent = path.join(root, "bin", family);
        if (!exists(parent)) continue;
        for (const dir of listSubdirs(parent)) {
          const mysqlBin = path.join(dir, "bin", `mysql${exe}`);
          if (!exists(mysqlBin)) continue;
          const dumpBin = path.join(dir, "bin", `mysqldump${exe}`);
          const cfg = path.join(dir, "my.ini");
          const ver = path.basename(dir);
          stacks.push({
            id: `wamp-${ver}`,
            name: `WAMP (${ver})`,
            type: "wamp",
            installed: true,
            mysqlBin,
            mysqldumpBin: exists(dumpBin) ? dumpBin : undefined,
            configFile: exists(cfg) ? cfg : undefined,
            host: "127.0.0.1",
            port: (exists(cfg) ? readPortFromConfig(cfg) : undefined) ?? 3306,
            defaultUser: "root",
            defaultPassword: "",
            version: ver,
          });
        }
      }
    }

    const mampBin = "C:\\MAMP\\bin\\mysql\\bin\\mysql.exe";
    if (exists(mampBin)) {
      stacks.push({
        id: "mamp-win",
        name: "MAMP (C:\\MAMP)",
        type: "mamp",
        installed: true,
        mysqlBin: mampBin,
        mysqldumpBin: exists("C:\\MAMP\\bin\\mysql\\bin\\mysqldump.exe")
          ? "C:\\MAMP\\bin\\mysql\\bin\\mysqldump.exe"
          : undefined,
        host: "127.0.0.1",
        port: 3306,
        defaultUser: "root",
        defaultPassword: "root",
      });
    }

    for (const pf of [process.env.ProgramFiles || "C:\\Program Files"]) {
      for (const vendor of ["MySQL", "MariaDB"]) {
        const parent = path.join(pf, vendor);
        if (!exists(parent)) continue;
        for (const dir of listSubdirs(parent)) {
          const mysqlBin = path.join(dir, "bin", `mysql${exe}`);
          if (!exists(mysqlBin)) continue;
          const dumpBin = path.join(dir, "bin", `mysqldump${exe}`);
          const ver = path.basename(dir);
          stacks.push({
            id: `standalone-${vendor.toLowerCase()}-${ver}`,
            name: `${vendor} (${ver})`,
            type: "standalone",
            installed: true,
            mysqlBin,
            mysqldumpBin: exists(dumpBin) ? dumpBin : undefined,
            host: "127.0.0.1",
            port: 3306,
            defaultUser: "root",
            defaultPassword: "",
            version: ver,
          });
        }
      }
    }
  } else {
    const macXampp = "/Applications/XAMPP/xamppfiles/bin/mysql";
    if (exists(macXampp)) {
      stacks.push({
        id: "xampp-mac",
        name: "XAMPP (macOS)",
        type: "xampp",
        installed: true,
        mysqlBin: macXampp,
        mysqldumpBin: findFirstExisting(["/Applications/XAMPP/xamppfiles/bin/mysqldump"]),
        socketPath: findFirstExisting(["/Applications/XAMPP/xamppfiles/var/mysql/mysql.sock"]),
        host: "127.0.0.1",
        port: 3306,
        defaultUser: "root",
        defaultPassword: "",
      });
    }

    const linuxLampp = "/opt/lampp/bin/mysql";
    if (exists(linuxLampp)) {
      stacks.push({
        id: "xampp-linux",
        name: "XAMPP / LAMPP (Linux)",
        type: "xampp",
        installed: true,
        mysqlBin: linuxLampp,
        mysqldumpBin: findFirstExisting(["/opt/lampp/bin/mysqldump"]),
        socketPath: findFirstExisting(["/opt/lampp/var/mysql/mysql.sock"]),
        host: "127.0.0.1",
        port: 3306,
        defaultUser: "root",
        defaultPassword: "",
      });
    }

    const macMamp = "/Applications/MAMP/Library/bin/mysql";
    if (exists(macMamp)) {
      stacks.push({
        id: "mamp-mac",
        name: "MAMP (macOS)",
        type: "mamp",
        installed: true,
        mysqlBin: macMamp,
        mysqldumpBin: findFirstExisting(["/Applications/MAMP/Library/bin/mysqldump"]),
        socketPath: findFirstExisting(["/Applications/MAMP/tmp/mysql/mysql.sock"]),
        host: "127.0.0.1",
        port: 8889,
        defaultUser: "root",
        defaultPassword: "root",
      });
    }

    const brewMysql = findFirstExisting([
      "/opt/homebrew/bin/mysql",
      "/usr/local/bin/mysql",
      "/usr/bin/mysql",
    ]);
    if (brewMysql) {
      stacks.push({
        id: "system-mysql",
        name: `System MySQL/MariaDB (${path.dirname(brewMysql)})`,
        type: process.platform === "darwin" ? "homebrew" : "standalone",
        installed: true,
        mysqlBin: brewMysql,
        mysqldumpBin: findFirstExisting([
          "/opt/homebrew/bin/mysqldump",
          "/usr/local/bin/mysqldump",
          "/usr/bin/mysqldump",
        ]),
        host: "127.0.0.1",
        port: 3306,
        defaultUser: "root",
        defaultPassword: "",
      });
    }
  }

  const ports = [...new Set(stacks.map((s) => `${s.host}:${s.port}`))];
  if (!ports.includes("127.0.0.1:3306")) ports.push("127.0.0.1:3306");
  const reachability = new Map<string, boolean>();
  await Promise.all(
    ports.map(async (hp) => {
      const [h, p] = hp.split(":");
      reachability.set(hp, await probePort(h, Number.parseInt(p, 10)));
    })
  );

  for (const s of stacks) {
    s.reachable = reachability.get(`${s.host}:${s.port}`) ?? false;
  }

  if (stacks.length === 0) {
    stacks.push({
      id: "default-local",
      name: "Local MySQL/MariaDB (127.0.0.1:3306)",
      type: "custom",
      installed: false,
      host: "127.0.0.1",
      port: 3306,
      defaultUser: "root",
      defaultPassword: "",
      reachable: reachability.get("127.0.0.1:3306") ?? false,
    });
  }

  return stacks;
}
