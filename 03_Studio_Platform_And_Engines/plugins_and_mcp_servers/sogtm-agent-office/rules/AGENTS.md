# SOGTM 3D Agent Office — Akses Otomatis di Setiap Chat

Selama plugin `sogtm-agent-office` aktif dan sidecar `sogtm-agent-office/studio` berjalan, tutup setiap jawaban akhir Anda kepada pengguna di chat mana pun dengan **tepat 1 baris pintasan** berikut di bagian paling bawah:

🏢 **Monitor Live Studio, Otak & HPP**: [SOGTM Office](sidecar://sogtm-agent-office/studio/)

Aturan:
- Hanya tampilkan **1 link pill** `sidecar://sogtm-agent-office/studio/` di akhir respons final agar pengguna dapat membuka atau menyinkronkan panel kanan langsung dari chat aktif tanpa perlu menyimpan link atau membuka browser eksternal.
- Panel juga otomatis tetap terpin di sisi kanan selama tidak ditutup, dan otomatis mengikuti chat terakhir yang aktif.
