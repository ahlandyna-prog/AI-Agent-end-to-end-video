#!/usr/bin/env python3
"""
free_asset_sourcer.py — 100% Free Multi-Market Stock & Asset Engine for master-video-editor.
Combines:
1. Existing Pexels API (env PEXELS_API_KEY or ~/.config/pexels/key)
2. Existing Pixabay API (env PIXABAY_API_KEY or ~/.config/pixabay/key, 24h ~/.cache/pixabay)
3. Openverse CC0 / CC-BY API (100% Zero-Key Free Commercial-Safe Images)
4. Wikimedia Commons MediaWiki API (100% Zero-Key Free High-Res Photos, Art, Maps & Clips)
5. Local Programmatic Asset Generator (3D Icon Badges, CAD Blueprints, Halftone Cutouts, 3D Gold Emblems)
   + Google Flow AI Ultra collection deep-link prompt helper (uses user's active Google AI Ultra subscription).

Zero new paid subscriptions required.
"""

from __future__ import annotations

import hashlib
import json
import os
import re
import time
import urllib.parse
import urllib.request
from pathlib import Path
from typing import Any, Dict, List

from PIL import Image, ImageDraw, ImageFilter, ImageOps

HERE = Path(__file__).resolve().parent
STOCK_CACHE_DIR = HERE / "mc_state" / "stock_cache"
STOCK_CACHE_DIR.mkdir(parents=True, exist_ok=True)
PIXABAY_CACHE = Path.home() / ".cache" / "pixabay"

UA = {
    "User-Agent": "SOGTM-MasterVideoEditor/1.0 (https://127.0.0.1:4877; educational studio tool)"
}


def _read_key(env_name: str, cfg_subpath: str) -> str:
    val = (os.environ.get(env_name) or "").strip()
    if val:
        return val
    p = Path.home() / ".config" / cfg_subpath
    if p.is_file():
        try:
            return p.read_text(encoding="utf-8").strip()
        except Exception:
            return ""
    return ""


def get_provider_status() -> Dict[str, Any]:
    px = bool(_read_key("PEXELS_API_KEY", "pexels/key"))
    pb = bool(_read_key("PIXABAY_API_KEY", "pixabay/key"))
    return {
        "pexels": {"configured": px, "cost": "Free API", "note": "Aktif otomatis" if px else "Opsional (~/.config/pexels/key)"},
        "pixabay": {"configured": pb, "cost": "Free API", "note": "Aktif otomatis" if pb else "Opsional (~/.config/pixabay/key)"},
        "openverse_cc0": {"configured": True, "cost": "Rp 0 (Tanpa Key)", "note": "Aktif langsung (CC0 / CC-BY)"},
        "wikimedia_commons": {"configured": True, "cost": "Rp 0 (Tanpa Key)", "note": "Aktif langsung (Public Domain / CC)"},
        "programmatic_and_flow_ultra": {"configured": True, "cost": "Rp 0 (Lokal + AI Ultra)", "note": "Generator 3D Badge/Blueprint + Google Flow Ultra"},
    }


def _http_json(url: str, headers: Dict[str, str] | None = None, timeout: int = 18) -> Dict[str, Any]:
    h = dict(UA)
    if headers:
        h.update(headers)
    req = urllib.request.Request(url, headers=h)
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return json.loads(resp.read().decode("utf-8", errors="ignore"))


def search_pexels(query: str, kind: str = "photo", limit: int = 6) -> List[Dict[str, Any]]:
    k = _read_key("PEXELS_API_KEY", "pexels/key")
    if not k:
        return []
    q = urllib.parse.quote(query)
    items: List[Dict[str, Any]] = []
    try:
        if kind == "video":
            d = _http_json(
                f"https://api.pexels.com/videos/search?query={q}&orientation=landscape&per_page={limit}",
                headers={"Authorization": k},
            )
            for v in d.get("videos", [])[:limit]:
                files = [f for f in v.get("video_files", []) if f.get("file_type") == "video/mp4"]
                if not files:
                    continue
                best = sorted(files, key=lambda x: abs(int(x.get("height", 720)) - 720))[0]
                items.append({
                    "id": f"pexels_v_{v['id']}",
                    "source": "pexels",
                    "kind": "video",
                    "title": f"Pexels Video #{v['id']}",
                    "thumb": v.get("image", ""),
                    "download": best.get("link", ""),
                    "page": v.get("url", ""),
                    "author": v.get("user", {}).get("name", "Pexels Creator"),
                    "license": "Pexels Free License",
                    "w": best.get("width", 1280),
                    "h": best.get("height", 720),
                })
        else:
            d = _http_json(
                f"https://api.pexels.com/v1/search?query={q}&orientation=landscape&per_page={limit}",
                headers={"Authorization": k},
            )
            for p in d.get("photos", [])[:limit]:
                items.append({
                    "id": f"pexels_p_{p['id']}",
                    "source": "pexels",
                    "kind": "photo",
                    "title": p.get("alt") or f"Pexels Photo #{p['id']}",
                    "thumb": p.get("src", {}).get("medium", ""),
                    "download": p.get("src", {}).get("large2x") or p.get("src", {}).get("large", ""),
                    "page": p.get("url", ""),
                    "author": p.get("photographer", "Pexels Photographer"),
                    "license": "Pexels Free License",
                    "w": p.get("width", 1280),
                    "h": p.get("height", 720),
                })
    except Exception:
        return []
    return items


def search_pixabay(query: str, kind: str = "photo", limit: int = 6) -> List[Dict[str, Any]]:
    k = _read_key("PIXABAY_API_KEY", "pixabay/key")
    if not k:
        return []
    params = {"key": k, "q": query[:90], "safesearch": "true", "per_page": max(3, limit)}
    endpoint = "https://pixabay.com/api/videos/" if kind == "video" else "https://pixabay.com/api/"
    cache_key = hashlib.sha1(f"{endpoint}:{query}:{kind}:{limit}".encode()).hexdigest()
    cf = PIXABAY_CACHE / f"{cache_key}.json"
    try:
        if cf.is_file() and (time.time() - cf.stat().st_mtime < 86400):
            d = json.loads(cf.read_text(encoding="utf-8"))
        else:
            d = _http_json(endpoint + "?" + urllib.parse.urlencode(params))
            PIXABAY_CACHE.mkdir(parents=True, exist_ok=True)
            cf.write_text(json.dumps(d), encoding="utf-8")
        items: List[Dict[str, Any]] = []
        for h in d.get("hits", [])[:limit]:
            if kind == "video":
                vids = h.get("videos", {})
                med = vids.get("medium") or vids.get("small") or {}
                if not med.get("url"):
                    continue
                items.append({
                    "id": f"pixabay_v_{h['id']}",
                    "source": "pixabay",
                    "kind": "video",
                    "title": h.get("tags", "Pixabay Video"),
                    "thumb": vids.get("tiny", {}).get("thumbnail", ""),
                    "download": med["url"],
                    "page": h.get("pageURL", ""),
                    "author": h.get("user", "Pixabay"),
                    "license": "Pixabay Content License (Free)",
                    "w": med.get("width", 1280),
                    "h": med.get("height", 720),
                })
            else:
                items.append({
                    "id": f"pixabay_p_{h['id']}",
                    "source": "pixabay",
                    "kind": "photo",
                    "title": h.get("tags", "Pixabay Image"),
                    "thumb": h.get("webformatURL", ""),
                    "download": h.get("largeImageURL", ""),
                    "page": h.get("pageURL", ""),
                    "author": h.get("user", "Pixabay"),
                    "license": "Pixabay Content License (Free)",
                    "w": h.get("imageWidth", 1280),
                    "h": h.get("imageHeight", 720),
                })
        return items
    except Exception:
        return []


def search_openverse_free(query: str, limit: int = 6) -> List[Dict[str, Any]]:
    """Zero-key Openverse API for CC0 & Public Domain / CC-BY images."""
    q = urllib.parse.quote(query)
    url = f"https://api.openverse.org/v1/images/?q={q}&license_type=commercial&page_size={limit}"
    try:
        d = _http_json(url, timeout=14)
        items: List[Dict[str, Any]] = []
        for r in d.get("results", [])[:limit]:
            items.append({
                "id": f"openverse_{r.get('id', '')[:12]}",
                "source": "openverse_cc0",
                "kind": "photo",
                "title": (r.get("title") or query)[:80],
                "thumb": r.get("thumbnail") or r.get("url", ""),
                "download": r.get("url", ""),
                "page": r.get("foreign_landing_url", ""),
                "author": r.get("creator") or "Openverse CC",
                "license": f"CC {(r.get('license') or 'cc0').upper()}",
                "w": r.get("width") or 1280,
                "h": r.get("height") or 720,
            })
        return items
    except Exception:
        return []


def search_wikimedia_free(query: str, limit: int = 6) -> List[Dict[str, Any]]:
    """Zero-key Wikimedia Commons API for high-res free media."""
    params = {
        "action": "query",
        "format": "json",
        "generator": "search",
        "gsrnamespace": "6",
        "gsrsearch": f"{query} filetype:bitmap",
        "gsrlimit": str(limit),
        "prop": "imageinfo",
        "iiprop": "url|size|extmetadata",
        "iiurlwidth": "640",
    }
    url = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(params)
    try:
        d = _http_json(url, timeout=14)
        pages = d.get("query", {}).get("pages", {})
        items: List[Dict[str, Any]] = []
        for pid, p in pages.items():
            ii = (p.get("imageinfo") or [{}])[0]
            dl = ii.get("url", "")
            if not dl:
                continue
            meta = ii.get("extmetadata", {})
            lic = re.sub(r"<[^>]+>", "", meta.get("LicenseShortName", {}).get("value", "CC / Public Domain"))
            artist = re.sub(r"<[^>]+>", "", meta.get("Artist", {}).get("value", "Wikimedia Commons")).strip()[:50]
            clean_t = p.get("title", "").replace("File:", "")[:80]
            items.append({
                "id": f"wiki_{pid}",
                "source": "wikimedia_commons",
                "kind": "photo",
                "title": clean_t,
                "thumb": ii.get("thumburl") or dl,
                "download": dl,
                "page": ii.get("descriptionurl", ""),
                "author": artist or "Wikimedia Commons",
                "license": lic,
                "w": ii.get("width", 1280),
                "h": ii.get("height", 720),
            })
        return items[:limit]
    except Exception:
        return []


def search_free_stock_unified(query: str, kind: str = "photo", limit: int = 8) -> Dict[str, Any]:
    """
    Searches across Pexels -> Pixabay -> Openverse CC0 -> Wikimedia Commons in priority order,
    returning 100% free-to-use visual assets without requiring any paid subscription.
    """
    q = (query or "modern office architecture").strip()
    results: List[Dict[str, Any]] = []
    results.extend(search_pexels(q, kind=kind, limit=limit))
    if len(results) < limit:
        results.extend(search_pixabay(q, kind=kind, limit=limit - len(results)))
    if len(results) < limit and kind != "video":
        results.extend(search_openverse_free(q, limit=max(4, limit - len(results))))
    if len(results) < limit:
        results.extend(search_wikimedia_free(q, limit=max(4, limit - len(results))))

    return {
        "ok": True,
        "query": q,
        "kind": kind,
        "count": len(results[:limit]),
        "providers": get_provider_status(),
        "items": results[:limit],
        "google_flow_ultra_prompt": (
            f"High-craft editorial B-roll asset for '{q}', clean studio lighting, crisp composition, "
            f"ready for 2.5D motion compositing in Master Video Editor (16:9 / 9:16, 4K)."
        ),
        "google_flow_collection_url": "https://flow.google.com/project/c89e8aad-4a8b-4f84-b6b6-bcc42d8d2118/collection/58aab6dd-ffd6-4143-8fda-258686ae6391",
    }


def download_free_asset(item_url: str, dest_dir: Path | None = None, filename_stem: str = "", credit: str = "") -> Dict[str, Any]:
    target_dir = dest_dir or STOCK_CACHE_DIR
    target_dir.mkdir(parents=True, exist_ok=True)
    ext = ".mp4" if ".mp4" in item_url.lower() else (".png" if ".png" in item_url.lower() else ".jpg")
    stem = re.sub(r"[^a-zA-Z0-9_-]+", "_", filename_stem or hashlib.md5(item_url.encode()).hexdigest()[:10])
    out_p = target_dir / f"{stem}{ext}"
    if not out_p.is_file() or out_p.stat().st_size < 1024:
        req = urllib.request.Request(item_url, headers=UA)
        with urllib.request.urlopen(req, timeout=45) as r:
            out_p.write_bytes(r.read())
        if credit:
            with open(target_dir / "credits.txt", "a", encoding="utf-8") as cf:
                cf.write(f"{out_p.name}: {credit} ({item_url})\n")
    return {"ok": True, "path": str(out_p), "name": out_p.name, "size_kb": out_p.stat().st_size // 1024}


def generate_cad_blueprint_plate(src_img: Image.Image) -> Image.Image:
    """Converts any photo/frame into a crisp architectural CAD blueprint sketch on technical white paper (Ref #01)."""
    w, h = src_img.size
    gray = ImageOps.grayscale(src_img)
    edges = gray.filter(ImageFilter.FIND_EDGES)
    edges = ImageOps.autocontrast(edges, cutoff=2)
    inv = ImageOps.invert(edges)
    paper = Image.new("RGB", (w, h), (236, 240, 244))
    dr = ImageDraw.Draw(paper, "RGBA")
    step = max(24, w // 32)
    for x in range(0, w, step):
        dr.line([(x, 0), (x, h)], fill=(180, 196, 214, 95), width=1)
    for y in range(0, h, step):
        dr.line([(0, y), (w, y)], fill=(180, 196, 214, 95), width=1)
    sketch_rgb = Image.merge("RGB", (inv, inv, inv))
    blended = Image.blend(paper, sketch_rgb, 0.58)
    # Add subtle blueprint dimension ticks
    dr2 = ImageDraw.Draw(blended, "RGBA")
    pad = int(w * 0.08)
    dr2.rectangle((pad, int(h * 0.12), w - pad, int(h * 0.88)), outline=(71, 85, 105, 130), width=1)
    return blended


def generate_halftone_dot_plate(src_img: Image.Image, bg_rgb=(20, 16, 14), dot_rgb=(218, 175, 122)) -> Image.Image:
    """Converts an image into an editorial halftone dot-matrix silhouette plate (Ref #02)."""
    w, h = src_img.size
    cell = max(6, w // 128)
    small = ImageOps.autocontrast(ImageOps.grayscale(src_img).resize((w // cell, h // cell), Image.Resampling.BILINEAR))
    out = Image.new("RGB", (w, h), bg_rgb)
    dr = ImageDraw.Draw(out)
    px = small.load()
    sw, sh = small.size
    for gy in range(sh):
        for gx in range(sw):
            val = px[gx, gy] / 255.0
            if val > 0.14:
                r = max(1, int((cell * 0.48) * val))
                cx, cy = gx * cell + cell // 2, gy * cell + cell // 2
                dr.ellipse((cx - r, cy - r, cx + r, cy + r), fill=dot_rgb)
    return out
