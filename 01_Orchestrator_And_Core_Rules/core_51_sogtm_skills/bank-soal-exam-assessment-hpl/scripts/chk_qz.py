"""Pemeriksa QUIZ (template Quiz_Template_Competency_Level.xlsx, explanation per opsi).
Pakai: python3 chk_qz.py <modul> <level 1|2|3>
Modul (di direktori kerja) berisi list Q (10 dict) dengan kunci:
 type, ans, qid, oid(4), xid(4), qen, oen(4), xen(4)
xid/xen = explanation per opsi A-D. Opsi benar diawali "BENAR." / "CORRECT.",
pengecoh diawali "SALAH." / "INCORRECT.".
Tipe per blok 4-3-3: soal 1-4, 5-7, 8-10.
"""
import importlib.util, sys, os, re, collections
m=sys.argv[1]; lv=int(sys.argv[2])
spec=importlib.util.spec_from_file_location(m,os.path.join(os.getcwd(),m+".py")); mod=importlib.util.module_from_spec(spec); spec.loader.exec_module(mod)
Q=mod.Q; N=10
TYPES={1:["Recall","Understand","Identify"],2:["Apply","Operate","Modify"],3:["Apply","Compare","Complete"]}[lv]
BLOK=[0]*4+[1]*3+[2]*3
bad=0
def P(*a):
    global bad; bad+=1; print(*a)
if len(Q)!=N: P("JUMLAH",len(Q))
keys=[x["ans"] for x in Q]
for i,x in enumerate(Q[:N]):
    exp=TYPES[BLOK[i]]
    if x.get("type")!=exp: P(f"[{i+1}] TYPE {x.get('type')} != {exp}")
    if x["ans"] not in "ABCD": P(f"[{i+1}] kunci"); continue
    for f in ["qid","qen"]:
        if not x.get(f,"").strip(): P(f"[{i+1}] {f} kosong")
    for f in ["oid","oen","xid","xen"]:
        if len(x.get(f,[]))!=4 or not all(o.strip() for o in x[f]): P(f"[{i+1}] {f} harus 4 isian tak kosong")
    if not x["qid"].rstrip().endswith(("...","?")) or not x["qen"].rstrip().endswith(("...","?")): P(f"[{i+1}] akhiran stem")
    ki="ABCD".index(x["ans"])
    for lang,ops in (("ID",x["oid"]),("EN",x["oen"])):
        ln=[len(o) for o in ops]; oth=sorted(ln[:ki]+ln[ki+1:])
        if ln[ki]==max(ln) and ln[ki]-oth[-1]>20: P(f"[{i+1}] {lang} kunci terpanjang +{ln[ki]-oth[-1]} {ln}")
        if max(ln)-min(ln)>45: P(f"[{i+1}] {lang} rentang {max(ln)-min(ln)} {ln}")
    for lang,xs,ok,ng in (("ID",x["xid"],"BENAR.","SALAH."),("EN",x["xen"],"CORRECT.","INCORRECT.")):
        for j,e in enumerate(xs):
            want = ok if j==ki else ng
            if not e.strip().startswith(want): P(f"[{i+1}] {lang} explanation {'ABCD'[j]} harus diawali '{want}'")
            if len(e)<100: P(f"[{i+1}] {lang} explanation {'ABCD'[j]} terlalu pendek ({len(e)})")
            if len(e)>400: P(f"[{i+1}] {lang} explanation {'ABCD'[j]} terlalu panjang ({len(e)})")
        if len(set(e.strip().lower() for e in xs))<4: P(f"[{i+1}] {lang} explanation kembar")
    if x.get("type")=="Modify":
        s1=re.findall(r"(?m)^\s*\d+[.)]\s",x["qid"]); s2=re.findall(r"(?m)^\s*\d+[.)]\s",x["qen"])
        if len(s1)<4 or len(s2)<4: P(f"[{i+1}] Modify butuh >=4 langkah bernomor (ID {len(s1)}, EN {len(s2)})")
TEL=re.compile(r"telkom|indihome|indibiz|neucentrix|\bsto\b|kominfo|komdigi|\bebis\b|wifi\.id|\bpijar\b|antares|by\.u|mytelkomsel", re.I)
tel=[i+1 for i,x in enumerate(Q) if TEL.search(x["qid"]+" "+" ".join(x["oid"])+" "+x["qen"])]
if len(tel)>2: P(f"konteks Telkom {len(tel)}/10 soal > 2 (soal {tel})")
c=collections.Counter(keys)
for L in "ABCD":
    if not 1<=c[L]<=4: P(f"distribusi {L}={c[L]} (harus 1-4)")
run=1
for i in range(1,len(keys)):
    run = run+1 if keys[i]==keys[i-1] else 1
    if run>2: P(f"run >2 di soal {i+1}")
s="".join(keys)
for p in range(2,5):
    for st in range(0,len(s)-2*p+1):
        if s[st:st+p]==s[st+p:st+2*p] and len(set(s[st:st+p]))>1: P(f"pola berulang periode {p} di {st+1}: {s[st:st+2*p]}")
for lang,f in (("ID","oid"),("EN","oen")):
    t=sum(1 for x in Q if len(x[f]["ABCD".index(x["ans"])])==max(len(o) for o in x[f]))
    if t>4: P(f"kunci terpanjang ({lang}) {t}/10 > 40%")
dup=[k for k,v in collections.Counter(x["qid"].strip().lower() for x in Q).items() if v>1]
if dup: P("stem duplikat",dup)
print("KUNCI:",s,dict(c),"| Telkom:",tel); print("TOTAL MASALAH:",bad)
