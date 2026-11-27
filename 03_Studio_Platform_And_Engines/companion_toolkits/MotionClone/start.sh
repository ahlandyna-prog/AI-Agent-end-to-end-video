#!/usr/bin/env bash
set -euo pipefail

PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
export PATH="/opt/homebrew/bin:/usr/local/bin:$HOME/.local/bin:$HOME/.npm-global/bin:$PATH"

cd "$PROJECT_ROOT"

PYTHON_BIN="$PROJECT_ROOT/.venv/bin/python"
if [[ ! -x "$PYTHON_BIN" ]]; then
  SYS_PY="$(command -v python3.11 || command -v python3)"
  "$SYS_PY" -m venv "$PROJECT_ROOT/.venv"
fi

DEPS_MARKER="$PROJECT_ROOT/.venv/frameforge-ready"
if [[ ! -f "$DEPS_MARKER" ]]; then
  "$PYTHON_BIN" -m pip install -r "$PROJECT_ROOT/requirements.lock.txt"
  touch "$DEPS_MARKER"
fi

if [[ ! -f "$PROJECT_ROOT/hyperframes/node_modules/hyperframes/package.json" ]]; then
  npm ci --prefix "$PROJECT_ROOT/hyperframes" --no-fund --no-audit
fi

if [[ ! -d "$PROJECT_ROOT/remotion/node_modules/@remotion/renderer" ]]; then
  npm ci --prefix "$PROJECT_ROOT/remotion" --no-fund --no-audit
fi

if ! curl -fsS --max-time 3 "http://127.0.0.1:4319/api/status" >/dev/null 2>&1; then
  nohup "$PYTHON_BIN" -m uvicorn app.server:app --host 127.0.0.1 --port 4319 \
    >"$PROJECT_ROOT/server.log" 2>"$PROJECT_ROOT/server-error.log" &
  for _ in {1..30}; do
    sleep 0.5
    if curl -fsS --max-time 2 "http://127.0.0.1:4319/api/status" >/dev/null 2>&1; then
      break
    fi
  done
fi

if ! curl -fsS --max-time 3 "http://127.0.0.1:4319/api/status" >/dev/null 2>&1; then
  echo "MotionClone could not start. Check $PROJECT_ROOT/server-error.log" >&2
  exit 1
fi

echo "MotionClone is running at http://127.0.0.1:4319 (Studio: http://127.0.0.1:4319/?workspace=1)"
if [[ "${1:-}" != "--no-open" ]] && command -v open >/dev/null 2>&1; then
  open "http://127.0.0.1:4319/?workspace=1"
fi
