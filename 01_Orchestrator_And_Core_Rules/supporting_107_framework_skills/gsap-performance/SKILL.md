---
name: gsap-performance
description: "Official GSAP skill for performance — prefer transforms, avoid layout thrashing, will-change, batching."
license: MIT
---

# GSAP Performance

## When to Use This Skill

Apply when optimizing GSAP animations for smooth 60fps, reducing layout/paint cost, or when the user asks about performance, jank, or best practices for fast animations.

**Related skills:** Build animations with **gsap-core** (transforms, autoAlpha) and **gsap-timeline**; for ScrollTrigger performance see **gsap-scrolltrigger**.

## Prefer Transform and Opacity

Animating **transform** (`x`, `y`, `scaleX`, `scaleY`, `rotation`, `rotationX`, `rotationY`, `skewX`, `skewY`) and **opacity** keeps work on the compositor and avoids layout and most paint. Avoid animating layout-heavy properties when a transform can achieve the same effect.

- ✅ Prefer: **x**, **y**, **scale**, **rotation**, **opacity**.
- ❌ Avoid when possible: **width**, **height**, **top**, **left**, **margin**, **padding** (they trigger layout and can cause jank).

GSAP’s **x** and **y** use transforms (translate) by default; use them instead of **left**/**top** for movement.

## will-change

Use **will-change** in CSS on elements that will animate. It hints the browser to promote the layer.

```css
will-change: transform;
```

## Batch Reads and Writes

GSAP batches updates internally. When mixing GSAP with direct DOM reads/writes or layout-dependent code, avoid interleaving reads and writes in a way that causes repeated layout thrashing. Prefer doing all reads first, then all writes (or let GSAP handle the writes in one go).

## Many Elements (Stagger, Lists)

- Use **stagger** instead of many separate tweens with manual delays when the animation is the same; it’s more efficient.
- For long lists, consider **virtualization** or animating only visible items; avoid creating hundreds of simultaneous tweens if it causes jank.
- Reuse timelines where possible; avoid creating new timelines every frame.

## Frequently updated properties (e.g. mouse followers)

Prefer **gsap.quickTo()** for properties that are updated often (e.g. mouse-follower x/y). It reuses a single tween instead of creating new tweens on each update. 

```javascript
let xTo = gsap.quickTo("#id", "x", { duration: 0.4, ease: "power3" }),
    yTo = gsap.quickTo("#id", "y", { duration: 0.4, ease: "power3" });

document.querySelector("#container").addEventListener("mousemove", (e) => {
  xTo(e.pageX);
  yTo(e.pageY);
});
```

## ScrollTrigger and Performance

- **pin: true** promotes the pinned element; pin only what’s needed.
- **scrub** with a small value (e.g. `scrub: 1`) can reduce work during scroll; test on low-end devices.
- Call **ScrollTrigger.refresh()** only when layout actually changes (e.g. after content load), not on every resize; debounce when possible.

## Reduce Simultaneous Work

- Pause or kill off-screen or inactive animations when they’re not visible (e.g. when the user navigates away).
- Avoid animating huge numbers of properties on many elements at once; simplify or sequence if needed.

## Best practices

- ✅ Animate **transform** and **opacity**; use **will-change** in CSS only on elements that animate.
- ✅ Use **stagger** instead of many separate tweens with manual delays when the animation is the same.
- ✅ Use **gsap.quickTo()** for frequently updated properties (e.g. mouse followers).
- ✅ Clean up or kill off-screen animations; call **ScrollTrigger.refresh()** when layout changes, debounced when possible.

## Do Not

- ❌ Animate **width**/ **height**/ **top**/ **left** for movement when **x**/ **y**/ **scale** can achieve the same look.
- ❌ Set **will-change** or **force3D** on every element “just in case”; use for elements that are actually animating.
- ❌ Create hundreds of overlapping tweens or ScrollTriggers without testing on low-end devices.
- ❌ Ignore cleanup; stray tweens and ScrollTriggers keep running and can hurt performance and correctness.

---

## Adaptasi Wajib Standar Emas Studio SOGTM (`sogtm-orchestrator-learning-video`)

Saat skill ini digunakan di dalam produksi **Video Pembelajaran Studio SOGTM** (baik oleh Koordinator Utama maupun Subagent Paralel), aturan berikut **WAJIB mengunci dan meng-override** kebiasaan default bawaan:

1. **Isolasi Sesi Multi-Agent (`Zero Cross-Session Mixing`)**:
   - Setiap subagent wajib bekerja hanya di dalam folder proyek dan namespace sesi miliknya (`SESSION_ID = <conversation_id>__<project_slug>`). **DILARANG KERAS** membaca-tulis, menimpa, atau menyentuh folder proyek yang sedang dikerjakan sesi agent lain.
2. **Sinkronisasi VO Presisi Kata `1:1` (`15.0s` Real-Time Slot — `0% Time-Stretching`)**:
   - Seluruh animasi wajib dikendalikan sebagai fungsi deterministik waktu `engineT = blk.slotIdx * 15.0 + (f / FPS)` atau *paused timeline* `tl.time(engineT)` yang terkunci pada transkrip kata `VO_*.json` (`0 hot-cut`, titik potong di lembah hening alami `<= -50 dB` RMS). Dilarang memakai `repeat: -1`, `Math.random()` tanpa seed, atau timer jam dinding bebas.
3. **Kamera Sinematik Stabil `camNull` (`0%` Goyangan Sinusoidal / Shake)**:
   - Gunakan maksimal `2–3` keyframe per *scene* dengan interpolasi spasial **Linear (`lerp`)** dan temporal **Easy-Ease (`easeInOutCubic` / `power2.inOut`)**, serta kunci koordinat vertikal `cy` saat kamera bergeser mendatar (*truck*). **Matikan total** `Math.sin(t)`, *two-sine handheld float*, `OM.shake`, maupun *beat-pump* kamera.
4. **Zero-Skew Uniform Scale (`scale(U)`) & Proteksi `data-self-tf="1"`**:
   - Gunakan skala seragam `scale(U)` dari titik pusat elemen (`svgOrigin` / pusat bbox) dipadu translasi halus. Dilarang memakai *non-uniform diagonal scale* atau *skew*. Beri atribut `data-self-tf="1"` pada ikon beranimasi mandiri.
5. **Tipografi `Poppins` Tracking Positif, Latar Teks Solid (`stroke: none`), & Ruang Aman Subtitle CapCut**:
   - Gunakan font **`Poppins`** (`400` Regular, `600` SemiBold, `400/600` Italic) dengan `letter-spacing` positif (`0.034em–0.048em`), kotak teks latar solid tanpa garis tepi (`stroke: none`), karakter *flat 2D* bersih `0% stroke`, default **`CleanTH.mp4`**, dan kosongkan area bawah `y = 850..1080` untuk **Burn-In Subtitle CapCut `#057A7C` `55%`**.
6. **Disiplin Audio Broadcast `-14.0 LUFS` & Larangan Total SFX Kamera Zoom**:
   - **DILARANG memberi SFX pada gerakan kamera *zoom-in*, *zoom-out*, atau *portal zoom*** (100% hening). Pasang `1:1` *Bubble-Marimba UI Pop* (`-18 s.d. -15 dB FS` ter-*ducking* `4–5.5 dB` + *Vocal-Pocket EQ Carve* `-2.5 dB @ 640 Hz`) pada aset *pop-up*, *mechanical keyboard* pada *typewriter*, dan mastering Two-Pass `loudnorm=I=-14:TP=-1.0:LRA=11`.
7. **Penyerahan Hasil Visual (BUKAN Potongan Kode)**:
   - Seluruh hasil diserahkan sebagai aset visual nyata (`.jpg` / `.mp4`) di direktori Artifact (`RequestFeedback: true`) dan/atau terpantau di **SOGTM Studio Control Room**, tanpa membanjiri pengguna dengan blok kode mentah maupun promosi eksternal.

