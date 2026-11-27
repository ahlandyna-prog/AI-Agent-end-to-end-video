# Tahap 3C Pra-Produksi: Denah Lantai (*Floor Plan / Camera Plot*) & Diagram Pencahayaan 6-Komponen — TC-032 Level 3
**Judul Serial:** *"Kebun Hubungan"* · **Pilot:** `KB1·LU1` — *"Peta Kebun Pertama"*  
**Departemen:** **Director × Director of Photography (DoP) × Art Director**

---

## 1. Empat Diagram Denah Lantai & Camera Plot (`FP_A`, `FP_A2`, `FP_B`, `FP_C` · Aturan Garis `180°`)

Seluruh perpindahan kamera di dalam `Set A`, `Set B`, dan `Set C` dikunci pada denah arsitektur berskala meter (`1 kotak = 1 meter`) dengan menjaga **Garis Sumbu `180°` (*180-Degree Axis Rule*)** agar arah pandang (*eyeline*) antar-tokoh selalu konsisten:
- **Kontinuitas Telepon & Eskalasi (`Set A ↔ Set B`)**: Di `Set A`, Rani selalu menghadap ke kanan layar (`→`) saat menghubungi pelanggan atau menoleh ke Ruang Kaca Nadia, sementara di `Set B`, Pak Darma, Bu Wulan, dan Mas Joko menghadap ke kiri layar (`←`).
- **Sumbu Kamera `Set C` (*Eye-Level ↔ Bird/Drone View*)**: Kamera `C1` bergerak vertikal (*crane-up/down* `12° ↔ 65°`) dari sisi selatan lahan kebun (`40 m × 30 m`), kamera `C2` berada tegak lurus `90°` di atas petak kayu, kamera `C3` melakukan *step-track* mendatar sejajar Pagar Kewenangan (`cy` terkunci), kamera `C4` mendongak dari sudut rendah (`28mm Low-Angle Hero`), dan kamera `C5` membedah penampang tanah 3 strata (`09B`).

````carousel
![FP Set A · Kantor Rani & Ruang Kaca Nadia (14m × 9m)](/Users/macbookpro/.gemini/antigravity/brain/5a8246ef-3add-424d-baa4-799b099a641a/cine/FP_A_kantor_raka.png)
**FP_A · Set A (Kantor Rani · `14 m × 9 m`):** Menampilkan posisi `Papan Musim 9 Slot` di dinding barat (`A5`), `Meja Rani` di tengah (`A1`, `A2 OTS`, `A3 Top-Down 90°`), `Ruang Kaca Nadia` di timur (`A6`), serta `A4 Wide Establishing`.
<!-- slide -->
![FP Set A2 · Ruang Rapat Evaluasi (10m × 7m)](/Users/macbookpro/.gemini/antigravity/brain/5a8246ef-3add-424d-baa4-799b099a641a/cine/FP_A2_ruang_rapat.png)
**FP_A2 · Set A2 (Ruang Rapat · `10 m × 7 m`):** Denah meja rapat oval berpedestal solid untuk adegan *Champion Internal* (`04C`) dan rapat peninjauan unit (`KB3`).
<!-- slide -->
![FP Set B · PT Mitra Logistik Cutaway 2 Lantai](/Users/macbookpro/.gemini/antigravity/brain/5a8246ef-3add-424d-baa4-799b099a641a/cine/FP_B_mitra_logistik.png)
**FP_B · Set B (PT Mitra Logistik · 2 Lantai Terhubung):** Lantai 2 Kantor Manajemen (`11 m × 9 m`: Ruang Kaca `Pak Darma` & Meja `Bu Wulan`) dan Lantai 1 Gudang & Dok Muat (`13 m × 9 m`: Rak Palet 3 Lajur, Forklift, & Meja `Mas Joko`) yang disatukan dalam koreografi kamera *Zoom-In → Pan Lantai 2 → Shift Tangga ke Lantai 1* (`03A–03B`).
<!-- slide -->
![FP Set C · Kebun Hubungan (40m × 30m)](/Users/macbookpro/.gemini/antigravity/brain/5a8246ef-3add-424d-baa4-799b099a641a/cine/FP_C_kebun_hubungan.png)
**FP_C · Set C (Kebun Hubungan · `40 m × 30 m`):** Menampilkan `Waduk Utama` di utara, saluran irigasi & 3 pintu air, `Kincir Air 4 Sudu` di barat, 5 petak kayu Buying Center di dalam `Pagar Kewenangan`, `Gerbang Timur` menuju `Pos Nadia`, serta posisi kamera `C1 (Eye↔Drone View 65°)` hingga `C5 (Cutaway Bawah Tanah)`.
````

---

## 2. Delapan Diagram Pencahayaan 6-Komponen (`LD_A_*`, `LD_A2_*`, `LD_B_*`, `LD_C_*`)

Setiap panggung disinari oleh **6 komponen lampu virtual 2D** di dalam layer `st.lighting` dan `defs`:
1. **`Key Light`**: Cahaya utama terarah (matahari pagi timur-laut `5600K` pada `KB1`, matahari siang tegak `6000K` pada `KB2`, dan matahari barat rendah `3800K` pada `KB3`).
2. **`Fill Light`**: Cahaya pengisi ruang (`#E6F2FA` pagi segar, `#CFE3EE` siang netral, `#F3E3C8` sore hangat).
3. **`Rim Light`**: Garis pendaran tepi (`2–3px` `#5CE1E6` cyan dingin atau `#F4B942` emas hangat) yang memisahkan siluet karakter lineless dari latar belakang.
4. **`Practical Light`**: Sumber cahaya diegetik di dalam adegan (lampu meja kerja `3200K` `#F4B942`, pendar layar monitor `#2796A3`, dan lampu gantung *high-bay LED* gudang `Set B`).
5. **`Flag / Gobo Shadow`**: Bayangan kisi jendela dan dedaunan yang jatuh lembut di lantai/meja untuk memberi tekstur ruang hidup.
6. **`Volumetric God-Rays`**: Berkas sinar diagonal semi-transparan (`tcBeamMorning` / `tcBeamNoon`, opasitas `30%–45%`) yang menembus jendela kantor, pintu dok gudang, dan kanopi kebun.

````carousel
![LD Set A · KB1 Pagi 5600K](/Users/macbookpro/.gemini/antigravity/brain/5a8246ef-3add-424d-baa4-799b099a641a/cine/LD_A_KB1_pagi.png)
**LD_A_KB1 (`Set A · Pagi 5600K` — Dipakai di `KB1·LU1`):** Key matahari pagi `5600K` dari jendela utara + Practical lampu meja hangat `3200K` (`dirWarmPool`) di meja Rani.
<!-- slide -->
![LD Set A · KB2 Siang 6000K](/Users/macbookpro/.gemini/antigravity/brain/5a8246ef-3add-424d-baa4-799b099a641a/cine/LD_A_KB2_siang.png)
**LD_A_KB2 (`Set A · Siang 6000K`):** Top-light siang netral + pendar monitor teal untuk babak otomasi `KB2`.
<!-- slide -->
![LD Set A · KB3 Golden Hour 3800K](/Users/macbookpro/.gemini/antigravity/brain/5a8246ef-3add-424d-baa4-799b099a641a/cine/LD_A_KB3_goldenhour.png)
**LD_A_KB3 (`Set A · Golden Hour 3800K`):** Sapuan matahari sore rendah `3800K` dengan bayangan panjang untuk babak evaluasi `KB3`.
<!-- slide -->
![LD Set A2 · Ruang Rapat](/Users/macbookpro/.gemini/antigravity/brain/5a8246ef-3add-424d-baa4-799b099a641a/cine/LD_A2_rapat_KB3.png)
**LD_A2 (`Ruang Rapat`):** Pencahayaan fokus meja konferensi dengan kontras layar presentasi.
<!-- slide -->
![LD Set B · PT Mitra Logistik 2 Lantai](/Users/macbookpro/.gemini/antigravity/brain/5a8246ef-3add-424d-baa4-799b099a641a/cine/LD_B_mitra.png)
**LD_B (`Set B · PT Mitra Logistik` — Dipakai di `03A–03B`):** Kontras antara ruang kaca Pak Darma yang redup-tertutup di Lantai 2 Kiri, jendela timur terang di meja Bu Wulan Lantai 2 Kanan, dan 4 lampu *high-bay LED* + cahaya dok muat di Gudang Lantai 1.
<!-- slide -->
![LD Set C · Kebun Hubungan KB1 Pagi](/Users/macbookpro/.gemini/antigravity/brain/5a8246ef-3add-424d-baa4-799b099a641a/cine/LD_C_KB1_pagi.png)
**LD_C_KB1 (`Set C · Kebun Pagi 5600K` — Dipakai di `04A–06B` & `09A–10A`):** Matahari pagi keemasan-sian dengan kabut bukit berlapis dan pantulan air waduk.
<!-- slide -->
![LD Set C · Kebun Hubungan KB2 Siang](/Users/macbookpro/.gemini/antigravity/brain/5a8246ef-3add-424d-baa4-799b099a641a/cine/LD_C_KB2_siang.png)
**LD_C_KB2 (`Set C · Kebun Siang 6000K`):** Cahaya siang merata untuk pemantauan pipa irigasi `KB2`.
<!-- slide -->
![LD Set C · Kebun Hubungan KB3 Golden Hour](/Users/macbookpro/.gemini/antigravity/brain/5a8246ef-3add-424d-baa4-799b099a641a/cine/LD_C_KB3_goldenhour.png)
**LD_C_KB3 (`Set C · Kebun Golden Hour 3800K`):** Cahaya panen sore hangat `3800K` untuk `KB3`.
````
