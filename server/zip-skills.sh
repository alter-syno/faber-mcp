#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SKILLS_DIR="${1:-$SCRIPT_DIR/../skills}"
OUT_DIR="${2:-$SCRIPT_DIR/downloads}"
INCLUDE_LOCAL="${INCLUDE_LOCAL:-0}"

LOCAL_ONLY="faber-api faber-docker faber-env faber-logs faber-mail faber-migrate faber-nosql faber-ports faber-run-dev faber-seed faber-sql secret-injector"

is_local_only() {
  local target="$1"
  for s in $LOCAL_ONLY; do
    if [[ "$s" == "$target" ]]; then
      return 0
    fi
  done
  return 1
}

if [[ ! -d "$SKILLS_DIR" ]]; then
  echo "Skills directory not found: $SKILLS_DIR" >&2
  exit 1
fi

mkdir -p "$OUT_DIR"
rm -f "$OUT_DIR"/*.zip

STAGE="$(mktemp -d)"
trap 'rm -rf "$STAGE"' EXIT

COUNT=0
for dir in "$SKILLS_DIR"/*/; do
  [[ -d "$dir" ]] || continue
  name="$(basename "$dir")"
  if [[ "$INCLUDE_LOCAL" != "1" ]] && is_local_only "$name"; then
    continue
  fi
  [[ -f "$dir/SKILL.md" ]] || continue

  (cd "$SKILLS_DIR" && zip -rq "$OUT_DIR/$name.zip" "$name")
  cp -R "$dir" "$STAGE/$name"
  COUNT=$((COUNT + 1))
done

(cd "$STAGE" && zip -rq "$OUT_DIR/faber-web-skills.zip" .)
echo "Packaged $COUNT skill zip(s) + faber-web-skills.zip into $OUT_DIR"
