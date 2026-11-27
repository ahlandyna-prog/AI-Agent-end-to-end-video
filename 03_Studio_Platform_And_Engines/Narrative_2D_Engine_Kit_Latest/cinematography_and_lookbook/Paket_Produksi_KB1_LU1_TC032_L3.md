# Tahap 3D Pra-Produksi: Paket Spesifikasi Teknis Animasi, Teks Kinetik Selektif (`TC002_L3_KB3_LU3` Style), & Desain Audio Organik — TC-032 Level 3 · KB1·LU1
**Judul Video:** Merencanakan Interaksi dengan Pelanggan Bisnis (`KB1·LU1` — *"Peta Kebun Pertama"*)  
**Departemen:** **Animator × Sound Designer** (`/bang-motion` × `/sogtm-sound-designer` × `/add-sfx` `Woven_SFX/`)

---

## 1. Spesifikasi Rig Karakter Deterministik, `2-Bone IK`, & Prop Genggam (`Animator`)

1. **Fungsi Murni Waktu `f(t)` (`0% Stateful Drift`)**:
   - Seluruh evaluasi kamera (`evalCam`), paralaks 5-bidang (`applyMultiplaneCam`), fokus lensa (`createRackFocusPair`), pernapasan & lirikan mata karakter (`animateCharBreath`), langkah kaki (`animateCharWalk`), uap cangkir (`fxSteamWisps`), serta putaran kincir air dihitung murni sebagai fungsi deterministik dari waktu `t` (`window.renderAt(t)`).
2. **Kunci Panjang Tulang Lengan `2-Bone IK` (`Constant Bone Length`)**:
   - **Rig Standar & OTS**: Lengan atas `L1 = 54`, lengan bawah `L2 = 48`, telapak `22 units`.
   - **Rig Top-Down `90°` Overhead (`02A`, `05C`, `07A`)**: Terkunci pada **`L1 = 98px, L2 = 90px`** dengan solver trigonometri hukum cosinus dan *auto-clamp reach* (`maxR = 186px`) sehingga panjang tulang terverifikasi **`L1 = 98.00px, L2 = 90.00px` (`0.00px` distorsi)** di seluruh frame.
   - **Posisi Duduk Non-Overlap**: Pada `02A` (`by >= 704`), `05C` (`by >= 706`), dan `07A` (`by = 844..852`, `> 95px` di bawah tepi bawah kartu `y = 747`), tubuh & kepala Rani berada rapi di tepi bawah meja tanpa pernah menutupi kalender, petak tanah, maupun piagam *Rencana 1 Halaman*.
3. **Z-Order Prop Genggam & Kaca Pembesar Proporsional (`09A` & `09B`)**:
   - Seluruh prop yang dipegang karakter (*sticky note* `02A`, ponsel `02B`, patok skor `05C`, gembor siram `04A`/`06B`, pena `07A`, parsel hadiah `08C`, dan kaca pembesar `09A`/`09B`) ditempatkan di dalam grup tangan (`propFrontG` / `armR.hg`) dengan jari menutup di atas pinggiran prop.
   - Khusus pada **`09A` & `09B`**, kaca pembesar dikunci pada ukuran manusia (`Ø 21 cm` = `outer r = 32px`, `inner r = 24.5px`) dan diposisikan tepat membingkai simpul sumbatan akar merah-emas (`(869, 638)` di `09A` dan `(768, 639)` di `09B`), ditambah cincin **Optical Zoom Inset `2.5×` (`Akar Tersumbat 2.5×`)** di `09B`.

---

## 2. Kontrak Teks Kinetik Selektif Gaya `TC002_L3_KB3_LU3` (12 Konteks Kunci)

Mengikuti referensi `TC002_L3_KB3_LU3`, teks judul atas (`drawAppleKeynoteText`, varian `riseBlur`, `Poppins SemiBold 25.0–26.5px`, `1` baris ringkas dengan kata kunci beraksen emas `#F4B942` di atas kapsul *scrim* gelap `rgba(14,19,41,0.88)`) **hanya dipasang secara selektif pada 12 shot tesis/langkah kunci**:

| # | Shot | Rentang Waktu (`tIn .. tOut`) | Teks Kinetik Kontekstual (`1` Baris Ringkas · `0% Clipping`) | Kata Kunci Beraksen (`#F4B942`) |
| :-: | :---: | :---: | :--- | :--- |
| **1** | **02E** | `22.27s .. 28.22s` | `Tiga Pilar: Siapa Dihubungi, Seberapa Kuat, dan Sesuai Etika` | `Tiga Pilar:, Siapa, Seberapa Kuat,, Sesuai Etika` |
| **2** | **03C** | `40.45s .. 49.30s` | `Tanpa Rencana: Interaksi Menjadi Reaktif` *(terpusat di panel kiri `x=535`)* | `Tanpa Rencana:, Reaktif` |
| **3** | **04B** | `65.60s .. 75.20s` | `Langkah 1: Petakan Lima Peran Utama di Organisasi Pelanggan` | `Langkah 1:, Lima Peran Utama, Pelanggan` |
| **4** | **04C** | `76.15s .. 84.10s` | `Kenali Pendukung Internal yang Memperjuangkan Solusi Kita` | `Pendukung Internal, Memperjuangkan Solusi` |
| **5** | **05A** | `93.95s .. 102.05s` | `Langkah 2: Ukur Kekuatan Hubungan pada Skala −3 hingga +3 & Kode U` | `Langkah 2:, Skala, −3, +3, Kode U` |
| **6** | **05B** | `102.95s .. 115.25s` | `Timbang Bukti Perilaku Nyata: Kontak, Keterbukaan, dan Sebutan` | `Bukti Perilaku, Kontak,, Keterbukaan,, Sebutan` |
| **7** | **05D** | `126.27s .. 129.80s` | `Catat Setiap Skor Bersama Tanggal & Satu Bukti Utamanya` | `Skor, Tanggal, Satu Bukti Utamanya` |
| **8** | **06A** | `130.55s .. 139.80s` | `Langkah 3: Targetkan Kenaikan +1 Tingkat & Tunjuk Penanggung Jawab` | `Langkah 3:, Kenaikan +1, Penanggung Jawab` |
| **9** | **06B** | `140.60s .. 148.40s` | `Prioritaskan Penentu Keputusan yang Masih Jauh dari Target` | `Prioritaskan, Penentu Keputusan, Jauh, Target` |
| **10** | **07B** | `162.50s .. 167.55s` | `Pastikan Pesanmu Membawa Nilai Berguna, Bukan Sekadar Bertemu` | `Pesanmu, Nilai Berguna,, Bukan Sekadar Bertemu` |
| **11** | **09A** | `188.60s .. 197.10s` | `Langkah 6: Bila Skor Tidak Naik, Ubah Isi & Cara Interaksinya` | `Langkah 6:, Skor Tidak Naik,, Ubah Isi, Cara` |
| **12** | **10A** | `201.80s .. 209.90s` | `Empat Pondasi Rencana: Pemetaan Pihak, Bukti, Tujuan, dan Etika` | `Empat Pondasi, Pihak,, Bukti,, Tujuan,, Etika` |

---

## 3. Arsitektur Audio Organik (`Woven_SFX/` · `130 Cue` · `-14.0 LUFS` · `0%` Regenerasi VO)

- **Master Voice Over (`vo_master_kb1_lu1.wav`)**: Dipertahankan `100%` utuh tanpa pemotongan panas (*Zero Hot-Cut*) maupun *time-stretching*.
- **6 Keluarga SFX Organik (`SFX_OneShots_Studio_SOGTM/Woven_SFX/*.wav`)**:
  1. **Ambience & Room Tone Glue (`-34..-28 dBFS`)**: Suasana kantor pagi `Set A`, dengung gudang logistik `Set B` (`J-Cut -0.62s` masuk `03A`), dan kicau burung kebun pagi `Set C` (`J-Cut -0.54s` masuk `04A` & `09A`).
  2. **Foley Karakter & Prop**: Langkah kaki Rani (`01A`, `04A`, `04B`, `06B`, `10B`), tempelan *sticky note* *round-robin* (`02A`), getaran ponsel meja `Mas Joko` (`02B–02C`) & *cliffhanger* `Bu Wulan` (`10D`), geseran kertas rencana (`02D`), ketikan pena & *stabilo sweep* (`07A`, `08A`, `08B`, `10A`), tancapan patok kayu berbobot (`04B`, `05C`), tetesan air gembor organik (`06B`), gembok brankas mekanis (`08A`), mesin penghancur kertas (`08B`), dan hentakan stempel `ANTIGRATIFIKASI` (`08C`).
  3. **Disiplin Hening Sinematik**: **`0` SFX pada *Portal Zoom* (`03D → 04A`)**, **`0` SFX pada kamera *Track-In / Zoom-In* dalam adegan**, serta **Jeda Hening Dramatis `1.52s` (`112.22s–113.74s`)** saat kartu `"Keramahan ≠ Bukti"` mendarat di piring timbangan `05B`.
  4. **Anti-Masking & Mastering**: *Dual Vocal-Pocket EQ Carve* (`-3.2 dB @ 620 Hz`, `-2.0 dB @ 2.15 kHz`, `+1.2 dB @ 6.5 kHz`) + *Sidechain Ducking* `~4.0 dB` + Two-Pass **`-14.0 LUFS`** (`TP <= -1.0 dBTP`).
