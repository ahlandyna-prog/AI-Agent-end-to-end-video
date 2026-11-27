#!/usr/bin/env python3
import json
from pathlib import Path

DIR = Path(__file__).resolve().parent
src = (DIR.parent / "TC002_L3_KB1_LU3" / "_gen_broll_html_lu3.mjs").read_text(encoding="utf-8")
src = src.replace("timeline_tc002_kb1_lu3_manifest.json", "timeline_tc002_kb3_lu3_manifest.json")
src = src.replace("_vo_env_60hz_lu3.json", "_vo_env_60hz_kb3_lu3.json")
src = src.replace("_scenes_kurz_kokbisa_lu3.js", "_scenes_kurz_kokbisa_kb3_lu3.js")
src = src.replace("TC-002 L3 KB1 LU3", "TC-002 L3 KB3 LU3 — Merancang Kebutuhan Perbaikan yang Terukur")
src = src.replace("SLOT_STEP = 35.0", "SLOT_STEP = 45.0")
src = src.replace("DUR = 700.0", "DUR = 600.0")

old_trans = """const TRANS_MODES = {
  1:  'pushRight',      // S01 Clinic -> S02 Raka Desk
  2:  'portalPullBack', // S02 Empty Blueprint -> S03 6-Stone Valley
  3:  'pushDown',       // S03 Valley -> S04 NusaNet NOC Floor
  4:  'pushRight',      // S04 NOC Floor -> S05 Empty Boss Office Partition
  5:  'portalZoomIn',   // S05 Draft Board -> S06 Step 1 Balance Scale
  6:  'pushRight',      // S06 Balance Scale -> S07 3-Gate Crossroads
  7:  'pushRight',      // S07 3-Gate -> S08 Step 2 5-Piece Jigsaw
  8:  'pushDown',       // S08 Jigsaw -> S09 3 Action Stations & Valve
  9:  'pushUp',         // S09 Action Floor -> S10 Step 3 Telemetry Observatory
  10: 'pushDown',       // S10 Observatory -> S11 Step 4 Resource & Training Hall
  11: 'pushRight',      // S11 Resource Hall -> S12 Step 5a Hydraulic Priority Podium
  12: 'pushRight',      // S12 Podium -> S13 Step 5b Ops Test & Nadia Challenger
  13: 'portalZoomIn',   // S13 Nadia Lens -> S14 Step 6 Full 7-Block One-Page Charter
  14: 'pushRight',      // S14 Charter -> S15 Dual Authority Stage
  15: 'pushRight',      // S15 Authority -> S16 Executive Boardroom Binder Handover
  16: 'portalZoomIn',   // S16 Binder -> S17 5-Gate QC Inspection Hall
  17: 'pushRight',      // S17 QC Hall -> S18 Reverse-Read Verification Beam
  18: 'warmDissolve'    // S18 Reverse-Read -> S19 Golden Sunset Bridge & Wave Outro
};"""

new_trans = """const TRANS_MODES = {
  1:  'pushDown',       // B01 Architect Studio -> B02 NusaNet Cross-Functional Floor
  2:  'portalZoomIn',   // B02 Alignment Room -> B03 Step 1 5-Element Blueprint Table
  3:  'pushRight',      // B03 Outcome vs Tool -> B04 Step 2 4-Stage Target Relay
  4:  'pushDown',       // B04 Target Rationale -> B05 Step 3 5-Factor Balance & 39% AI Survey
  5:  'pushRight',      // B05 Hidden Cost -> B06 Step 4 2-City Pilot & Stakeholder Map
  6:  'portalZoomIn',   // B06 Stakeholder Map -> B07 Step 5a 1-Page 8-Section Charter
  7:  'pushRight',      // B07 8-Section Charter -> B08 Step 5b Split Authority & Decision Header
  8:  'pushRight',      // B08 Decision Header -> B09 Step 6 3-Cadence Observatory & Trigger
  9:  'pushDown',       // B09 Trigger -> B10 Pre-Pilot Lock & 3 Lakukan vs 3 Hindari
  10: 'portalPullBack', // B10 Pitfalls -> B11 6 Common Obstacles & Lampiran Tray
  11: 'warmDissolve'    // B11 Lampiran -> B12 Completed Service Building & Golden Sunset Outro
};"""

assert old_trans in src, "TRANS_MODES not found"
src = src.replace(old_trans, new_trans)
(DIR / "_gen_broll_html_kb3_lu3.mjs").write_text(src, encoding="utf-8")
print("Wrote _gen_broll_html_kb3_lu3.mjs")

m = json.loads((DIR / "timeline_tc002_kb3_lu3_manifest.json").read_text(encoding="utf-8"))
for b in m:
    print(f"*** {b['code']} (vStart={b['vStart']:.2f}s, dur={b['dur']:.2f}s, frames={b['frames']}) ***")
    for sc in b["sub_scenes"]:
        wstr = " ".join(f"{w['w']}({w['lt_s']:.2f})" for w in sc["words"])
        print(f"  [{sc['id']} {sc['tStart']:.2f}..{sc['tEnd']:.2f}] {wstr}")
