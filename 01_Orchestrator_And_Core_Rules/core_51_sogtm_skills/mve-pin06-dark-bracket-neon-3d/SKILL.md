---
name: mve-pin06-dark-bracket-neon-3d
description: "Skill Video Editor hasil ekstraksi langsung dari Pinterest Ref #06."
---

# MVE Style 06 — Obsidian Viewfinder Bracket, 3-Font Neon & 3D Gold Cutaway (`mve-pin06-dark-bracket-neon-3d`)

- **Sumber Referensi Asli**: `https://id.pinterest.com/pin/879820477207025790/` (*Ranveer Podcast into short form Content*)
- **Agent Pengelola**: `/Users/macbookpro/Downloads/Programatic Video - SOGTM/.agents/skills/master-video-editor/AGENT.md`
- **Standar Finishing Wajib**: `/Users/macbookpro/Downloads/Programatic Video - SOGTM/.agents/skills/mve-pro-finishing/SKILL.md`

## 1. Hasil Dekonstruksi Sinematografi & 10-Pillar Craft Schema (JSON Skill Schema)

```json
{
  "skill_id": "pin06_dark_bracket_neon",
  "source_url": "https://id.pinterest.com/pin/879820477207025790/",
  "pin_id": "879820477207025790",
  "pacing_rhythm": {
    "avg_clip_sec": 2.0,
    "cadence": "high_impact_podcast_noir",
    "beat_structure": [
      "Beat 1 (Glowing White Corner Viewfinder Frame [ ] + 3-Font Stack: White Sans + Neon Red/Green Script + Condensed Impact)",
      "Beat 2 (Warm-Lit Dark Podcast Speaker Close-Up + Chest-Level Mixed Metallic/Gold Keyword)",
      "Beat 3 (Pitch-Black 3D Metallic Gold Emblem Cutaway Floating Above Red-Bracketed [ keyword ])"
    ]
  },
  "color_grading": {
    "temperature": "obsidian_noir_crimson_gold",
    "contrast": 1.22,
    "saturation": 1.12,
    "dominant_hex": ["#06070A", "#1C1417", "#FF1E27", "#FFD60A", "#22C55E"],
    "filmic_tone_curve": "ACES-inspired sigmoid S-curve (55% blend, deep obsidian toe=0.05, gold specular shoulder=0.95, shadow_tint=[+8,-4,-6], highlight_tint=[+10,+4,-6]) + text-pocket luminance <= 20%",
    "grain_bloom": {
      "grain_sigma": 0.015,
      "grain_mode": "luma_weighted_midtone_4Y_1_minus_Y",
      "bloom_threshold": 0.78,
      "bloom_sigma_px": 18,
      "bloom_gain": 0.22,
      "vignette": 0.34
    },
    "ffmpeg_lut": "eq=contrast=1.20:brightness=-0.03:saturation=1.12"
  },
  "typography": {
    "headline_font": "Montserrat-ExtraBold",
    "accent_font": "Satisfy-Regular",
    "display_font": "YanoneKaffeesatz-Bold",
    "hierarchy_rule": "Tumpukan tipografi kontras tinggi di dalam bingkai sudut putih menyala: baris penghubung memakai Montserrat ExtraBold putih, kata kunci emosional memakai Satisfy Script berpendar neon merah (#FF1E27) atau hijau (#22C55E), dan kata vonis akhir memakai Yanone/Thunder Condensed kapital besar.",
    "easing_exit_animation": {
      "entrance_curve": "cubic-bezier(0.16, 1, 0.3, 1) (expo.out / softLand, 10 frames = 330ms, word stagger 55ms, popOver 6% on neon script)",
      "hold_drift": "breathing viewfinder corner bracket inset (+2px pulse) + continuous 3D gold emblem specular orbit + subtle camera dolly",
      "exit_curve": "cubic-bezier(0.7, 0, 0.84, 0) (accelExit, 8 frames = 267ms before cut, bracket snap-in + opacity 1->0)"
    },
    "brand_override_supported": true
  },
  "compositing_matting": {
    "alpha_matting": "640x360 GrabCut + Guided Filter (r=7, eps=1e-3) + Temporal EMA (alpha=0.78) + 2px erosion + 3px Gaussian feather",
    "light_wrap": "32% Edge Light-Wrap (sigma=18px) crimson/gold rim-light spill pada tepi siluet presenter",
    "three_plane_dof": "BG Obsidian Crimson Haze (blur 6px) -> Midground Speaker & 3D Gold Emblem (0px sharp) -> Foreground Viewfinder Brackets & Dust Motes (blur 9px)"
  },
  "transitions_fx": {
    "primary_transition": "flash_exposure_bloom + whip_pan_shutter_blur (10 frames, real moving footage handles)",
    "j_cut_l_cut": "J-cut 6 frames (200ms audio/flash lead) + L-cut 12 frames (400ms voice trail over 3D gold emblem cutaway)",
    "match_cut": "Centered bracket geometry [ ] & gold specular anchor carry within <= 2% frame tolerance across speaker-to-emblem cut",
    "speed_ramp": "A-Roll locked at 1.000x lip-sync; 3D B-Roll cutaway time-remapped (100% -> 145% spin-in -> 30% slow-mo on [ keyword ] lock -> 100%)",
    "motion_blur": "Directional velocity motion blur (blur_px = clamp(0.55 * speed_px_per_frame, 0, 65)) on bracket snap and whip transitions",
    "secondary_composite": "3d_metallic_gold_emblem_above_bracket_tag",
    "sfx_profile": "deep_clean_ui_pop + subtle_metallic_shimmer (-14.0 LUFS, 0 zoom SFX)"
  },
  "audio_architecture": {
    "music_bed": "mood='noir' (88 BPM, frames_per_beat=20.45f, dark sub-bass + D-minor pad + high metallic motif >= F4 at -24 dBFS, -9 dB speech ducking, -2 dB @ 1.8 kHz carve, 120ms pre-hit silence drop)",
    "room_tone_ambience": "Continuous obsidian studio room tone (-27 dBFS) + shared room IR (T60=0.55s, 12ms pre-delay)",
    "master_loudness": "-14.0 LUFS Integrated, -1.0 dBTP True Peak, UI Pop peak -16.0 dBFS ducked, 0 camera zoom SFX"
  }
}
```

## 2. Aturan Eksekusi Visual & 10 Pilar Craft Wajib (`mve-pro-finishing`)
1. **Panggung Viewfinder `[   ]` 3-Font, Filmic Noir Grade & Bloom**: Gambar 4 siku sudut putih berpendar (`┌ ┐ └ ┘`) dengan **Selective Highlight Bloom (`threshold=0.78, sigma=18px, gain=0.22`)** + **Midtone Film Grain (`σ=0.015`)** + **ACES Filmic Tone Curve**, lalu susun kalimat kunci `Montserrat ExtraBold` putih + `Satisfy` neon merah/hijau + `Yanone Kaffeesatz` kapital tegas.
2. **Cutaway Simbol 3D Emas Berkurung Siku, Speed Ramp & Match Cut**: Gunakan **J-Cut (`6f`) / L-Cut (`12f`)**, **Match Cut** pada pusat bingkai `[ ... ]`, dan **Speed Ramp B-Roll (`100% -> 145% -> 30% -> 100%`)** (A-Roll tetap `1.000x`) saat menampilkan objek 3D berlapis emas metalik di atas label `[ keyword ]`.
3. **Alpha Matting, Light-Wrap, Easing Asimetris & Audio 3-Bus**: Terapkan **Guided Filter Alpha Matting + 32% Crimson/Gold Light-Wrap** pada pembicara, **Entrance (`expo.out`, `10f`) + Exit (`accelExit`, `8f`) + Directional Motion Blur** pada seluruh teks/bracket, serta **Music Bed (`noir`) + Room Tone (`-27 dBFS`)** pada `-14.0 LUFS`.
