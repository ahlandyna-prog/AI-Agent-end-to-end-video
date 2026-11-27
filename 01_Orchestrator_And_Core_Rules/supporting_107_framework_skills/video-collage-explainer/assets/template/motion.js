// Collage motion kit. Requires: const tl = gsap.timeline({paused:true}) declared before this file is inlined.
// stamp: paper/cutout "ditempel" - slight overshoot + rotation settle
const stamp=(sel,t,st=0.12)=>tl.fromTo(sel,{opacity:0,scale:1.18,rotation:(i)=>[-6,5,-4,6,-5][i%5]},{opacity:1,scale:1,rotation:0,duration:0.32,ease:"back.out(2.2)",stagger:st},t);
// slide: big type / cutout enters from an offset
const slide=(sel,t,fx=0,fy=120)=>tl.fromTo(sel,{x:fx,y:fy,opacity:0},{x:0,y:0,opacity:1,duration:0.45,ease:"power3.out"},t);
// pop: torn blob / photo frame grows in
const pop=(sel,t)=>tl.fromTo(sel,{scale:0,opacity:0},{scale:1,opacity:1,duration:0.35,ease:"back.out(1.8)"},t);
// out: clear a scene quickly before the next one
const out=(sel,t)=>tl.to(sel,{opacity:0,y:-30,duration:0.3,ease:"power2.in",stagger:0.02},t);
// push: slow zoom inside a .shot .win (screenshots)
const push=(sel,t,d,s=1.25)=>tl.fromTo(sel,{scale:1},{scale:s,duration:d,ease:"sine.inOut"},t);
// wipe: reveal a frame left-to-right like a curtain
const wipe=(sel,t,d=0.6)=>tl.fromTo(sel,{clipPath:"inset(0 100% 0 0)"},{clipPath:"inset(0 0% 0 0)",duration:d,ease:"power2.inOut"},t);
// draw: dashed SVG path draws on
const draw=(sel,t,d=1.2,len=1800)=>tl.fromTo(sel,{strokeDashoffset:len,opacity:0},{strokeDashoffset:0,opacity:1,duration:d,ease:"power2.inOut"},t);
// count: number counter in a .big element
const count=(sel,to,t,d=2.4)=>{const n={v:0};tl.to(n,{v:to,duration:d,ease:"power2.out",onUpdate:()=>{document.querySelector(sel).textContent=Math.round(n.v).toLocaleString("id-ID")}},t);};
// boil: hand-animated jitter on every .boil at 7.5 fps + moving grain (deterministic, seek-safe)
function boilAll(DUR){
  const B=[...document.querySelectorAll(".boil")]; const G=document.getElementById("grain");
  const h=(a,b)=>{let x=Math.sin(a*127.1+b*311.7)*43758.5453;return x-Math.floor(x);};
  const o={t:0};
  tl.to(o,{t:DUR,duration:DUR,ease:"none",onUpdate:()=>{const s=Math.floor(o.t*7.5);
    B.forEach((el,i)=>{el.style.translate=((h(s,i)-.5)*3).toFixed(1)+"px "+((h(s,i+50)-.5)*3).toFixed(1)+"px";});
    if(G) G.style.backgroundPosition=(h(s,1)*300|0)+"px "+(h(s,2)*300|0)+"px";}},0);
}
