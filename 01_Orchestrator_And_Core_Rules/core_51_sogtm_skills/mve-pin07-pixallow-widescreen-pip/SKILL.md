---
name: mve-pin07-pixallow-widescreen-pip
description: "Skill Video Editor hasil ekstraksi langsung dari Pinterest Ref #07."
---

# MVE Style 07 — Pixallow 16:9 Studio Depth Title, Split PiP & Interactive Chart (`mve-pin07-pixallow-widescreen-pip`)

- **Sumber Referensi Asli**: `https://id.pinterest.com/pin/591660469841341660/` (*MySwimPro Edits Breakdown by Pixallow*)
- **Agent Pengelola**: `/Users/macbookpro/Downloads/Programatic Video - SOGTM/.agents/skills/master-video-editor/AGENT.md`
- **Standar Finishing Wajib**: `/Users/macbookpro/Downloads/Programatic Video - SOGTM/.agents/skills/mve-pro-finishing/SKILL.md`

## 1. Hasil Dekonstruksi Sinematografi & 10-Pillar Craft Schema (JSON Skill Schema)

```json
{
  "skill_id": "pin07_pixallow_widescreen",
  "source_url": "https://id.pinterest.com/pin/591660469841341660/",
  "pin_id": "591660469841341660",
  "pacing_rhythm": {
    "avg_clip_sec": 2.3,
    "cadence": "widescreen_youtube_retention",
    "beat_structure": [
      "Beat 1 (16:9 Cobalt Studio Presenter + Giant Semi-Translucent Condensed Title Behind Head)",
      "Beat 2 (Left Vertical Rounded Glowing-Border Speaker PiP Card + Full-Bleed Action B-Roll Right + Script & Bold Title)",
      "Beat 3 (Over-The-Shoulder Floating Royal-Blue Pill CTA & 3D PROGRESS Trend Card with Pointer Hand Cursor)"
    ]
  },
  "color_grading": {
    "temperature": "cool_cobalt_studio_cyan",
    "contrast": 1.12,
    "saturation": 1.10,
    "dominant_hex": ["#081026", "#162A5A", "#2563EB", "#06B6D4", "#FFFFFF"],
    "filmic_tone_curve": "ACES-inspired sigmoid S-curve (55% blend, cobalt shadow_tint=[-6,+1,+9], cyan-clean highlight_tint=[+2,+4,+6]) + text-pocket luminance contrast >= 7:1",
    "grain_bloom": {
      "grain_sigma": 0.009,
      "grain_mode": "luma_weighted_midtone_4Y_1_minus_Y",
      "bloom_threshold": 0.78,
      "bloom_sigma_px": 18,
      "bloom_gain": 0.16,
      "vignette": 0.18
    },
    "ffmpeg_lut": "eq=contrast=1.12:saturation=1.10,colorbalance=rs=-0.05:gs=0.01:bs=0.09"
  },
  "typography": {
    "headline_font": "YanoneKaffeesatz-Bold",
    "accent_font": "Allura-Regular",
    "body_font": "Montserrat-Bold",
    "hierarchy_rule": "Judul pembuka memakai Yanone Kaffeesatz Bold ukuran raksasa berwarna putih-biru semi-transparan di belakang kepala presenter; pada layar B-Roll sian gunakan kombinasi Allura Script miring elegan di atas kata kunci Condensed biru-tua.",
    "easing_exit_animation": {
      "entrance_curve": "cubic-bezier(0.16, 1, 0.3, 1) (expo.out / softLand, 11 frames = 367ms, word stagger 55ms)",
      "hold_drift": "counter-parallax depth title drift (-1.5 px/frame) + smoothstep curved hand-cursor trajectory (p = t^2*(3 - 2t)) + click ripple ring on PROGRESS chart",
      "exit_curve": "cubic-bezier(0.7, 0, 0.84, 0) (accelExit, 8 frames = 267ms before cut, PiP card undock slide + opacity 1->0)"
    },
    "brand_override_supported": true
  },
  "compositing_matting": {
    "alpha_matting": "640x360 GrabCut + Guided Filter (r=7, eps=1e-3) + Temporal EMA (alpha=0.78) + 2px erosion + 3px Gaussian feather",
    "light_wrap": "32% Edge Light-Wrap (sigma=18px) cyan/cobalt studio spill pada tepi bahu dan rambut presenter di depan Giant Depth Title",
    "three_plane_dof": "BG Cobalt Studio & Depth Title (blur 4.5px) -> Midground Presenter & Split PiP Card (0px sharp) -> Foreground PROGRESS Chart & Cursor Ripple (sharp UI with drop shadow)"
  },
  "transitions_fx": {
    "primary_transition": "whip_pan_shutter_blur + iris_circle_reveal (12 frames, real moving footage handles)",
    "j_cut_l_cut": "J-cut 6 frames (200ms audio/PiP dock lead) + L-cut 12 frames (400ms voice trail across Split-PiP to OTS chart)",
    "match_cut": "Presenter face/eye-line continuity carry from full-frame Beat 1 into docked left PiP card in Beat 2 (match_cut interpolation)",
    "speed_ramp": "A-Roll locked at 1.000x lip-sync inside PiP card; right-side action B-Roll time-remapped (100% -> 145% action burst -> 35% slow-mo on Allura keyword -> 100%)",
    "motion_blur": "Directional velocity motion blur (blur_px = clamp(0.55 * speed_px_per_frame, 0, 65)) on PiP card dock slide and whip pan",
    "secondary_composite": "ots_pill_button + 3d_progress_chart_with_hand_cursor",
    "sfx_profile": "crisp_mouse_click + clean_glass_pop + soft_slide_whoosh (-14.0 LUFS, 0 zoom SFX)"
  },
  "audio_architecture": {
    "music_bed": "mood='cobalt' (96 BPM, frames_per_beat=18.75f, crisp modern synth pad + bright bell motif >= F4 + warm sub-bass at -24 dBFS, -9 dB speech ducking, -2 dB @ 1.8 kHz carve)",
    "room_tone_ambience": "Continuous clean broadcast studio room tone (-27 dBFS) + shared room IR (T60=0.40s, 12ms pre-delay)",
    "master_loudness": "-14.0 LUFS Integrated, -1.0 dBTP True Peak, UI Pop & Click peak -16.5 dBFS ducked, 0 camera zoom SFX"
  }
}
```

## 2. Aturan Eksekusi Visual & 10 Pilar Craft Wajib (`mve-pro-finishing`)
1. **16:9 Behind-Head Condensed Hook, Alpha Matting & Light-Wrap**: Pisahkan subjek presenter menggunakan **Guided Filter Alpha Matting (`r=7, eps=1e-3`) + Temporal EMA (`α=0.78`)** dan **32% Cobalt/Cyan Edge Light-Wrap (`sigma=18px`)** di depan judul raksasa `Yanone Kaffeesatz Bold` yang bergerak *counter-parallax*.
2. **Split Left-PiP Match Cut + Action B-Roll Speed Ramp**: Gunakan **Match Cut** untuk menggeser pembicara secara mulus dari layar penuh ke dalam **kartu vertikal PiP (`x = 5%..30%`)** (A-Roll tetap `1.000x`), sementara 70% layar kanan memutar video B-Roll dengan **Speed Ramp (`100% -> 145% -> 35% -> 100%`)**, **J-Cut (`6f`) / L-Cut (`12f`)**, dan teks `Allura Script` + `Yanone Bold`.
3. **OTS Interactive Progress Card, Easing Asimetris, Filmic Grade & Audio 3-Bus**: Di samping bahu kanan presenter, animasikan kartu `PROGRESS` 3D dan kursor tangan (`smoothstep` trajectory + click ripple) dengan **Entrance (`expo.out`, `11f`) + Exit (`accelExit`, `8f`) + Directional Motion Blur**, **Filmic Tone Curve + Grain (`σ=0.009`) + Bloom (`0.16`)**, serta **Music Bed (`cobalt`) + Room Tone (`-27 dBFS`)** pada `-14.0 LUFS`.
