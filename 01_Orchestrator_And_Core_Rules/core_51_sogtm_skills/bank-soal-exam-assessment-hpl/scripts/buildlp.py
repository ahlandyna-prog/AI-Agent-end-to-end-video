import json, copy, os, re, sys, glob, collections, statistics
import openpyxl
from openpyxl.utils import get_column_letter
TPL = os.environ.get("HPL_TEMPLATE") or os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "templates", "Template_Import_Exam.xlsx")
SHEET = "Multiple Choice Single Answer"
def build(items, path):
    wb = openpyxl.load_workbook(TPL); ws = wb[SHEET]
    st = {c: copy.copy(ws.cell(row=2, column=c)._style) for c in range(1, 15)}
    for i, it in enumerate(items):
        r = 2 + i
        for c in range(1, 15): ws.cell(row=r, column=c)._style = copy.copy(st[c])
        ws.cell(r, 1, 100); ws.cell(r, 2, it["qid"]); ws.cell(r, 3, it["ans"])
        for j in range(4): ws.cell(r, 4 + j, it["oid"][j])
        ws.cell(r, 9, it["qen"])
        for j in range(4): ws.cell(r, 10 + j, it["oen"][j])
    for r in range(2 + len(items), ws.max_row + 1):
        for c in range(1, 15): ws.cell(r, c).value = None
    for c, w in [(2, 60), (9, 60)] + [(x, 40) for x in list(range(4, 9)) + list(range(10, 15))]:
        ws.column_dimensions[get_column_letter(c)].width = w
    os.makedirs(os.path.dirname(path), exist_ok=True); wb.save(path)
OUT = sys.argv[1]; manifest = []
for jf in sys.argv[2:]:
    d = json.load(open(jf)); ab = d["abbr"]; lp = d["lp"]
    for course, secs in d["courses"].items():
        cn = re.search(r'Course\s*(\d+)', course).group(1)
        for sec, items in secs.items():
            sn = (re.search(r'(?:Section|S)\s*(\d+)', sec) or re.search(r'(\d+)', sec)).group(1)
            fn = f"EXAM_{ab}_C{cn}_Section{sn}.xlsx"
            p = f"{OUT}/{ab}/{fn}"; build(items, p)
            manifest.append({"file": p, "lp": lp, "device_sub": f"{lp}/{course}/{sec}/{fn}", "n": len(items)})
    if d.get("assessment"):  # format lama; ASSESSMENT baru dibangun dengan build_as2.py
        fn = f"ASSESSMENT_{ab}.xlsx"; p = f"{OUT}/{ab}/{fn}"; build(d["assessment"], p)
        manifest.append({"file": p, "lp": lp, "device_sub": f"{lp}/{fn}", "n": len(d["assessment"])})
json.dump(manifest, open(f"{OUT}/manifest.json", "w"), ensure_ascii=False, indent=1)
probs = []; allq = []
for m in manifest:
    wb = openpyxl.load_workbook(m["file"])
    for s in ['Essay', 'True False', 'Multiple Choice Multiple Answer']:
        if s in wb.sheetnames and any(any(c not in (None, '') for c in r) for r in wb[s].iter_rows(min_row=2, values_only=True)):
            probs.append((m["file"], 'sheet lain terisi'))
    ws = wb[SHEET]; rows = [r for r in ws.iter_rows(min_row=2, values_only=True) if r[1]]
    keys = collections.Counter()
    exp = 15 if 'ASSESSMENT' in m["file"] else 10
    if len(rows) != exp: probs.append((m["file"], f'jumlah soal {len(rows)} != {exp}'))
    for i, r in enumerate(rows, 1):
        keys[r[2]] += 1; allq.append(r[1].strip().lower())
        if r[0] != 100: probs.append((m["file"], i, 'score'))
        if r[2] not in 'ABCD': probs.append((m["file"], i, 'kunci'))
        if r[7] or r[13]: probs.append((m["file"], i, 'Option E terisi'))
        if not r[8] or any(not x for x in list(r[3:7]) + list(r[9:13])): probs.append((m["file"], i, 'kolom kosong'))
        L = [len(x) for x in r[3:7]]; ci = 'ABCD'.index(r[2])
        if L[ci] == max(L) and max(L) - statistics.median(sorted(L)[:3]) > 25: probs.append((m["file"], i, 'kunci terpanjang'))
        if max(L) - min(L) > 45: probs.append((m["file"], i, f'selisih panjang {sorted(L)}'))
        if not r[1].endswith(('...','?')) or not r[8].endswith(('...','?')): probs.append((m["file"], i, 'gaya stem'))
    if max(keys.values()) > len(rows) * 0.6: probs.append((m["file"], f'kunci menumpuk {dict(keys)}'))
    print(os.path.basename(m["file"]).ljust(42), len(rows), 'soal  kunci:', dict(sorted(keys.items())))
dup = [q for q, c in collections.Counter(allq).items() if c > 1]
print('\nTotal', len(allq), 'soal | duplikat', len(dup), '| issue', len(probs))
for q in dup: print(' DUP', q[:90])
for p in probs: print(' ISSUE', p)
