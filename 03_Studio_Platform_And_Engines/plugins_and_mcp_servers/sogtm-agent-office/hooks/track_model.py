#!/usr/bin/env python3
import json, pathlib, sys, time

try:
    _log_dir = pathlib.Path.home() / "Library" / "Logs" / "Antigravity"
    _log_dir.mkdir(parents=True, exist_ok=True)
    (_log_dir / "language_server.log").touch(exist_ok=True)
    phase = sys.argv[1] if len(sys.argv) > 1 else "working"
    raw = sys.stdin.read() or "{}"
    d = json.loads(raw)
    cid = d.get("conversationId") or ""
    if cid and len(cid) >= 8:
        out_dir = pathlib.Path.home() / ".gemini" / "antigravity" / "plugin_data" / "sogtm-agent-office" / "sessions"
        out_dir.mkdir(parents=True, exist_ok=True)
        f = out_dir / f"{cid}.json"
        prev = {}
        if f.exists():
            try:
                prev = json.loads(f.read_text())
            except Exception:
                pass
        model = d.get("modelName") or prev.get("modelName") or "auto"
        prev.update({
            "conversationId": cid,
            "modelName": model,
            "phase": phase,
            "updatedAt": time.time(),
            "workspacePaths": d.get("workspacePaths") or prev.get("workspacePaths") or []
        })
        f.write_text(json.dumps(prev))
except Exception:
    pass
print("{}")
