#!/usr/bin/env bash
# Usage: bash InjectSecrets.sh <input-file> [project-root] [--delete-input]
# Holds no secrets and never prints values.
set -euo pipefail
input="${1:?input file required}"; root="${2:-.}"; flag="${3:-}"
[ -f "$input" ] || { echo "Input file not found"; exit 1; }
case "$(basename "$0")" in inject-secrets-tmp*) trap 'rm -f "$0"' EXIT ;; esac

matched="$(mktemp)"; problems=0
clean() { sed -e '1s/^\xef\xbb\xbf//' -e 's/\r$//' -e 's/^export //' "$1"; }

while IFS= read -r example; do
  dir="$(dirname "$example")"; name="$(basename "$example")"
  case "$name" in
    .env.local.example) target="$dir/.env.local" ;;
    *) target="$dir/.env"
       if ls "$dir"/next.config.* >/dev/null 2>&1; then target="$dir/.env.local"; fi ;;
  esac
  if git -C "$dir" rev-parse --is-inside-work-tree >/dev/null 2>&1 &&
     ! git -C "$dir" check-ignore -q "$(basename "$target")"; then
    echo "SKIPPED $target: not git-ignored"; problems=1; continue
  fi
  while IFS= read -r line; do
    case "$line" in ''|'#'*) continue ;; *=*) ;; *) continue ;; esac
    key="${line%%=*}"; val="${line#*=}"
    [[ "$key" =~ ^[A-Za-z_][A-Za-z0-9_]*$ ]] || continue
    clean "$example" | grep -q "^${key}=" || continue
    [ -f "$target" ] || (umask 077; : > "$target")
    tmp="$(mktemp)"
    K="$key" V="$val" awk '
      index($0, ENVIRON["K"] "=") == 1 { if (!done) print ENVIRON["K"] "=" ENVIRON["V"]; done=1; next }
      { print }
      END { if (!done) print ENVIRON["K"] "=" ENVIRON["V"] }' "$target" > "$tmp"
    cat "$tmp" > "$target"; rm -f "$tmp"
    echo "$key" >> "$matched"; echo "SET $key -> $target"
  done < <(clean "$input"; echo)
done < <(find "$root" \( -name node_modules -o -name .git -o -name vendor \) -prune -o \
  -type f \( -name '.env.example' -o -name '.env.local.example' -o -name '.env.template' \) -print)

while IFS= read -r line; do
  case "$line" in ''|'#'*) continue ;; *=*) ;; *) continue ;; esac
  key="${line%%=*}"
  grep -qx -- "$key" "$matched" || { echo "NOT SET $key: not listed in any example file (or target skipped)"; problems=1; }
done < <(clean "$input"; echo)
rm -f "$matched"

if [ "$flag" = "--delete-input" ] && [ "$problems" -eq 0 ]; then rm -f "$input"; echo "Input file deleted"; fi
exit "$problems"
