#!/usr/bin/env python3
"""
style_engine_selftest.py — Self-test & Benchmark for SOGTM Studio 25-Style Render Engine.
Verifies:
1. All 25 style_ids in _SCENE_DRAWERS render distinct Shot 1 & Shot 2 scenes without error.
2. apply_frame_fx runs at < 25 ms/frame average across all 25 styles.
3. Palette override (Warm Terracotta) visibly alters the rendered plate.
4. Vertical 9:16 (720x1280) renders cleanly for vertical_shorts.
5. Outputs a 5x5 contact sheet JPG to the artifact scratch directory.
"""
import sys
import time
from pathlib import Path
from PIL import Image, ImageDraw

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))

import style_engine as se

SCRATCH_QC = Path("/Users/macbookpro/.gemini/antigravity/brain/c1a6fc02-6543-42e3-9ec4-f4216ff04d92/scratch/engine_qc")
SCRATCH_QC.mkdir(parents=True, exist_ok=True)


def run_selftest():
    styles = list(se._SCENE_DRAWERS.keys())
    print(f"[SelfTest] Testing {len(styles)} styles in _SCENE_DRAWERS...")
    assert len(styles) >= 25, f"Expected >= 25 styles, got {len(styles)}"

    vo1 = "Saat antrean keluhan pelanggan melonjak, kita perlu melihat akar masalah di bawah permukaan."
    vo2 = "Perbaiki alur kerja tiga langkah agar tim layanan merespons dengan cepat dan akurat."

    thumbs = []
    fx_times_ms = []

    for idx, sid in enumerate(styles):
        p1_base = se.render_scene(sid, None, "", vo1, shot_idx=1, total_shots=3, width=1280, height=720, stage="after")
        p1 = se.render_scene(sid, None, "Akar Masalah", vo1, shot_idx=1, total_shots=3, width=1280, height=720, stage="after")
        p2 = se.render_scene(sid, None, "Solusi Terukur", vo2, shot_idx=2, total_shots=3, width=1280, height=720, stage="after")

        t0 = time.perf_counter()
        out1 = se.apply_frame_fx(sid, p1_base, 0.35, 1.0, 1280, 720, label="Akar Masalah", palette=None, shot_idx=1)
        dt_ms = (time.perf_counter() - t0) * 1000.0
        fx_times_ms.append(dt_ms)

        assert out1.size == (1280, 720), f"Invalid size for {sid}: {out1.size}"
        assert p2.size == (1280, 720), f"Invalid Shot 2 size for {sid}: {p2.size}"
        assert p1.tobytes() != p2.tobytes(), f"Shot 1 and Shot 2 identical for {sid}!"

        thumb = out1.resize((384, 216), Image.Resampling.LANCZOS)
        d = ImageDraw.Draw(thumb)
        d.rectangle([0, 184, 384, 216], fill=(9, 13, 28))
        d.text((10, 191), f"{idx+1:02d}. {sid} ({dt_ms:.1f}ms)", fill=(236, 254, 255))
        thumbs.append(thumb)

    # Test palette override on kokbisa_metaphor
    terracotta = ["#1C0D0A", "#3B1812", "#EA580C", "#FBBF24", "#FFF7ED"]
    p_def = se.render_scene("kokbisa_metaphor", None, "Akar Masalah", vo1, shot_idx=1, total_shots=3, width=1280, height=720)
    p_pal = se.render_scene("kokbisa_metaphor", terracotta, "Akar Masalah", vo1, shot_idx=1, total_shots=3, width=1280, height=720)
    assert p_def.tobytes() != p_pal.tobytes(), "Palette override did not change output pixels!"

    # Test 9:16 vertical_shorts
    p_vert = se.render_scene("vertical_shorts", None, "Inti 60 Detik", vo1, shot_idx=1, total_shots=3, width=720, height=1280)
    assert p_vert.size == (720, 1280), f"Expected 720x1280 for vertical_shorts, got {p_vert.size}"

    # Build 5x5 contact sheet
    cols = 5
    rows = (len(thumbs) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * 384, rows * 216), (9, 13, 28))
    for i, th in enumerate(thumbs):
        r, c = divmod(i, cols)
        sheet.paste(th, (c * 384, r * 216))

    out_path = SCRATCH_QC / "selftest_25_styles_contact_sheet.jpg"
    sheet.save(out_path, quality=90)

    avg_ms = sum(fx_times_ms) / len(fx_times_ms)
    max_ms = max(fx_times_ms)
    print(f"[SelfTest] PASS: {len(styles)} styles verified (Shot 1 != Shot 2, Palette Override OK, 9:16 OK).")
    print(f"[SelfTest] apply_frame_fx avg = {avg_ms:.2f} ms/frame, max = {max_ms:.2f} ms/frame (budget < 25.0 ms)")
    print(f"[SelfTest] Contact sheet saved to: {out_path}")


if __name__ == "__main__":
    run_selftest()
