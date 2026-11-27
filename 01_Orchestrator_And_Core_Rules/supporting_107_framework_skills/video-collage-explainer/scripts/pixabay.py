#!/usr/bin/env python3
"""Pixabay stock search/download via the official API (https://pixabay.com/api/docs/).

search  : cari foto, ilustrasi, vektor, atau video; tulis kandidat JSON + lembar thumbnail bernomor.
download: unduh item terpilih ke folder kerja dan catat atribusi di credits.txt.

Kind:
  photo        foto (untuk potongan collage: tangan, objek retro, orang)
  illustration ilustrasi
  vector       vektor (diunduh sebagai PNG besar; SVG asli butuh akses API penuh)
  cutout       foto dengan kata kunci "isolated" + latar polos (paling mudah dipotong)
  video        video (film); --video-type animation untuk animasi

Key: env PIXABAY_API_KEY atau ~/.config/pixabay/key. Tidak pernah ditampilkan.
Aturan Pixabay: maks 100 request/60 detik, hasil pencarian di-cache 24 jam (skrip ini menyimpan cache di ~/.cache/pixabay),
gambar wajib diunduh (bukan hotlink), sumber disebutkan (credits.txt).
"""
import argparse, hashlib, io, json, os, sys, time, urllib.parse, urllib.request
from pathlib import Path

API = "https://pixabay.com/api/"
UA = {"User-Agent": "Mozilla/5.0 (video-collage-explainer)"}
CACHE = Path.home() / ".cache/pixabay"


def key():
    k = os.environ.get("PIXABAY_API_KEY")
    p = Path.home() / ".config/pixabay/key"
    if not k and p.exists():
        k = p.read_text().strip()
    if not k:
        sys.exit("PIXABAY_API_KEY belum diatur (env PIXABAY_API_KEY atau file ~/.config/pixabay/key).")
    return k


def get(endpoint, params):
    params = dict(params, key=key())
    cache_id = hashlib.sha1((endpoint + json.dumps({k: v for k, v in params.items() if k != "key"}, sort_keys=True)).encode()).hexdigest()
    cf = CACHE / f"{cache_id}.json"
    if cf.exists() and time.time() - cf.stat().st_mtime < 86400:
        return json.loads(cf.read_text())
    url = endpoint + "?" + urllib.parse.urlencode(params)
    try:
        with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60) as r:
            d = json.load(r)
    except urllib.error.HTTPError as e:
        sys.exit(f"Pixabay error {e.code}: {e.read().decode()[:200]}")
    CACHE.mkdir(parents=True, exist_ok=True); cf.write_text(json.dumps(d))
    return d


def pick_video(vs, min_h=720, max_h=1080):
    c = [v for v in vs.values() if v.get("url") and v.get("height")]
    ok = [v for v in c if min_h <= v["height"] <= max_h]
    return max(ok, key=lambda v: v["height"]) if ok else max(c, key=lambda v: v["height"])


def search(a):
    common = {"q": a.query[:100], "lang": a.lang, "safesearch": "true", "per_page": max(3, a.n), "order": a.order}
    if a.kind == "video":
        d = get(API + "videos/", dict(common, video_type=a.video_type, min_width=1280))
        items = []
        for v in d.get("hits", []):
            if v["duration"] < a.min_dur:
                continue
            f = pick_video(v["videos"])
            thumb = v["videos"].get("tiny", {}).get("thumbnail") or f.get("thumbnail")
            items.append({"id": v["id"], "kind": "video", "duration": v["duration"], "w": f["width"], "h": f["height"],
                          "download": f["url"], "thumb": thumb, "page": v["pageURL"], "author": v["user"], "tags": v["tags"]})
    else:
        q = a.query + (" isolated" if a.kind == "cutout" else "")
        itype = {"photo": "photo", "cutout": "photo", "illustration": "illustration", "vector": "vector"}[a.kind]
        p = dict(common, q=q[:100], image_type=itype)
        if a.orientation != "all":
            p["orientation"] = a.orientation
        d = get(API, p)
        items = [{"id": h["id"], "kind": a.kind, "w": h["imageWidth"], "h": h["imageHeight"], "download": h["largeImageURL"],
                  "thumb": h["webformatURL"], "page": h["pageURL"], "author": h["user"], "tags": h["tags"]} for h in d.get("hits", [])]
    items = items[:a.n]
    out = Path(a.out); out.parent.mkdir(parents=True, exist_ok=True)
    json.dump({"query": a.query, "kind": a.kind, "source": "pixabay", "items": items}, open(out, "w"), indent=1)
    sheet = contact_sheet(items, out.with_suffix(".jpg"))
    for i, it in enumerate(items, 1):
        extra = f"{it['duration']}s {it['w']}x{it['h']}" if it["kind"] == "video" else f"{it['w']}x{it['h']}"
        print(f"{i}. id={it['id']} {extra} by {it['author']}  [{', '.join(it['tags'].split(', ')[:5])}]")
    print(f"-> {out}" + (f" | sheet {sheet}" if sheet else "") + f" | total hits {d.get('totalHits', 0)}")


def contact_sheet(items, path):
    try:
        from PIL import Image, ImageDraw
    except ImportError:
        return None
    tw, th, cols = 384, 216, 3
    rows = (len(items) + cols - 1) // cols or 1
    sheet = Image.new("RGB", (cols * tw, rows * (th + 28)), "white"); dr = ImageDraw.Draw(sheet)
    for i, it in enumerate(items):
        try:
            im = Image.open(io.BytesIO(urllib.request.urlopen(urllib.request.Request(it["thumb"], headers=UA), timeout=30).read())).convert("RGB")
            im.thumbnail((tw, th)); x, y = (i % cols) * tw, (i // cols) * (th + 28)
            sheet.paste(im, (x + (tw - im.width) // 2, y))
            label = f"{i+1}. {it['duration']}s" if it["kind"] == "video" else f"{i+1}."
            dr.text((x + 6, y + th + 6), f"{label}  id {it['id']}", fill=(31, 33, 36))
        except Exception as e:
            print(f"  thumbnail {i+1} gagal: {e}", file=sys.stderr)
    sheet.save(path, quality=85)
    return path


def download(a):
    c = json.load(open(a.candidates))
    it = next((x for x in c["items"] if str(x["id"]) == str(a.id)), None)
    if not it:
        sys.exit(f"id {a.id} tidak ada di {a.candidates}")
    dest_dir = Path(a.dest); dest_dir.mkdir(parents=True, exist_ok=True)
    ext = ".mp4" if it["kind"] == "video" else (".png" if it["download"].lower().endswith(".png") else ".jpg")
    dest = dest_dir / f"{a.name or 'pixabay-' + it['kind'] + '-' + str(it['id'])}{ext}"
    if dest.exists():
        sys.exit(f"{dest} sudah ada; pakai --name lain")
    with urllib.request.urlopen(urllib.request.Request(it["download"], headers=UA), timeout=300) as r, open(dest, "wb") as f:
        while True:
            b = r.read(1 << 20)
            if not b:
                break
            f.write(b)
    with open(dest_dir / "credits.txt", "a", encoding="utf-8") as f:
        f.write(f"{dest.name}: {it['kind']} by {it['author']} on Pixabay ({it['page']})\n")
    print(json.dumps({"file": str(dest), "kind": it["kind"], "duration": it.get("duration"), "w": it["w"], "h": it["h"], "credit": it["author"]}))


if __name__ == "__main__":
    ap = argparse.ArgumentParser(); sp = ap.add_subparsers(dest="cmd", required=True)
    s = sp.add_parser("search"); s.add_argument("--query", required=True)
    s.add_argument("--kind", choices=["photo", "cutout", "illustration", "vector", "video"], default="photo")
    s.add_argument("--n", type=int, default=6); s.add_argument("--min-dur", type=int, default=4)
    s.add_argument("--orientation", choices=["all", "horizontal", "vertical"], default="all")
    s.add_argument("--video-type", choices=["film", "animation", "all"], default="film")
    s.add_argument("--order", choices=["popular", "latest"], default="popular")
    s.add_argument("--lang", default="en"); s.add_argument("--out", required=True)
    d = sp.add_parser("download"); d.add_argument("--candidates", required=True); d.add_argument("--id", required=True)
    d.add_argument("--dest", required=True); d.add_argument("--name")
    a = ap.parse_args()
    search(a) if a.cmd == "search" else download(a)
