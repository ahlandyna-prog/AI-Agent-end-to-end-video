---
name: mve-pin05-masked-depth-scribble
description: "Skill Video Editor hasil ekstraksi langsung dari Pinterest Ref #05."
---

# MVE Style 05 — Rotoscoped Behind-Subject Depth Type & Scribble Cutout (`mve-pin05-masked-depth-scribble`)

- **Sumber Referensi Asli**: `https://id.pinterest.com/pin/1149403136184229928/` (*Video Editing Before vs After | The Ultimate Transformation*)
- **Agent Pengelola**: `/Users/macbookpro/Downloads/Programatic Video - SOGTM/.agents/skills/master-video-editor/AGENT.md`
- **Standar Finishing Wajib**: `/Users/macbookpro/Downloads/Programatic Video - SOGTM/.agents/skills/mve-pro-finishing/SKILL.md`

## 1. Hasil Dekonstruksi Sinematografi & 10-Pillar Craft Schema (JSON Skill Schema)

```json
{
  "skill_id": "pin05_masked_depth_scribble",
  "source_url": "https://id.pinterest.com/pin/1149403136184229928/",
  "pin_id": "1149403136184229928",
  "pacing_rhythm": {
    "avg_clip_sec": 2.2,
    "cadence": "multi_layer_nle_storytelling",
    "beat_structure": [
      "Beat 1 (Warm Parchment Backdrop + Giant Bold Title Masked Behind Presenter + White Chalk Loop Connector)",
      "Beat 2 (Regional Map Pin Behind Presenter / Dramatic Dark B-Roll with 3-Line White+Red Glow Caption)",
      "Beat 3 (Architectural Paper-Cutout Building Rising in Foreground with Brand Title)"
    ]
  },
  "color_grading": {
    "temperature": "warm_parchment_and_dramatic_shadow",
    "contrast": 1.15,
    "saturation": 1.05,
    "dominant_hex": ["#EDE8DF", "#111622", "#EF4444", "#FACC15", "#2563EB"],
    "filmic_tone_curve": "ACES-inspired sigmoid S-curve (55% blend, toe=0.04, shoulder=0.96, shadow_tint=[+3,-1,-6], highlight_tint=[+7,+4,-4]) + text-pocket luminance <= 25% on dark cutaways",
    "grain_bloom": {
      "grain_sigma": 0.011,
      "grain_mode": "luma_weighted_midtone_4Y_1_minus_Y",
      "bloom_threshold": 0.78,
      "bloom_sigma_px": 18,
      "bloom_gain": 0.16,
      "vignette": 0.22
    },
    "ffmpeg_lut": "eq=contrast=1.15:saturation=1.05,colorbalance=rs=0.04:gs=0.02:bs=-0.03"
  },
  "typography": {
    "headline_font": "Kanit-Bold",
    "accent_font": "Caveat-Bold",
    "body_font": "Montserrat-ExtraBold",
    "hierarchy_rule": "Judul konsep raksasa (Kanit Bold) ditempatkan pada layer tengah di belakang siluet pembicara; caption emosi di paruh bawah memakai Montserrat ExtraBold putih dengan kata pemicu (masalah/risiko) berwarna merah menyala (#EF4444).",
    "easing_exit_animation": {
      "entrance_curve": "cubic-bezier(0.16, 1, 0.3, 1) (expo.out / softLand, 10 frames = 330ms, word stagger 55ms)",
      "hold_drift": "counter-parallax depth drift (-1.5 px/frame behind speaker, +1.5 px/frame on foreground paper cutout) + progressive getPointAtLength chalk loop draw-on",
      "exit_curve": "cubic-bezier(0.7, 0, 0.84, 0) (accelExit, 8 frames = 267ms before cut, opacity 1->0 + slideY -24px + scale 1.0->0.94)"
    },
    "brand_override_supported": true
  },
  "compositing_matting": {
    "alpha_matting": "640x360 GrabCut + Guided Filter (r=7, eps=1e-3) + Temporal EMA (alpha=0.78) + 2px erosion + 3px Gaussian feather",
    "light_wrap": "32% Edge Light-Wrap (sigma=18px) dari latar kertas #EDE8DF / cahaya biru-merah pada tepi siluet presenter + #FAF6EE cream keyline 6px pada paper cutout",
    "three_plane_dof": "BG Map/Parchment (blur 5.5px) -> Midground Giant Kanit Title & Presenter (0px sharp) -> Foreground Paper Cutout & Chalk Dust (blur 10px)"
  },
  "transitions_fx": {
    "primary_transition": "whip_pan_shutter_blur + zoom_through_portal (12 frames, real moving footage handles)",
    "j_cut_l_cut": "J-cut 6 frames (200ms audio/wipe lead) + L-cut 12 frames (400ms voice trail over dark B-roll cutaway)",
    "match_cut": "Subject silhouette center & red trigger badge anchor carry within <= 2% frame tolerance across parchment-to-dark cutaway",
    "speed_ramp": "A-Roll locked at 1.000x lip-sync; B-Roll cutaway time-remapped (100% -> 140% entry -> 35% slow-mo on red keyword -> 100%)",
    "motion_blur": "Directional velocity motion blur (blur_px = clamp(0.55 * speed_px_per_frame, 0, 65)) on rising paper-cutout building and whip-pan",
    "secondary_composite": "animated_white_scribble_loop + regional_map_pin_backdrop",
    "sfx_profile": "paper_cutout_pop + chalk_stroke_swish (-14.0 LUFS, 0 zoom SFX)"
  },
  "audio_architecture": {
    "music_bed": "mood='warm' (92 BPM, frames_per_beat=19.56f, pad + harmonic motif >= F4 + sub-bass at -24 dBFS, -9 dB speech ducking, -2 dB @ 1.8 kHz carve)",
    "room_tone_ambience": "Continuous warm studio room tone (-26 dBFS) + shared room IR (T60=0.45s, 12ms pre-delay)",
    "master_loudness": "-14.0 LUFS Integrated, -1.0 dBTP True Peak, UI Pop peak -16.5 dBFS ducked, 0 camera zoom SFX"
  }
}
```

## 2. Aturan Eksekusi Visual & 10 Pilar Craft Wajib (`mve-pro-finishing`)
1. **3-Plane Depth Layering, Alpha Matting & Light-Wrap**: Pisahkan siluet pembicara dengan **Guided Filter Alpha Matting (`r=7, eps=1e-3`) + Temporal EMA (`α=0.78`)** dan **32% Edge Light-Wrap (`sigma=18px`)** di depan latar krem hangat `#EDE8DF` atau peta wilayah, sisipkan judul raksasa `Kanit Bold` di belakang bahu (bergerak *counter-parallax*), dan gambar garis lengkung coretan kapur putih beranimasi (`getPointAtLength` progressive draw-on).
2. **Cutaway Dramatis Kata Pemicu Merah, Speed Ramp & Match Cut**: Saat membahas hambatan atau titik balik masalah, gunakan **J-Cut (`6 frame`) / L-Cut (`12 frame`)** dan **Match Cut** ke B-Roll kontras gelap dengan **Speed Ramp B-Roll (`100% -> 140% -> 35% -> 100%`)** (sementara A-Roll tetap `1.000x` lip-sync) dan 3 baris teks putih tebal di mana kata pemicu utama berpendar merah `#EF4444` (`bloom` halus).
3. **Easing Asimetris, Exit Animation, Motion Blur, Filmic Grade & Audio 3-Bus**: Setiap elemen teks dan *paper-cutout* wajib memiliki **Entrance (`expo.out`, `10f`)**, **Hold hidup**, **Exit eksplisit (`accelExit`, `8f` sebelum cut)**, **Directional Motion Blur**, **Filmic Tone Curve + Midtone Grain (`σ=0.011`) + Bloom (`0.16`)**, serta **Music Bed (`warm`) + Room Tone (`-26 dBFS`)** pada `-14.0 LUFS`.
