"""
Voice Engine — Personal Studio
Penyedia suara: Gemini TTS, ElevenLabs, dan suara offline macOS (gratis).
- Profil suara laki-laki / perempuan + rekomendasi untuk video learning SOGTM.
- Sampel suara bahasa Indonesia dibuat SEKALI per profil lalu di-cache (hemat kuota).
- Pengatur tempo (WPM) agar durasi narasi mendekati target durasi pengguna
  tanpa time-stretching audio (tempo diatur di sisi TTS).
"""
from __future__ import annotations

import base64
import json
import os
import re
import shutil
import sqlite3
import subprocess
import time
import urllib.error
import urllib.request
import wave
from pathlib import Path

APP_DIR = Path(__file__).resolve().parent
SAMPLES_DIR = APP_DIR / "voice_samples"
SAMPLES_DIR.mkdir(parents=True, exist_ok=True)
FFMPEG_BIN = shutil.which("ffmpeg") or "/opt/homebrew/bin/ffmpeg"
SAY_BIN = "/usr/bin/say" if Path("/usr/bin/say").exists() else shutil.which("say")

GEMINI_TTS_MODEL = "gemini-3.1-flash-tts-preview"
ELEVEN_MODEL = "eleven_multilingual_v2"
SAMPLE_TEXT = "Halo, saya akan memandu pembelajaran ini. Mari kita pahami langkah utamanya bersama, satu per satu."

DEFAULT_WPM = 150          # tempo narasi Bahasa Indonesia yang nyaman untuk learning video
WPM_MIN, WPM_MAX = 125, 180
SENTENCE_PAUSE = 0.35      # jeda napas antar-kalimat (detik)

# ------------------------------------------------------------------------------
# PROFIL SUARA
# ------------------------------------------------------------------------------
GEMINI_VOICES: list[dict] = [
    # Laki-laki
    {"id": "Sadaltager", "gender": "male", "tone": "Berwawasan · tengah", "recommended": True, "note": "Standar narator SOGTM (dipakai TC002/TC271)"},
    {"id": "Charon", "gender": "male", "tone": "Informatif · tenang", "recommended": True, "note": "Cocok untuk materi konsep & prosedur"},
    {"id": "Iapetus", "gender": "male", "tone": "Jernih · lugas", "recommended": True, "note": "Tutorial & SOP"},
    {"id": "Achird", "gender": "male", "tone": "Ramah · hangat", "recommended": False, "note": "Studi kasus layanan pelanggan"},
    {"id": "Orus", "gender": "male", "tone": "Tegas · berwibawa", "recommended": False, "note": "Pesan leadership / L5"},
    {"id": "Puck", "gender": "male", "tone": "Ceria · energik", "recommended": False, "note": "Shorts & micro-learning"},
    # Perempuan
    {"id": "Kore", "gender": "female", "tone": "Tegas · profesional", "recommended": True, "note": "Narator korporat serbaguna"},
    {"id": "Sulafat", "gender": "female", "tone": "Hangat · empatik", "recommended": True, "note": "Soft skill & layanan"},
    {"id": "Erinome", "gender": "female", "tone": "Jernih · terstruktur", "recommended": True, "note": "Tutorial & penjelasan teknis"},
    {"id": "Despina", "gender": "female", "tone": "Halus · tenang", "recommended": False, "note": "Refleksi & cerita"},
    {"id": "Aoede", "gender": "female", "tone": "Ringan · segar", "recommended": False, "note": "Onboarding"},
    {"id": "Leda", "gender": "female", "tone": "Muda · ceria", "recommended": False, "note": "Shorts & micro-learning"},
]

MAC_VOICES: list[dict] = [
    {"id": "Damayanti", "gender": "female", "tone": "Offline · Bahasa Indonesia", "recommended": True, "note": "Gratis, tanpa kuota (kualitas dasar)"},
]


# ------------------------------------------------------------------------------
# KREDENSIAL (pola yang sama dengan skrip VO proyek di workspace)
# ------------------------------------------------------------------------------
def get_gemini_key() -> str:
    for var in ("GEMINI_API_KEY", "GOOGLE_API_KEY"):
        if os.environ.get(var):
            return os.environ[var].strip()
    db_path = Path("/Users/macbookpro/Documents/Hermes/video-production/tools/9router-audit/sandbox-data/db/data.sqlite")
    if db_path.exists():
        try:
            conn = sqlite3.connect(f"file:{db_path}?mode=ro", uri=True)
            row = conn.execute("SELECT data FROM providerConnections WHERE provider='gemini'").fetchone()
            conn.close()
            if row:
                return str(json.loads(row[0]).get("apiKey") or "")
        except Exception:
            return ""
    return ""


def get_eleven_key() -> str:
    if os.environ.get("ELEVENLABS_API_KEY"):
        return os.environ["ELEVENLABS_API_KEY"].strip()
    kf = Path.home() / ".config" / "elevenlabs" / "key"
    if kf.exists():
        try:
            return kf.read_text(encoding="utf-8").strip()
        except Exception:
            return ""
    return ""


def providers_status() -> list[dict]:
    return [
        {"id": "gemini", "label": "Gemini TTS", "available": bool(get_gemini_key()), "model": GEMINI_TTS_MODEL, "cost": "Memakai kuota Gemini API Anda"},
        {"id": "elevenlabs", "label": "ElevenLabs", "available": bool(get_eleven_key()), "model": ELEVEN_MODEL, "cost": "Memakai karakter/kredit ElevenLabs Anda"},
        {"id": "mac", "label": "Offline (macOS)", "available": bool(SAY_BIN), "model": "say", "cost": "Gratis · kualitas dasar"},
    ]


# ------------------------------------------------------------------------------
# DAFTAR SUARA
# ------------------------------------------------------------------------------
FEATURED_ELEVEN_VOICES: list[dict] = [
    {
        "id": "o5s6XRBkPSTD4syv6mZg",
        "name": "Arunika - National TV Voice Over",
        "gender": "female",
        "tone": "Profesional · TV Nasional Indonesia",
        "recommended": True,
        "note": "Standar HPL/TCUC & NusaNet Sample",
        "preview_url": "/style_previews/vo_eleven_25/sogtm_level3.wav",
    },
    {
        "id": "nLQvrSbE39AWDklI866Y",
        "name": "Adi - Calm, Smooth, Deep Narrative Tone",
        "gender": "male",
        "tone": "Tenang · Naratif Berwibawa",
        "recommended": True,
        "note": "Standar Explainer & Studi Kasus NusaNet",
        "preview_url": "/style_previews/vo_eleven_25/flat2d_story.wav",
    },
    {
        "id": "WwYTGZjDYP0WzvTp4vRz",
        "name": "Lani - Professional & Warm Narrator",
        "gender": "female",
        "tone": "Hangat · Empatik & Jernih",
        "recommended": True,
        "note": "Cocok untuk Soft Skills & Refleksi",
        "preview_url": "/style_previews/vo_eleven_25/lemo_watercolor.wav",
    },
    {
        "id": "GrxM8OEUWBzyFR2xP2Qd",
        "name": "Agus - Smooth, Expressive and Clear",
        "gender": "male",
        "tone": "Ekspresif · Storytelling Jelas",
        "recommended": True,
        "note": "Cocok untuk Storytelling & One-Take",
        "preview_url": "/style_previews/vo_eleven_25/cartoon_3d_flow.wav",
    },
]

_EL_CACHE: dict = {"t": 0.0, "voices": []}


def list_elevenlabs_voices() -> list[dict]:
    key = get_eleven_key()
    if not key:
        return list(FEATURED_ELEVEN_VOICES)
    if _EL_CACHE["voices"] and time.time() - _EL_CACHE["t"] < 600:
        return _EL_CACHE["voices"]
    out = [dict(v) for v in FEATURED_ELEVEN_VOICES]
    seen_ids = {v["id"] for v in out}
    try:
        req = urllib.request.Request("https://api.elevenlabs.io/v1/voices", headers={"xi-api-key": key})
        with urllib.request.urlopen(req, timeout=20) as r:
            data = json.loads(r.read().decode("utf-8"))
    except Exception:
        return out
    for v in data.get("voices", []):
        vid = v.get("voice_id")
        if not vid or vid in seen_ids:
            continue
        lab = v.get("labels") or {}
        gender = str(lab.get("gender") or "").lower()
        use = str(lab.get("use_case") or lab.get("use case") or "").lower()
        lang = str(lab.get("language") or "").lower()
        if lang and lang != "id":
            continue   # tampilkan hanya suara berbahasa Indonesia agar pelafalan narasi benar
        desc = " · ".join(str(x).replace("_", " ") for x in [lab.get("descriptive"), lab.get("accent"), lab.get("age")] if x)
        rec = any(k in use for k in ("narrat", "educat", "inform", "news", "advert")) and lang == "id"
        out.append({
            "id": vid,
            "name": v.get("name"),
            "gender": "female" if gender.startswith("f") else ("male" if gender.startswith("m") else "unknown"),
            "tone": desc or (use.title() if use else v.get("category", "")),
            "recommended": bool(rec),
            "note": use or v.get("category", ""),
            "preview_url": v.get("preview_url") or "",
        })
        seen_ids.add(vid)
    _EL_CACHE.update({"t": time.time(), "voices": out})
    return out


def list_voices(provider: str) -> list[dict]:
    if provider == "gemini":
        return [dict(v, name=v["id"]) for v in GEMINI_VOICES]
    if provider == "elevenlabs":
        return list_elevenlabs_voices()
    return [dict(v, name=v["id"]) for v in MAC_VOICES]


# ------------------------------------------------------------------------------
# DURASI
# ------------------------------------------------------------------------------
def count_words(text: str) -> int:
    return len([w for w in re.split(r"\s+", text or "") if re.search(r"\w", w)])


def count_sentences(text: str) -> int:
    return max(1, len([p for p in re.split(r"(?<=[.!?])\s+|\n+", (text or "").strip()) if len(p.strip()) > 3]))


def estimate_duration(text: str, wpm: int = DEFAULT_WPM) -> dict:
    words = count_words(text)
    sents = count_sentences(text)
    speech = words / max(1, wpm) * 60.0
    total = speech + sents * SENTENCE_PAUSE + 0.6
    return {
        "words": words,
        "sentences": sents,
        "wpm": wpm,
        "seconds": round(total, 1),
        "min_seconds": round(words / WPM_MAX * 60.0 + sents * SENTENCE_PAUSE + 0.6, 1),
        "max_seconds": round(words / WPM_MIN * 60.0 + sents * (SENTENCE_PAUSE + 1.2) + 0.6, 1),
    }


def plan_tempo(text: str, target_seconds: float | None) -> dict:
    """Hitung WPM & jeda tambahan agar narasi mendekati target durasi (tanpa time-stretch)."""
    est = estimate_duration(text)
    if not target_seconds or target_seconds <= 0:
        return {"wpm": DEFAULT_WPM, "extra_pause": 0.0, "fit": "auto", "estimate": est, "target": est["seconds"]}
    words, sents = est["words"], est["sentences"]
    base_pause = sents * SENTENCE_PAUSE + 0.6
    speech_budget = max(1.0, target_seconds - base_pause)
    wpm = words / speech_budget * 60.0
    extra = 0.0
    fit = "pas"
    if wpm > WPM_MAX:
        wpm, fit = WPM_MAX, "naskah_terlalu_panjang"
    elif wpm < WPM_MIN:
        wpm = WPM_MIN
        speech = words / WPM_MIN * 60.0
        extra = min(1.2, max(0.0, (target_seconds - speech - base_pause) / sents))
        if speech + base_pause + extra * sents < target_seconds - 1.0:
            fit = "naskah_terlalu_pendek"
    return {"wpm": int(round(wpm)), "extra_pause": round(extra, 2), "fit": fit, "estimate": est, "target": target_seconds}


# ------------------------------------------------------------------------------
# SINTESIS
# ------------------------------------------------------------------------------
def _to_wav48(src: Path, out_wav: Path) -> None:
    subprocess.run([FFMPEG_BIN, "-y", "-i", str(src), "-af", "highpass=f=70", "-ar", "48000", "-ac", "1", "-c:a", "pcm_s16le", str(out_wav)],
                   check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=60)


def _wav_dur(p: Path) -> float:
    with wave.open(str(p), "rb") as w:
        return w.getnframes() / float(w.getframerate())


def _gemini_tts(text: str, voice: str, out_wav: Path, wpm: int) -> None:
    key = get_gemini_key()
    if not key:
        raise RuntimeError("Kunci Gemini API tidak ditemukan")
    pace = "pelan dan tenang" if wpm < 140 else ("cepat namun jelas" if wpm > 165 else "stabil dan jelas")
    prompt = (f"Bacakan narasi video pembelajaran berikut dalam Bahasa Indonesia dengan gaya narator profesional, "
              f"tempo {pace} sekitar {wpm} kata per menit, artikulasi jernih:\n{text}")
    body = {"contents": [{"parts": [{"text": prompt}]}],
            "generationConfig": {"responseModalities": ["AUDIO"],
                                 "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": voice}}}}}
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{GEMINI_TTS_MODEL}:generateContent"
    last = None
    for attempt in range(1, 4):
        try:
            req = urllib.request.Request(url, data=json.dumps(body).encode("utf-8"),
                                         headers={"Content-Type": "application/json", "x-goog-api-key": key}, method="POST")
            with urllib.request.urlopen(req, timeout=180) as r:
                res = json.loads(r.read().decode("utf-8"))
            part = res["candidates"][0]["content"]["parts"][0]["inlineData"]
            pcm = base64.b64decode(part["data"])
            m = re.search(r"rate=(\d+)", part.get("mimeType", ""))
            rate = int(m.group(1)) if m else 24000
            raw = out_wav.with_suffix(".raw.wav")
            with wave.open(str(raw), "wb") as w:
                w.setnchannels(1); w.setsampwidth(2); w.setframerate(rate); w.writeframes(pcm)
            _to_wav48(raw, out_wav)
            raw.unlink(missing_ok=True)
            return
        except Exception as e:  # noqa: BLE001
            last = e
            time.sleep(3 * attempt)
    raise RuntimeError(f"Gemini TTS gagal: {last}")


def _eleven_tts(text: str, voice_id: str, out_wav: Path, wpm: int) -> None:
    key = get_eleven_key()
    if not key:
        raise RuntimeError("Kunci ElevenLabs tidak ditemukan")
    speed = max(0.75, min(1.18, wpm / float(DEFAULT_WPM)))
    body = {"text": text, "model_id": ELEVEN_MODEL, "language_code": "id",
            "voice_settings": {"stability": 0.5, "similarity_boost": 0.75, "style": 0.15, "use_speaker_boost": True, "speed": round(speed, 2)}}
    url = f"https://api.elevenlabs.io/v1/text-to-speech/{voice_id}?output_format=mp3_44100_128"
    mp3 = out_wav.with_suffix(".mp3")
    last = None
    for attempt in range(1, 4):
        try:
            payload = dict(body)
            if attempt > 1:
                payload.pop("language_code", None)   # beberapa model tidak menerima language_code
            req = urllib.request.Request(url, data=json.dumps(payload).encode("utf-8"),
                                         headers={"Content-Type": "application/json", "xi-api-key": key, "Accept": "audio/mpeg"}, method="POST")
            with urllib.request.urlopen(req, timeout=120) as r:
                mp3.write_bytes(r.read())
            _to_wav48(mp3, out_wav)
            mp3.unlink(missing_ok=True)
            return
        except Exception as e:  # noqa: BLE001
            last = e
            time.sleep(2 * attempt)
    raise RuntimeError(f"ElevenLabs gagal: {last}")


def _mac_tts(text: str, voice: str, out_wav: Path, wpm: int) -> None:
    if not SAY_BIN:
        raise RuntimeError("Suara offline tidak tersedia")
    aiff = out_wav.with_suffix(".aiff")
    rate = int(max(140, min(230, wpm * 1.2)))   # say -r memakai kata/menit versi Apple (lebih cepat)
    subprocess.run([SAY_BIN, "-v", voice or "Damayanti", "-r", str(rate), "-o", str(aiff), text],
                   check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=60)
    _to_wav48(aiff, out_wav)
    aiff.unlink(missing_ok=True)


def synthesize(provider: str, voice_id: str, text: str, out_wav: Path, wpm: int = DEFAULT_WPM) -> dict:
    """Return {'seconds', 'provider_used', 'fallback'}; fallback ke offline bila penyedia gagal."""
    out_wav.parent.mkdir(parents=True, exist_ok=True)
    used, fallback = provider, ""
    try:
        if provider == "gemini":
            _gemini_tts(text, voice_id or "Sadaltager", out_wav, wpm)
        elif provider == "elevenlabs":
            _eleven_tts(text, voice_id, out_wav, wpm)
        else:
            _mac_tts(text, voice_id or "Damayanti", out_wav, wpm)
    except Exception as e:  # noqa: BLE001
        if provider == "mac":
            raise
        fallback = str(e)[:200]
        used = "mac"
        _mac_tts(text, "Damayanti", out_wav, wpm)
    return {"seconds": round(_wav_dur(out_wav), 3), "provider_used": used, "fallback": fallback}


def get_sample(provider: str, voice_id: str) -> dict:
    """Sampel Indonesia per profil; dibuat sekali lalu di-cache sebagai MP3 kecil."""
    safe = re.sub(r"[^A-Za-z0-9_-]", "_", f"{provider}_{voice_id}")[:80]
    mp3 = SAMPLES_DIR / f"{safe}.mp3"
    if mp3.exists() and mp3.stat().st_size > 1000:
        return {"ok": True, "url": f"/api/voice/sample-file/{mp3.name}", "cached": True}
    tmp = SAMPLES_DIR / f"{safe}.wav"
    info = synthesize(provider, voice_id, SAMPLE_TEXT, tmp, DEFAULT_WPM)
    subprocess.run([FFMPEG_BIN, "-y", "-i", str(tmp), "-c:a", "libmp3lame", "-b:a", "64k", str(mp3)],
                   check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=30)
    tmp.unlink(missing_ok=True)
    return {"ok": True, "url": f"/api/voice/sample-file/{mp3.name}", "cached": False,
            "provider_used": info["provider_used"], "fallback": info["fallback"]}
