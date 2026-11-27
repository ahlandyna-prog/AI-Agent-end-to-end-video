# Data tetap, penandatangan, dan kalimat baku

Isi file ini diturunkan dari dokumen FK/JK yang benar-benar sudah ditandatangani
(Januari 2025 – Agustus 2026) di unit School of Go-To-Market, Telkom Corporate
University Center. Perlakukan sebagai **default yang biasanya benar, bukan
kebenaran mutlak** — kode anggaran dan susunan pejabat berubah dari waktu ke
waktu. Kalau dokumen yang sedang dibuat menyimpang dari default, ikuti yang
disebut pengguna dan jangan "mengoreksi" diam-diam.

---

## 1. Identitas unit

| Field | Nilai baku | Catatan |
|---|---|---|
| Unit Kerja / Pusat Pertanggungjawaban | School of Go-To-Market | Muncul juga sebagai "School of Go-to-Market (GTM)", "SoGTM", "SOGTM". Ikuti gaya template yang sedang dipakai; jangan campur dalam satu dokumen. |
| Induk | Telkom Corporate University Center (TCUC) | |

## 2. Akun anggaran

Format penulisan di FK format baru: `T752E25/51505001/6817BI`
Format di JK: dirinci per baris (Cost Center / GL Account / Code Activity).

| Komponen | Nilai | Uraian |
|---|---|---|
| Cost Center | `T752E25` | School of Go-To-Market |
| GL Account | `51505001` | Beban Pelatihan Dalam Negeri |
| Code Activity | `58192F` | A.1 Increase Learning Impact Measurement — dipakai di semua JK yang tercatat |
| Code Activity | `6817BI` | Muncul pada FK Juli–Agustus 2026 |

**Code Activity tidak punya nilai default.** Apa yang membedakan `58192F` dan
`6817BI` belum diketahui; keduanya sama-sama dipakai di 2026. Salah kode berarti
anggaran dibebankan ke pos yang keliru, dan itu ketahuannya belakangan.

Aturannya:

- Kalau pengguna menyebut kodenya, pakai itu.
- Kalau tidak menyebut dan bisa bertanya, tanyakan — ini pertanyaan singkat yang
  jauh lebih murah daripada revisi.
- Kalau tidak bisa bertanya (dijalankan tanpa pengawasan), tulis
  `[Code Activity — mohon dilengkapi]` di dokumen dan sebutkan di ringkasan.
  Penanda mencolok lebih baik daripada kode yang diam-diam salah.

Cost Center `T752E25` dan GL Account `51505001` konsisten di semua dokumen, jadi
keduanya aman dipakai sebagai default.

## 3. Penandatangan default

Susunan berbeda menurut unit yang membuat dokumennya. Profil lengkapnya ada di
`assets/preset-kebutuhan.json` bagian `penandatangan`, dan tiap preset menunjuk
salah satunya lewat field `unit`. Yang di bawah ini ringkasannya.

### Learning Development — dokumen konten pembelajaran (video, modul, bangmat)

| Peran | Nama | NIK | Jabatan |
|---|---|---|---|
| Diajukan / Dibuat oleh | HERJUNA DONY ANGGARA PUTRA (ditulis: HERJUNA DONY AP.) | 930224 | OFFICER 1 LEARNING DEVELOPMENT PRODUCT & SERVICE |
| Diproses / Diperiksa oleh | IRMA RACHMAWATI HARIRI / IRMA R. HARRIRI (lihat catatan ejaan) | 850170 | MANAGER LEARNING DEVELOPMENT PRODUCT & SERVICE |
| Disetujui oleh | RONNY RAHMAT HIDAYAT | 720284 | SM SCHOOL OF GO-TO-MARKET (GTM) |

### Planning & Support — dokumen pelatihan, SPPD, program pengembangan

| Peran | Nama | NIK | Jabatan |
|---|---|---|---|
| Diajukan / Dibuat oleh | CORAIMA AJENG HAPSARI | 950351 | OFFICER 1 PLANNING & SUPPORT |
| Diproses / Diperiksa oleh | KARTIKA DWI AYUNINGTIAS | 870037 | PGS MANAGER PLANNING AND SUPPORT GO-TO-MARKET |
| Disetujui oleh | RONNY RAHMAT HIDAYAT | 720284 | SENIOR MANAGER SCHOOL OF GO-TO-MARKET |

Susunan ini dikonfirmasi pengguna pada 2 Oktober 2026. Perhatikan jabatan
Coraima: **Officer 1**, naik dari Officer 2 yang tertulis di FK TOGAF Maret 2026.
Dokumen lama memakai jabatan lama — wajar, dan bukan alasan mengubah dokumen
yang sudah ditandatangani.

Nama lain yang pernah muncul dan bisa dipakai bila susunannya berubah lagi:
DENNY KUSTONO / NIK 720396 (MGR PLANNING AND SUPPORT GO-TO-MARKET, JK SAM
Feb 2026) dan AKAS TRIONO HADI / NIK 800036 (PGS SM SCHOOL OF GO-TO-MARKET).

### Pemeriksa tambahan pada JK

JK sering punya lebih dari satu baris "Diperiksa oleh":

| Nama | NIK | Jabatan |
|---|---|---|
| PRASASTY SOFIANTIANY | 740065 | MGR LEARNING DESIGN GTM, PRODUCT & SERVICE |
| DENNY KUSTONO | 720396 | MGR PLANNING AND SUPPORT |
| ICHWAN MUTTAQIN | 720377 | SM PLANNING & CONTROL |
| DEBY HELMA PUTRA HASYIM | 930380 | KETUA SATGAS MASSIVE RESKILLING AI |

Catatan penting: baris "Dibuat oleh" pada JK **tidak selalu** orang yang sama
dengan pengaju FK. Pada JK yang diajukan atas nama satgas atau atas nama
manajer, pembuatnya berbeda. Kalau pengguna tidak menyebut, pakai default dan
sebutkan di ringkasan bahwa penandatangan memakai susunan baku.

Jabatan pada JK ditulis lebih singkat daripada pada FK (`OFF 1 LEARNING DEVT
PRODUCT & SERVICE` vs `OFFICER 1 LEARNING DEVELOPMENT PRODUCT & SERVICE`);
versi JK-nya ada di field `jk_jabatan_singkat` pada katalog preset.

Nama ditulis **kapital seluruhnya** pada tabel Lembar Persetujuan JK dan pada
blok tanda tangan FK format baru. NIK ditulis `NIK: 930224` atau `NIK.930224` —
ikuti template.

**Catatan ejaan.** Dokumen yang sudah ditandatangani sendiri tidak konsisten:
FK menulis `IRMA RACHMAWATI HARIRI` (satu R di suku terakhir), JK menulis
`IRMA R. HARRIRI` (dua R). Ini bukan salah ketik dari salah satu pihak yang bisa
dipastikan dari luar — keduanya nyata ada di dokumen yang sudah disetujui. Jadi
ikuti ejaan yang lazim pada jenis dokumen yang sedang dibuat, dan kalau ada
kesempatan bertanya, tanyakan mana yang benar supaya bisa diseragamkan di sini.

## 4. Kota dan tanggal

Kota yang dipakai: **Bandung** (paling sering) atau **Jakarta**. Keduanya muncul
di dokumen 2026, jadi tanyakan kalau ragu. Format: `Bandung, 1 Juli 2026`.

Tanggal dokumen adalah tanggal pengajuan, bukan tanggal kegiatan.

## 5. Kalimat baku yang bisa dipakai ulang

Kalimat-kalimat ini muncul nyaris identik di banyak dokumen. Memakai ulang
membuat dokumen terasa konsisten dengan yang sudah disetujui sebelumnya.

**Dasar Penggunaan (FK) / kalimat pembuka Data Kebutuhan:**
> Untuk memenuhi tugas dan peran SoGTM sebagai salah satu penanggung jawab
> terhadap tercapainya proses learning di Telkom, maka kami membutuhkan support
> untuk kegiatan **[nama kegiatan]** di SoGTM.

Varian untuk kegiatan yang diselenggarakan (bukan pengadaan barang):
> Dalam rangka memenuhi tugas dan peran SoGTM sebagai salah satu penanggung
> jawab terhadap tercapainya proses learning di Telkom, maka kami berencana
> menyelenggarakan kegiatan **[nama kegiatan]** pada **[waktu]** dengan detail
> kebutuhan kegiatan sebagai berikut:

**Posisi Persediaan (JK):**
> Persediaan jasa dimaksud secara internal TCUC tidak tersedia.

(Ganti "jasa" jadi "barang" bila jenis kebutuhannya barang.)

**Distribusi Penggunaan (JK):**
> Justifikasi Kebutuhan **[nama kegiatan]** didistribusikan pada unit School of
> Go-To-Market (SOGTM) Telkom Corporate University Center.

**Anggaran (JK), kalimat kedua:**
> Anggaran untuk Kebutuhan **[nama kegiatan]** ini menggunakan anggaran unit
> School of Go-To-Market yang telah dilakukan validasi ketersediaan anggaran
> melalui sistem dan konfirmasi kepada pemilik anggaran, dengan rincian sebagai
> berikut:

**Penutup/Pernyataan (JK) — dua paragraf, jangan diubah kata-katanya:**
> Bahwa uraian alasan/kegunaan Barang dan/atau Jasa tersebut di atas dibuat
> dengan sebenar-benarnya dengan mengingat sumpah jabatan dan menyadari
> sepenuhnya tentang pembebanan ganti rugi yang sudah diatur dalam Peraturan
> Perusahaan.
>
> Dalam hal terdapat perubahan dokumen persyaratan teknis yang merupakan
> lampiran atas justifikasi kebutuhan ini, maka persetujuan atas perubahan
> tersebut dilimpahkan kepada SM School of Go-To-Market.

Paragraf pertama adalah pernyataan di bawah sumpah jabatan. Jangan pernah
mengarang variasinya.

## 6. Rujukan strategis yang sering dipakai (Aspek Strategis JK)

Rujukan ini **kedaluwarsa setiap ganti periode CSS**. Yang tercatat di dokumen:

Periode 2025–2027 (dipakai pada JK 2025):
- CSS 2025-2027 — Purpose: *To build a more prosperous and competitive nation as well as deliver the best value to our stakeholders*; Visi: *to be the most preferred digital telco to empower the society*
- Corporate Strategy **BOLD ACTION**, SI #9: *People Capability & Culture – Orchestrate to Drive Digital Telco Talents & Incorporate Digital Culture*
- Human Capital Strategy Initiatives 2025-2027 **LEAD HARMONIZE**: "A" *Accelerate Learning, Capability Development, & Leadership Succession*; "R" *Revamp Impactful HC Solutions*
- Telkom CorpU Strategic Initiatives 2025-2027 **PRO-ACT**: "P" *People Development for High Impact Business Performance*; "A" *AI, Cybersecurity, and Advancement Technology Implementation*

Periode 2026–2028 (dipakai pada JK 2026):
- Strategic Initiatives CSS Telkom Indonesia 2026-2028 **LEAD FUTURE**: *Raise capability through high-performance merit-based organization culture and improved talent management*
- HCM Strategy 2026-2028 **FOSTER GROWTH**: *Strengthen Future-Fit Capabilities*
- Telkom CorpU Masterplan 2026-2028 **PROFIT**, poin P: *Personalized learning approach for reskilling and upskilling programs across Telkom Group*
- Peraturan Direktur HCM No. PR.202.31/r.04/HK250/COP-A0200000/2024 tanggal 9 Desember 2024 perihal Organisasi Telkom Corporate University Center

Untuk dokumen tahun 2027 ke atas, **jangan pakai daftar ini apa adanya.**
Tanyakan rujukan CSS/HCM/Masterplan yang berlaku. Mengutip periode strategi
yang sudah lewat adalah jenis kesalahan yang langsung terlihat oleh approver.

## 7. Dasar peraturan pengadaan

| Berlaku | Nomor | Tanggal | FK | JK |
|---|---|---|---|---|
| **Terbaru** | PR.324.00/r.00/HK240/COP-K0E00000/2025 | 4 Agustus 2025 | Lampiran VIII | Lampiran III |
| Lama | PR.301.08/r.07/HK240/COP-K0700000/2023 | 24 November 2023 | Lampiran – 6 | — |

Blok identitas peraturan ini ada di kepala template dan **tidak boleh diubah**.
Kalau template yang dipakai masih menyebut PR.301.08/2023, itu template lama —
beri tahu pengguna sebelum lanjut.
