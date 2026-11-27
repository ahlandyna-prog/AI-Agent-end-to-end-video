# Memasang API key (sekali per laptop)

Key disimpan di file pribadi di laptop, bukan di folder kerja bersama atau di chat.

| Layanan | File | Atau env |
|---|---|---|
| ElevenLabs | `~/.config/elevenlabs/key` | `ELEVENLABS_API_KEY` |
| Pexels | `~/.config/pexels/key` | `PEXELS_API_KEY` |
| Pixabay | `~/.config/pixabay/key` | `PIXABAY_API_KEY` |

Cara (Terminal), contoh Pixabay:
```bash
mkdir -p ~/.config/pixabay && pbpaste > ~/.config/pixabay/key && chmod 600 ~/.config/pixabay/key
```
(salin key dari https://pixabay.com/api/docs/ setelah login, lalu jalankan perintah di atas: key diambil dari clipboard).
Cek: `test -s ~/.config/pixabay/key && echo ada`.
