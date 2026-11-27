---
name: mve-pin08-gridbox-icon-cutout
description: "Skill Video Editor hasil ekstraksi langsung dari Pinterest Ref #08."
---

# MVE Style 08 — Dark Rim-Light Studio $\leftrightarrow$ Window-Shadow Graph-Paper 3D Cutout (`mve-pin08-gridbox-icon-cutout`)

- **Sumber Referensi Asli**: `https://id.pinterest.com/pin/753438212701653184/` (*Viral reels Edit | After Effects*)
- **Agent Pengelola**: `/Users/macbookpro/Downloads/Programatic Video - SOGTM/.agents/skills/master-video-editor/AGENT.md`
- **Standar Finishing Wajib**: `/Users/macbookpro/Downloads/Programatic Video - SOGTM/.agents/skills/mve-pro-finishing/SKILL.md`

## 1. Hasil Dekonstruksi Sinematografi & 10-Pillar Craft Schema (JSON Skill Schema)

```json
{
  "skill_id": "pin08_gridbox_cutout",
  "source_url": "https://id.pinterest.com/pin/753438212701653184/",
  "pin_id": "753438212701653184",
  "pacing_rhythm": {
    "avg_clip_sec": 2.0,
    "cadence": "dual_world_creator_alternation",
    "beat_structure": [
      "Beat 1 (Dark Creator Studio A-Roll with Vertical Warm LED Tube Rim-Light + Crisp White Chest Type & Red Brush Script)",
      "Beat 2 (Clean Light-Grey Stage with Diagonal Window-Blind Shadow Gobos + Centered 24x24 Graph-Paper Box + 3D App Icon Badges)",
      "Beat 3 (Graph-Paper Box Stage with Monochrome Surreal/Vintage Object Cutout e.g. Chrome Alarm Clock + Bold Grey-Black Headline)"
    ]
  },
  "color_grading": {
    "temperature": "dual_world_dark_led_and_daylight_paper",
    "contrast": 1.14,
    "saturation": 0.90,
    "dominant_hex": ["#0B0D10", "#E8EAEE", "#3F434A", "#FF1E27", "#FFFBEB"],
    "filmic_tone_curve": "ACES-inspired sigmoid S-curve (55% blend, shadow_tint=[+3,+0,-3], warm LED highlight_tint=[+6,+4,-2]) + text-pocket luminance enforcement on both dark LED and daylight paper stages",
    "grain_bloom": {
      "grain_sigma": 0.012,
      "grain_mode": "luma_weighted_midtone_4Y_1_minus_Y",
      "bloom_threshold": 0.78,
      "bloom_sigma_px": 18,
      "bloom_gain": 0.16,
      "vignette": 0.22
    },
    "ffmpeg_lut": "eq=contrast=1.14:saturation=0.92"
  },
  "typography": {
    "headline_font": "Subjectivity-Bold",
    "accent_font": "Caveat-Bold",
    "body_font": "Montserrat-Bold",
    "hierarchy_rule": "Pada A-Roll gelap: teks putih bersih dipadukan kata emosi memakai Caveat/GloriaHallelujah Brush merah berpendar (#FF1E27). Pada panggung kertas terang: judul memakai Subjectivity/Montserrat Bold abu-arang (#3F434A) tepat di atas dan bawah kotak graph-paper.",
    "easing_exit_animation": {
      "entrance_curve": "cubic-bezier(0.16, 1, 0.3, 1) (expo.out / softLand, 10 frames = 330ms, word stagger 55ms, popOver 7% on 3D icon badges)",
      "hold_drift": "slow diagonal window-blind gobo shadow sweep (1.8 px/frame) + orbiting 3D icon float + rotating clock hands inside graph-paper box",
      "exit_curve": "cubic-bezier(0.7, 0, 0.84, 0) (accelExit, 8 frames = 267ms before cut, scale 1.0->0.92 + opacity 1->0)"
    },
    "brand_override_supported": true
  },
  "compositing_matting": {
    "alpha_matting": "640x360 GrabCut + Guided Filter (r=7, eps=1e-3) + Temporal EMA (alpha=0.78) + 2px erosion + 3px Gaussian feather",
    "light_wrap": "32% Edge Light-Wrap (sigma=18px) warm LED tube spill (#FFFBEB) pada bahu presenter + #FAF6EE cream keyline pada potongan objek monokrom",
    "three_plane_dof": "BG Dark LED Tube / Window-Blind Paper Stage (blur 4.5px) -> Midground Presenter / 24x24 Graph-Paper Box (0px sharp) -> Foreground Floating 3D App Icon Badges (blur 8px edge DoF)"
  },
  "transitions_fx": {
    "primary_transition": "flash_exposure_bloom + whip_pan_shutter_blur (10 frames, real moving footage handles)",
    "j_cut_l_cut": "J-cut 6 frames (200ms audio/flash lead) + L-cut 12 frames (400ms voice trail across dark studio to daylight graph-paper cut)",
    "match_cut": "Centered geometry anchor (presenter chest headline center -> centered 24x24 graph-paper box center within <= 2% tolerance) across dual-world invert cut",
    "speed_ramp": "A-Roll locked at 1.000x lip-sync; B-Roll cutout inside graph-paper box time-remapped (100% -> 140% entry -> 35% slow-mo on Subjectivity keyword -> 100%)",
    "motion_blur": "Directional velocity motion blur (blur_px = clamp(0.55 * speed_px_per_frame, 0, 65)) on 3D icon badge pop-ins and whip transitions",
    "secondary_composite": "window_gobo_shadow_overlay + centered_graph_box + 3d_icon_trio_pop",
    "sfx_profile": "tactile_3d_badge_pop + mechanical_clock_tick_subtle (-14.0 LUFS, 0 zoom SFX)"
  },
  "audio_architecture": {
    "music_bed": "mood='swiss' (100 BPM, frames_per_beat=18.0f, clean minimal pulse + marimba/glass motif >= F4 + warm sub-bass at -24 dBFS, -9 dB speech ducking, -2 dB @ 1.8 kHz carve)",
    "room_tone_ambience": "Continuous studio room tone (-27 dBFS) + shared room IR (T60=0.38s, 12ms pre-delay)",
    "master_loudness": "-14.0 LUFS Integrated, -1.0 dBTP True Peak, UI Pop peak -16.5 dBFS ducked, 0 camera zoom SFX"
  }
}
```

## 2. Aturan Eksekusi Visual & 10 Pilar Craft Wajib (`mve-pro-finishing`)
1. **Dunia A — Dark Rim-Light Creator A-Roll, Alpha Matting & Light-Wrap**: Tampilkan pembicara (`1.000x` lip-sync) dengan **Guided Filter Alpha Matting (`r=7, eps=1e-3`) + 32% Warm LED Light-Wrap (`#FFFBEB`)**, **Bloom (`gain=0.16`)** pada tabung LED vertikal di kanan, teks putih tegas di dada, serta kata kunci emosional dalam tulisan kuas merah menyala (`Caveat Bold`).
2. **Dunia B — Window-Shadow Graph-Paper Stage, Match Cut & Speed Ramp**: Potong dengan **J-Cut (`6f`) / L-Cut (`12f`)** dan **Match Cut** terpusat ke kanvas abu-terang `#E8EAEE` yang disapu **bayangan diagonal tirai jendela bergerak (`1.8 px/frame`)**, kotak kertas grafik (`24×24`), 3 lencana ikon 3D, serta B-Roll di dalam kotak dengan **Speed Ramp (`100% -> 140% -> 35% -> 100%`)**.
3. **Easing Asimetris, Exit Animation, Motion Blur, Filmic Grade & Audio 3-Bus**: Wajib menerapkan **Entrance (`expo.out`, `10f`) + Exit (`accelExit`, `8f`) + Directional Motion Blur**, **Filmic Tone Curve + Midtone Grain (`σ=0.012`)**, serta **Music Bed (`swiss`) + Room Tone (`-27 dBFS`)** pada `-14.0 LUFS`.
