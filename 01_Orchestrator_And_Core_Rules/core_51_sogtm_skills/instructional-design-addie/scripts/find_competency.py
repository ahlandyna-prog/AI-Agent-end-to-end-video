#!/usr/bin/env python3
"""Cari kompetensi di bundel Direktori Kompetensi Telkom Group (Ed. 11 2024 + Ed. 11.1 2026).

Pemakaian:
  python3 find_competency.py "data analytics"          # cari by nama/kata kunci (daftar kandidat)
  python3 find_competency.py TC-113                     # tampilkan detail lengkap
  python3 find_competency.py TC-113 --levels 1,2,3      # detail hanya level tertentu
  python3 find_competency.py TC-113 --json              # output JSON (untuk dipakai langsung)
  python3 find_competency.py --search-kb "dashboard"    # cari kata di definisi / key behaviour
"""
import json, os, re, sys, argparse

HERE = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(HERE, "..", "references", "competencies.json")
LEVEL_NAMES = {1: "Fundamental", 2: "Developing", 3: "Intermediate", 4: "Advanced", 5: "Mastery"}


def norm(s):
    return re.sub(r"[^a-z0-9]+", " ", s.lower()).strip()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("query", nargs="?", default="")
    ap.add_argument("--levels", default="1,2,3,4,5")
    ap.add_argument("--json", action="store_true")
    ap.add_argument("--search-kb", default=None)
    a = ap.parse_args()
    data = json.load(open(DATA, encoding="utf-8"))

    if a.search_kb:
        q = norm(a.search_kb)
        for c in data:
            hits = [(lv, kb) for lv, kbs in c["levels"].items() for kb in kbs if q in norm(kb)]
            if q in norm(c["definition"]) or hits:
                print(f"{c['code']} {c['name']}  ({len(hits)} key behaviour cocok)")
        return

    q = a.query.strip()
    code = re.match(r"^(TC|LC)-?(\d+)$", q.upper().replace(" ", ""))
    if code:
        p, n = code.groups()
        key = f"{p}-{int(n):03d}" if p == "TC" else f"{p}-{int(n):02d}"
        found = [c for c in data if c["code"] == key]
    else:
        nq = norm(q)
        exact = [c for c in data if norm(c["name"]) == nq]
        found = exact or [c for c in data if nq in norm(c["name"])]
        if not found:  # semua kata harus muncul
            words = nq.split()
            found = [c for c in data if all(w in norm(c["name"]) for w in words)]
    if not found:
        print("TIDAK DITEMUKAN di direktori. Jangan mengarang kompetensi. Coba kata kunci lain "
              "atau --search-kb, lalu konfirmasi ke pengguna.")
        sys.exit(1)
    if len(found) > 1:
        print("Beberapa kandidat — konfirmasi ke pengguna mana yang dimaksud:")
        for c in found:
            print(f"  {c['code']}  {c['name']}  [{c['source']}]")
        return

    c = found[0]
    lv = [x.strip() for x in a.levels.split(",") if x.strip()]
    out = dict(c)
    out["levels"] = {k: c["levels"][k] for k in lv if k in c["levels"]}
    if a.json:
        print(json.dumps(out, ensure_ascii=False, indent=1))
        return
    print(f"{c['code']} {c['name']}\nJenis: {c['type']}\nSumber: {c['source']}, hlm. PDF {c['page']}\n")
    print(f"Definisi: {c['definition']}\n")
    for k, kbs in out["levels"].items():
        print(f"Level {k} - {LEVEL_NAMES[int(k)]} ({len(kbs)} key behaviour = {len(kbs)} course)")
        for i, kb in enumerate(kbs, 1):
            print(f"  KB{i}. {kb}")
        print()


if __name__ == "__main__":
    main()
