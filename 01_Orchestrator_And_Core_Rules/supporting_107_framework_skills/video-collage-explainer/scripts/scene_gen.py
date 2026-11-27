#!/usr/bin/env python3
"""Bangun src/body.html dari spec.py (daftar adegan) tanpa menulis HTML manual.
Pakai: python3 scene_gen.py src/spec.py src/body.html  lalu build.py seperti biasa.
spec.py: DUR_VO=<detik>; SCENES=[{"t":(mulai,akhir),"title":"Judul<br>baris2","kicker":"LANGKAH 1"(opsional),
  "media":[("klip.mp4"|"gambar.jpg", mulai, durasi), ...] (opsional, tampil di bingkai kanan; video dari hf/stock, gambar dari hf/img),
  "cut":("potongan.png", x, y, tinggi, rotasi, waktu_masuk) (opsional),
  "notes":[(waktu, "teks", "p|dark|berry|sage|grey"), ...]}]
Waktu catatan = waktu cue di vo/timing.json saat kata itu diucapkan. Satu "berry" per adegan."""
import sys,html,importlib.util
spec=importlib.util.spec_from_file_location("s",sys.argv[1]); S=importlib.util.module_from_spec(spec); spec.loader.exec_module(S)
STY={"p":"","dark":"background:var(--text);color:var(--paper)","berry":"background:var(--berry);color:var(--paper)","sage":"background:var(--sage)","grey":"background:var(--paper2)"}
rots=[-2,1.5,-1.5,2,-1,2.5,-2.5]
H=[];V=[];J=[]
for si,sc in enumerate(S.SCENES):
    a,b=sc["t"]; sid=f"s{si}"; hasm=bool(sc.get("media"))
    H.append(f'<section class="clip" id="{sid}" data-start="{a}" data-duration="{round(b-a,2)}">')
    J.append(f'// {sid}')
    if sc.get("kicker"):
        H.append(f'<div class="p boil" id="{sid}k" style="left:110px;top:80px;rotate:-2deg;font-size:28px;{STY["dark"]}">{sc["kicker"]}</div>'); J.append(f'stamp("#{sid}k",{a+0.3});')
    fs=84 if hasm else 104; top=160 if sc.get("kicker") else 100
    H.append(f'<div class="big boil" id="{sid}a" style="left:110px;top:{top}px;font-size:{fs}px;line-height:1;{"width:560px" if hasm else "width:1600px"}">{sc["title"]}</div>'); J.append(f'slide("#{sid}a",{a+0.4},0,100);')
    if sc.get("cut"):
        f,x,y,h,r,t=sc["cut"]; H.append(f'<img class="a boil" id="{sid}c" src="img/{f}" style="left:{x}px;top:{y}px;height:{h}px;rotate:{r}deg">'); J.append(f'slide("#{sid}c",{t},300,300);')
    if hasm:
        rot=1 if si%2 else -1
        H.append(f'<div class="shot boil" id="{sid}shot" style="left:700px;top:140px;width:1100px;height:632px;rotate:{rot}deg"><div class="win">')
        for mi,m in enumerate(sc["media"]):
            if m[0].endswith((".jpg",".png")): H.append(f'<img id="{sid}m{mi}" src="img/{m[0]}" style="opacity:0">')
        H.append('</div><div class="tape"></div></div>'); J.append(f'pop("#{sid}shot",{a+0.2});')
        for mi,m in enumerate(sc["media"]):
            f,t0,d=m
            if f.endswith((".jpg",".png")):
                J.append(f'tl.set("#{sid}m{mi}",{{opacity:1}},{t0}); push("#{sid}m{mi}",{t0},{d},1.2); tl.set("#{sid}m{mi}",{{opacity:0}},{round(t0+d,2)});')
            else:
                V.append(f'<video id="{sid}v{mi}" class="clip" src="stock/{f}" muted data-start="{t0}" data-duration="{d}" data-track-index="1" style="inset:auto;left:714px;top:154px;width:1072px;height:604px;object-fit:cover;rotate:{rot}deg"></video>')
    y0=top+fs*(sc["title"].count("<br>")+1)+60; x0=110
    for ni,n in enumerate(sc.get("notes",[])):
        t,txt=n[0],n[1]; st=STY[n[2] if len(n)>2 else "p"]
        if hasm: x=x0+(30 if ni%2 else 0); y=y0+ni*100; extra="font-size:26px;white-space:normal;max-width:520px"
        else:
            cols=2 if sc.get("cut") else 3; cw=620 if cols==2 else 560
            x=120+(ni%cols)*cw; y=top+260+(ni//cols)*190+(24 if ni%2 else 0); extra=f"font-size:40px;white-space:normal;max-width:{cw-70}px"
        tape='<div class="tape"></div>' if ni%2==0 else ''
        H.append(f'<div class="p boil" id="{sid}n{ni}" style="left:{x}px;top:{y}px;rotate:{rots[ni%7]}deg;{extra};{st}">{tape}{txt}</div>'); J.append(f'stamp("#{sid}n{ni}",{t});')
    if si<len(S.SCENES)-1:
        J.append(f'out("#{sid} .p, #{sid} .big, #{sid} .shot, #{sid} img",{round(b-0.5,2)});')
        for vi in [v for v in V if f'id="{sid}v' in v]:
            vid=vi.split('id="')[1].split('"')[0]; J.append(f'tl.to("#{vid}",{{opacity:0,duration:0.2}},{round(b-0.5,2)});')
    H.append('</section>')
for v in V:
    vid=v.split('id="')[1].split('"')[0]; t0=v.split('data-start="')[1].split('"')[0]; J.append(f'tl.fromTo("#{vid}",{{opacity:0}},{{opacity:1,duration:0.2}},{t0});')
body=f'''<body>
<div id="root" data-composition-id="main" data-start="0" data-width="1920" data-height="1080" data-duration="%%DUR%%">
<audio id="vo" src="vo/vo.wav" data-start="0" data-duration="{S.DUR_VO}" data-track-index="9"></audio>
{chr(10).join(H)}
{chr(10).join(V)}
<div class="grain" id="grain"></div><div class="vig"></div>
<section class="clip" id="caps" data-start="0" data-duration="%%DUR%%">
%%CAPS%%
</section>
</div>
<script>
const tl = gsap.timeline({{ paused: true }});
%%MOTION%%
{chr(10).join(J)}
boilAll(%%DUR%%);
const C = %%CAPJS%%;
C.forEach((c,i)=>{{ tl.set("#cap"+i,{{opacity:1}},c[0]); tl.set("#cap"+i,{{opacity:0}},c[1]); }});
window.__timelines["main"] = tl;
</script>
</body>
</html>'''
open(sys.argv[2],'w').write(body); print("ok")
