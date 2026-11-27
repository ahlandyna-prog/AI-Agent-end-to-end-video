---
name: mve-pin04-swiss-kinetic-invert
description: "Skill Video Editor hasil ekstraksi langsung dari Pinterest Ref #04."
---

# MVE Style 04 — Minimalist Swiss Cream Bézier & Pitch-Black Red Invert (`mve-pin04-swiss-kinetic-invert`)

- **Sumber Referensi Asli**: `https://id.pinterest.com/pin/933230354043913635/` (*Motion inspiration - Frames*)
- **Agent Pengelola**: `/Users/macbookpro/Downloads/Programatic Video - SOGTM/.agents/skills/master-video-editor/AGENT.md`
- **Standar Finishing Wajib**: `/Users/macbookpro/Downloads/Programatic Video - SOGTM/.agents/skills/mve-pro-finishing/SKILL.md`

## 1. Hasil Dekonstruksi Sinematografi & 10 Pilar Craft (JSON Skill Schema)

```json
{
  "skill_id": "pin04_swiss_kinetic_invert",
  "source_url": "https://id.pinterest.com/pin/933230354043913635/",
  "pin_id": "933230354043913635",
  "pacing_rhythm": {
    "avg_clip_sec": 1.8,
    "bpm_grid": 124,
    "cadence": "snappy_kinetic_motion_design",
    "beat_structure": [
      "Beat 1 (Warm Cream #F5F3EE + Drifting Swiss Coordinate Grid + Travelling Bézier Ribbon + Bold Crimson Keyword)",
      "Beat 2 (Hard-Cut Luminance Match-Cut Invert to Pitch Black #050507 + Glowing Crimson Neon Word + Presenter PiP)",
      "Beat 3 (Cream Canvas + Progressive Bézier Curve Draw-On + Swinging Pinned Note Card with Red Thumbtack & Speed-Ramped B-Roll)",
      "Beat 4 (Pitch-Black Invert Climax -> Cream Swiss Resolution Lockup with Explicit Exit)"
    ],
    "j_cut_l_cut": {
      "j_cut_lead_frames": 5,
      "l_cut_trail_frames": 10,
      "audio_crossfade_ms": 80
    },
    "match_cut": {
      "shared_anchor": "red_thumbtack_circle_and_bezier_tangent_match_crimson_glow_core_across_invert",
      "carry_score_target": 0.82,
      "position_tolerance_pct": 1.5
    },
    "speed_ramp": {
      "a_roll_presenter_speed": 1.0,
      "b_roll_time_remap": "100% -> 150% fast ribbon travel -> 30% slow-mo on red pin impact -> 100%",
      "interpolation": "cubic_bezier_optical_blend"
    }
  },
  "color_grading": {
    "temperature": "dual_world_warm_cream_and_obsidian_red",
    "filmic_tone_curve": "aces_sigmoid_s_curve_55pct_high_contrast_invert",
    "split_toning": {
      "shadows_rgb": [-4, -4, -2],
      "highlights_rgb": [8, 5, -4]
    },
    "contrast": 1.18,
    "saturation": 1.02,
    "dominant_hex": ["#F5F3EE", "#050507", "#EF233C", "#18181B", "#9CA3AF"],
    "grain_bloom": {
      "film_grain_sigma": 0.011,
      "grain_weighting": "luma_midtone_weighted_paper_tooth",
      "bloom_threshold": 0.78,
      "bloom_halation_gain": 0.20
    }
  },
  "typography": {
    "headline_font": "Montserrat-ExtraBold",
    "accent_font": "Satisfy-Regular",
    "body_font": "Montserrat-Medium",
    "hierarchy_rule": "Pada kanvas krem: teks pengantar hitam (#18181B) ukuran sedang di atas kata kunci ExtraBold merah (#EF233C). Pada kanvas hitam invert: teks putih bersih berdampingan dengan kata kunci merah berpendar lembut.",
    "easing_exit_animation": {
      "enter_ease": "cubic-bezier(0.16, 1, 0.3, 1) / snapSettle (10 frames = 330ms, 50ms word stagger)",
      "hold_drift": "continuous Bézier ribbon travel + 2.0px/frame Swiss grid parallax + pendulum card micro-swing (zero static frames)",
      "exit_ease": "cubic-bezier(0.7, 0, 0.84, 0) / accelExit (7 frames = 230ms before cut)"
    },
    "brand_override_supported": true
  },
  "transitions_fx": {
    "primary_transition": "hard_cut_luminance_match_invert_with_carried_circle",
    "secondary_composite": "progressive_bezier_ribbon_track + swinging_red_pin_note_card + barcode_editorial_mark",
    "motion_blur": {
      "shutter_angle_deg": 180,
      "directional_smear_px": "clamp(0.55 * velocity_px_per_frame, 0, 65)",
      "settle_sharp_frames": 3
    },
    "light_wrap_alpha_matting": {
      "segmentation": "grabcut_640x360_mask_propagation",
      "edge_refinement": "guided_filter_r7_eps1e-3 + temporal_ema_0.78",
      "light_wrap_pct": 30,
      "light_wrap_sigma_px": 16
    }
  },
  "audio_architecture": {
    "music_bed": {
      "mood": "swiss_minimal_marimba_and_tight_pulse",
      "bpm": 124,
      "speech_duck_db": -9.0,
      "pre_hit_silence_drop_ms": 100
    },
    "room_tone_ambience": {
      "profile": "clean_design_studio_room_tone",
      "level_dbfs": -28.0,
      "reverb_t60_s": 0.35
    },
    "sfx_profile": "crisp_tactile_pop + mechanical_key_switch (-16.5 dBFS ducked, -14.0 LUFS master, 0 zoom SFX)"
  }
}
```

## 2. Aturan Eksekusi Visual & 10 Pilar Craft (`mve-pro-finishing`)
1. **Kanvas Utama Swiss Cream (`#F5F3EE`) Bebas Dead-Air (`static_pct <= 15%`)**:
   - Agar kanvas minimalis tidak pernah membeku sebagai *slide* statis (mengadopsi `onetake`, `bang-motion`, dan `whiteboard-animation`), pastikan **3 gerakan kontinu berjalan di setiap frame**:
     1. **Progressive Bézier Ribbon + Travelling Tracer Node**: Pita kurva Bézier abu-abu terus memanjang dan memiliki titik lacak merah (`#EF233C`) yang meluncur di sepanjang kurva pada setiap frame.
     2. **Drifting Swiss Coordinate Grid & Scanning Barcode**: Kisi koordinat Swiss bergeser mendatar `2.0 px/frame` dengan *crosshair* aktif.
     3. **Swinging Red-Pin Note Card + Live Video Cutout**: Kartu catatan berpaku payung merah berayun halus (*damped pendulum*) sambil menampilkan potongan video presenter/B-Roll hidup di dalamnya.
2. **Pattern Interrupt Pitch-Black Match-Cut Invert (`#050507`)**: Gunakan **Match Cut** lingkaran paku payung merah / titik lacak Bézier pada posisi layar yang sama saat memotong tajam ke latar hitam pekat `#050507` dengan *crimson halation bloom* (`0.20`), *filmic S-curve*, *directional motion blur*, *J-cut/L-cut*, serta *Swiss marimba music bed* (`124 BPM`, `-9 dB` *ducked*) dan *studio room tone* (`-28 dBFS`).
