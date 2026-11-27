import json,sys,os
M='mtimes.json'; mt=json.load(open(M)) if os.path.exists(M) else {}
for f in sys.argv[1:]:
    d=json.load(open(f)); s=d['staged']
    bad=[x for x in s if not x.get('ok')]
    for x in s:
        b=os.path.basename(x['stagedPath'])
        if b.startswith('ASSESSMENT_'): mt[b]=x['mtimeMs']
    print(f[-20:],len(s),'ok',len(s)-len(bad),[x.get('devicePath','')[-80:]+' '+str(x.get('error')) for x in bad])
json.dump(mt,open(M,'w'),indent=0); print(mt)
