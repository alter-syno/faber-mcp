export interface SkillItem {
  name: string;
  description: string;
  category: string;
  scope: "web" | "local";
  icon: string;
  mcpUrl: string | null;
  zipUrl: string | null;
  tools: string[];
  hasMcpServer: boolean;
}

export interface ServerItem {
  name: string;
  version: string;
  description: string;
  category: string;
  scope: "web" | "local";
  icon: string;
  mcpUrl: string | null;
}

export interface CatalogData {
  generatedAt: string;
  hubUrl: string;
  skillsDirectoryUrl: string;
  bundleZipUrl: string;
  counts: {
    totalSkills: number;
    webSkills: number;
    localSkills: number;
    mcpServers: number;
  };
  skills: SkillItem[];
  servers: ServerItem[];
}

export type FilterTab = "web" | "all" | "local" | "servers";
export type GuidePlatform = "claude" | "chatgpt" | "gemini" | "local";
export type ToastNotice = { id: number; kind: "success" | "error" | "info"; text: string };

export const INSTALL_PS1 =
  "irm https://raw.githubusercontent.com/alter-syno/faber-mcp/main/install.ps1 | iex";
export const INSTALL_SH =
  "curl -fsSL https://raw.githubusercontent.com/alter-syno/faber-mcp/main/install.sh | bash";

export const ALL_AGENTS = [
  {
    name: "Antigravity",
    flag: "antigravity",
    icon: "/icons/agents/antigravity.svg",
    mono: false,
    config: "~/.gemini/config/plugins/faber-mcp/mcp_config.json",
  },
  {
    name: "Claude Code",
    flag: "claude-code",
    icon: "/icons/agents/claude-code.svg",
    mono: false,
    config: "~/.claude.json",
  },
  {
    name: "Claude Desktop",
    flag: "claude-desktop",
    icon: "/icons/agents/claude-desktop.svg",
    mono: false,
    config: "%APPDATA%/Claude/claude_desktop_config.json",
  },
  {
    name: "Cursor",
    flag: "cursor",
    icon: "/icons/agents/cursor-badge.svg",
    mono: false,
    config: "~/.cursor/mcp.json",
  },
  {
    name: "Windsurf",
    flag: "windsurf",
    icon: "/icons/agents/windsurf-badge.svg",
    mono: false,
    config: "~/.codeium/windsurf/mcp_config.json",
  },
  {
    name: "Codex CLI",
    flag: "codex",
    icon: "/icons/agents/codex.svg",
    mono: false,
    config: "~/.codex/config.toml",
  },
  {
    name: "Gemini CLI",
    flag: "gemini",
    icon: "/icons/agents/gemini.svg",
    mono: false,
    config: "~/.gemini/settings.json",
  },
  {
    name: "GitHub Copilot",
    flag: "copilot",
    icon: "/icons/agents/copilot.svg",
    mono: false,
    config: "Code/User/mcp.json",
  },
  {
    name: "Devin (IDE / CLI)",
    flag: "devin",
    icon: "/icons/agents/devin.png",
    mono: false,
    config: "%APPDATA%/devin/mcp_config.json",
  },
  {
    name: "OpenCode",
    flag: "opencode",
    icon: "/icons/agents/opencode.svg",
    mono: true,
    config: "~/.config/opencode/opencode.json",
  },
  {
    name: "Cline",
    flag: "cline",
    icon: "/icons/agents/cline.svg",
    mono: true,
    config: "saoudrizwan.claude-dev/settings/cline_mcp_settings.json",
  },
  {
    name: "Roo Code",
    flag: "roo-code",
    icon: "/icons/agents/roo-code.png",
    mono: false,
    config: "rooveterinaryinc.roo-cline/settings/mcp_settings.json",
  },
  {
    name: "Continue",
    flag: "continue",
    icon: "/icons/agents/continue.png",
    mono: false,
    config: "~/.continue/config.json",
  },
  {
    name: "Zed",
    flag: "zed",
    icon: "/icons/agents/zed.svg",
    mono: true,
    config: "~/.config/zed/settings.json",
  },
];
