---
name: mve-pin01-arch-blueprint-split
description: "Skill Video Editor hasil ekstraksi langsung dari Pinterest Ref #01 (https://pin.it/6vsQhuobm / pin."
---

# MVE Style 01 — Architectural Blueprint Wipe & Split Metaphor (`mve-pin01-arch-blueprint-split`)

- **Sumber Referensi Asli**: `https://pin.it/6vsQhuobm` (`https://www.pinterest.com/pin/671599363236225503/` — *@motion_pet*)
- **Agent Pengelola**: `/Users/macbookpro/Downloads/Programatic Video - SOGTM/.agents/skills/master-video-editor/AGENT.md`
- **Standar Finishing Wajib**: `/Users/macbookpro/Downloads/Programatic Video - SOGTM/.agents/skills/mve-pro-finishing/SKILL.md`

## 1. Hasil Dekonstruksi Sinematografi & 10 Pilar Craft (JSON Skill Schema)

```json
{
  "skill_id": "pin01_arch_blueprint",
  "source_url": "https://pin.it/6vsQhuobm",
  "pin_id": "671599363236225503",
  "pacing_rhythm": {
    "avg_clip_sec": 2.1,
    "bpm_grid": 116,
    "cadence": "fast_luxury_editorial",
    "beat_structure": [
      "Beat 1 (A-Roll Warm Studio 1.000x + Glowing Yellow Sans & White Script Chest Title with Explicit Exit)",
      "Beat 2 (Architectural CAD Technical Blueprint -> Golden-Hour Reality Match-Cut Split Wipe + B-Roll Speed Ramp)",
      "Beat 3 (Top-Square Speaker Crop on Pure Matte Black + Rising 3D Staircase & Landmark Cutout)",
      "Beat 4 (Warm Studio Close + Summary Pill with Asymmetric Easing & Exit Animation)"
    ],
    "j_cut_l_cut": {
      "j_cut_lead_frames": 6,
      "l_cut_trail_frames": 12,
      "audio_crossfade_ms": 80
    },
    "match_cut": {
      "shared_anchor": "cad_blueprint_edges_aligned_to_golden_hour_photo_geometry",
      "carry_score_target": 0.78,
      "position_tolerance_pct": 1.5
    },
    "speed_ramp": {
      "a_roll_presenter_speed": 1.0,
      "b_roll_time_remap": "100% -> 145% travel -> 30% slow-mo on blueprint-to-reality reveal -> 100%",
      "interpolation": "cubic_bezier_optical_blend"
    }
  },
  "color_grading": {
    "temperature": "warm_tungsten_olive",
    "filmic_tone_curve": "aces_sigmoid_s_curve_55pct_with_shoulder_rolloff",
    "split_toning": {
      "shadows_rgb": [-6, -2, -10],
      "highlights_rgb": [14, 8, -10]
    },
    "contrast": 1.12,
    "saturation": 0.94,
    "dominant_hex": ["#0F110E", "#23261E", "#FACC15", "#D9A726", "#F4F4F0"],
    "grain_bloom": {
      "film_grain_sigma": 0.014,
      "grain_weighting": "luma_midtone_weighted",
      "bloom_threshold": 0.78,
      "bloom_halation_gain": 0.18
    }
  },
  "typography": {
    "headline_font": "Montserrat-ExtraBold",
    "accent_font": "Allura-Regular",
    "body_font": "Montserrat-Medium",
    "hierarchy_rule": "Kata kunci utama dalam Bold Sans kuning menyala (#FACC15) dipadukan aksen Script tipis elegan (#FFFFFF) di dada presenter.",
    "easing_exit_animation": {
      "enter_ease": "cubic-bezier(0.16, 1, 0.3, 1) / expo.out (12 frames = 400ms, 55ms word stagger)",
      "hold_drift": "1.5px/frame linear drift",
      "exit_ease": "cubic-bezier(0.7, 0, 0.84, 0) / accelExit (8 frames = 260ms before cut)"
    },
    "brand_override_supported": true
  },
  "transitions_fx": {
    "primary_transition": "vertical_blueprint_to_photo_match_wipe_with_moving_handles",
    "secondary_composite": "top_square_pip_dark_stage_with_3d_stairs",
    "motion_blur": {
      "shutter_angle_deg": 180,
      "directional_smear_px": "clamp(0.55 * velocity_px_per_frame, 0, 65)",
      "settle_sharp_frames": 3
    },
    "light_wrap_alpha_matting": {
      "segmentation": "grabcut_640x360_mask_propagation",
      "edge_refinement": "guided_filter_r7_eps1e-3 + temporal_ema_0.78",
      "light_wrap_pct": 32,
      "light_wrap_sigma_px": 18
    }
  },
  "audio_architecture": {
    "music_bed": {
      "mood": "warm_architectural_pulse",
      "bpm": 116,
      "speech_duck_db": -9.0,
      "pre_hit_silence_drop_ms": 120
    },
    "room_tone_ambience": {
      "profile": "warm_studio_room_tone",
      "level_dbfs": -28.0,
      "reverb_t60_s": 0.45
    },
    "sfx_profile": "soft_drafting_pencil_whoosh (J-cut 100ms lead) + warm_ui_pop (-16.7 dBFS ducked, -14.0 LUFS master, 0 zoom SFX)"
  }
}
```

## 2. Aturan Eksekusi Visual & 10 Pilar Craft (`mve-pro-finishing`)
1. **Babak Pembuka (Warm Studio Mixed Type + Filmic Tone Curve + Bloom)**: Terapkan kurva **ACES Filmic S-Curve**, *warm tungsten split-toning*, *highlight bloom/halation* (`0.18`), dan *temporal film grain* (`σ = 0.014`) pada A-Roll (`1.000x`). Munculkan *2-tier chest typography* (`Montserrat ExtraBold` `#FACC15` + `Allura` putih) menggunakan `expo.out` (`400 ms`, *directional motion blur* vertikal), dan keluarkan secara eksplisit (`accelExit` `240 ms` sebelum *cut*) tanpa meninggalkan kotak bayangan statis.
2. **Babak Cutaway Blueprint-ke-Realita (Match Cut + Speed Ramp + J/L-Cut)**: Gunakan **J-cut** (`6 frame` *drafting whoosh* mendahului potongan) dan **L-cut** VO kontinu menuju adegan **Match Cut** di mana sketsa garis *CAD Blueprint* bertransformasi tepat pada koordinat yang sama menjadi foto *golden-hour* dengan **Speed Ramp B-Roll** (`100% -> 145% -> 30% slow-mo pada kata kunci -> 100%`).
3. **Babak Penutup Split-Box Metaphor (Light-Wrap & Guided-Filter Matte)**: Tempatkan video presenter di dalam *kotak persegi bersudut membulat* di paruh atas latar gelap `#111315` dengan *edge light-wrap* `32%`, sementara paruh bawah menampilkan tangga 3D bercahaya dan *cutout* ikon dengan *multi-voice music bed* (`116 BPM`, `-9 dB` *ducked*) dan *studio room tone* (`-28 dBFS`).
