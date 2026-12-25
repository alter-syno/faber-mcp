import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const skillsDir = path.join(rootDir, "skills");
const outDir = path.join(rootDir, "dist", "zips");

if (!existsSync(skillsDir)) {
  throw new Error("skills/ not found. Run `npm run build:skills` first.");
}

rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

const skillNames = readdirSync(skillsDir, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name)
  .sort();

for (const name of skillNames) {
  const srcFolder = path.join(skillsDir, name);
  const destZip = path.join(outDir, `${name}.zip`);
  if (process.platform === "win32") {
    execFileSync("powershell", [
      "-NoProfile",
      "-Command",
      `Add-Type -AssemblyName System.IO.Compression.FileSystem; $stage = Join-Path ([IO.Path]::GetTempPath()) ('ft-' + [guid]::NewGuid().ToString('N')); New-Item -ItemType Directory -Path (Join-Path $stage '${name}') -Force | Out-Null; Copy-Item -Path '${srcFolder}\\*' -Destination (Join-Path $stage '${name}') -Recurse -Force; [System.IO.Compression.ZipFile]::CreateFromDirectory($stage, '${destZip}', [System.IO.Compression.CompressionLevel]::Optimal, $false); Remove-Item $stage -Recurse -Force`,
    ]);
  } else {
    execFileSync("zip", ["-rq", destZip, name], { cwd: skillsDir });
  }
}

console.log(`Zipped ${skillNames.length} Faber Teacher skills into ${outDir}`);
