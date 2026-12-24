#!/usr/bin/env bash
set -euo pipefail

REPO_SLUG="${FABER_SQL_REPO:-alter-syno/faber-sql}"
BRANCH="${FABER_SQL_BRANCH:-main}"
ACTION=""
AGENT=""
INSTALL_DIR=""
CONFIG_PATH=""
DB_HOST="127.0.0.1"
DB_PORT="3306"
DB_USER="root"
DB_PASSWORD=""
DATABASE=""
INSTALL_PLUGIN=false
DRY_RUN=false
YES=false

ALL_AGENTS=(
  antigravity claude-code claude-desktop cursor windsurf
  gemini codex copilot cline roo-code
  devin opencode continue zed
)

usage() {
  cat <<'EOF'
Faber SQL — Universal MySQL / MariaDB MCP Installer (macOS / Linux)

Usage:
  ./install.sh [options]
  curl -fsSL https://raw.githubusercontent.com/alter-syno/faber-sql/main/install.sh | bash -s -- [options]

Options:
  --install              Install & register Faber SQL (default)
  --update               Update Faber SQL & refresh agent configs
  --uninstall            Remove Faber SQL from selected agent config(s)
  --agent <name>         Target agent: antigravity, claude-code, claude-desktop,
                         cursor, windsurf, gemini, codex, copilot, cline,
                         roo-code, devin, opencode, continue, zed, custom, all
  --dir <path>           Install directory (default: script dir or ~/.faber-sql)
  --config <path>        Custom MCP config path (implies --agent custom)
  --host <host>          MySQL/MariaDB host (default: 127.0.0.1)
  --port <port>          MySQL/MariaDB port (default: 3306)
  --user <user>          MySQL/MariaDB user (default: root)
  --password <pass>      MySQL/MariaDB password (default: empty)
  --database <db>        Optional default database
  --plugin               Install/remove as an Antigravity all-in-one plugin
                         (~/.gemini/config/plugins/faber-sql)
  --dry-run              Preview changes without writing files
  -y, --yes              Skip interactive prompts
  -h, --help             Show this help
EOF
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    --install)   ACTION="install"; shift ;;
    --update)    ACTION="update"; shift ;;
    --uninstall) ACTION="uninstall"; shift ;;
    --agent)     AGENT="${2:-}"; shift 2 ;;
    --dir)       INSTALL_DIR="${2:-}"; shift 2 ;;
    --config)    CONFIG_PATH="${2:-}"; AGENT="custom"; shift 2 ;;
    --host)      DB_HOST="${2:-127.0.0.1}"; shift 2 ;;
    --port)      DB_PORT="${2:-3306}"; shift 2 ;;
    --user)      DB_USER="${2:-root}"; shift 2 ;;
    --password)  DB_PASSWORD="${2:-}"; shift 2 ;;
    --database)  DATABASE="${2:-}"; shift 2 ;;
    --plugin)    INSTALL_PLUGIN=true; shift ;;
    --dry-run)   DRY_RUN=true; shift ;;
    -y|--yes)    YES=true; shift ;;
    -h|--help)   usage; exit 0 ;;
    *) echo "Unknown option: $1" >&2; usage; exit 1 ;;
  esac
done

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]:-$0}")" 2>/dev/null && pwd || true)"
if [[ -z "$INSTALL_DIR" ]]; then
  if [[ -n "$SCRIPT_DIR" && -f "$SCRIPT_DIR/package.json" ]]; then
    INSTALL_DIR="$SCRIPT_DIR"
  else
    INSTALL_DIR="$HOME/.faber-sql"
  fi
fi

prompt_read() {
  local msg="$1"
  local def="${2:-}"
  local reply=""
  if [[ "$YES" == true ]]; then
    echo "$def"
    return
  fi
  if [[ -t 0 ]]; then
    read -r -p "$msg" reply
  elif [[ -r /dev/tty ]]; then
    read -r -p "$msg" reply </dev/tty
  else
    reply="$def"
  fi
  echo "${reply:-$def}"
}

agent_config_info() {
  local name="$1"
  local os
  os="$(uname -s)"
  local vscode_user="$HOME/.config/Code/User"
  local claude_desktop="$HOME/.config/Claude/claude_desktop_config.json"
  local zed_cfg="$HOME/.config/zed/settings.json"
  if [[ "$os" == "Darwin" ]]; then
    vscode_user="$HOME/Library/Application Support/Code/User"
    claude_desktop="$HOME/Library/Application Support/Claude/claude_desktop_config.json"
  fi

  case "$name" in
    antigravity)    echo "$HOME/.gemini/config/mcp_config.json|mcpServers" ;;
    claude-code)    echo "$HOME/.claude.json|mcpServers" ;;
    claude-desktop) echo "$claude_desktop|mcpServers" ;;
    cursor)         echo "$HOME/.cursor/mcp.json|mcpServers" ;;
    windsurf)       echo "$HOME/.codeium/windsurf/mcp_config.json|mcpServers" ;;
    gemini)         echo "$HOME/.gemini/settings.json|mcpServers" ;;
    codex)          echo "$HOME/.codex/config.toml|toml" ;;
    copilot)        echo "$vscode_user/mcp.json|vscodeServers" ;;
    cline)          echo "$vscode_user/globalStorage/saoudrizwan.claude-dev/settings/cline_mcp_settings.json|cline" ;;
    roo-code)       echo "$vscode_user/globalStorage/rooveterinaryinc.roo-cline/settings/mcp_settings.json|cline" ;;
    devin)          echo "$HOME/.config/devin/mcp_config.json|mcpServers" ;;
    opencode)       echo "$HOME/.config/opencode/opencode.json|opencode" ;;
    continue)       echo "$HOME/.continue/config.json|continue" ;;
    zed)            echo "$zed_cfg|zed" ;;
    custom)         echo "$CONFIG_PATH|mcpServers" ;;
    *)              echo "|" ;;
  esac
}

ensure_source() {
  local is_update="$1"
  if [[ -f "$INSTALL_DIR/package.json" ]]; then
    if [[ "$is_update" == "true" && -d "$INSTALL_DIR/.git" ]] && command -v git >/dev/null 2>&1; then
      echo "  Updating repository in $INSTALL_DIR ..."
      [[ "$DRY_RUN" == true ]] || git -C "$INSTALL_DIR" pull --ff-only
    fi
    return
  fi

  echo "  Downloading Faber SQL to $INSTALL_DIR ..."
  [[ "$DRY_RUN" == true ]] && return
  git clone --depth 1 --branch "$BRANCH" "https://github.com/$REPO_SLUG.git" "$INSTALL_DIR"
}

build_server() {
  echo "  Installing dependencies and building..."
  [[ "$DRY_RUN" == true ]] && return
  if command -v bun >/dev/null 2>&1; then
    (cd "$INSTALL_DIR" && bun install && node node_modules/typescript/bin/tsc)
  else
    (cd "$INSTALL_DIR" && npm install && node node_modules/typescript/bin/tsc)
  fi
}

update_json_config() {
  local file_path="$1"
  local format="$2"
  local entry_js="$3"
  local remove_flag="$4"

  if [[ "$DRY_RUN" == true ]]; then
    echo "  [dry-run] $([[ "$remove_flag" == "true" ]] && echo Remove || echo Write) faber-sql in $file_path ($format)"
    return
  fi

  mkdir -p "$(dirname "$file_path")"
  node - "$file_path" "$format" "$entry_js" "$remove_flag" "$DB_HOST" "$DB_PORT" "$DB_USER" "$DB_PASSWORD" "$DATABASE" <<'EOF'
const fs = require("node:fs");
const [filePath, format, entryJs, removeFlag, host, port, user, password, database] = process.argv.slice(2);
const remove = removeFlag === "true";

let data = {};
if (fs.existsSync(filePath)) {
  const raw = fs.readFileSync(filePath, "utf8").trim();
  if (raw) data = JSON.parse(raw);
}

const env = {
  FABER_SQL_HOST: host,
  FABER_SQL_PORT: port,
  FABER_SQL_USER: user,
  FABER_SQL_PASSWORD: password,
};
if (database) env.FABER_SQL_DATABASE = database;

if (format === "mcpServers") {
  data.mcpServers = data.mcpServers || {};
  if (remove) delete data.mcpServers["faber-sql"];
  else data.mcpServers["faber-sql"] = { command: "node", args: [entryJs], env };
} else if (format === "cline") {
  data.mcpServers = data.mcpServers || {};
  if (remove) delete data.mcpServers["faber-sql"];
  else data.mcpServers["faber-sql"] = { command: "node", args: [entryJs], env, disabled: false, autoApprove: [] };
} else if (format === "vscodeServers") {
  data.servers = data.servers || {};
  if (remove) delete data.servers["faber-sql"];
  else data.servers["faber-sql"] = { type: "stdio", command: "node", args: [entryJs], env };
} else if (format === "opencode") {
  data.mcp = data.mcp || {};
  if (remove) delete data.mcp["faber-sql"];
  else data.mcp["faber-sql"] = { type: "local", command: ["node", entryJs], enabled: true, environment: env };
} else if (format === "zed") {
  data.context_servers = data.context_servers || {};
  if (remove) delete data.context_servers["faber-sql"];
  else data.context_servers["faber-sql"] = { command: { path: "node", args: [entryJs], env } };
} else if (format === "continue") {
  const list = Array.isArray(data.mcpServers) ? data.mcpServers.filter((x) => x && x.name !== "faber-sql") : [];
  if (!remove) list.push({ name: "faber-sql", command: "node", args: [entryJs], env });
  data.mcpServers = list;
}

fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + "\n", "utf8");
console.log("  Updated " + filePath);
EOF
}

update_toml_config() {
  local file_path="$1"
  local entry_js="$2"
  local remove_flag="$3"

  if [[ "$DRY_RUN" == true ]]; then
    echo "  [dry-run] $([[ "$remove_flag" == "true" ]] && echo Remove || echo Write) faber-sql in $file_path (toml)"
    return
  fi

  mkdir -p "$(dirname "$file_path")"
  node - "$file_path" "$entry_js" "$remove_flag" "$DB_HOST" "$DB_PORT" "$DB_USER" "$DB_PASSWORD" "$DATABASE" <<'EOF'
const fs = require("node:fs");
const [filePath, entryJs, removeFlag, host, port, user, password, database] = process.argv.slice(2);
const remove = removeFlag === "true";

let content = fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf8") : "";
content = content.replace(/\r?\n?\[mcp_servers\.faber-sql\][\s\S]*?(?=\r?\n\[(?!mcp_servers\.faber-sql\.env)|$)/g, "");
content = content.replace(/\r?\n?\[mcp_servers\.faber-sql\.env\][\s\S]*?(?=\r?\n\[|$)/g, "");

if (!remove) {
  const lines = [
    "",
    "[mcp_servers.faber-sql]",
    'command = "node"',
    `args = ["${entryJs}"]`,
    "",
    "[mcp_servers.faber-sql.env]",
    `FABER_SQL_HOST = "${host}"`,
    `FABER_SQL_PORT = "${port}"`,
    `FABER_SQL_USER = "${user}"`,
    `FABER_SQL_PASSWORD = "${password}"`,
  ];
  if (database) lines.push(`FABER_SQL_DATABASE = "${database}"`);
  content = content.trimEnd() + "\n" + lines.join("\n").trimStart() + "\n";
}

fs.writeFileSync(filePath, content.trimStart(), "utf8");
console.log("  Updated " + filePath);
EOF
}

update_antigravity_plugin() {
  local src_dir="$1"
  local entry_js="$2"
  local remove_flag="$3"
  local plugin_dir="$HOME/.gemini/config/plugins/faber-sql"

  if [[ "$remove_flag" == "true" ]]; then
    if [[ "$DRY_RUN" == true ]]; then
      echo "  [dry-run] Remove Antigravity plugin $plugin_dir"
      return
    fi
    if [[ -d "$plugin_dir" ]]; then
      rm -rf "$plugin_dir"
      echo "  Removed Antigravity plugin $plugin_dir"
    fi
    return
  fi

  if [[ "$DRY_RUN" == true ]]; then
    echo "  [dry-run] Install Antigravity plugin to $plugin_dir"
    return
  fi

  rm -rf "$plugin_dir"
  mkdir -p "$plugin_dir"
  for item in plugin.json README.md skills rules icons; do
    if [[ -e "$src_dir/$item" ]]; then
      cp -R "$src_dir/$item" "$plugin_dir/$item"
    fi
  done

  node - "$plugin_dir/mcp_config.json" "$entry_js" "$DB_HOST" "$DB_PORT" "$DB_USER" "$DB_PASSWORD" "$DATABASE" <<'EOF'
const fs = require("node:fs");
const [filePath, entryJs, host, port, user, password, database] = process.argv.slice(2);
const env = {
  FABER_SQL_HOST: host,
  FABER_SQL_PORT: port,
  FABER_SQL_USER: user,
  FABER_SQL_PASSWORD: password,
};
if (database) env.FABER_SQL_DATABASE = database;
const data = {
  mcpServers: {
    "faber-sql": { command: "node", args: [entryJs], env },
  },
};
fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + "\n", "utf8");
EOF
  echo "  Installed Antigravity plugin to $plugin_dir"
}

if [[ -z "$ACTION" ]]; then
  if [[ "$YES" == true ]]; then
    ACTION="install"
  else
    echo ""
    echo "  Faber SQL — Universal MySQL / MariaDB MCP"
    echo "  -----------------------------------------"
    echo "  1) Install & register with AI agent(s)"
    echo "  2) Update Faber SQL"
    echo "  3) Uninstall from AI agent(s)"
    c="$(prompt_read "  Select action [1]: " "1")"
    case "$c" in
      2|update)    ACTION="update" ;;
      3|uninstall) ACTION="uninstall" ;;
      *)           ACTION="install" ;;
    esac
  fi
fi

if [[ -z "$AGENT" ]]; then
  if [[ -n "$CONFIG_PATH" ]]; then
    AGENT="custom"
  elif [[ "$YES" == true ]]; then
    AGENT="antigravity"
  else
    echo ""
    echo "  Select target AI agent:"
    echo "   1) Antigravity"
    echo "   2) Claude Code"
    echo "   3) Claude Desktop"
    echo "   4) Cursor"
    echo "   5) Windsurf"
    echo "   6) Gemini CLI"
    echo "   7) Codex CLI"
    echo "   8) GitHub Copilot (VS Code)"
    echo "   9) Cline"
    echo "  10) Roo Code"
    echo "  11) Devin"
    echo "  12) OpenCode"
    echo "  13) Continue"
    echo "  14) Zed"
    echo "  15) All agents"
    ac="$(prompt_read "  Choice [1]: " "1")"
    case "$ac" in
      1) AGENT="antigravity" ;;
      2) AGENT="claude-code" ;;
      3) AGENT="claude-desktop" ;;
      4) AGENT="cursor" ;;
      5) AGENT="windsurf" ;;
      6) AGENT="gemini" ;;
      7) AGENT="codex" ;;
      8) AGENT="copilot" ;;
      9) AGENT="cline" ;;
      10) AGENT="roo-code" ;;
      11) AGENT="devin" ;;
      12) AGENT="opencode" ;;
      13) AGENT="continue" ;;
      14) AGENT="zed" ;;
      15) AGENT="all" ;;
      *) AGENT="antigravity" ;;
    esac
  fi
fi

ENTRY_JS="$INSTALL_DIR/dist/index.js"
REMOVE_FLAG="false"
[[ "$ACTION" == "uninstall" ]] && REMOVE_FLAG="true"

if [[ "$ACTION" != "uninstall" ]]; then
  ensure_source "$([[ "$ACTION" == "update" ]] && echo true || echo false)"
  build_server
fi

TARGETS=("$AGENT")
if [[ "$AGENT" == "all" ]]; then
  TARGETS=("${ALL_AGENTS[@]}")
fi

HAS_ANTIGRAVITY=false
for target in "${TARGETS[@]}"; do
  [[ "$target" == "antigravity" ]] && HAS_ANTIGRAVITY=true
done

if [[ "$INSTALL_PLUGIN" == true || "$HAS_ANTIGRAVITY" == true ]]; then
  update_antigravity_plugin "$INSTALL_DIR" "$ENTRY_JS" "$REMOVE_FLAG"
fi

for target in "${TARGETS[@]}"; do
  if [[ "$target" == "antigravity" ]]; then
    info="$(agent_config_info "antigravity")"
    cfg_path="${info%%|*}"
    cfg_fmt="${info##*|}"
    if [[ -f "$cfg_path" ]]; then
      update_json_config "$cfg_path" "$cfg_fmt" "$ENTRY_JS" "true"
    fi
    continue
  fi
  info="$(agent_config_info "$target")"
  cfg_path="${info%%|*}"
  cfg_fmt="${info##*|}"
  if [[ -z "$cfg_path" ]]; then
    echo "  Skipping $target (no config path specified)."
    continue
  fi
  if [[ "$cfg_fmt" == "toml" ]]; then
    update_toml_config "$cfg_path" "$ENTRY_JS" "$REMOVE_FLAG"
  else
    update_json_config "$cfg_path" "$cfg_fmt" "$ENTRY_JS" "$REMOVE_FLAG"
    if [[ "$target" == "devin" ]]; then
      update_json_config "$HOME/.codeium/windsurf/mcp_config.json" "mcpServers" "$ENTRY_JS" "$REMOVE_FLAG"
    fi
  fi
done

echo ""
if [[ "$REMOVE_FLAG" == "true" ]]; then
  echo "  Faber SQL removed from selected agent config(s)."
else
  echo "  Faber SQL is ready! Restart your AI agent to load the 39 SQL tools."
fi
echo ""
