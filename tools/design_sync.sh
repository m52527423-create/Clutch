#!/usr/bin/env bash
# The design generator (design/gen) writes canvas screens with absolute paths:
#   /home/claude/gen                 — generator scripts and their base HTML
#   /home/claude/clutch-bg/project   — canvas screens (*.dc.html, canvas.json)
# This script copies between those working folders and the repo.
#   tools/design_sync.sh in       — working folders -> repo (after changing the design)
#   tools/design_sync.sh restore  — repo -> working folders (fresh machine)
set -euo pipefail
REPO="$(cd "$(dirname "$0")/.." && pwd)"
GEN=/home/claude/gen
CANVAS=/home/claude/clutch-bg/project
case "${1:-}" in
  in)
    mkdir -p "$REPO/design/gen" "$REPO/design/canvas"
    cp "$GEN"/*.py "$GEN"/*.html "$GEN"/*.json "$GEN"/*.md "$GEN"/*.js "$REPO/design/gen/" 2>/dev/null || true
    for f in "$CANVAS"/*; do
      n="$(basename "$f")"
      [[ "$n" =~ ^T ]] && continue   # temporary test boards
      cp "$f" "$REPO/design/canvas/"
    done
    ;;
  restore)
    mkdir -p "$GEN" "$CANVAS"
    cp "$REPO/design/gen/"* "$GEN/"
    cp "$REPO/design/canvas/"* "$CANVAS/"
    ;;
  *) echo "usage: $0 in|restore"; exit 1 ;;
esac
