import JSZip from "jszip";

const REPO_OWNER = process.env.NEXT_PUBLIC_REPO_OWNER || "alter-syno";
const REPO_NAME = process.env.NEXT_PUBLIC_REPO_NAME || "faber-mcp";
const REPO_BRANCH = process.env.NEXT_PUBLIC_REPO_BRANCH || "main";

export interface ZipProgress {
  phase: "fetching" | "zipping" | "done" | "error";
  label: string;
  current: number;
  total: number;
  percent: number;
}

interface GitHubEntry {
  name: string;
  path: string;
  type: "file" | "dir";
  download_url: string | null;
}

async function fetchDirFiles(
  repoPath: string,
): Promise<{ relPath: string; downloadUrl: string }[]> {
  const apiUrl = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/contents/${repoPath}?ref=${REPO_BRANCH}`;
  const res = await fetch(apiUrl, { headers: { Accept: "application/vnd.github+json" } });
  if (!res.ok) {
    throw new Error(`GitHub returned ${res.status} for ${repoPath}`);
  }
  const entries = (await res.json()) as GitHubEntry[];
  const files: { relPath: string; downloadUrl: string }[] = [];

  for (const entry of entries) {
    if (entry.type === "file" && entry.download_url) {
      files.push({ relPath: entry.path.replace(/^skills\//, ""), downloadUrl: entry.download_url });
    } else if (entry.type === "dir") {
      const nested = await fetchDirFiles(entry.path);
      files.push(...nested);
    }
  }
  return files;
}

function triggerDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

/**
 * Fetch a single skill's files live from GitHub (`skills/<name>/...`),
 * compress them in-browser into `<name>.zip`, and report live progress.
 */
export async function downloadSkillZipFromGitHub(
  skillName: string,
  onProgress: (progress: ZipProgress) => void,
): Promise<void> {
  onProgress({
    phase: "fetching",
    label: `Reading skills/${skillName} from GitHub...`,
    current: 0,
    total: 1,
    percent: 12,
  });

  const files = await fetchDirFiles(`skills/${skillName}`);
  if (files.length === 0) {
    throw new Error(`No files found for skill '${skillName}' on GitHub.`);
  }

  const zip = new JSZip();
  for (let i = 0; i < files.length; i++) {
    const f = files[i];
    onProgress({
      phase: "fetching",
      label: `Downloading ${f.relPath} (${i + 1}/${files.length})...`,
      current: i + 1,
      total: files.length,
      percent: Math.round(15 + ((i + 1) / files.length) * 60),
    });
    const res = await fetch(f.downloadUrl);
    if (!res.ok) throw new Error(`Failed to download ${f.relPath} (${res.status})`);
    zip.file(f.relPath, await res.arrayBuffer());
  }

  onProgress({
    phase: "zipping",
    label: `Compressing ${skillName}.zip...`,
    current: files.length,
    total: files.length,
    percent: 82,
  });

  const blob = await zip.generateAsync({ type: "blob", compression: "DEFLATE" }, (meta) => {
    onProgress({
      phase: "zipping",
      label: `Compressing ${skillName}.zip (${Math.round(meta.percent)}%)...`,
      current: files.length,
      total: files.length,
      percent: Math.round(80 + meta.percent * 0.19),
    });
  });

  triggerDownload(blob, `${skillName}.zip`);
  onProgress({
    phase: "done",
    label: `Downloaded ${skillName}.zip`,
    current: files.length,
    total: files.length,
    percent: 100,
  });
}

/**
 * Fetch all web-accessible skills live from GitHub and zip them in-browser
 * into `faber-web-skills.zip` with live progress updates.
 */
export async function downloadBundleZipFromGitHub(
  skillNames: string[],
  onProgress: (progress: ZipProgress) => void,
  bundleName = "faber-web-skills",
): Promise<void> {
  const zip = new JSZip();
  const total = skillNames.length;
  const manifestBase = {
    name: bundleName,
    version: "1.0.0",
    description: `Faber MCP skills bundle (${total} skills) compatible with Claude, Cursor, Antigravity, Gemini CLI, and other MCP/skill agents.`,
    author: { name: "Faber MCP", url: `https://github.com/${REPO_OWNER}/${REPO_NAME}` },
    repository: `https://github.com/${REPO_OWNER}/${REPO_NAME}`,
    license: "MIT",
    skills: "./skills/",
  };

  // Universal plugin manifests so multi-skill bundles pass validation in Claude Web,
  // Claude Code, Cursor, Antigravity, and Gemini CLI.
  zip.file(".claude-plugin/plugin.json", JSON.stringify(manifestBase, null, 2));
  zip.file(".cursor-plugin/plugin.json", JSON.stringify(manifestBase, null, 2));
  zip.file("plugin.json", JSON.stringify(manifestBase, null, 2));
  zip.file(
    "gemini-extension.json",
    JSON.stringify(
      {
        name: bundleName,
        version: "1.0.0",
        description: manifestBase.description,
      },
      null,
      2,
    ),
  );

  for (let i = 0; i < total; i++) {
    const name = skillNames[i];
    onProgress({
      phase: "fetching",
      label: `Fetching ${name}/SKILL.md (${i + 1}/${total})...`,
      current: i + 1,
      total,
      percent: Math.round(((i + 1) / total) * 72),
    });
    const rawUrl = `https://raw.githubusercontent.com/${REPO_OWNER}/${REPO_NAME}/${REPO_BRANCH}/skills/${name}/SKILL.md`;
    const res = await fetch(rawUrl);
    if (!res.ok) continue;
    zip.file(`skills/${name}/SKILL.md`, await res.text());
  }

  onProgress({
    phase: "zipping",
    label: `Compressing ${bundleName}.zip...`,
    current: total,
    total,
    percent: 82,
  });

  const blob = await zip.generateAsync({ type: "blob", compression: "DEFLATE" }, (meta) => {
    onProgress({
      phase: "zipping",
      label: `Compressing ${bundleName}.zip (${Math.round(meta.percent)}%)...`,
      current: total,
      total,
      percent: Math.round(75 + meta.percent * 0.24),
    });
  });

  triggerDownload(blob, `${bundleName}.zip`);
  onProgress({
    phase: "done",
    label: `Downloaded ${bundleName}.zip (${total} skills)`,
    current: total,
    total,
    percent: 100,
  });
}
