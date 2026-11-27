---
name: mve-pin02-amber-polaroid-editorial
description: "Skill Video Editor hasil ekstraksi langsung dari Pinterest Ref #02."
---

# MVE Style 02 — Warm Amber Podcast, Polaroid Matte & Halftone B-Roll (`mve-pin02-amber-polaroid-editorial`)

- **Sumber Referensi Asli**: `https://id.pinterest.com/pin/897412663267269144/` (*@yumeekooo*)
- **Agent Pengelola**: `/Users/macbookpro/Downloads/Programatic Video - SOGTM/.agents/skills/master-video-editor/AGENT.md`
- **Standar Finishing Wajib**: `/Users/macbookpro/Downloads/Programatic Video - SOGTM/.agents/skills/mve-pro-finishing/SKILL.md`

## 1. Hasil Dekonstruksi Sinematografi & 10 Pilar Craft (JSON Skill Schema)

```json
{
  "skill_id": "pin02_amber_polaroid",
  "source_url": "https://id.pinterest.com/pin/897412663267269144/",
  "pin_id": "897412663267269144",
  "pacing_rhythm": {
    "avg_clip_sec": 2.4,
    "bpm_grid": 100,
    "cadence": "warm_podcast_editorial",
    "beat_structure": [
      "Beat 1 (Warm Studio Podcast A-Roll 1.000x + Mixed Sans/Amber Serif Metric with Explicit Exit)",
      "Beat 2 (Crisp White Gallery Polaroid Matte Frame Match-Cut around Speaker + Warm Serif Subcaption)",
      "Beat 3 (Dark Textured Halftone Dot-Matrix Silhouette B-Roll with Speed Ramp + Thin Horizontal Rule Header)",
      "Beat 4 (Warm Amber Resolve with Editorial Serif Summary & L-Cut Tail)"
    ],
    "j_cut_l_cut": {
      "j_cut_lead_frames": 6,
      "l_cut_trail_frames": 14,
      "audio_crossfade_ms": 80
    },
    "match_cut": {
      "shared_anchor": "speaker_eye_line_preserved_into_polaroid_gallery_matte_frame",
      "carry_score_target": 0.80,
      "position_tolerance_pct": 1.5
    },
    "speed_ramp": {
      "a_roll_presenter_speed": 1.0,
      "b_roll_time_remap": "100% -> 140% -> 35% slow-mo on halftone sunbeam reveal -> 100%",
      "interpolation": "cubic_bezier_optical_blend"
    }
  },
  "color_grading": {
    "temperature": "warm_amber_espresso",
    "filmic_tone_curve": "aces_sigmoid_s_curve_55pct_warm_toe_rolloff",
    "split_toning": {
      "shadows_rgb": [10, 2, -12],
      "highlights_rgb": [18, 10, -14]
    },
    "contrast": 1.10,
    "saturation": 1.08,
    "dominant_hex": ["#1A1410", "#3B2618", "#F59E0B", "#E07A22", "#FBF8F3"],
    "grain_bloom": {
      "film_grain_sigma": 0.016,
      "grain_weighting": "luma_midtone_weighted",
      "bloom_threshold": 0.76,
      "bloom_halation_gain": 0.22
    }
  },
  "typography": {
    "headline_font": "Cheltenham-Bold",
    "accent_font": "Cheltenham-BoldItalic",
    "body_font": "Montserrat-Medium",
    "hierarchy_rule": "Angka dan kata emosional memakai Cheltenham Bold/Italic warna amber keemasan (#F59E0B), diapit teks pengantar Sans ringan dan garis horizontal tipis (hairline rule).",
    "easing_exit_animation": {
      "enter_ease": "cubic-bezier(0.16, 1, 0.3, 1) / expo.out (12 frames = 400ms, 55ms word stagger)",
      "hold_drift": "1.2px/frame warm editorial drift",
      "exit_ease": "cubic-bezier(0.7, 0, 0.84, 0) / accelExit (8 frames = 260ms before cut)"
    },
    "brand_override_supported": true
  },
  "transitions_fx": {
    "primary_transition": "instant_polaroid_matte_match_snap_and_warm_dissolve",
    "secondary_composite": "halftone_dot_screen_silhouette + diagonal_sunbeam_leak",
    "motion_blur": {
      "shutter_angle_deg": 180,
      "directional_smear_px": "clamp(0.50 * velocity_px_per_frame, 0, 55)",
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
      "mood": "warm_lofi_editorial_chords",
      "bpm": 100,
      "speech_duck_db": -9.0,
      "pre_hit_silence_drop_ms": 100
    },
    "room_tone_ambience": {
      "profile": "cozy_podcast_studio_room_tone",
      "level_dbfs": -27.5,
      "reverb_t60_s": 0.40
    },
    "sfx_profile": "warm_camera_shutter_soft (J-cut 120ms lead) + tactile_ui_pop (-16.5 dBFS ducked, -14.0 LUFS master, 0 zoom SFX)"
  }
}
```

## 2. Aturan Eksekusi Visual & 10 Pilar Craft (`mve-pro-finishing`)
1. **Babak Podcast Warm Grade (Filmic Tone Curve + Halation Bloom + Grain)**: Terapkan kurva **ACES Filmic S-Curve**, *split-toning amber-espresso*, *warm halation bloom* (`0.22`), dan *luma-weighted film grain* (`σ = 0.016`) pada A-Roll (`1.000x`). Tampilkan kata kunci dengan `Cheltenham BoldItalic` keemasan (`#F59E0B`) yang masuk dengan `expo.out` + *directional motion blur* dan keluar bersih dengan `accelExit` `240 ms` sebelum *cut*.
2. **Babak Editorial Polaroid Matte (Match Cut + J/L-Cut)**: Gunakan **Match Cut** posisi mata presenter saat membingkai rekaman ke dalam **kartu galeri putih bersih (`#FBF8F3`)** dengan J-cut *shutter click* halus dan L-cut kalimat VO yang terus mengalir.
3. **Babak Halftone Dot-Matrix B-Roll (Speed Ramp + Light-Wrap + Music Bed)**: Ubah visual B-Roll menjadi panggung siluet **titik raster *halftone*** dengan **Speed Ramp** (`100% -> 140% -> 35% slow-mo -> 100%`), *light-wrap* hangat di tepi siluet, serta *warm lo-fi music bed* (`100 BPM`, `-9 dB` *ducked*) dan *podcast room tone* (`-27.5 dBFS`).
