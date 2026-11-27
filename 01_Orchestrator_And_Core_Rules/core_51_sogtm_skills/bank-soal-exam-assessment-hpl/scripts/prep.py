import sys, glob, os, re, subprocess
H=os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(H,'ex2.py')).read())
W=os.getcwd()  # keluaran (art/, asm/, src_*.txt) ditulis di direktori kerja
U=os.environ.get("HPL_ROOT","/mnt/user-data/uploads/Project Hyper Personalized Learning - Documents/Konten HPL (Ready to Publish)").rstrip("/")+"/"
p, lp = sys.argv[1], sys.argv[2]
root=U+lp
def cs(path):
    rel=path.replace(root+'/','')
    parts=rel.split('/')
    c=re.search(r'Course\s*(\d+)',parts[0]); c=c.group(1) if c else '0'
    s='0'
    if len(parts)>2:
        m=re.search(r'(?:Section|S)\s*(\d+)',parts[1]) or re.match(r'\s*(\d+)',parts[1]) or re.search(r'(\d+)',parts[1])
        s=m.group(1) if m else '0'
    return c,s
os.makedirs(W+'/art',exist_ok=True); os.makedirs(W+'/asm',exist_ok=True)
arts={}
qdoc=[]
def txt(f):
    if f.endswith('.pdf'): return subprocess.run(['pdftotext','-layout',f,'-'],capture_output=True,text=True).stdout
    return subprocess.run(['pandoc','-t','plain','--wrap=none',f],capture_output=True,text=True).stdout
for f in sorted(glob.glob(root+'/**/*.docx',recursive=True)+glob.glob(root+'/**/*.pdf',recursive=True)):
    c,s=cs(f); k=f"{p}_c{c}_s{s}"
    if os.path.basename(f).lower().startswith('quiz'):
        qdoc.append(f"\n### KUIS (dok) Course {c} / Section {s}\n"+txt(f)); continue
    t=txt(f)
    n=arts.get(k,0); arts[k]=n+1
    fn=W+f"/art/{k}.txt" if n==0 else W+f"/art/{k}_{n+1}.txt"
    open(fn,'w').write(t)
src=[];ex=[];old=[]
for f in sorted(glob.glob(root+'/**/*.xlsx',recursive=True)):
    b=os.path.basename(f)
    try: qs=extract(f)
    except Exception as e: print('ERR',b,e); qs=[]
    if b.startswith('ASSESSMENT'):
        old+= [f"[{q['a']}] {q['q']}" for q in qs]; continue
    c,s=cs(f)
    if b.startswith('EXAM'):
        ex.append(f"\n### EXAM Course {c} / Section {s}"); ex+=[f"[{q['a']}] {q['q']}" for q in qs]
    else:
        src.append(f"\n### KUIS Course {c} / Section {s}  ({b}) n={len(qs)}")
        for q in qs:
            src.append(f"[{q['a']}] {q['q']}"); src+=[f"   {k}. {o}" for k,o in zip('ABCDE',q['o'])]
open(W+f'/src_{p}.txt','w').write('\n'.join(src+qdoc))
open(W+f'/asm/exam_{p}.txt','w').write('\n'.join(ex+['\n### ASSESSMENT lama']+old))
print(p, 'art:',sorted(arts.items()), 'kuis q:',sum(1 for l in src if l.startswith('[')), 'exam q:',sum(1 for l in ex if l.startswith('[')), 'old AS:',len(old))
