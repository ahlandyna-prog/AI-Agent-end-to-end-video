# Tahap 3B Pra-Produksi: Panduan Latar 2D, Lookbook Visual (`LB00..LB11`), & Size Comparison Chart — TC-032 Level 3 · KB1·LU1
**Judul Serial:** *"Kebun Hubungan"* · **Pilot:** `KB1·LU1` — *"Peta Kebun Pertama"*  
**Departemen:** **Art Director × Designer** (`/motion-art-direction` × `/bang-motion` × `/motionmaxxing` Gate G1–G5)  
**Audit Otomatis DOM QC (`12/12 Pelat Lookbook`):** **`0` Character Strokes · `0` Overlaps · `0` Brackets · `0` Errors**

---

## 1. Bagan Perbandingan Ukuran & Skala Aset (`LB00 · Size Comparison Chart 0–200 cm`)
![Size Comparison Chart TC-032 KB1·LU1](/Users/macbookpro/.gemini/antigravity/brain/5a8246ef-3add-424d-baa4-799b099a641a/sb/Size_Comparison_Chart_TC032_KB1LU1.jpg)

| Kategori Aset | Standar Ukuran Metrik & Proporsi Terkunci (`Size Comparison Chart 1:1`) | Aturan Konsistensi Lintas Shot (`01A`–`10D`) |
| :--- | :--- | :--- |
| **A. Proporsi Karakter Lintas 7 Sudut View (`164–170 cm`)** | • **Tinggi Berdiri**: `165 cm` (`500 units` internal × `scale`).<br>• **Skala Kepala**: `0.255` (`r = 96 units`) konsisten di seluruh 7 sudut pandang (`Depan 0°`, `Sudut 3/4 +42°`, `Samping 90°`, `OTS +140°`, `Duduk 128 cm`, `Membungkuk/Crouch 138 cm`, dan `Bird/Drone View 65°`).<br>• **Leher**: `25 × 22 units` (proporsional, bebas leher patah/melar).<br>• **Lengan `2-Bone IK`**: Lengan atas `L1 = 54`, lengan bawah `L2 = 48`, telapak `22 units`; khusus *Top-Down `90°` Overhead* (`02A`, `05C`, `07A`) terkunci pada **`L1 = 98px, L2 = 90px`** dengan *auto-clamp reach* anti-melar.<br>• **Tungkai & Sepatu**: Paha `86`, betis `84`, sepatu `46 units` (`0.0px` *foot slip*). | Dipakai seragam pada ke-7 pemeran (`Rani`, `Nadia`, `Pak Darma`, `Bu Wulan`, `Mas Joko`, `Riko`, `Sinta`). |
| **B. Skala Furnitur & Elemen Latar (`45–200 cm`)** | • **Pintu & Jendela Kantor (`Set A`)**: `200 cm` (`324px` pada grid chart).<br>• **Rak Palet Gudang (`Set B`)**: `195 cm` (3 tingkat palet kargo logistik).<br>• **Forklift Gudang (`Set B`)**: `185 cm` (kabin + tiang *mast* hidrolik).<br>• **Papan Musim 9 Slot (`Set A`)**: Puncak bingkai dipasang pada tinggi `180 cm`.<br>• **Rak Piket Sarung Tangan Kebun (`Set C · 06A`)**: Tinggi manusia `150 cm` (`263px` di `06A`, bebas tiang raksasa).<br>• **Kursi & Meja Kerja**: Kursi `92 cm` (dudukan `46 cm`), Meja `75 cm` + monitor `+42 cm`.<br>• **Pagar Kewenangan & Mesin Shredder (`08B`)**: Pagar `85 cm`, Mesin Penghancur Kertas setinggi pinggang `72 cm` (`216px` di `08B`).<br>• **Pintu Air & Petak Kebun Kayu (`Set C`)**: Pintu Air `60 cm`, Dinding Petak `45 cm` (kedalaman tanah memekar dari `14px` *Eye-Level* ke `90px` *Bird/Drone View*). | Seluruh furnitur hadir solid sejak `lt = 0.00s` (`opacity = 1`) dan terkunci di atas permukaan lantai dengan bayangan kontak (`tcFloorContact`). |
| **C. Skala Benda Pendukung / Prop (`11–58 cm`)** | • **Kaca Pembesar (`Magnifying Glass · 09A & 09B`)**: `Ø 21 cm` (`outer r = 32px`, `inner r = 24.5px`, gagang `48px`) — proporsional terhadap genggaman tangan & kepala Rani, dipadukan cincin **Optical Zoom Inset `2.5×`** di `09B`.<br>• **Gembor Siram (`Watering Can · 04A & 06B`)**: `28 × 22 cm` (`42 × 34 units` + corong saringan emas, `0% stroke`).<br>• **Ember Kebun (`Garden Bucket · 05A, 05D, 06A, 06B, 09A, 09B`)**: `28 × 26 cm` (`44 × 48 units`).<br>• **Pot Bibit (`Seedling Pot · 05A, 06A, 09B`)**: `20 × 18 cm` (`35 × 35 units`).<br>• **Pot Tanaman Ruangan (`Set A`)**: Tinggi `58 cm`.<br>• **Parsel Hadiah (`Gift Box · 08C`)**: `28 × 21 cm` (`84 × 64px` digenggam kurir).<br>• **Buku Catatan, Pena, Kopi + Tatakan & Ponsel**: Buku `30 × 22 cm`, Pena `14 cm`, Cangkir + Tatakan Porselen `11 × 14 cm`, Ponsel `15 × 7.5 cm`. | Semua prop genggam berada pada layer `propFrontG` / `armR.hg` dengan jari menggenggam di atas *bezel* (`0%` objek melayang sendiri). |

---

## 2. Galeri 12 Pelat Lookbook Resmi (`LB00` s.d. `LB11`)

### 2.1 Pemeran & Turnaround 7 Sudut Pandang (`LB01` – `LB02`)
````carousel
![LB01 · 7 Pemeran KB1·LU1 & Skala Metrik 0–200 cm](/Users/macbookpro/.gemini/antigravity/brain/5a8246ef-3add-424d-baa4-799b099a641a/LB01_cast_lineup.png)
**LB01 · Cast Lineup (`0–200 cm`):** `Rani` (Pengelola Hubungan), `Nadia` (Team Lead), `Pak Darma` (Kepala Ops Mitra), `Bu Wulan` (Manajer Pengadaan), `Mas Joko` (Koordinator Gudang), `Riko` (Staf Ops), dan `Sinta` (Admin Mitra).
<!-- slide -->
![LB02 · Turnaround 7 View Rani](/Users/macbookpro/.gemini/antigravity/brain/5a8246ef-3add-424d-baa4-799b099a641a/LB02_cast_turnaround_raka.png)
**LB02 · Turnaround 7 View `Rani`:** `Tampak Depan 0°`, `Tiga-Perempat +42°`, `Profil Samping +90°`, `Sudut OTS +140°`, `Posisi Duduk (128 cm)`, `Membungkuk / Crouch (138 cm)`, dan `Bird / Drone View (65°)`.
````

### 2.2 Set A — Kantor Rani & Ruang Kaca Nadia dalam 3 Musim (`LB03` – `LB05`)
````carousel
![LB03 · Set A Kantor Rani · KB1 Pagi 5600K](/Users/macbookpro/.gemini/antigravity/brain/5a8246ef-3add-424d-baa4-799b099a641a/LB03_setA_kantor_KB1_pagi.png)
**LB03 · Set A (`KB1 Musim Tanam · Pagi 5600K`):** Papan Musim 9 Slot di dinding barat (1 kartu terisi), meja kayu oak Rani di tengah, dan Ruang Kaca Nadia di timur.
<!-- slide -->
![LB04 · Set A Kantor Rani · KB2 Siang 6000K](/Users/macbookpro/.gemini/antigravity/brain/5a8246ef-3add-424d-baa4-799b099a641a/LB04_setA_kantor_KB2_siang.png)
**LB04 · Set A (`KB2 Musim Irigasi · Siang 6000K`):** Papan Musim terisi 5 kartu dengan pencahayaan siang teknis yang bersih.
<!-- slide -->
![LB05 · Set A Kantor Rani · KB3 Golden Hour 3800K](/Users/macbookpro/.gemini/antigravity/brain/5a8246ef-3add-424d-baa4-799b099a641a/LB05_setA_kantor_KB3_goldenhour.png)
**LB05 · Set A (`KB3 Musim Panen · Golden Hour 3800K`):** Papan Musim terisi 8–9 kartu dengan sapuan cahaya sore keemasan.
````

### 2.3 Set B — Kanvas 2 Lantai Terhubung PT Mitra Logistik (`LB06`)
![LB06 · Set B Cutaway 2 Lantai PT Mitra Logistik](/Users/macbookpro/.gemini/antigravity/brain/5a8246ef-3add-424d-baa4-799b099a641a/LB06_setB_mitra_cutaway.png)
**LB06 · Set B (`Unified 2-Floor Architectural Cutaway`):** Lantai 2 memuat Ruang Kaca `Pak Darma` (pintu tertutup berindikator merah), area Admin (`Sinta`), dan meja Pengadaan `Bu Wulan` di dekat jendela timur; terhubung melalui **tangga internal (`x=738..818`)** ke Lantai 1 Gudang yang memuat 3 lajur rak palet tinggi (`195 cm`), forklift aktif (`185 cm`), dan meja `Mas Joko` di dekat pintu dok muat.

### 2.4 Set C — Kebun Hubungan Non-Isometrik (`Eye-Level 12° ↔ Crane 38° ↔ Bird/Drone View 65°` · `LB07` – `LB09`)
````carousel
![LB07 · Set C Kebun Hubungan · KB1 Eye-Level 12°](/Users/macbookpro/.gemini/antigravity/brain/5a8246ef-3add-424d-baa4-799b099a641a/LB07_setC_kebun_KB1.png)
**LB07 · Set C (`KB1 Musim Tanam · Eye-Level View 12°`):** Perspektif mata dengan bukit berlapis kabut pagi, rumah kaca, kincir air 4 sudu, Waduk Utama, dan 5 petak kayu Buying Center.
<!-- slide -->
![LB08 · Set C Kebun Hubungan · KB2 Crane Mid-Angle 38°](/Users/macbookpro/.gemini/antigravity/brain/5a8246ef-3add-424d-baa4-799b099a641a/LB08_setC_kebun_KB2.png)
**LB08 · Set C (`KB2 Musim Irigasi · Crane Mid-Angle 38°`):** Kamera terangkat di sudut menengah memperlihatkan aliran saluran irigasi dari Waduk ke petak-petak tanaman.
<!-- slide -->
![LB09 · Set C Kebun Hubungan · KB3 Bird/Drone View 65°](/Users/macbookpro/.gemini/antigravity/brain/5a8246ef-3add-424d-baa4-799b099a641a/LB09_setC_kebun_KB3.png)
**LB09 · Set C (`KB3 Musim Panen · Bird's-Eye / Drone View 65°`):** Kamera menyorot dari atas memperlihatkan tata ruang 5 petak, kanopi *rosette*, Pagar Kewenangan, dan Pos Nadia.
````

### 2.5 Motif Kontinuitas HUD & Color Script 9 Video (`LB10` – `LB11`)
````carousel
![LB10 · 5 Carrier Motifs & HUD](/Users/macbookpro/.gemini/antigravity/brain/5a8246ef-3add-424d-baa4-799b099a641a/LB10_hud_motifs.png)
**LB10 · 5 Carrier Motifs:** *Meteran Hubungan (`-3..+3 & U`)*, *Kartu 1 Halaman (7 Baris)*, *Pagar Kewenangan & Gerbang*, *Papan Musim 9 Slot*, *Kalender Musim Bumper*, dan *Stepper Kiri Atas (`x=54, y=44`)*.
<!-- slide -->
![LB11 · Palet Brand Telkom CorpU HSL & Color Script 9 Video](/Users/macbookpro/.gemini/antigravity/brain/5a8246ef-3add-424d-baa4-799b099a641a/LB11_palette_colorscript.png)
**LB11 · Palet & Color Script 9 Video:** Disiplin koridor warna **Telkom CorpU HSL (`Hue 178°–232°`)** dipadu aksen musim pagi (`5600K`), siang (`6000K`), dan sore keemasan (`3800K`).
````
