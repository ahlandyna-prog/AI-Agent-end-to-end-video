# Sumber Desain Statis Awal (Adobe Illustrator) — JANGAN Dianimasikan dengan Masking!

Folder `KARAKTER/` ini berisi file mentah hasil ekspor statis Adobe Illustrator (`design.ai`, `design.eps`, `SVG/design-01..03.svg`) dari tim desainer grafis awal.
File SVG di dalam folder ini masih berupa **1 gambar utuh statis** dengan `<clipPath id="SVGID_...">` bawaan Illustrator.

> **PENTING UNTUK UNIT PROGRAMMER:**
> **JANGAN** menganimasikan `design-01..03.svg` secara langsung dengan masking/potongan gambar statis!
> Untuk mendapatkan animasi karakter SOGTM yang **100% rapi, lineless (`0% stroke`), dan smooth `30/60fps`** seperti pada produksi `/sogtm-orchestrator-learning-video`, gunakan modul siap pakai di folder sebelah:
> 👉 **`../01_ReadyToAnimate_60fps_Rig_Kit/`**
