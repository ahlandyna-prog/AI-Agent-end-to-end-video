"""Pemeriksa ASSESSMENT format baru (panduan L1/L2/L3).
Pakai: python3 chk_as.py <modul> <level>
Modul berisi list A (15 dict) dengan kunci:
 type, ans, qid, oid(4), eid, qen, oen(4), een
"""
import importlib.util, sys, os, re, collections
SP=os.getcwd()  # modul soal dibaca dari direktori kerja
m=sys.argv[1]; lv=int(sys.argv[2])
spec=importlib.util.spec_from_file_location(m,os.path.join(SP,m+".py")); mod=importlib.util.module_from_spec(spec); spec.loader.exec_module(mod)
A=mod.A
TYPES={1:["Recall","Understand","Identify"],2:["Apply","Operate","Modify"],3:["Apply","Compare","Complete"]}[lv]
bad=0
def P(*a):
    global bad; bad+=1; print(*a)
if len(A)!=15: P("JUMLAH",len(A))
keys=[x["ans"] for x in A]
for i,x in enumerate(A):
    exp=TYPES[i//5]
    if x["type"]!=exp: P(f"[{i+1}] TYPE {x['type']} != {exp}")
    if x["ans"] not in "ABCD": P(f"[{i+1}] kunci")
    for f in ["qid","eid","qen","een"]:
        if not x.get(f,"").strip(): P(f"[{i+1}] {f} kosong")
    if len(x["oid"])!=4 or len(x["oen"])!=4 or not all(o.strip() for o in x["oid"]+x["oen"]): P(f"[{i+1}] opsi")
    if not x["qid"].rstrip().endswith(("...","?")) or not x["qen"].rstrip().endswith(("...","?")): P(f"[{i+1}] akhiran stem")
    ki="ABCD".index(x["ans"])
    for lang,ops in (("ID",x["oid"]),("EN",x["oen"])):
        ln=[len(o) for o in ops]; oth=sorted(ln[:ki]+ln[ki+1:])
        if ln[ki]==max(ln) and ln[ki]-oth[-1]>20: P(f"[{i+1}] {lang} kunci terpanjang +{ln[ki]-oth[-1]} {ln}")
        if max(ln)-min(ln)>45: P(f"[{i+1}] {lang} rentang {max(ln)-min(ln)} {ln}")
    # explanation harus menyebut kunci dan ketiga pengecoh
    for lang,e,w in (("ID",x["eid"],"Opsi"),("EN",x["een"],"Option")):
        for L in "ABCD":
            if not re.search(rf"\b{w}\s+{L}\b",e,re.I): P(f"[{i+1}] {lang} explanation tidak menyebut {w} {L}")
        if len(e)<150: P(f"[{i+1}] {lang} explanation terlalu pendek ({len(e)})")
    if x["type"]=="Modify":
        steps=re.findall(r"(?m)^\s*\d+[.)]\s",x["qid"]); steps_en=re.findall(r"(?m)^\s*\d+[.)]\s",x["qen"])
        if len(steps)<4 or len(steps_en)<4: P(f"[{i+1}] Modify butuh >=4 langkah bernomor (ID {len(steps)}, EN {len(steps_en)})")
# konteks Telkom maks 20% (3 dari 15)
TEL=re.compile(r"telkom|indihome|indibiz|neucentrix|\bsto\b|kominfo|komdigi|\bebis\b|wifi\.id|\bpijar\b|antares|telkomgroup|by\.u|mytelkomsel", re.I)
tel=[i+1 for i,x in enumerate(A) if TEL.search(x["qid"]+" "+" ".join(x["oid"])+" "+x["qen"])]
if len(tel)>3: P(f"konteks Telkom {len(tel)}/15 soal > 3 (soal {tel})")
# distribusi kunci
c=collections.Counter(keys); mean=15/4
for L in "ABCD":
    if abs(c[L]-mean)>2: P(f"distribusi {L}={c[L]}")
run=1
for i in range(1,15):
    run = run+1 if keys[i]==keys[i-1] else 1
    if run>2: P(f"run >2 di soal {i+1}")
s="".join(keys)
for p in range(2,5):
    for st in range(0,15-2*p+1):
        if s[st:st+p]==s[st+p:st+2*p] and len(set(s[st:st+p]))>1: P(f"pola berulang periode {p} di {st+1}: {s[st:st+2*p]}")
t=sum(1 for x in A if len(x["oid"]["ABCD".index(x["ans"])])==max(len(o) for o in x["oid"]))
if t>6: P(f"kunci terpanjang (ID) {t}/15 > 40%")
dup=[k for k,v in collections.Counter(x["qid"].strip().lower() for x in A).items() if v>1]
if dup: P("stem duplikat",dup)
print("KUNCI:",s,dict(c),"| Telkom:",tel); print("TOTAL MASALAH:",bad)
