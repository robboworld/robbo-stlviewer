#!/usr/bin/env bash
# Build the learner view (React + Vite, react/student_view) into the XBlock package
# as stl_viewer/public/stl-viewer.{js,css}. Runs in a throwaway node:22 container,
# so the host needs only Docker.
# Copyright (C) 2026 Robbo <https://robbo.ru>
# SPDX-License-Identifier: AGPL-3.0-only
# Part of the Robbo STL viewer XBlock. See NOTICE at repository root.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
APP="$ROOT/react/student_view"
NODE_IMAGE="${NODE_IMAGE:-node:22-bookworm}"

# --network host: throwaway containers on the default bridge may have no DNS for npm.
# Dependencies come from package-lock.json (npm ci); .npmrc turns install scripts off.
docker run --rm --network host --user "$(id -u):$(id -g)" \
  -e HOME=/tmp -e npm_config_cache=/tmp/.npm -e npm_config_audit=false -e npm_config_fund=false \
  -e npm_config_update_notifier=false \
  -v "$ROOT":/repo -w /repo/react/student_view "$NODE_IMAGE" \
  sh -c '[ -d node_modules ] || npm ci --no-progress; npx vite build'

ls -l "$ROOT/stl_viewer/public"
