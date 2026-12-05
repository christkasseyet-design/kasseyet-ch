/* kasseyet.ch – Kurven-Ebene «Flug & Gelände»
   Flugbahn mit Drohne, Hügel-Ränder, Licht über Höhenlinien, geschwungener Ablauf, Schriftband */
(()=>{
"use strict";
const still=matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine=matchMedia("(hover:hover) and (pointer:fine)").matches;
const NS="http://www.w3.org/2000/svg";
const main=document.querySelector("main");if(!main)return;
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const el=(t,a={},p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e;};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

/* ---------- Hügel an jedem Farbwechsel ---------- */
const hillSecs=[".statement",".scene","#leistungen",".industries",".flow",".team-sec",".bk",".pricing",".faq-sec",".contact"];
hillSecs.forEach(s=>{const e=main.querySelector(s);if(e)e.classList.add("k-hill");});
const foot=document.querySelector("body > footer");if(foot)foot.classList.add("k-hill");

/* ---------- Höhenlinien in dunklen Abschnitten ---------- */
const topoHosts=[document.querySelector(".scene-pin"),...$$(".industries,.bk,.contact",main)].filter(Boolean);
topoHosts.forEach(h=>{
  const t=document.createElement("div");t.className="k-topo";t.setAttribute("aria-hidden","true");t.appendChild(document.createElement("i"));
  h.insertBefore(t,h.firstChild);
  if(fine&&!still){
    const sec=h.closest("section")||h;
    let raf=0,ev=null;
    sec.addEventListener("pointermove",e=>{ev=e;if(!raf)raf=requestAnimationFrame(()=>{raf=0;const r=t.getBoundingClientRect();t.style.setProperty("--mx",(ev.clientX-r.left)+"px");t.style.setProperty("--my",(ev.clientY-r.top)+"px");});},{passive:true});
    sec.addEventListener("pointerenter",()=>sec.classList.add("k-lit"));
    sec.addEventListener("pointerleave",()=>sec.classList.remove("k-lit"));
  }
});

/* ---------- Schriftband auf der Kurve (zwischen Leistungen und Projekten) ---------- */
const WORDS=["Bäckerei","Malerei","Schreinerei","Coiffeur","Physiotherapie","Garage","Gartenbau","Restaurant","Architektur","Immobilien","Holzbau","Praxis"];
let band=null,bandTP=null,bandLen=0;
const proj=document.getElementById("projekte");
if(proj&&false){ // 05.12.: Schriftband auf Wunsch entfernt
  band=el("svg",{class:"k-band","aria-hidden":"true",focusable:"false"});
  el("path",{id:"k-band-path",class:"rail"},band);
  const tx=el("text",{},band);bandTP=el("textPath",{href:"#k-band-path",startOffset:"0"},tx);
  for(let r=0;r<3;r++)WORDS.forEach(w=>{const a=el("tspan",{},bandTP);a.textContent=w;const d=el("tspan",{class:"dot"},bandTP);d.textContent="   •   ";});
  proj.insertBefore(band,proj.firstChild);
}
function layoutBand(){
  if(!band)return;
  const w=band.clientWidth||innerWidth,h=band.clientHeight||90,m=h*.55,a=h*.2;
  band.setAttribute("viewBox",`0 0 ${w} ${h}`);
  const d=`M-40 ${m+a*.5}C${w*.2} ${m-a*1.2} ${w*.36} ${m-a} ${w*.5} ${m}S${w*.8} ${m+a*1.1} ${w+40} ${m-a*.5}`;
  band.querySelector("path").setAttribute("d",d);
  bandLen=band.querySelector("text").getComputedTextLength()/3;
}

/* ---------- Ablauf: geschwungene Linie durch die Punkte ---------- */
const tl=document.querySelector(".tl");let tlFg=null,tlLis=[];
if(tl){
  tl.classList.add("k-on");tlLis=$$("li",tl);
  const s=el("svg",{class:"k-tl","aria-hidden":"true"});el("path",{class:"bg"},s);tlFg=el("path",{class:"fg",pathLength:"1","stroke-dasharray":"1","stroke-dashoffset":"1"},s);
  tl.insertBefore(s,tl.firstChild);
}
function layoutTl(){
  if(!tl)return;
  const tr=tl.getBoundingClientRect();
  const pts=tlLis.map(li=>{const cs=getComputedStyle(li,"::before");const l=parseFloat(cs.left)||0,t=parseFloat(cs.top)||0,w=parseFloat(cs.width)||9;const r=li.getBoundingClientRect();return [r.left-tr.left+l+w/2,r.top-tr.top+t+w/2];});
  if(pts.length<2)return;
  const amp=innerWidth<760?16:30;let d=`M${pts[0][0]} ${pts[0][1]}`;
  for(let i=1;i<pts.length;i++){const [x0,y0]=pts[i-1],[x1,y1]=pts[i],dy=y1-y0,s=i%2?1:-1;d+=`C${x0+s*amp} ${y0+dy*.3} ${x1+s*amp} ${y1-dy*.3} ${x1} ${y1}`;}
  tl.querySelectorAll(".k-tl path").forEach(p=>p.setAttribute("d",d));
}

/* ---------- Flugbahn ---------- */
const box=document.createElement("div");box.className="k-flug";box.setAttribute("aria-hidden","true");
const chunkBox=document.createElement("div");chunkBox.className="k-chunks";box.appendChild(chunkBox);
const tailSvg=el("svg",{class:"k-tail"},box);
const pHalo=el("path",{class:"k-halo"},tailSvg),pComet=el("path",{class:"k-comet"},tailSvg);
const drone=document.createElement("div");drone.className="k-drone";
drone.innerHTML='<svg viewBox="-15 -15 30 30" fill="none" stroke="#E9CF95" stroke-linecap="round"><path d="M-8.5-8.5L8.5 8.5M8.5-8.5L-8.5 8.5" stroke-width="1.3"/><rect x="-3.2" y="-4.2" width="6.4" height="8.4" rx="2.2" fill="#C9A45A" stroke="#F3DFAE" stroke-width=".8"/><g class="rot"><circle cx="-8.5" cy="-8.5" r="4.6" stroke-width=".9" stroke-opacity=".8"/></g><g class="rot"><circle cx="8.5" cy="-8.5" r="4.6" stroke-width=".9" stroke-opacity=".8"/></g><g class="rot"><circle cx="-8.5" cy="8.5" r="4.6" stroke-width=".9" stroke-opacity=".8"/></g><g class="rot"><circle cx="8.5" cy="8.5" r="4.6" stroke-width=".9" stroke-opacity=".8"/></g><circle cx="0" cy="-3" r=".9" fill="#fff" stroke="none"/></svg>';
const pad=document.createElement("i");pad.className="k-pad";
box.appendChild(pad);box.appendChild(drone);
const FLUG=false; // 05.12.: Flugbahn und Drohne auf Wunsch entfernt
if(FLUG)document.body.appendChild(box);

/* Die Bahn besteht aus kleinen Stücken: beim Scrollen wird nur das Stück neu gezeichnet, in dem die Drohne gerade ist */
let total=0,lutY=[],lutL=[],lutX=[],lutPY=[],cur=0,ready=false,chunks=[],wasLanded=false;const STEP=6;
function contentBox(sec){
  if(sec.classList.contains("scene"))return{top:sec.offsetTop+110,bottom:sec.offsetTop+sec.offsetHeight-60};
  const w=sec.querySelector(":scope > .wrap");
  const r=(w||sec).getBoundingClientRect(),y=scrollY;
  return{top:r.top+y,bottom:r.bottom+y};
}
function build(){
  if(!FLUG)return;
  const W=document.documentElement.clientWidth;
  const ref=document.querySelector("#leistungen .wrap")||main;
  const rr=ref.getBoundingClientRect(),pl=parseFloat(getComputedStyle(ref).paddingLeft)||20;
  const cl=rr.left+pl,cr=rr.right-pl;
  const gL=Math.max(9,cl*.5),gR=W-Math.max(9,(W-cr)*.5),sway=Math.min(cl*.28,34);
  const secs=$$(":scope > section",main);
  const hero=secs[0];if(!hero)return;
  const H=main.offsetTop+main.offsetHeight;
  box.style.height=H+"px";box.style.width=W+"px";
  const wide=W>=1000;
  const pts=[];
  pts.push([W+40,hero.offsetTop+(wide?150:110)]);
  pts.push([wide?W*.86:gR-sway,hero.offsetTop+hero.offsetHeight*(wide?.34:.3)]);
  pts.push([wide?W*.74:gR,hero.offsetTop+hero.offsetHeight*(wide?.62:.55)]);
  let side=1;
  for(let i=1;i<secs.length;i++){
    const s=secs[i],prev=secs[i-1];
    const a=contentBox(prev).bottom,b=contentBox(s).top;
    const swap=s.classList.contains("k-hill");
    const mid=(a+b)/2,half=Math.max(24,(b-a)*.42);
    const xFrom=side?gR:gL;
    if(i===1)pts.push([wide?W*.8:gR,mid-half]);else pts.push([xFrom,mid-half]);
    if(s.id==="kontakt"){
      const eb=s.querySelector(".eyebrow")||s.querySelector("h2");
      const er=eb.getBoundingClientRect();
      const lx=wide?Math.max(gL+10,er.left-30):Math.max(gL+12,er.left+6);
      const ly=Math.min(b-22,mid+half);
      pts.push([(xFrom+lx)/2,mid+half*.15]);pts.push([lx,ly]);
      break;
    }
    if(swap)side^=1;
    const xTo=side?gR:gL;
    pts.push([xTo,mid+half]);
    const cb=contentBox(s),len=cb.bottom-cb.top;
    const n=Math.max(1,Math.round(len/520));
    for(let k=1;k<n;k++){const yy=cb.top+len*k/n;pts.push([xTo+(k%2?(side?-1:1):0)*sway,yy]);}
  }
  // Catmull-Rom -> Bezier-Stücke
  const f=v=>v.toFixed(1);
  const segs=[];
  for(let i=0;i<pts.length-1;i++){
    const p0=pts[i-1]||pts[i],p1=pts[i],p2=pts[i+1],p3=pts[i+2]||p2;
    const c1=[p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6],c2=[p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6];
    segs.push([p1,c1,c2,p2]);
  }
  chunkBox.textContent="";chunks=[];total=0;
  lutY=[];lutL=[];lutX=[];lutPY=[];let my=-1e9,carry=0;
  for(let i=0;i<segs.length;i+=2){
    const part=segs.slice(i,i+2);
    const xs=part.flatMap(q=>q.map(v=>v[0])),ys=part.flatMap(q=>q.map(v=>v[1]));
    const x0=Math.floor(Math.min(...xs))-8,y0=Math.floor(Math.min(...ys))-8,w=Math.ceil(Math.max(...xs))+8-x0,h=Math.ceil(Math.max(...ys))+8-y0;
    const sv=el("svg",{viewBox:`${x0} ${y0} ${w} ${h}`});sv.style.cssText=`left:${x0}px;top:${y0}px;width:${w}px;height:${h}px`;
    let d=`M${f(part[0][0][0])} ${f(part[0][0][1])}`;part.forEach(q=>{d+=`C${f(q[1][0])} ${f(q[1][1])} ${f(q[2][0])} ${f(q[2][1])} ${f(q[3][0])} ${f(q[3][1])}`;});
    const plan=el("path",{class:"k-plan",d},sv),done=el("path",{class:"k-done",d},sv);
    chunkBox.appendChild(sv);
    const len=done.getTotalLength();
    done.style.strokeDasharray=len+" "+(len+10);done.style.strokeDashoffset=String(len);
    // Punkte für die Drohne, im gleichen Raster über alle Stücke
    let l=carry;
    for(;l<=len;l+=STEP){const p=done.getPointAtLength(l);my=Math.max(my,p.y);lutY.push(my);lutL.push(total+l);lutX.push(p.x);lutPY.push(p.y);}
    carry=l-len;
    chunks.push({done,start:total,len,state:-1});
    total+=len;
  }
  const end=pts[pts.length-1];lutY.push(Math.max(my,end[1]));lutL.push(total);lutX.push(end[0]);lutPY.push(end[1]);
  pad.style.left=end[0]+"px";pad.style.top=end[1]+"px";
  ready=true;
}
function lenAtY(y){
  let lo=0,hi=lutY.length-1;
  if(y<=lutY[0])return 0;if(y>=lutY[hi])return total;
  while(hi-lo>1){const m=(lo+hi)>>1;if(lutY[m]<y)lo=m;else hi=m;}
  const t=(y-lutY[lo])/((lutY[hi]-lutY[lo])||1);return lutL[lo]+t*(lutL[hi]-lutL[lo]);
}
function idx(L){let lo=0,hi=lutL.length-1;while(hi-lo>1){const m=(lo+hi)>>1;if(lutL[m]<=L)lo=m;else hi=m;}return lo;}
function pt(L){const i=idx(L),j=Math.min(lutL.length-1,i+1),t=(L-lutL[i])/((lutL[j]-lutL[i])||1);return{x:lutX[i]+(lutX[j]-lutX[i])*t,y:lutPY[i]+(lutPY[j]-lutPY[i])*t};}
function tail(L,len){
  const a=Math.max(0,L-len),i0=idx(a),i1=idx(L);let d=`M${pt(a).x.toFixed(1)} ${pt(a).y.toFixed(1)}`;
  for(let i=i0+1;i<=i1;i++)d+=`L${lutX[i].toFixed(1)} ${lutPY[i].toFixed(1)}`;
  const p=pt(L);return d+`L${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
}
function place(L){
  L=clamp(L,0,total);
  chunks.forEach(c=>{
    const st=L>=c.start+c.len?2:L<=c.start?0:1;
    if(st===1)c.done.style.strokeDashoffset=String(c.len-(L-c.start));
    else if(st!==c.state)c.done.style.strokeDashoffset=st===2?"0":String(c.len);
    c.state=st;
  });
  pComet.setAttribute("d",tail(L,150));pHalo.setAttribute("d",tail(L,110));
  const p=pt(L),q=pt(Math.min(total,L+5)),o=pt(Math.max(0,L-5));
  const ang=Math.atan2(q.y-o.y,q.x-o.x)*180/Math.PI+90;
  drone.style.transform=`translate(${p.x}px,${p.y}px) rotate(${ang.toFixed(1)}deg)`;
  const landed=L>=total-2;if(landed!==wasLanded){wasLanded=landed;pad.classList.toggle("on",landed);document.documentElement.classList.toggle("k-landed",landed);}
}
function target(){return lenAtY(scrollY+innerHeight*.58);}

/* ---------- Bildlauf ---------- */
let tick=0,last=0,tlOff=null,tlLast="";
function frame(now){
  tick=0;const dt=last?Math.min(64,now-last):16;last=now;
  if(ready){
    const t=target();
    if(still){place(total);}
    else{cur+=(t-cur)*(1-Math.exp(-dt/110));if(Math.abs(t-cur)<.5)cur=t;place(cur);if(cur!==t)req();else last=0;}
  }
  if(tl&&tlFg){
    /* Zeitstrahl: eine Messung pro Bild, Abstände der Punkte einmal gemerkt, nur Änderungen schreiben */
    const r=tl.getBoundingClientRect();
    if(!tlOff){tlOff=tlLis.map(li=>li.getBoundingClientRect().top-r.top);}
    const p=clamp((innerHeight*.72-r.top)/r.height,0,1),ds=String(still?0:+(1-p).toFixed(4));
    if(ds!==tlLast){tlLast=ds;tlFg.setAttribute("stroke-dashoffset",ds);}
    tlLis.forEach((li,k)=>{const on=still||r.top+tlOff[k]<innerHeight*.72;if(on!==li._on){li._on=on;li.classList.toggle("k-pass",on);}});
  }
  if(bandTP&&bandLen&&!still){
    const r=band.getBoundingClientRect();
    if(r.bottom>-50&&r.top<innerHeight+50){const off=-((scrollY*.35)%bandLen);bandTP.setAttribute("startOffset",off.toFixed(1));}
  }
}
function req(){if(!tick)tick=requestAnimationFrame(frame);}
addEventListener("scroll",req,{passive:true});

let rz=0;
function relayout(){tlOff=null;layoutBand();layoutTl();build();req();}
const ro=new ResizeObserver(()=>{clearTimeout(rz);rz=setTimeout(relayout,120);});
ro.observe(main);
addEventListener("load",relayout);
relayout();
// Start: Drohne hebt ab und fliegt bis zur aktuellen Stelle
if(!still&&ready){cur=0;place(0);setTimeout(req,350);}
if(still)drone.hidden=true;
})();
