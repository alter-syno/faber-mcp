\
\
\
\
\
\
\
\
\
\
\
\
\
\
   

from __future__ import annotations

import argparse
import json
import re
import sys
import webbrowser
from pathlib import Path

SKIP_DIRS = {
    ".git",
    "node_modules",
    ".next",
    "dist",
    "target",
    "__pycache__",
    ".turbo",
    ".vercel",
    "graph",
    "coverage",
    "playwright-report",
    "test-results",
}

MD_LINK_RE = re.compile(r"\[[^\]]*\]\(([^)#\s]+\.md)(?:#[^)]*)?\)")
BACKTICK_TOKEN_RE = re.compile(r"`((?:faber-[a-z0-9-]+|agent-optimizer|anti-slop|astro-web|cicd-master|code-basic|create-web|git-astra|machiato-web|masterize-command|nexus-web|secret-injector|seo-master|solace-web|velled-web))`")

def classify_group(rel_posix: str) -> str:
    if rel_posix.startswith("skills/"):
        return "skills"
    if rel_posix.startswith("mcp/"):
        return "mcp"
    if "/" not in rel_posix or rel_posix.startswith("rules/"):
        return "docs"
    return rel_posix.split("/")[0]

def short_label(rel_posix: str) -> str:
    parts = rel_posix.split("/")
    if len(parts) == 1:
        return parts[0]
    if parts[-1].lower() in {"skill.md", "readme.md", "rules.md"}:
        if len(parts) >= 3 and parts[-2] == "references":
            return f"{parts[-3]}/rules.md"
        return f"{parts[-2]}/{parts[-1]}"
    return parts[-1]

def build_graph(root_dir: Path, include_content: bool = True) -> dict:
                                                                                    
    allowed_roots = [root_dir / "mcp", root_dir / "skills"]
    md_paths = sorted(
        (
            p
            for base in allowed_roots
            if base.is_dir()
            for p in base.rglob("*.md")
            if p.is_file() and not any(part in SKIP_DIRS for part in p.relative_to(root_dir).parts)
        ),
        key=lambda p: p.relative_to(root_dir).as_posix().lower(),
    )

    nodes: list[dict] = []
    path_to_id: dict[str, int] = {}
    skill_entry_by_name: dict[str, list[int]] = {}
    texts_by_id: dict[int, str] = {}

    for idx, p in enumerate(md_paths):
        rel = p.relative_to(root_dir).as_posix()
        text = p.read_text(encoding="utf-8", errors="replace")
        size_bytes = p.stat().st_size
        lines = len(text.splitlines()) if text else 0
        words = len(text.split()) if text.strip() else 0
        group = classify_group(rel)
        label = short_label(rel)

        node = {
            "id": idx,
            "name": p.name,
            "label": label,
            "path": rel,
            "group": group,
            "bytes": size_bytes,
            "lines": lines,
            "words": words,
            "degree": 0,
        }
        if include_content:
            node["content"] = text

        nodes.append(node)
        path_to_id[rel] = idx
        texts_by_id[idx] = text

        parts = rel.split("/")
        if group == "skills" and len(parts) == 3 and parts[2] == "SKILL.md":
            skill_entry_by_name.setdefault(parts[1], []).append(idx)
        elif group == "mcp" and len(parts) == 3 and parts[2] == "README.md":
            skill_entry_by_name.setdefault(parts[1], []).append(idx)

    edge_map: dict[tuple[int, int], str] = {}

    def add_edge(a: int, b: int, kind: str) -> None:
        if a == b:
            return
        key = (a, b) if a < b else (b, a)
        if key not in edge_map or kind == "link":
            edge_map[key] = kind

    for node in nodes:
        src_id = node["id"]
        rel = node["path"]
        src_dir = (root_dir / rel).parent
        text = texts_by_id[src_id]

        parts = rel.split("/")
        if len(parts) >= 3 and parts[-2] == "references":
            parent_skill_rel = "/".join(parts[:-2] + ["SKILL.md"])
            if parent_skill_rel in path_to_id:
                add_edge(src_id, path_to_id[parent_skill_rel], "hierarchy")

        if rel.startswith("mcp/") and "/skills/" in rel:
            mirror_rel = rel.split("/skills/", 1)[1]
            candidate = f"skills/{mirror_rel}"
            if candidate in path_to_id:
                add_edge(src_id, path_to_id[candidate], "mirror")

        for match in MD_LINK_RE.finditer(text):
            target_raw = match.group(1).strip()
            if target_raw.startswith(("http://", "https://", "mailto:", "file:")):
                continue
            try:
                resolved = (src_dir / target_raw).resolve().relative_to(root_dir).as_posix()
            except Exception:
                continue
            if resolved in path_to_id:
                add_edge(src_id, path_to_id[resolved], "link")

        if node["name"] in {"SKILL.md", "README.md", "AGENTS.md", "PROMPTS.md", "CHANGELOG.md"}:
            seen_refs: set[str] = set()
            for tok in BACKTICK_TOKEN_RE.findall(text):
                if tok in seen_refs:
                    continue
                seen_refs.add(tok)
                for target_id in skill_entry_by_name.get(tok, []):
                    t_group = nodes[target_id]["group"]
                    if node["group"] == "docs" or t_group == node["group"]:
                        add_edge(src_id, target_id, "ref")
                if len(seen_refs) >= 18:
                    break

                                                                                              
    hub_id = len(nodes)
    hub_node = {
        "id": hub_id,
        "name": "Faber MCP",
        "label": "Faber MCP",
        "path": "Faber MCP (Hub)",
        "group": "hub",
        "bytes": sum(n["bytes"] for n in nodes),
        "lines": sum(n["lines"] for n in nodes),
        "words": sum(n["words"] for n in nodes),
        "degree": 0,
        "isHub": True,
        "content": (
            "# Faber MCP\n\n"
            f"Central hub covering **{len(nodes)} markdown files** across the entire repository.\n\n"
            "- All `mcp/` packages & suite READMEs\n"
            "- All `skills/` (`SKILL.md` + `references/*.md`)\n"
            "- All root docs & `rules/`\n"
        ),
    }
    nodes.append(hub_node)
    for n in nodes[:-1]:
        parts = n["path"].split("/")
                                                                                               
        if (
            n["group"] == "docs"
            or (n["group"] == "mcp" and len(parts) == 3 and parts[2] == "README.md")
            or (n["group"] == "skills" and len(parts) == 3 and parts[2] == "SKILL.md")
        ):
            add_edge(hub_id, n["id"], "hub")

    edges = [{"source": a, "target": b, "kind": k} for (a, b), k in edge_map.items()]
    for e in edges:
        nodes[e["source"]]["degree"] += 1
        nodes[e["target"]]["degree"] += 1

    ranked = sorted(nodes, key=lambda n: (-n["degree"], -n["bytes"], n["path"]))
    for rank, n in enumerate(ranked, start=1):
        n["rank"] = rank

    group_counts: dict[str, int] = {}
    for n in nodes:
        group_counts[n["group"]] = group_counts.get(n["group"], 0) + 1

    real_nodes = [n for n in nodes if not n.get("isHub")]
    return {
        "nodes": nodes,
        "edges": edges,
        "stats": {
            "files": len(real_nodes),
            "edges": len(edges),
            "groups": group_counts,
            "bytes": sum(n["bytes"] for n in real_nodes),
            "lines": sum(n["lines"] for n in real_nodes),
            "words": sum(n["words"] for n in real_nodes),
        },
    }

def main() -> int:
    graph_dir = Path(__file__).resolve().parent
    default_root = graph_dir.parent
    default_template = graph_dir / "template.html"
    default_out = graph_dir / "index.html"

    parser = argparse.ArgumentParser(description="Build monochrome knowledge graph HTML of all repo .md files.")
    parser.add_argument("--dir", type=Path, default=default_root, help="Root folder to scan (default: repo root).")
    parser.add_argument("--out", type=Path, default=default_out, help="Output HTML file path.")
    parser.add_argument("--no-content", action="store_true", help="Omit raw markdown text for smaller HTML.")
    parser.add_argument("--open", action="store_true", help="Open generated index.html in default browser.")
    args = parser.parse_args()

    target_dir = args.dir.resolve()
    if not target_dir.is_dir():
        print(f"ERROR: Directory not found: {target_dir}", file=sys.stderr)
        return 1
    if not default_template.is_file():
        print(f"ERROR: Template not found: {default_template}", file=sys.stderr)
        return 1

    data = build_graph(target_dir, include_content=not args.no_content)
    safe_json = json.dumps(data, ensure_ascii=False).replace("</script>", "<\\/script>")
    html = default_template.read_text(encoding="utf-8").replace("__GRAPH_DATA_JSON__", safe_json)

    args.out.parent.mkdir(parents=True, exist_ok=True)
    args.out.write_text(html, encoding="utf-8")

    st = data["stats"]
    print(f"Built {args.out}")
    print(
        f"Scanned {st['files']} .md files | {st['edges']} links | "
        f"{st['lines']:,} lines | {st['words']:,} words | {st['bytes']:,} bytes"
    )
    print(f"Groups: {st['groups']}")
    print(f"Open directly in browser (no server needed): file:///{args.out.resolve().as_posix()}")

    if args.open:
        webbrowser.open(args.out.resolve().as_uri())
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
