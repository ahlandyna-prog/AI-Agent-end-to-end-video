"""Pakai: python3 chk.py <modul> [<modul> ...]"""
import importlib.util, sys, os, collections
SP = os.getcwd()  # modul soal dibaca dari direktori kerja
def load(m):
    spec = importlib.util.spec_from_file_location(m, os.path.join(SP, m + ".py"))
    mod = importlib.util.module_from_spec(spec); spec.loader.exec_module(mod); return mod
def lists_of(m, mod):
    if m.endswith("_as"): return [("A", mod.A)]
    return [(n, getattr(mod, n)) for n in ("S1", "S2", "S3", "S4") if hasattr(mod, n)]
bad = 0
for m in sys.argv[1:]:
    mod = load(m)
    for nm, L in lists_of(m, mod):
        exp = 15 if nm == "A" else 10
        if len(L) != exp: bad += 1; print(f"{m}.{nm} JUMLAH {len(L)} != {exp}")
        kc = collections.Counter(x[0] for x in L)
        if max(kc.values()) * 100 > len(L) * 40: bad += 1; print(f"{m}.{nm} KUNCI MENUMPUK {dict(kc)}")
        for i, (ans, qid, oid, qen, oen) in enumerate(L):
            if len(oid) != 4 or len(oen) != 4: bad += 1; print(f"{m}.{nm}[{i}] OPSI != 4"); continue
            if not qid.endswith(('...', '?')) or not qen.endswith(('...', '?')):
                bad += 1; print(f"{m}.{nm}[{i}] GAYA STEM: {qid[-30:]} | {qen[-30:]}")
            ki = "ABCD".index(ans)
            for lang, ops in (("ID", oid), ("EN", oen)):
                ln = [len(x) for x in ops]
                others = sorted(ln[:ki] + ln[ki + 1:])
                d = ln[ki] - others[-1]
                if ln[ki] == max(ln) and d > 20:
                    bad += 1; print(f"{m}.{nm}[{i}] kunci={ans} {lang} panjang={ln} KUNCI-TERPANJANG +{d}")
                if max(ln) - min(ln) > 45:
                    bad += 1; print(f"{m}.{nm}[{i}] kunci={ans} {lang} panjang={ln} RENTANG {max(ln)-min(ln)}")
        for lang, idx in (("ID", 2), ("EN", 4)):
            t = sum(1 for x in L if len(x[idx]["ABCD".index(x[0])]) == max(len(o) for o in x[idx]))
            if t * 100 > len(L) * 40:
                bad += 1; print(f"{m}.{nm} DISTRIBUSI {lang}: kunci terpanjang {t}/{len(L)} (batas 40%)")
print("TOTAL MASALAH:", bad)
