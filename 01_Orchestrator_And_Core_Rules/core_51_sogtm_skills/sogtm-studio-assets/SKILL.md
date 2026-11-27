---
name: sogtm-studio-assets
description: "Pembuat aset reusable berbasis kode (SVG, karakter 2D, 3D GLB, shader, kits/sogtm-brand) untuk konsistensi unit L&D."
---

# SOGTM Studio Development Assets (`sogtm-studio-assets`)

Build deterministic, code-authored visual assets and store them in a reusable **kit** (`kits/<name>/`) containing design tokens (`tokens.json`), quantitative style rules (`style.md`), source files (`source.svg`, `parts.svg` + `rig.json`, `build.py`, `transition.js`), and rendered outputs (`@4x.png`, `SVG`, `GLB`, `FBX`, `OBJ`, PBR textures). Every `SOGTM Studio Development` video copies the kit into `<video>/assets/kits/<name>/` so an entire curriculum (`TC-002`, `TC-271`, `CRM`, etc.) maintains 100% visual consistency.

## Tools & Default Brand Kit

- **Default SoGTM Brand Kit**: `/Users/macbookpro/Downloads/Programatic Video - SOGTM/kits/sogtm-brand/` (`kit.json`, `tokens.json`, `style.md`, `sogtm_kinetic_text.js` `v3.3.0-telkom-corpu-silk-woven-sfx` `60 fps` MotionClone 24-template Telkom CorpU HSL & Zero-Glitch engine — also served natively at `/__sogtm/kinetic-text.js`, plus `sogtm_kinetic_sfx.py` + `sogtm_kinetic_sfx_map.json` `v3.1.0-woven-6family-editorial-sfx` powered by the 6 editorial families of real recorded `Woven_SFX/*.wav`: `Click`, `Tick`, `Swoosh`, `Camera Shutter`, `Flash`, `Typewriting` via `add-sfx`).
- **Engine CLI**: `sogtm-studio stills` renders crisp `@2x`/`@4x` PNG outputs on the 2D and light 3D paths.
- **Scripts & Templates**: `scripts/palette.py`, `scripts/sheet.py`, `scripts/mesh_export.py`, `scripts/blender/asset3d.py`, `templates/asset.html`, `templates/svgparts.js`, `templates/transition.js`, `templates/model.html`.

## References

- `references/kit.md` — `kit.json`, `tokens.json`, and `style.md` schema
- `references/2d.md` — SVG icons, metaphor props, rigged 2D `svgparts.js` characters, overlay transitions
- `references/3d.md` — Light SDF 3D path vs Blender Cycles PBR path
