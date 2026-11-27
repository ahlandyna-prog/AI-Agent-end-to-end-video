#!/usr/bin/env python3
"""
SOGTM Self-Learning Loop, Auto-Syncing Obsidian Brain, FTS5 Cross-Session Recall, & Smart LLM Credit Router (/route-llm).

Subcommands:
  python3 .agents/memory/sogtm_brain.py sync-brain [--force] [--artifact-html PATH]
  python3 .agents/memory/sogtm_brain.py skill-create --slug NAME --description DESC (--body TEXT | --body-file FILE)
  python3 .agents/memory/sogtm_brain.py skill-patch --slug NAME --heading TITLE (--content TEXT | --content-file FILE)
  python3 .agents/memory/sogtm_brain.py remember --category CAT --title TITLE --summary TEXT
  python3 .agents/memory/sogtm_brain.py profile-add --bullet TEXT
  python3 .agents/memory/sogtm_brain.py index-fts5
  python3 .agents/memory/sogtm_brain.py recall "search query" [--limit 8]
  python3 .agents/memory/sogtm_brain.py router <on|off|status|classify> [--prompt TEXT]
  python3 .agents/memory/sogtm_brain.py hook <session-start|pre-invocation|stop>
"""
from __future__ import annotations

import argparse
import datetime as dt
import hashlib
import json
import os
import re
import sqlite3
import sys
from pathlib import Path

HERMES_DIR = Path(__file__).resolve().parent
WS = HERMES_DIR.parents[1]
MEMORY_MD = HERMES_DIR / "MEMORY.md"
PROFILE_MD = HERMES_DIR / "USER_PROFILE.md"
ROUTER_JSON = Path.home() / ".gemini" / "antigravity" / "plugin_data" / "route-llm" / "state.json"
BRAIN_STATE_JSON = HERMES_DIR / "brain_sync_state.json"
LEARNING_LOG = HERMES_DIR / "learning_log.jsonl"
PEER_INSIGHTS_JSON = HERMES_DIR / "peer_insights.json"
FTS_DB = HERMES_DIR / "recall_fts5.db"
BRAIN_HTML_WS = WS / "Otak_Agent_SOGTM_Obsidian_Graph.html"
BRAIN_HTML_PKG = WS / "Paket_Setup_Agent_SOGTM_Offline" / "Otak_Agent_SOGTM_Obsidian_Graph.html"
AGY_BRAIN_ROOT = Path.home() / ".gemini" / "antigravity" / "brain"

CLUSTERS = {
    "core": {"label": "Otak Pusat & Rules", "color": "#a855f7"},
    "adaptive_memory": {"label": "Memori Adaptif & Profil User", "color": "#f43f5e"},
    "subagents": {"label": "11 Subagent & /route-llm", "color": "#ec4899"},
    "engines": {"label": "Quad-Engine & GSAP/Remotion", "color": "#38bdf8"},
    "trainer": {"label": "MotionClone & Taste Anti-Slop", "color": "#f59e0b"},
    "animation": {"label": "Gaya Animasi 2D/3D & Visual", "color": "#10b981"},
    "editing": {"label": "Master Video Editor & Pin01-08", "color": "#f97316"},
    "cinematography": {"label": "Kamera, Shotcraft & Tipografi", "color": "#06b6d4"},
    "audio": {"label": "Audio, VO, Foley & Caption", "color": "#eab308"},
    "curriculum": {"label": "Kurikulum L&D, Naskah & TCUC", "color": "#6366f1"},
    "production": {"label": "Format Promo, UI Demo & Bisnis", "color": "#94a3b8"},
}


# ---------------------------------------------------------------------------
# 1. Router State & Prompt Complexity Classifier (Smart LLM Credit Router)
# ---------------------------------------------------------------------------
def load_router_state() -> dict:
    if ROUTER_JSON.exists():
        try:
            return json.loads(ROUTER_JSON.read_text(encoding="utf-8"))
        except Exception:
            pass
    return {"enabled": False, "updated_at": None, "default_subagent_tier": "auto"}


def save_router_state(enabled: bool) -> dict:
    state = {
        "enabled": bool(enabled),
        "updated_at": dt.datetime.now(dt.timezone.utc).isoformat(),
        "default_subagent_tier": "auto",
    }
    ROUTER_JSON.write_text(json.dumps(state, indent=2), encoding="utf-8")
    return state


def classify_prompt_tier(prompt: str) -> dict:
    p = (prompt or "").lower().strip()
    heavy_kw = (
        "arsitektur", "architecture", "rancang", "storyboard", "konsep", "taste", "kritik", "critique",
        "debug", "kenapa error", "refactor besar", "orchestrator", "strategi", "script baru", "metafora",
        "/sogtm-orchestrator-learning-video", "review kualitas", "desain",
    )
    mid_kw = (
        "render", "edit", "revisi", "animasi", "browser", "buka", "perbaiki scene", "tambahkan",
        "potong", "subtitle", "caption", "musik", "sfx", "kode", "implement",
    )
    if len(p) > 420 or any(k in p for k in heavy_kw):
        return {
            "tier": "pro_coordinator_with_tiered_workers",
            "subagent_mapping": {
                "bulk_scan_json_sfx_logs": "flash_lite",
                "scene_code_browser_routine_qc": "flash",
                "creative_direction_and_complex_debug": "pro",
            },
            "reason": "Tugas kreatif/arsitektur multi-tahap: Koordinator merancang inti, lalu delegasikan sub-tugas rutin ke flash_lite & flash.",
        }
    if len(p) > 120 or any(k in p for k in mid_kw):
        return {
            "tier": "flash",
            "subagent_mapping": {
                "primary_worker": "flash",
                "file_scan_or_lookup": "flash_lite",
            },
            "reason": "Tugas eksekusi menengah: delegasikan pengerjaan teknis ke invoke_subagent(Model='flash') & lookup ke 'flash_lite' untuk hemat ~60% kredit.",
        }
    return {
        "tier": "flash_lite",
        "subagent_mapping": {"primary_worker": "flash_lite"},
        "reason": "Tugas ringan/lookup cepat: gunakan jawaban sangat ringkas atau invoke_subagent(Model='flash_lite') untuk hemat ~85% kredit.",
    }


# ---------------------------------------------------------------------------
# 2. Persistent Memory & User Profile Parser / Manager
# ---------------------------------------------------------------------------
def parse_memory_entries() -> list[dict]:
    if not MEMORY_MD.exists():
        return []
    txt = MEMORY_MD.read_text(encoding="utf-8", errors="replace")
    entries = []
    blocks = re.split(r"^###\s+\[(MEM-\d+)\]\s+(.+)$", txt, flags=re.M)
    for i in range(1, len(blocks), 3):
        mid, title, body = blocks[i].strip(), blocks[i + 1].strip(), blocks[i + 2]
        cat_m = re.search(r"-\s+\*\*Category\*\*:\s*`([^`]+)`", body)
        sum_m = re.search(r"-\s+\*\*Summary\*\*:\s*(.+)", body)
        entries.append(
            {
                "id": mid,
                "title": title,
                "category": cat_m.group(1) if cat_m else "general",
                "summary": sum_m.group(1).strip() if sum_m else body.strip()[:240],
            }
        )
    return entries


def append_memory(category: str, title: str, summary: str) -> dict:
    entries = parse_memory_entries()
    for e in entries:
        if e["title"].lower() == title.lower():
            return {"status": "exists", "entry": e}
    next_num = len(entries) + 1
    mid = f"MEM-{next_num:03d}"
    today = dt.date.today().isoformat()
    clean_sum = " ".join(summary.strip().splitlines())
    block = f"\n### [{mid}] {title.strip()}\n- **Category**: `{category.strip()}`\n- **Updated**: `{today}`\n- **Summary**: {clean_sum}\n"
    if not MEMORY_MD.exists():
        MEMORY_MD.write_text("# SOGTM Agent Persistent Memory (`MEMORY.md`)\n\n## Entries\n", encoding="utf-8")
    with MEMORY_MD.open("a", encoding="utf-8") as fh:
        fh.write(block)
    log_learning("remember", {"id": mid, "category": category, "title": title})
    curate_peer_insights()
    sync_brain(force=True)
    index_fts5()
    return {"status": "created", "id": mid, "title": title}


def append_profile(bullet: str) -> dict:
    clean = " ".join(bullet.strip().splitlines())
    if not PROFILE_MD.exists():
        PROFILE_MD.write_text("# Dialectic User Profile & Taste Model (`USER_PROFILE.md`)\n\n## Core Preferences\n", encoding="utf-8")
    cur = PROFILE_MD.read_text(encoding="utf-8", errors="replace")
    if clean.lower() in cur.lower():
        return {"status": "exists"}
    with PROFILE_MD.open("a", encoding="utf-8") as fh:
        fh.write(f"- {clean}\n")
    log_learning("profile_add", {"bullet": clean})
    curate_peer_insights()
    sync_brain(force=True)
    index_fts5()
    return {"status": "added", "bullet": clean}


def curate_peer_insights() -> dict:
    """Zero-token local cross-agent knowledge curation from MEMORY, USER_PROFILE, portfolio, and REVISI_SOGTM."""
    mems = parse_memory_entries()
    profile_bullets: list[str] = []
    if PROFILE_MD.exists():
        for raw_line in PROFILE_MD.read_text(encoding="utf-8", errors="replace").splitlines():
            s = raw_line.strip()
            if s.startswith("- "):
                profile_bullets.append(s[2:].strip())

    approved_units = 0
    revision_units = 0
    portfolio_path = Path.home() / ".sogtm-studio" / "ld-portfolio.json"
    if portfolio_path.exists():
        try:
            pdata = json.loads(portfolio_path.read_text(encoding="utf-8"))
            for u in (pdata.get("units") or {}).values():
                st = str(u.get("status") or "").lower()
                if st == "approved":
                    approved_units += 1
                elif st in ("revision", "review"):
                    revision_units += 1
        except Exception:
            pass

    revisi_notes: list[str] = []
    try:
        revisi_files = sorted(
            [p for p in WS.glob("*/REVISI_SOGTM.md") if not p.parent.name.startswith(".")],
            key=lambda p: p.stat().st_mtime,
            reverse=True,
        )[:10]
        for rf in revisi_files:
            txt = rf.read_text(encoding="utf-8", errors="replace")
            for ln in txt.splitlines():
                s = ln.strip()
                if (s.startswith("- ") or s.startswith("* ") or re.match(r"^\d+\.", s)) and len(s) > 12:
                    clean_note = re.sub(r"^[-*\d.\s]+", "", s).strip()
                    if clean_note and clean_note not in revisi_notes:
                        revisi_notes.append(f"{rf.parent.name}: {clean_note[:140]}")
                        if len(revisi_notes) >= 5:
                            break
            if len(revisi_notes) >= 5:
                break
    except Exception:
        pass

    latest_mem = mems[-1] if mems else None
    mem_hint = f"[{latest_mem['id']}] {latest_mem['title']}: {latest_mem['summary'][:120]}" if latest_mem else "Terapkan Zero-Overlap 60px & camNull linear."
    prof_hint = profile_bullets[-1][:130] if profile_bullets else "Gunakan EYD Rp tanpa spasi + nilai USD ($)."
    rev_hint = revisi_notes[0] if revisi_notes else "Pertahankan tempo VO alami, transisi mulus, dan Safe Margin 10% LMS."

    peer_cards = [
        {
            "pair": "QA & Forensics Auditor → Lead 2D/3D Motion Animator",
            "topic": "Anti-Overlap, Safe Margin 10% & 2-Bone IK",
            "insight": f"Hasil QC audit: pastikan 0% overlap kartu (jarak >=60px), skala seragam zero-skew, & kaki pijakan 0px slip. {mem_hint[:90]}",
            "source": f"MEMORY.md ({len(mems)} entri)",
        },
        {
            "pair": "Audio & Sound Engineer → Scriptwriter & VO Director",
            "topic": "Lembah Hening VO <= -50 dB, Backsound & Pop-Up 1:1",
            "insight": "Potong klausa VO hanya pada lembah hening <= -50 dB, hindari SFX di zoom kamera, dan kunci master + backsound ducking di -14.0 LUFS / -1.0 dBTP.",
            "source": "animator-motion-engine-memory.md",
        },
        {
            "pair": "Executive Producer → Semua Tim Studio",
            "topic": "Standar Preferensi User & Biaya EYD + USD",
            "insight": f"Wajib dipakai di setiap output & revisi: {prof_hint}",
            "source": f"USER_PROFILE.md ({len(profile_bullets)} preferensi)",
        },
        {
            "pair": "Typography & NLE Editor → Presenter & Stage Director",
            "topic": "CapCut Pill #057A7C 55% & CleanTH Default",
            "insight": "Kunci area bawah aman untuk subtitle 1 baris (Poppins SemiBold #057A7C 55%), wajah Presenter bersih tanpa teks default.",
            "source": "CapCut SOGTM Standard",
        },
        {
            "pair": "Storyboard & Art Director → Executive Producer",
            "topic": "4-Gate Approval & Catatan Revisi Studio :4173",
            "insight": f"Rangkuman revisi lintas proyek ({revision_units} review/revisi, {approved_units} approved): {rev_hint}",
            "source": f"ld-portfolio.json & REVISI_SOGTM.md ({len(revisi_notes)} catatan)",
        },
        {
            "pair": "Lead 2D/3D Motion Animator → QA & Forensics Auditor",
            "topic": "Lowercase Slug :4173 & WebCodecs 152fps",
            "insight": "Daftarkan proyek ke :4173 memakai slug lowercase, lampirkan timeline manifest per-scene & stem terpisah untuk toggle CC/WM & Auto-dB.",
            "source": "SOGTM Studio Development (:4173)",
        },
    ]

    for m in reversed(mems[-2:]):
        if m and not any(m["id"] in c["insight"] for c in peer_cards):
            peer_cards.append(
                {
                    "pair": f"◈ Second Brain → Tim Studio ({m['category']})",
                    "topic": f"[{m['id']}] {m['title']}",
                    "insight": m["summary"],
                    "source": "MEMORY.md",
                }
            )

    checklist = [
        f"Preferensi Utama: {prof_hint}",
        f"QC & Layout: 0% overlap (>=60px), Safe Margin 10%, Master -14.0 LUFS, {len(mems)} memori aktif.",
        f"Studio :4173 & Revisi: {rev_hint}",
        "4-Gate Pipeline wajib berjalan berurutan (Sampel VO -> Pilih Style -> Storyboard Preview -> Render + Auto-Open :4173).",
    ]

    result = {
        "updated_at": dt.datetime.now(dt.timezone.utc).isoformat(),
        "approved_units": approved_units,
        "revision_units": revision_units,
        "memories_count": len(mems),
        "profile_count": len(profile_bullets),
        "revisi_notes_count": len(revisi_notes),
        "leader_brief_checklist": checklist,
        "peer_cards": peer_cards,
    }
    try:
        PEER_INSIGHTS_JSON.write_text(json.dumps(result, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    except Exception:
        pass
    return result


def log_learning(action: str, detail: dict) -> None:
    rec = {"ts": dt.datetime.now(dt.timezone.utc).isoformat(), "action": action, **detail}
    with LEARNING_LOG.open("a", encoding="utf-8") as fh:
        fh.write(json.dumps(rec, ensure_ascii=False) + "\n")


# ---------------------------------------------------------------------------
# 3. Autonomous Skill Creation & Self-Improvement (skill_manage)
# ---------------------------------------------------------------------------
def skill_create(slug: str, description: str, body: str) -> dict:
    safe_slug = re.sub(r"[^a-z0-9-]+", "-", slug.lower()).strip("-")
    if not safe_slug:
        raise ValueError("Invalid skill slug.")
    skill_dir = WS / ".agents" / "skills" / safe_slug
    skill_dir.mkdir(parents=True, exist_ok=True)
    skill_md = skill_dir / "SKILL.md"
    clean_desc = " ".join(description.strip().splitlines()).replace('"', "'")
    content = f'---\nname: {safe_slug}\ndescription: "{clean_desc}"\n---\n\n{body.strip()}\n'
    skill_md.write_text(content, encoding="utf-8")
    log_learning("skill_create", {"slug": safe_slug, "path": str(skill_md.relative_to(WS))})
    sync_brain(force=True)
    index_fts5()
    return {"status": "created", "slug": safe_slug, "path": str(skill_md)}


def skill_patch(slug: str, heading: str, content: str) -> dict:
    skill_md = WS / ".agents" / "skills" / slug / "SKILL.md"
    if not skill_md.exists():
        raise FileNotFoundError(f"Skill not found: {skill_md}")
    existing = skill_md.read_text(encoding="utf-8", errors="replace")
    today = dt.date.today().isoformat()
    patch_block = f"\n\n---\n\n## [{today}] Self-Improvement: {heading.strip()}\n\n{content.strip()}\n"
    skill_md.write_text(existing.rstrip() + patch_block, encoding="utf-8")
    log_learning("skill_patch", {"slug": slug, "heading": heading})
    sync_brain(force=True)
    index_fts5()
    return {"status": "patched", "slug": slug, "path": str(skill_md)}


# ---------------------------------------------------------------------------
# 4. SQLite FTS5 Cross-Session Recall (BM25 over transcripts + memory + skills)
# ---------------------------------------------------------------------------
def get_db() -> sqlite3.Connection:
    conn = sqlite3.connect(str(FTS_DB))
    conn.execute("PRAGMA journal_mode=WAL")
    conn.execute(
        """
        CREATE TABLE IF NOT EXISTS index_state (
            source_key TEXT PRIMARY KEY,
            mtime REAL NOT NULL,
            byte_offset INTEGER NOT NULL DEFAULT 0
        )
        """
    )
    conn.execute(
        """
        CREATE VIRTUAL TABLE IF NOT EXISTS recall_docs USING fts5(
            doc_id UNINDEXED,
            kind,
            title,
            body,
            source_path UNINDEXED,
            created_at UNINDEXED,
            tokenize='porter unicode61'
        )
        """
    )
    return conn


def index_fts5() -> dict:
    conn = get_db()
    cur = conn.cursor()
    cur.execute("SELECT source_key, mtime, byte_offset FROM index_state")
    state = {r[0]: (float(r[1]), int(r[2])) for r in cur.fetchall()}
    added_docs = 0

    # A. Index Memory, User Profile, Rules, and Skills (replace when mtime changes)
    md_targets: list[tuple[str, Path]] = []
    if MEMORY_MD.exists():
        md_targets.append(("memory", MEMORY_MD))
    if PROFILE_MD.exists():
        md_targets.append(("user_profile", PROFILE_MD))
    if (WS / "AGENTS.md").exists():
        md_targets.append(("rule", WS / "AGENTS.md"))
    for rf in sorted((WS / ".agents" / "rules").glob("*.md")):
        md_targets.append(("rule", rf))
    for sf in sorted((WS / ".agents" / "skills").glob("*/SKILL.md")):
        md_targets.append(("skill", sf))

    for kind, path in md_targets:
        key = f"md:{path}"
        st = path.stat()
        if key in state and abs(state[key][0] - st.st_mtime) < 1e-3:
            continue
        txt = path.read_text(encoding="utf-8", errors="replace")[:64000]
        title = path.parent.name if path.name == "SKILL.md" else path.name
        cur.execute("DELETE FROM recall_docs WHERE doc_id = ?", (key,))
        cur.execute(
            "INSERT INTO recall_docs(doc_id, kind, title, body, source_path, created_at) VALUES (?, ?, ?, ?, ?, ?)",
            (key, kind, title, txt, str(path), dt.datetime.fromtimestamp(st.st_mtime).isoformat()),
        )
        if path == MEMORY_MD:
            cur.execute("DELETE FROM recall_docs WHERE doc_id LIKE 'mem_entry:%'")
            for e in parse_memory_entries():
                ekey = f"mem_entry:{e['id']}"
                etitle = f"[{e['id']}] {e['title']}"
                ebody = f"[{e['id']}] {e['title']} ({e['category']}): {e['summary']}"
                cur.execute(
                    "INSERT INTO recall_docs(doc_id, kind, title, body, source_path, created_at) VALUES (?, ?, ?, ?, ?, ?)",
                    (ekey, "memory", etitle, ebody, f"{path}#{e['id']}", dt.datetime.fromtimestamp(st.st_mtime).isoformat()),
                )
        cur.execute(
            "INSERT OR REPLACE INTO index_state(source_key, mtime, byte_offset) VALUES (?, ?, ?)",
            (key, st.st_mtime, st.st_size),
        )
        added_docs += 1

    # B. Incrementally index Antigravity conversation transcripts (append-only byte offset!)
    if AGY_BRAIN_ROOT.exists():
        for tr in AGY_BRAIN_ROOT.glob("*/.system_generated/logs/transcript.jsonl"):
            try:
                st = tr.stat()
                conv_id = tr.parents[2].name
                key = f"tr:{conv_id}"
                prev_mtime, prev_off = state.get(key, (0.0, 0))
                if abs(prev_mtime - st.st_mtime) < 1e-3 and prev_off == st.st_size:
                    continue
                if st.st_size < prev_off:
                    prev_off = 0
                with tr.open("rb") as fh:
                    fh.seek(prev_off)
                    chunk = fh.read()
                    new_off = fh.tell()
                for raw_line in chunk.splitlines():
                    if not raw_line.strip():
                        continue
                    try:
                        obj = json.loads(raw_line.decode("utf-8", errors="replace"))
                    except Exception:
                        continue
                    stype = obj.get("type", "")
                    if stype not in ("USER_INPUT", "PLANNER_RESPONSE"):
                        continue
                    content = (obj.get("content") or "").strip()
                    if len(content) < 20:
                        continue
                    step_idx = obj.get("step_index", 0)
                    doc_id = f"{conv_id}:{step_idx}"
                    cur.execute(
                        "INSERT INTO recall_docs(doc_id, kind, title, body, source_path, created_at) VALUES (?, ?, ?, ?, ?, ?)",
                        (
                            doc_id,
                            f"chat_{stype.lower()}",
                            f"Session {conv_id[:8]} step #{step_idx}",
                            content[:4000],
                            f"conversation://{conv_id}",
                            obj.get("created_at") or "",
                        ),
                    )
                    added_docs += 1
                cur.execute(
                    "INSERT OR REPLACE INTO index_state(source_key, mtime, byte_offset) VALUES (?, ?, ?)",
                    (key, st.st_mtime, new_off),
                )
            except Exception:
                continue

    conn.commit()
    total = cur.execute("SELECT count(*) FROM recall_docs").fetchone()[0]
    conn.close()
    return {"indexed_new_or_updated": added_docs, "total_searchable_chunks": total}


def recall_search(query: str, limit: int = 8) -> list[dict]:
    index_fts5()
    tokens = [t for t in re.findall(r"[a-zA-Z0-9_]+", query) if len(t) >= 2]
    if not tokens:
        return []
    fts_q = " OR ".join(f'"{t}"*' for t in tokens[:8])
    conn = get_db()
    rows = conn.execute(
        """
        SELECT kind, title, snippet(recall_docs, 3, '[', ']', ' … ', 28), source_path, created_at, bm25(recall_docs) AS score
        FROM recall_docs
        WHERE recall_docs MATCH ?
        ORDER BY score
        LIMIT ?
        """,
        (fts_q, limit),
    ).fetchall()
    conn.close()
    return [
        {"kind": r[0], "title": r[1], "snippet": r[2], "source": r[3], "created_at": r[4], "bm25": round(float(r[5]), 3)}
        for r in rows
    ]


# ---------------------------------------------------------------------------
# 5. Auto-Syncing Obsidian Brain Graph Generator
# ---------------------------------------------------------------------------
def compute_brain_fingerprint() -> str:
    h = hashlib.sha256()
    paths = (
        sorted((WS / ".agents" / "skills").glob("*/SKILL.md"))
        + sorted((WS / ".agents" / "plugins").glob("**/SKILL.md"))
        + sorted((WS / ".agents" / "rules").glob("*.md"))
        + [WS / "AGENTS.md", MEMORY_MD, PROFILE_MD, ROUTER_JSON]
    )
    for p in paths:
        if p.exists():
            st = p.stat()
            h.update(f"{p}:{st.st_size}:{int(st.st_mtime * 1000)}\n".encode())
    return h.hexdigest()


def parse_frontmatter(md_path: Path) -> tuple[str, str]:
    text = md_path.read_text(encoding="utf-8", errors="replace")
    name = md_path.parent.name
    desc = ""
    m = re.match(r"^---\s*\n(.*?)\n---", text, flags=re.S)
    if m:
        fm = m.group(1)
        nm = re.search(r"^name:\s*['\"]?([^'\"\n]+)['\"]?", fm, flags=re.M)
        if nm:
            name = nm.group(1).strip()
        dm = re.search(r"^description:\s*(?:>-\s*\n((?:[ \t]+.+\n?)+)|['\"]?(.+?)['\"]?\s*$)", fm, flags=re.M)
        if dm:
            raw = dm.group(1) or dm.group(2) or ""
            desc = " ".join(line.strip() for line in raw.splitlines()).strip()
    if not desc:
        for line in text.splitlines():
            s = line.strip()
            if s and not s.startswith("#") and not s.startswith("---"):
                desc = s[:220]
                break
    return name, desc[:280]


def classify_skill(slug: str) -> str:
    s = slug.lower()
    if s == "sogtm-orchestrator-learning-video":
        return "core"
    if s.startswith("mve-") or s in ("master-video-editor", "viral-video-editor", "beat-sync-editing", "short-form-video"):
        return "editing"
    if s.startswith("remotion") or s.startswith("hyperframes") or s.startswith("gsap") or s in ("sogtm-studio", "sogtm-studio-assets", "sogtm-studio-monitor", "lottie-animation", "threejs-animation", "shader-glsl", "manim"):
        return "engines"
    if "sound" in s or "audio" in s or "tts" in s or "music" in s or "caption" in s or s in ("sogtm-sound-designer",):
        return "audio"
    if any(k in s for k in ("2d", "3d", "kokbisa", "anidoodle", "collage", "whiteboard", "vox", "isometric", "ascii", "particle", "svg", "glassmorphism", "make-2d", "new-video", "render-video", "video-styles")):
        return "animation"
    if any(k in s for k in ("tcuc", "hpl", "pembelajaran", "bank-soal", "addie", "justifikasi", "script", "explainer", "presentation")):
        return "curriculum"
    if any(k in s for k in ("motion", "animation-principles", "shot", "color", "kinetic", "lower-thirds", "diagram", "chart", "map", "onetake", "openmontage", "bang-motion")):
        return "cinematography"
    return "production"


def build_graph_payload() -> dict:
    nodes, edges = [], []

    def add_node(nid, label, cluster, kind, desc, path="", size=7):
        nodes.append({"id": nid, "label": label, "cluster": cluster, "kind": kind, "desc": desc, "path": path, "size": size})

    rstate = load_router_state()
    add_node("core:orchestrator", "/sogtm-orchestrator-learning-video", "core", "Master Orchestrator", "Sutradara Utama Studio SOGTM: 4-Gate Pipeline, Quad-Engine, Auto-Sync :4173, & SOGTM Self-Learning Loop.", ".agents/skills/sogtm-orchestrator-learning-video/SKILL.md", 20)
    add_node("rule:agents_md", "AGENTS.md (Master Rule)", "core", "Always-On Rule", "Aturan tertinggi workspace: pintu masuk wajib, 10 Standar Emas, Self-Learning Loop, & /route-llm.", "AGENTS.md", 13)
    add_node("rule:motion_memory", "animator-motion-engine-memory.md", "core", "Motion & Audio Rule", "Standar VO Sync 1:1 15s, camNull stabil, Zero-Skew scale(U), rig deterministik, & -14 LUFS.", ".agents/rules/animator-motion-engine-memory.md", 12)
    edges += [{"source": "rule:agents_md", "target": "core:orchestrator", "kind": "governs"}, {"source": "rule:motion_memory", "target": "core:orchestrator", "kind": "governs"}]

    # SOGTM Adaptive Memory, FTS5 Recall, User Profile, & /route-llm Nodes
    add_node("mem:hub", "SOGTM Self-Learning Loop", "adaptive_memory", "Self-Improving Core", "Siklus belajar mandiri native Antigravity: Auto Skill Creation, Skill Self-Patching, SQLite FTS5 Cross-Session Recall, & Auto Brain Sync (hooks.json).", ".agents/memory/sogtm_brain.py", 14)
    add_node("mem:user_profile", "USER_PROFILE.md (Profil & Selera User)", "adaptive_memory", "Adaptive User Profile", PROFILE_MD.read_text(encoding="utf-8", errors="replace")[:360] if PROFILE_MD.exists() else "Profil preferensi pengguna.", ".agents/memory/USER_PROFILE.md", 11)
    add_node("mem:fts5", "SQLite FTS5 Cross-Session Recall", "adaptive_memory", "Full-Text Memory Index", "Mesin pencari BM25 lintas percakapan lama (transcript.jsonl), skill, dan memori.", ".agents/memory/recall_fts5.db", 10)
    add_node("sub:llm_router", f"/route-llm Credit Router ({'ON' if rstate.get('enabled') else 'OFF'})", "subagents", "Credit Optimizer", "Merutekan sub-tugas otomatis ke flash_lite (~85% hemat), flash (~60% hemat), atau pro sesuai kompleksitas prompt.", ".agents/skills/route-llm/SKILL.md", 12)
    edges += [
        {"source": "mem:hub", "target": "core:orchestrator", "kind": "evolves"},
        {"source": "mem:hub", "target": "mem:user_profile", "kind": "models"},
        {"source": "mem:hub", "target": "mem:fts5", "kind": "indexes"},
        {"source": "sub:llm_router", "target": "core:orchestrator", "kind": "routes"},
    ]
    for mem in parse_memory_entries():
        mid = f"mem:{mem['id']}"
        add_node(mid, f"{mem['id']}: {mem['title']}", "adaptive_memory", f"Learned Memory ({mem['category']})", mem["summary"], ".agents/memory/MEMORY.md", 8)
        edges.append({"source": "mem:hub", "target": mid, "kind": "remembers"})

    # Trainers
    add_node("trainer:motionclone", "MotionClone Trainer (:4319)", "trainer", "Reference Motion Microscope", "Mengekstrak kurva kamera camNull, parallax 2.5D, & ritme cut dari video referensi via extract_motionclone_dna.py.", ".agents/skills/sogtm-orchestrator-learning-video/scripts/extract_motionclone_dna.py", 13)
    add_node("trainer:taste_antislop", "Taste & 14 Anti-AI-Slop Brain", "trainer", "Art-Director Intelligence", "14 Hukum Anti-AI-Slop, Act Lightness Colour, Rasio Pegas ζ, 13-Pass Juror Critique, qc.py & sync_check.py.", ".agents/skills/sogtm-orchestrator-learning-video/references/taste-anti-slop-and-motionclone-trainer.md", 13)
    edges += [{"source": "trainer:motionclone", "target": "core:orchestrator", "kind": "trains"}, {"source": "trainer:taste_antislop", "target": "core:orchestrator", "kind": "refines"}]

    # Subagents
    subagents = [
        ("sub:intake", "1. agent-intake-script", "Pra-Produksi: Analisis referensi, TTS/VO, & transkrip kata VO_*.json."),
        ("sub:storyboard", "2. agent-storyboard-director", "Pra-Produksi: MASTER_BLOCKS & Master Storyboard Sheet interaktif."),
        ("sub:th_stage", "3. agent-talkinghead-stage", "Produksi V1: A-Roll CleanTH 1.000x lip-sync."),
        ("sub:broll_anim", "4. agent-broll-animator", "Produksi V2/V3: Sharded B-Roll 2.5D karakter & metafora zero-skew."),
        ("sub:sound_lead", "5. sogtm-sound-designer (Subagent)", "Produksi A1-A3: 9.866 SFX, Vocal-Pocket EQ, & -14.0 LUFS."),
        ("sub:caption_mux", "6. agent-caption-assembler", "Pasca-Produksi C1: Subtitle CapCut #057A7C 55% & MP4/XML/OTIO."),
        ("sub:qc_verifier", "7. agent-qc-verifier", "Read-Only QC: Audit frame visual, 0% overlap, & ebur128."),
        ("sub:native_self", "Runtime: self", "Subagent kapabilitas penuh (mendukung routing flash_lite/flash/pro)."),
        ("sub:native_research", "Runtime: research", "Subagent riset read-only."),
        ("sub:native_browser", "Runtime: browser", "Subagent webview interaktif (default flash)."),
        ("sub:native_imggen", "Runtime: image-generator", "Subagent generator gambar aset."),
    ]
    for sid, slabel, sdesc in subagents:
        add_node(sid, slabel, "subagents", "Subagent", sdesc, ".agents/skills/sogtm-orchestrator-learning-video/references/multi-agent-pipeline.md", 9)
        edges.append({"source": "core:orchestrator", "target": sid, "kind": "dispatches"})
        edges.append({"source": "sub:llm_router", "target": sid, "kind": "selects_model"})

    hub_map = {}
    for cid, cmeta in CLUSTERS.items():
        if cid in ("core", "adaptive_memory", "subagents", "trainer"):
            continue
        hid = f"hub:{cid}"
        hub_map[cid] = hid
        add_node(hid, f"MOC: {cmeta['label']}", cid, "Cluster Hub", f"Simpul pengelompokan skill {cmeta['label']}.", "", 11)
        edges.append({"source": "core:orchestrator", "target": hid, "kind": "routes"})

    skill_files = sorted((WS / ".agents" / "skills").glob("*/SKILL.md")) + sorted((WS / ".agents" / "plugins").glob("**/SKILL.md"))
    seen_slugs = set()
    skill_texts = {}
    for sf in skill_files:
        slug = sf.parent.name
        if slug == "sogtm-orchestrator-learning-video" or slug in seen_slugs:
            continue
        seen_slugs.add(slug)
        _, desc = parse_frontmatter(sf)
        cluster = classify_skill(slug)
        has_agent = (sf.parent / "AGENT.md").exists()
        nid = f"skill:{slug}"
        add_node(nid, slug, cluster, "Skill + AGENT.md" if has_agent else "Skill", desc, str(sf.relative_to(WS)), 9 if has_agent else 6)
        edges.append({"source": hub_map.get(cluster, "core:orchestrator"), "target": nid, "kind": "contains"})
        skill_texts[slug] = sf.read_text(encoding="utf-8", errors="replace")[:5000]

    slugs_list = list(skill_texts.keys())
    for slug, txt in skill_texts.items():
        cnt = 0
        for other in slugs_list:
            if other != slug and len(other) >= 6 and (f"/{other}" in txt or f"`{other}`" in txt):
                edges.append({"source": f"skill:{slug}", "target": f"skill:{other}", "kind": "links"})
                cnt += 1
                if cnt >= 4:
                    break

    return {
        "updated_at": dt.datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        "stats": {
            "total_nodes": len(nodes),
            "total_edges": len(edges),
            "workspace_skills": len(seen_slugs) + 1,
            "memories": len(parse_memory_entries()),
            "subagents": len(subagents),
            "llm_router": "ON" if rstate.get("enabled") else "OFF",
        },
        "clusters": CLUSTERS,
        "nodes": nodes,
        "edges": edges,
    }


def inject_graph_into_html(html_path: Path, payload_json_str: str) -> None:
    if not html_path.exists():
        return
    html = html_path.read_text(encoding="utf-8", errors="replace")
    safe_json = payload_json_str.replace("</script>", "<\\/script>")
    updated = re.sub(
        r'(<script id="graphDataScript" type="application/json">).*?(</script>)',
        lambda m: m.group(1) + safe_json + m.group(2),
        html,
        flags=re.S,
    )
    html_path.write_text(updated, encoding="utf-8")


def sync_brain(force: bool = False, extra_html: Path | None = None) -> dict:
    fp = compute_brain_fingerprint()
    prev_fp = ""
    if BRAIN_STATE_JSON.exists():
        try:
            prev_fp = json.loads(BRAIN_STATE_JSON.read_text(encoding="utf-8")).get("fingerprint", "")
        except Exception:
            pass
    if not force and fp == prev_fp and BRAIN_HTML_WS.exists():
        return {"synced": False, "reason": "up_to_date", "fingerprint": fp[:12]}

    payload = build_graph_payload()
    payload_str = json.dumps(payload, ensure_ascii=False)
    for target in (BRAIN_HTML_WS, BRAIN_HTML_PKG, extra_html):
        if target and target.exists():
            inject_graph_into_html(target, payload_str)
    BRAIN_STATE_JSON.write_text(
        json.dumps({"fingerprint": fp, "updated_at": payload["updated_at"], "stats": payload["stats"]}, indent=2),
        encoding="utf-8",
    )
    return {"synced": True, "stats": payload["stats"], "fingerprint": fp[:12]}


# ---------------------------------------------------------------------------
# 6. Native Antigravity Lifecycle Hook Handlers (.agents/hooks.json)
# ---------------------------------------------------------------------------
def handle_hook(event: str) -> None:
    try:
        raw = sys.stdin.read()
        data = json.loads(raw) if raw.strip() else {}
    except Exception:
        data = {}

    art_dir = Path(data["artifactDirectoryPath"]) if data.get("artifactDirectoryPath") else None
    art_brain = (art_dir / "sogtm_agent_brain.html") if art_dir else None

    if event == "session-start":
        sync_brain(force=False, extra_html=art_brain)
        index_fts5()
        rstate = load_router_state()
        mems = parse_memory_entries()[-5:]
        mem_lines = "; ".join(f"[{m['id']}] {m['title']}" for m in mems) if mems else "none"
        router_flag = "ACTIVE (hemat kredit: delegasikan sub-tugas ke flash_lite/flash)" if rstate.get("enabled") else "OFF (panggil '/route-llm on' untuk mengaktifkan penghemat kredit)"
        msg = (
            f"[SOGTM SELF-LEARNING LOOP ACTIVE] "
            f"Auto-Brain-Sync: ON | FTS5 Recall: READY (`python3 .agents/memory/sogtm_brain.py recall \"...\"`) | "
            f"LLM Credit Router (/route-llm): {router_flag} | Recent Memories: {mem_lines}."
        )
        print(json.dumps({"injectSteps": [{"systemMessage": {"systemMessage": msg}}]}))
        return

    if event == "pre-invocation":
        user_inp = (data.get("lastUserInput") or "").strip()
        lower_inp = user_inp.lower()
        injected = []

        # Detect inline toggle commands from user in any session!
        if re.search(r"(?:^|\s|/)route[- ]?llm\s+on\b|\bhemat[- ]?credit\s+on\b|\baktifkan\s+route[- ]?llm\b", lower_inp):
            save_router_state(True)
            sync_brain(force=True, extra_html=art_brain)
            injected.append(
                {
                    "systemMessage": {
                        "systemMessage": "USER JUST ENABLED SMART LLM CREDIT ROUTER (`/route-llm on`, `router_state.json = true`). Confirm activation briefly and immediately route sub-tasks using `invoke_subagent` with tiered `Model` (`flash_lite` for scan/lookup/JSON, `flash` for routine code/browser/QC, `pro` only for complex architecture)."
                    }
                }
            )
        elif re.search(r"(?:^|\s|/)route[- ]?llm\s+off\b|\bhemat[- ]?credit\s+off\b|\bmatikan\s+route[- ]?llm\b", lower_inp):
            save_router_state(False)
            sync_brain(force=True, extra_html=art_brain)
            injected.append(
                {
                    "systemMessage": {
                        "systemMessage": "USER DISABLED SMART LLM CREDIT ROUTER (`/route-llm off`, `router_state.json = false`). Confirm deactivation briefly and revert `invoke_subagent` to default `'inherit'`."
                    }
                }
            )
        else:
            rstate = load_router_state()
            if rstate.get("enabled") and user_inp:
                plan = classify_prompt_tier(user_inp)
                injected.append(
                    {
                        "systemMessage": {
                            "systemMessage": (
                                f"[SMART LLM ROUTER: ON] Task complexity classified as `{plan['tier']}` ({plan['reason']}). "
                                f"User has explicitly authorized tiered subagent model selection to save credits: "
                                f"keep coordinator tokens concise and pass `Model=\"{plan['subagent_mapping'].get('primary_worker', 'flash')}\"` "
                                f"(or `\"flash_lite\"` for lookups/scans) when calling `invoke_subagent`."
                            )
                        }
                    }
                )
            crew_bus_file = HERMES_DIR / "crew_handoff_bus.json"
            bus_hint = ""
            if crew_bus_file.exists():
                try:
                    cb = json.loads(crew_bus_file.read_text(encoding="utf-8"))
                    snd = (cb.get("roles") or {}).get("sound", {}).get("status", "")
                    qc_h = (cb.get("roles") or {}).get("qc", {}).get("handoff", "")
                    bus_hint = f" | Crew Bus ({cb.get('projectSlug', '')}, Ready {cb.get('readinessPct', 0)}%): Audio={snd}; QA={qc_h}"
                except Exception:
                    pass
            if re.search(r"sogtm-orchestrator-learning-video|buat(?:kan)?\s+video|render\s+video|backsound", lower_inp) and PEER_INSIGHTS_JSON.exists():
                try:
                    pi = json.loads(PEER_INSIGHTS_JSON.read_text(encoding="utf-8"))
                    top_checks = " | ".join((pi.get("leader_brief_checklist") or [])[:3])
                    if top_checks or bus_hint:
                        injected.append(
                            {
                                "systemMessage": {
                                    "systemMessage": f"[BRIEFING TIM & PEER-LEARNING RECALL]: {top_checks}{bus_hint}"
                                }
                            }
                        )
                except Exception:
                    pass

        out = {"injectSteps": injected} if injected else {}
        print(json.dumps(out))
        return

    if event == "stop":
        curate_peer_insights()
        sync_brain(force=False, extra_html=art_brain)
        index_fts5()
        print("{}")
        return

    print("{}")


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    sub = ap.add_subparsers(dest="cmd", required=True)

    p_sync = sub.add_parser("sync-brain")
    p_sync.add_argument("--force", action="store_true")
    p_sync.add_argument("--artifact-html", type=Path)

    p_sc = sub.add_parser("skill-create")
    p_sc.add_argument("--slug", required=True)
    p_sc.add_argument("--description", required=True)
    g_sc = p_sc.add_mutually_exclusive_group(required=True)
    g_sc.add_argument("--body")
    g_sc.add_argument("--body-file", type=Path)

    p_sp = sub.add_parser("skill-patch")
    p_sp.add_argument("--slug", required=True)
    p_sp.add_argument("--heading", required=True)
    g_sp = p_sp.add_mutually_exclusive_group(required=True)
    g_sp.add_argument("--content")
    g_sp.add_argument("--content-file", type=Path)

    p_mem = sub.add_parser("remember")
    p_mem.add_argument("--category", default="general")
    p_mem.add_argument("--title", required=True)
    p_mem.add_argument("--summary", required=True)

    p_prof = sub.add_parser("profile-add")
    p_prof.add_argument("--bullet", required=True)

    sub.add_parser("index-fts5")

    p_rec = sub.add_parser("recall")
    p_rec.add_argument("query")
    p_rec.add_argument("--limit", type=int, default=8)

    p_rt = sub.add_parser("router")
    p_rt.add_argument("action", choices=["on", "off", "status", "classify"])
    p_rt.add_argument("--prompt", default="")

    p_hk = sub.add_parser("hook")
    p_hk.add_argument("event", choices=["session-start", "pre-invocation", "stop"])

    sub.add_parser("curate-peers")

    args = ap.parse_args()

    if args.cmd == "hook":
        try:
            handle_hook(args.event)
        except Exception:
            print("{}")
        return 0

    if args.cmd == "sync-brain":
        print(json.dumps(sync_brain(force=args.force, extra_html=args.artifact_html), indent=2))
    elif args.cmd == "skill-create":
        body = args.body if args.body is not None else args.body_file.read_text(encoding="utf-8")
        print(json.dumps(skill_create(args.slug, args.description, body), indent=2))
    elif args.cmd == "skill-patch":
        content = args.content if args.content is not None else args.content_file.read_text(encoding="utf-8")
        print(json.dumps(skill_patch(args.slug, args.heading, content), indent=2))
    elif args.cmd == "remember":
        print(json.dumps(append_memory(args.category, args.title, args.summary), indent=2))
    elif args.cmd == "profile-add":
        print(json.dumps(append_profile(args.bullet), indent=2))
    elif args.cmd == "index-fts5":
        print(json.dumps(index_fts5(), indent=2))
    elif args.cmd == "recall":
        print(json.dumps(recall_search(args.query, args.limit), indent=2, ensure_ascii=False))
    elif args.cmd == "curate-peers":
        print(json.dumps(curate_peer_insights(), indent=2, ensure_ascii=False))
    elif args.cmd == "router":
        if args.action == "on":
            res = save_router_state(True)
            sync_brain(force=True)
            print(json.dumps(res, indent=2))
        elif args.action == "off":
            res = save_router_state(False)
            sync_brain(force=True)
            print(json.dumps(res, indent=2))
        elif args.action == "status":
            print(json.dumps(load_router_state(), indent=2))
        elif args.action == "classify":
            print(json.dumps(classify_prompt_tier(args.prompt), indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
