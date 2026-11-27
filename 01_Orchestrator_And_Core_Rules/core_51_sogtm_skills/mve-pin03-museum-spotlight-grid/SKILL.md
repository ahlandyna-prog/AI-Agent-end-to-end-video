---
name: mve-pin03-museum-spotlight-grid
description: "Skill Video Editor hasil ekstraksi langsung dari Pinterest Ref #03."
---

# MVE Style 03 — Museum Gallery Spotlight & Tactile Craft Grid (`mve-pin03-museum-spotlight-grid`)

- **Sumber Referensi Asli**: `https://id.pinterest.com/pin/1086986060093505821/`
- **Agent Pengelola**: `/Users/macbookpro/Downloads/Programatic Video - SOGTM/.agents/skills/master-video-editor/AGENT.md`
- **Standar Finishing Wajib**: `/Users/macbookpro/Downloads/Programatic Video - SOGTM/.agents/skills/mve-pro-finishing/SKILL.md`

## 1. Hasil Dekonstruksi Sinematografi & 10 Pilar Craft (JSON Skill Schema)

```json
{
  "skill_id": "pin03_museum_spotlight",
  "source_url": "https://id.pinterest.com/pin/1086986060093505821/",
  "pin_id": "1086986060093505821",
  "pacing_rhythm": {
    "avg_clip_sec": 2.6,
    "bpm_grid": 96,
    "cadence": "cinematic_documentary_reveal",
    "beat_structure": [
      "Beat 1 (Dark Walnut Museum Wall + Overhead Brass Sconce Spotlight on Tilted Framed Evidence + Heavy Display Title)",
      "Beat 2 (Match-Cut from Gold Frame to Green 1cm Cutting-Mat Grid Comparing 4 Framed Evidence Cards with Staggered Reveal)",
      "Beat 3 (Dark Macro Radial Focus Pull with Speed-Ramped B-Roll & Cobalt Craft Cards)",
      "Beat 4 (Presenter A-Roll 1.000x under Chiaroscuro Warm Key + Final Verdict Banner)"
    ],
    "j_cut_l_cut": {
      "j_cut_lead_frames": 6,
      "l_cut_trail_frames": 15,
      "audio_crossfade_ms": 80
    },
    "match_cut": {
      "shared_anchor": "museum_gold_frame_rectangle_matches_top_left_cutting_mat_evidence_card",
      "carry_score_target": 0.76,
      "position_tolerance_pct": 2.0
    },
    "speed_ramp": {
      "a_roll_presenter_speed": 1.0,
      "b_roll_time_remap": "100% -> 145% dolly push -> 30% slow-mo on spotlight evidence inspection -> 100%",
      "interpolation": "cubic_bezier_optical_blend"
    }
  },
  "color_grading": {
    "temperature": "chiaroscuro_walnut_and_emerald_mat",
    "filmic_tone_curve": "aces_sigmoid_s_curve_60pct_deep_chiaroscuro_toe",
    "split_toning": {
      "shadows_rgb": [-4, -2, -8],
      "highlights_rgb": [16, 9, -10]
    },
    "contrast": 1.16,
    "saturation": 1.04,
    "dominant_hex": ["#16110D", "#3A281B", "#D99B4E", "#1E5B45", "#F5F2EB"],
    "grain_bloom": {
      "film_grain_sigma": 0.015,
      "grain_weighting": "luma_midtone_weighted",
      "bloom_threshold": 0.78,
      "bloom_halation_gain": 0.20
    }
  },
  "typography": {
    "headline_font": "Caprasimo",
    "accent_font": "Cheltenham-BoldItalic",
    "body_font": "Montserrat-Bold",
    "hierarchy_rule": "Judul utama memakai Heavy Display putih krem (#F5F2EB) di bawah bingkai yang disorot lampu; label pengantar di sudut kiri atas memakai Sans bersih dan aksen katalog memakai Serif Italic.",
    "easing_exit_animation": {
      "enter_ease": "cubic-bezier(0.16, 1, 0.3, 1) / expo.out (12 frames = 400ms, 55ms word stagger)",
      "hold_drift": "continuous 6% camera dolly push + sconce light cone shimmer",
      "exit_ease": "cubic-bezier(0.7, 0, 0.84, 0) / accelExit (8 frames = 260ms before cut)"
    },
    "brand_override_supported": true
  },
  "transitions_fx": {
    "primary_transition": "overhead_sconce_light_flicker_in + zoomthru_match_cut",
    "secondary_composite": "tactile_cutting_mat_grid_4up_comparison",
    "motion_blur": {
      "shutter_angle_deg": 180,
      "directional_smear_px": "clamp(0.55 * velocity_px_per_frame, 0, 60)",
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
      "mood": "documentary_chamber_plucks_and_warm_pad",
      "bpm": 96,
      "speech_duck_db": -9.0,
      "pre_hit_silence_drop_ms": 140
    },
    "room_tone_ambience": {
      "profile": "museum_gallery_hall_room_tone",
      "level_dbfs": -28.0,
      "reverb_t60_s": 0.65
    },
    "sfx_profile": "subtle_gallery_switch (J-cut 120ms lead) + crisp_card_place (-16.5 dBFS ducked, -14.0 LUFS master, 0 zoom SFX)"
  }
}
```

## 2. Aturan Eksekusi Visual & 10 Pilar Craft (`mve-pro-finishing`)
1. **Babak Museum Spotlight (Chiaroscuro Filmic Curve + Bloom + Continuous Dolly)**: Tempatkan bukti/visual utama di dalam **bingkai kayu-emas miring `-4°`** pada dinding kayu gelap yang disinari kerucut lampu kuningan (*selective highlight bloom* `0.20` + *filmic S-curve* + *grain* `σ = 0.015`). Gerakkan kamera dengan *dolly push* `6%` kontinu agar bebas frame statis, dan animasikan teks `Caprasimo` + `Cheltenham Italic` dengan `expo.out` masuk dan `accelExit` keluar `240 ms` sebelum *cut*.
2. **Babak Tactile Cutting-Mat Grid (Match Cut + Speed Ramp + J/L-Cut + Music Bed)**: Lakukan **Match Cut** dari persegi bingkai museum menuju **4 kartu bukti di atas alas potong hijau ber-grid `1cm` (`#1E5B45`)** yang muncul berurutan (*stagger* + *directional motion blur*) diiringi *documentary chamber music bed* (`96 BPM`, `-9 dB` *ducked*) dan *gallery room tone* (`-28 dBFS`).
