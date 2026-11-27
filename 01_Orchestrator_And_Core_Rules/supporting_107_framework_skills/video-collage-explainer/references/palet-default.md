# Brand Colour Palette — Soft Summer (Deep-leaning)

> Instruksi untuk agent konten: gunakan HANYA warna di dokumen ini untuk semua aset visual (thumbnail, slide, post, video overlay). Ikuti peran warna (role) di bagian "Content Color System". Jangan gunakan warna di bagian "Avoid".

## Profil
- Tipe: Soft Summer, cenderung gelap (sistem 12 tipe)
- Undertone: netral-dingin (kulit sawo matang zaitun)
- Value: sedang–gelap
- Chroma: lembut / muted (warna sedikit keabuan, tidak neon, tidak terlalu jernih)
- Kontras wajah: sedang (mata cokelat tua, rambut salt-and-pepper)
- Logam: perak, gunmetal, brushed steel (bukan emas)

## Content Color System (wajib)
| Role | Name | HEX | Token |
|---|---|---|---|
| Background light | Gading | #EFE9DD | `--bg-light` |
| Background dark | Charcoal | #2B2E31 | `--bg-dark` |
| Text primary (on light) | Off-black | #1F2124 | `--text` |
| Text on dark | Gading | #EFE9DD | `--text-on-dark` |
| Primary (judul, brand) | Slate blue | #4A5E78 | `--primary` |
| Primary on dark bg | Steel blue | #8FA6C0 | `--primary-on-dark` |
| Secondary (label, blok) | Sage | #8A9A85 | `--secondary` |
| Accent (CTA, highlight) | Berry kusam | #8E4A62 | `--accent` |
| Lines & icons | Greige | #8C8774 | `--line` |

### Aturan penggunaan
- Proporsi: ~60% netral (latar), ~30% primer/sekunder, ~10% aksen.
- Aksen berry hanya untuk satu elemen fokus per aset (CTA atau highlight kata kunci).
- Latar default: gading (#EFE9DD) atau charcoal (#2B2E31). Jangan pakai putih murni #FFFFFF.
- Teks: off-black di latar terang, gading di latar gelap. Jaga kontras minimal WCAG AA (4.5:1 untuk teks body).
- Untuk video/foto dengan wajah: latar slate blue, sage, atau charcoal.
- Gaya visual: lembut, tenang, matte; hindari gradien neon dan saturasi tinggi.

## Full Palette

### Netral dasar
| Name | HEX |
|---|---|
| Charcoal | #36393B |
| Off-black | #1F2124 |
| Gunmetal | #5A5E62 |
| Greige / khaki keabuan | #8C8774 |
| Taupe batu | #A39E93 |
| Abu-abu muda | #D9D8D3 |
| Gading lembut | #EFE9DD |

### Warna utama
| Name | HEX |
|---|---|
| Slate blue | #5B7083 |
| Denim pudar | #4A5E78 |
| Teal kusam | #4F7473 |
| Sage keabuan | #8A9A85 |
| Zaitun keabuan | #6B6E57 |
| Plum berdebu | #6E5266 |
| Burgundy lembut | #6B3A45 |

### Aksen
| Name | HEX |
|---|---|
| Steel blue | #6F8FAF |
| Berry kusam | #8E4A62 |
| Mauve | #9C7C8A |
| Perak | #B8BCC0 |

## Avoid (jangan digunakan)
| Name | HEX | Alasan |
|---|---|---|
| Oranye terang | #FF7A00 | terlalu hangat dan cerah |
| Putih bersih | #FFFFFF | terlalu jernih; ganti #EFE9DD atau #D9D8D3 |
| Mustard | #D4A017 | kuning hangat |
| Camel keemasan | #C19A6B | undertone emas |
| Terracotta cerah | #D2691E | hangat dan cerah |
| Warna neon apa pun | — | chroma terlalu tinggi |

## CSS tokens
```css
:root {
  --bg-light: #EFE9DD;
  --bg-dark: #2B2E31;
  --text: #1F2124;
  --text-on-dark: #EFE9DD;
  --primary: #4A5E78;
  --primary-on-dark: #8FA6C0;
  --secondary: #8A9A85;
  --accent: #8E4A62;
  --line: #8C8774;
}
```

## JSON
```json
{
  "type": "Soft Summer (deep-leaning)",
  "roles": {
    "bgLight": "#EFE9DD", "bgDark": "#2B2E31", "text": "#1F2124", "textOnDark": "#EFE9DD",
    "primary": "#4A5E78", "primaryOnDark": "#8FA6C0", "secondary": "#8A9A85",
    "accent": "#8E4A62", "line": "#8C8774"
  },
  "neutrals": ["#36393B", "#1F2124", "#5A5E62", "#8C8774", "#A39E93", "#D9D8D3", "#EFE9DD"],
  "main": ["#5B7083", "#4A5E78", "#4F7473", "#8A9A85", "#6B6E57", "#6E5266", "#6B3A45"],
  "accents": ["#6F8FAF", "#8E4A62", "#9C7C8A", "#B8BCC0"],
  "avoid": ["#FF7A00", "#FFFFFF", "#D4A017", "#C19A6B", "#D2691E"]
}
```

## Dasar analisis
Kerangka musim: Itten (1961), Jackson (1980), Spillane & Sherlock (1995). Tipe kulit dan kontras wajah: Fitzpatrick (1988), Russell (2009), Porcheron dkk. (2013). Sistem musim adalah kerangka praktik, bukan temuan empiris; hasil ini perkiraan dari foto dalam ruangan dan wawancara (keyakinan sedang–tinggi).
