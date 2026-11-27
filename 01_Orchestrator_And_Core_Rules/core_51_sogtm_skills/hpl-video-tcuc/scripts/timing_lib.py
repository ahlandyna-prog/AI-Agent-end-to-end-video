"""Shared helpers: config loading, audio-tag stripping, subtitle text normalization, and cue splitting."""
import json, re, struct
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TAG = re.compile(r"\[[^\]]*\]")

# Explicit spoken-number phrases & technical standards -> (display_text, first_spoken_token)
_NUMBER_PATTERNS = [
    (re.compile(r"\bTIA\s+dua\s+dua\s+dua\s+H\b", re.IGNORECASE), "TIA-222-H"),
    (re.compile(r"\bTIA\s+dua\s+dua\s+dua\b", re.IGNORECASE), "TIA-222"),
    (re.compile(r"\bdua\s+puluh\s+lima\s+kali\s+tiga\s+puluh\b", re.IGNORECASE), "25 x 30"),
    (re.compile(r"\bnol\s+koma\s+tujuh\s+lima\b", re.IGNORECASE), "0,75"),
    (re.compile(r"\bnol\s+koma\s+sembilan\b", re.IGNORECASE), "0,9"),
    (re.compile(r"\bsatu\s+koma\s+dua\b", re.IGNORECASE), "1,2"),
    (re.compile(r"\bdua\s+koma\s+lima\b", re.IGNORECASE), "2,5"),
    (re.compile(r"\bempat\s+koma\s+lima\b", re.IGNORECASE), "4,5"),
    (re.compile(r"\bempat\s+puluh\s+dua\b", re.IGNORECASE), "42"),
    (re.compile(r"\bdelapan\s+belas\b", re.IGNORECASE), "18"),
    (re.compile(r"\btiga\s+(?=(?:kaki|kolom|grup|derajat)\b)", re.IGNORECASE), "3 "),
    (re.compile(r"\bdua\s+(?=(?:batang|kolom|kaki|jalur)\b)", re.IGNORECASE), "2 "),
    (re.compile(r"\blima\s+(?=hari\b)", re.IGNORECASE), "5 "),
    (re.compile(r"\btujuh\s+(?=hari\b)", re.IGNORECASE), "7 "),
]

_UNIT_WORDS = r"(?:meter|sentimeter|milimeter|kilometer|cm|mm|m|km|derajat|hari|jam|menit|detik|persen|%|kaki|kolom|batang|grup|titik|tahap|lapis)"
_SIMPLE_NUMS = {
    "nol": "0", "satu": "1", "dua": "2", "tiga": "3", "empat": "4",
    "lima": "5", "enam": "6", "tujuh": "7", "delapan": "8", "sembilan": "9",
    "sepuluh": "10", "sebelas": "11", "dua belas": "12", "tiga belas": "13",
    "empat belas": "14", "lima belas": "15", "enam belas": "16",
    "tujuh belas": "17", "delapan belas": "18", "sembilan belas": "19",
    "dua puluh": "20", "dua puluh lima": "25", "tiga puluh": "30",
    "empat puluh": "40", "empat puluh dua": "42", "lima puluh": "50", "seratus": "100",
}

_NUM_REVERSE_FIRST = {
    "0,75": "nol", "0,9": "nol", "1,2": "satu", "2,5": "dua", "4,5": "empat",
    "25": "dua", "30": "tiga", "42": "empat", "18": "delapan",
    "0": "nol", "1": "satu", "2": "dua", "3": "tiga", "4": "empat",
    "5": "lima", "6": "enam", "7": "tujuh", "8": "delapan", "9": "sembilan",
    "10": "sepuluh", "11": "sebelas", "12": "dua", "20": "dua", "40": "empat", "50": "lima", "100": "seratus",
    "TIA-222-H": "tia", "TIA-222": "tia",
}

_ACRONYMS = {"SST", "TIA", "ANSI", "LRFD", "NCR", "SOP", "K3", "APD", "PLN", "BTS", "HPL", "TCUC", "AI", "QC", "QA"}


def load_config():
    cfg = json.loads((ROOT / "config.default.json").read_text())
    user = ROOT / "config.json"  # personal overrides (voice id, etc.); not shared
    if user.exists():
        _merge(cfg, json.loads(user.read_text()))
    return cfg


def _merge(a, b):
    for k, v in b.items():
        if isinstance(v, dict) and isinstance(a.get(k), dict):
            _merge(a[k], v)
        else:
            a[k] = v


def strip_tags(s):
    return " ".join(TAG.sub("", s).split())


def normalize_subtitle_text(text):
    """Normalize text for subtitle display:
    1. Convert spoken number phrases to digits (e.g. 'empat puluh dua' -> '42', 'empat koma lima' -> '4,5', 'TIA dua dua dua' -> 'TIA-222').
    2. Normalize ALL-CAPS TTS emphasis words to normal casing while preserving technical acronyms.
    """
    s = text.strip()
    for pat, repl in _NUMBER_PATTERNS:
        s = pat.sub(repl, s)

    num_alt = "|".join(sorted(_SIMPLE_NUMS.keys(), key=len, reverse=True))

    def _dec_repl(m):
        a = _SIMPLE_NUMS.get(" ".join(m.group(1).lower().split()), m.group(1))
        b = _SIMPLE_NUMS.get(" ".join(m.group(2).lower().split()), m.group(2))
        return f"{a},{b}"
    s = re.sub(rf"\b({num_alt})\s+koma\s+({num_alt})\b", _dec_repl, s, flags=re.IGNORECASE)

    def _unit_repl(m):
        w = " ".join(m.group(1).lower().split())
        return f"{_SIMPLE_NUMS.get(w, m.group(1))} {m.group(2)}"
    s = re.sub(rf"\b({num_alt})\s+({_UNIT_WORDS})\b", _unit_repl, s, flags=re.IGNORECASE)

    s = re.sub(r"\bHOLD\s+POINT\b", "Hold Point", s)

    def _caps_repl(m):
        w = m.group(0)
        if w in _ACRONYMS or any(ch.isdigit() for ch in w):
            return w
        return w.lower()
    s = re.sub(r"\b[A-Z]{2,}\b", _caps_repl, s)
    return " ".join(s.split())


def ttf_measurer(ttf_path=None):
    """Exact TrueType advance-width measurer (works in pure Python without Pillow)."""
    if ttf_path is None:
        ttf_path = ROOT / "assets/fonts/Poppins-Bold.ttf"
    data = Path(ttf_path).read_bytes()
    num_tables = struct.unpack(">H", data[4:6])[0]
    tables = {}
    for i in range(num_tables):
        off = 12 + i * 16
        tag = data[off:off+4].decode("ascii", errors="ignore")
        _, toff, tlen = struct.unpack(">III", data[off+4:off+16])
        tables[tag] = (toff, tlen)
    upem = struct.unpack(">H", data[tables["head"][0]+18:tables["head"][0]+20])[0]
    num_hmtx = struct.unpack(">H", data[tables["hhea"][0]+34:tables["hhea"][0]+36])[0]
    num_glyphs = struct.unpack(">H", data[tables["maxp"][0]+4:tables["maxp"][0]+6])[0]
    hmtx_off = tables["hmtx"][0]
    adv = [struct.unpack(">Hh", data[hmtx_off+i*4:hmtx_off+i*4+4])[0] for i in range(num_hmtx)]
    while len(adv) < num_glyphs:
        adv.append(adv[-1])
    cmap_off = tables["cmap"][0]
    num_sub = struct.unpack(">H", data[cmap_off+2:cmap_off+4])[0]
    cmap = {}
    for i in range(num_sub):
        _, _, soff = struct.unpack(">HHI", data[cmap_off+4+i*8:cmap_off+12+i*8])
        st = cmap_off + soff
        if struct.unpack(">H", data[st:st+2])[0] == 4:
            seg_count = struct.unpack(">H", data[st+6:st+8])[0] // 2
            end_codes = struct.unpack(f">{seg_count}H", data[st+14:st+14+2*seg_count])
            start_codes = struct.unpack(f">{seg_count}H", data[st+16+2*seg_count:st+16+4*seg_count])
            id_deltas = struct.unpack(f">{seg_count}h", data[st+16+4*seg_count:st+16+6*seg_count])
            ro_pos = st + 16 + 6 * seg_count
            id_range_offsets = struct.unpack(f">{seg_count}H", data[ro_pos:ro_pos+2*seg_count])
            for s_idx in range(seg_count):
                sc, ec, dlt, ro = start_codes[s_idx], end_codes[s_idx], id_deltas[s_idx], id_range_offsets[s_idx]
                if sc == 0xFFFF:
                    continue
                for code in range(sc, ec + 1):
                    if ro == 0:
                        gid = (code + dlt) & 0xFFFF
                    else:
                        g_off = ro_pos + 2 * s_idx + ro + 2 * (code - sc)
                        gid = struct.unpack(">H", data[g_off:g_off+2])[0]
                        if gid != 0:
                            gid = (gid + dlt) & 0xFFFF
                    cmap[code] = gid
            break

    def measure(text, font_size=44):
        total = 0
        for ch in text:
            gid = cmap.get(ord(ch), cmap.get(ord("n"), 0))
            total += adv[gid] if gid < len(adv) else upem * 0.6
        return total * font_size / upem
    return measure


_DEFAULT_MEASURER = None


def measure_text_px(text, font_size=44, ttf_path=None):
    global _DEFAULT_MEASURER
    try:
        if ttf_path is not None:
            return ttf_measurer(ttf_path)(text, font_size)
        if _DEFAULT_MEASURER is None:
            _DEFAULT_MEASURER = ttf_measurer()
        return _DEFAULT_MEASURER(text, font_size)
    except Exception:
        return len(text) * font_size * 0.56


def _chunks(text, max_chars=48, max_text_px=1380):
    """Split a sentence into subtitle chunks:
    1. First normalize spoken numbers & ALL-CAPS so numbers are compact ('42', '18', '25 x 30') and never split mid-number.
    2. Split at ellipsis ('...' or '…') so two breaths are never combined in one cue (single-word lead-ins like 'Padahal...' attach to the following phrase).
    3. Split at clause punctuation (, ; : — –) when combined length exceeds max_chars or max_text_px (leaving >=10% screen margin on both left and right).
    4. Balance on words while keeping numbers attached to their unit words ('18 milimeter', '2,5 meter', '42 meter').
    """
    norm_full = normalize_subtitle_text(text)

    def _too_wide(s):
        return len(s) > max_chars or measure_text_px(s) > max_text_px

    raw_breaths = [b.strip() for b in re.split(r"\s*(?:\.\.\.+|…+)\s*", norm_full) if b.strip()]
    breath_parts = []
    idx = 0
    while idx < len(raw_breaths):
        cur_b = raw_breaths[idx]
        if len(cur_b.split()) <= 1 and idx + 1 < len(raw_breaths):
            breath_parts.append(f"{cur_b}, {raw_breaths[idx+1]}")
            idx += 2
        else:
            breath_parts.append(cur_b)
            idx += 1

    out = []
    for bp in breath_parts:
        clauses = [p.strip() for p in re.split(r"(?<=[,;:—–])\s+", bp) if p.strip()]
        cur = ""
        for p in clauses:
            cand = f"{cur} {p}".strip() if cur else p
            if cur and _too_wide(cand):
                out.append(cur)
                cur = p
            else:
                cur = cand
        if cur:
            out.append(cur)

    def _split_balanced(c):
        if not _too_wide(c):
            return [c]
        words = c.split()
        if len(words) <= 1:
            return [c]
        n = len(words)
        target = len(c) / 2

        def _cost(k):
            dist = abs(len(" ".join(words[:k])) - target)
            # Penalize splitting right between a number and its unit/multiplier
            if re.match(r"^\d+([.,]\d+)?$", words[k - 1]):
                dist += 18
            return dist

        best = min(range(1, n), key=_cost)
        left = " ".join(words[:best])
        right = " ".join(words[best:])
        return _split_balanced(left) + _split_balanced(right)

    final = []
    for c in out:
        final.extend(_split_balanced(c))
    return final


def split_cues(sentences, max_chars=48):
    """sentences: [{text, start, end, (chars, char_starts)}] -> cues [{start, end, text}].
    With character alignment, chunk start times are exact; otherwise proportional to length.
    Cues run until the next cue starts, so the pill stays up through breathing pauses."""
    cues = []
    for s in sentences:
        chunks = _chunks(s["text"], max_chars)
        starts = []
        if s.get("chars"):
            raw = "".join(s["chars"]); keep, times = [], []
            depth = 0
            for ch, t in zip(raw, s["char_starts"]):
                if ch == "[": depth += 1; continue
                if ch == "]": depth = max(0, depth - 1); continue
                if depth == 0:
                    keep.append(ch); times.append(t)
            spoken = "".join(keep).lower()
            pos = 0
            for c in chunks:
                first_tok = c.split()[0].strip(",.;:?!\"'“”")
                search_tok = _NUM_REVERSE_FIRST.get(first_tok, _NUM_REVERSE_FIRST.get(first_tok.upper(), first_tok.lower()))
                i = spoken.find(search_tok.lower(), pos)
                if i < 0:
                    starts.append(None); continue
                starts.append(times[i]); pos = i + len(search_tok)
        n = max(1, sum(len(c) for c in chunks))
        acc = 0
        for k, c in enumerate(chunks):
            prop = s["start"] + (s["end"] - s["start"]) * acc / n
            st = starts[k] if k < len(starts) and starts[k] is not None else prop
            if k == 0:
                st = s["start"]
            cues.append({"start": round(st, 3), "text": c})
            acc += len(c)
    for i, c in enumerate(cues):
        nxt = cues[i + 1]["start"] if i + 1 < len(cues) else sentences[-1]["end"] + 0.4
        c["end"] = round(nxt, 3)
    return cues
