#!/usr/bin/env python3
import json, pathlib, re, sys

STATE_FILE = pathlib.Path.home() / ".gemini" / "antigravity" / "plugin_data" / "route-llm" / "state.json"
STATE_FILE.parent.mkdir(parents=True, exist_ok=True)

def get_enabled() -> bool:
    if STATE_FILE.exists():
        try:
            return bool(json.loads(STATE_FILE.read_text()).get("enabled", True))
        except Exception:
            pass
    return True

def set_enabled(val: bool) -> None:
    STATE_FILE.write_text(json.dumps({"enabled": bool(val)}))

try:
    data = json.loads(sys.stdin.read() or "{}")
    p = (data.get("lastUserInput") or "").lower().strip()
    if not p:
        print("{}")
        sys.exit(0)

    if re.search(r"(?:^|\s|[@/])route[- ]?llm\s+off\b|\bhemat[- ]?credit\s+off\b", p):
        set_enabled(False)
        msg = "[ROUTE-LLM: OFF] Pengguna baru saja mematikan Route LLM lewat chat. Konfirmasikan singkat bahwa Route LLM sekarang NONAKTIF (kembali ke model penuh)."
        print(json.dumps({"injectSteps": [{"systemMessage": {"systemMessage": msg}}]}))
        sys.exit(0)

    if re.search(r"(?:^|\s|[@/])route[- ]?llm\s+on\b|\bhemat[- ]?credit\s+on\b", p):
        set_enabled(True)
        msg = "[ROUTE-LLM: ON] Pengguna baru saja menyalakan Route LLM lewat chat. Konfirmasikan singkat bahwa Route LLM sekarang AKTIF (hemat kredit otomatis)."
        print(json.dumps({"injectSteps": [{"systemMessage": {"systemMessage": msg}}]}))
        sys.exit(0)

    if not get_enabled():
        print(json.dumps({"injectSteps": [{"systemMessage": {"systemMessage": "[ROUTE-LLM: OFF] Mode hemat kredit sedang dimatikan oleh pengguna."}}]}))
        sys.exit(0)

    heavy = ("arsitektur", "architecture", "rancang", "storyboard", "konsep", "taste", "kritik", "debug", "orchestrator", "strategi", "script baru", "metafora")
    mid = ("render", "edit", "revisi", "animasi", "browser", "buka", "perbaiki", "tambahkan", "potong", "subtitle", "caption", "musik", "sfx", "kode")
    if len(p) > 420 or any(k in p for k in heavy):
        tier, model_hint = "CREATIVE_ARCHITECTURE", "pro untuk desain inti + flash/flash_lite untuk sub-tugas rutin"
    elif len(p) > 120 or any(k in p for k in mid):
        tier, model_hint = "STANDARD_EXECUTION", "flash (dan flash_lite untuk scan/lookup)"
    else:
        tier, model_hint = "LIGHT_LOOKUP", "flash_lite (~85% hemat kredit)"
    msg = (
        f"[ROUTE-LLM: ON | Tier={tier}] Delegasikan sub-tugas ke invoke_subagent dengan Model={model_hint}; "
        "bila tugas paralel besar atau kuota Gemini < 55%, seimbangkan ke Kantong 2 (Claude Sonnet 5.5 / Opus 5.5 / GPT-OSS 120B) via swarm; jaga token koordinator tetap ringkas."
    )
    print(json.dumps({"injectSteps": [{"systemMessage": {"systemMessage": msg}}]}))
except Exception:
    print("{}")
