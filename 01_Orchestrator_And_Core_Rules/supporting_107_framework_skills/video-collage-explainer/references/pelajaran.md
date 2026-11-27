# Pelajaran dari produksi S1 1A/1B (jangan diulang)

1. `inset:auto` yang ditulis setelah left/top menimpa posisi; video jatuh ke pojok kiri atas.
2. Garis penghubung harus berakhir tepat di tengah vertikal label. Posisikan label absolut per y garis (y − setengah tinggi baris).
3. Transisi simultan (diagram keluar + footage masuk + teks naik) terasa aneh. Urutkan dan beri jeda.
4. Rekaman layar dipercepat seragam tidak sinkron dengan VO. Selalu pakai `sync_clip.py` per bagian.
5. Screenshot layar penuh di bingkai kecil tidak terbaca. Crop kiri-atas atau zoom.
6. Tangan menunjuk mudah menutupi label; ujung jari di tepi bawah elemen, bukan di atas teksnya.
7. `rm` dengan glob setelah `cd` diblokir pemeriksa keamanan; jangan hapus snapshot massal, cukup timpa.
8. Foto Apple Photos dari folder sementara tidak bisa dibaca; minta pengguna mengekspor ke folder kerja.
9. Hasil kontras `small` di kertas berry kadang 4,2:1. Pakai `#D9D8D3` dan ukuran ≥16px; terima peringatan bila terbaca.
10. Pemakaian "Claude" sebagai merek tunggal dihindari; sebut "AI tool, seperti Claude, ChatGPT, dan sejenisnya".
