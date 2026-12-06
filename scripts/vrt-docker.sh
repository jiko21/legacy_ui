#!/bin/sh
# CI と同じ Playwright イメージ(Linux)で VRT を実行する。
# 使い方: scripts/vrt-docker.sh [playwright test に渡す引数。例: --update-snapshots]
set -eu
IMAGE="mcr.microsoft.com/playwright:v1.65.2-noble"
# Git Bash では Windows 形式のパス(C:/...)でないと Docker が正しくマウントできない
ROOT="$(pwd -W 2>/dev/null || pwd)"
# ホストの node_modules(Windows/macOS 用)と混ざらないよう、コンテナ側は名前付きボリュームを使う
MSYS_NO_PATHCONV=1 docker run --rm \
  -v "$ROOT:/work" -v legacy_ui_node_modules:/work/node_modules -w /work \
  -e CI=1 "$IMAGE" \
  sh -c 'npm i -g pnpm@12.15.0 >/dev/null 2>&1 && pnpm install --frozen-lockfile && pnpm exec playwright test "$@"' sh "$@"
