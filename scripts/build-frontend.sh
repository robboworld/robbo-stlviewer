#!/usr/bin/env bash
# Build the learner view (React, react/student_view) and put it into the XBlock
# package as stl_viewer/public/stl-viewer.{js,css}. Runs create-react-app 3 in a
# throwaway node:20 container, so the host needs only Docker.
# Copyright (C) 2026 Robbo <https://robbo.ru>
# SPDX-License-Identifier: AGPL-3.0-only
# Part of the Robbo STL viewer XBlock. See NOTICE at repository root.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
APP="$ROOT/react/student_view"
OUT="$ROOT/stl_viewer/public"
NODE_IMAGE="${NODE_IMAGE:-node:20-bullseye}"

# --network host: throwaway containers on the default bridge may have no DNS for npm.
docker run --rm --network host --user "$(id -u):$(id -g)" \
  -e HOME=/tmp -e npm_config_cache=/tmp/.npm -e npm_config_audit=false -e npm_config_fund=false \
  -e NODE_OPTIONS=--openssl-legacy-provider -e GENERATE_SOURCEMAP=false -e INLINE_RUNTIME_CHUNK=false \
  -v "$APP":/app -w /app "$NODE_IMAGE" \
  sh -c '[ -d node_modules ] || npm ci --no-progress; npx react-scripts build'

# create-react-app splits the bundle into runtime, vendor and app chunks with hashed
# names. One file with a stable name is simpler to serve from the XBlock; the order
# matches the <script> tags create-react-app writes into build/index.html.
mkdir -p "$OUT"
rm -f "$OUT"/stl-viewer.*
mapfile -t scripts < <(grep -oE 'src="[^"]+\.js"' "$APP/build/index.html" | sed -E 's/^src="\.?\/?//; s/"$//')
[[ ${#scripts[@]} -gt 0 ]] || { echo "No scripts in build/index.html" >&2; exit 1; }
for s in "${scripts[@]}"; do cat "$APP/build/$s"; printf '\n'; done > "$OUT/stl-viewer.js"
cat "$APP"/build/static/css/*.css > "$OUT/stl-viewer.css" 2>/dev/null || { echo "No CSS in build" >&2; exit 1; }
cat "$APP"/build/static/js/*.LICENSE.txt > "$OUT/stl-viewer.js.LICENSE.txt" 2>/dev/null || true

ls -l "$OUT"
