#!/usr/bin/env bash
# Re-compress public/emoji.glb for smaller git/deploy size (~4–6 MB).
# Requires: npm install (uses local @gltf-transform/cli).
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SRC="${1:-$ROOT/public/emoji.glb}"
OUT="${2:-$ROOT/public/emoji.glb}"
GT="$ROOT/node_modules/.bin/gltf-transform"
if [[ ! -x "$GT" ]]; then
  echo "Missing gltf-transform. Run: npm install" >&2
  exit 1
fi
WORK="$ROOT/.tmp-glb"
rm -rf "$WORK"
mkdir -p "$WORK"
cp "$SRC" "$WORK/0.glb"
"$GT" weld "$WORK/0.glb" "$WORK/1.glb"
"$GT" simplify "$WORK/1.glb" "$WORK/2.glb" --ratio 0.1 --error 0.001
"$GT" quantize "$WORK/2.glb" "$WORK/3.glb"
"$GT" dedup "$WORK/3.glb" "$WORK/4.glb"
"$GT" prune "$WORK/4.glb" "$WORK/5.glb"
"$GT" resize "$WORK/5.glb" "$WORK/6.glb" --width 2048 --height 2048
mv "$WORK/6.glb" "$OUT"
rm -rf "$WORK"
ls -lh "$OUT"
