# Aturan Pengayaan Naskah VO untuk TTS

Tujuan: menambahkan **tag suara** agar TTS (mis. ElevenLabs v3) lebih ekspresif, **tanpa mengubah teks asli**.

## Wajib
- Tag di dalam [kurung siku], ditempatkan sebelum/sesudah segmen yang dimodifikasi atau pada jeda alami.
- Tag harus menggambarkan sesuatu yang **terdengar di suara** dan sesuai emosi kalimat.
- Variasikan tag; jangan pakai tag yang sama beruntun tanpa alasan.
- Penekanan tanpa mengubah kata: KAPITAL pada kata kunci, "...", "?" atau "!".

## Dilarang
- Mengubah, menambah, atau menghapus kata apa pun dari VO asli. Teks asli tidak boleh masuk ke dalam kurung siku.
- Tag non-vokal ([standing], [grinning], [pacing]) atau musik/efek suara ([music], [door slams]).
- Dialog baru, atau tag yang mengubah makna.

## Contoh tag
- Arah emosi: [calm], [thoughtful], [serious], [softly], [warm], [concerned], [surprised], [firmly], [reflective], [tense], [relieved], [wry]
- Non-verbal: [short pause], [long pause], [sighs], [inhales deeply], [exhales], [chuckles], [clears throat]

## Catatan
- Tag berbahasa Inggris adalah konvensi umum ElevenLabs v3; responsnya pada suara berbahasa Indonesia sebaiknya dites di satu scene dulu.
- Verifikasi dengan `scripts/verify_tts.py` (membandingkan kata setelah tag dibuang, mengabaikan kapitalisasi dan tanda baca).
