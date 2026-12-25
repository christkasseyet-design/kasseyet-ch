/* kasseyet.ch – Branchen-Drehteller (05.12.)
   Handys mit Beispiel-Websites stehen auf einem Drehteller. Beim Scrollen dreht er sich,
   hinter dem vorderen Handy steht gross der Name der Branche, daneben der passende Text. */
(()=>{
"use strict";
const T=s=>(window.KS_T&&window.KS_T[s])||s,AS=new URL(".",document.currentScript.src).href;
const sec=document.getElementById("branchen");if(!sec)return;
const wrap=sec.querySelector(".wrap"),tabsEl=sec.querySelector(".tabs"),panels=[...sec.querySelectorAll(".panel")],tabs=[...sec.querySelectorAll(".tab")];
if(!wrap||!tabsEl||panels.length<5)return;
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),ss=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
/* Branchen: Bild, Name, Kategorie (0 Handwerk & Bau, 1 Gastronomie, 2 Immobilien, 3 Praxen, 4 Industrie), Knopf, Leuchtfarbe,
   eigener Satz, Gestaltung (a dunkel mit Pill, b Titel oben, c helle Karte, d geteilt mit Farbfläche, e zentriert kursiv), Akzentfarbe.
   Jedes Handy sieht anders aus, wie echte Websites verschiedener Betriebe (05.12.). */
const P=[
 ["branche-handwerk.webp","Malerei",0,"Offerte anfragen","201,164,90","Farbe, die hält.","a","#C9A45A"],
 ["branche-schreinerei.webp","Schreinerei",0,"Offerte anfragen","216,195,160","Massarbeit aus Holz.","e","#E2C28E"],
 ["branche-gartenbau.webp","Gartenbau",0,"Beratung buchen","120,160,120","Gärten, die mit Ihnen wachsen.","d","#B5D3A0;--panel:#1E3A2B"],
 ["still-terrasse.webp","Restaurant",1,"Tisch reservieren","201,164,90","Abends auf der Terrasse.","a","#E9CF95"],
 ["branche-baeckerei.webp","Bäckerei",1,"Vorbestellen","216,175,120","Frisch aus dem Ofen.","c","#8A5A2B;--card:#F6EEE2;--op:8% 50%"],
 ["branche-attika.webp","Immobilien",2,"Besichtigung anfragen","216,195,160","Wohnen mit Weitblick.","b","#F2EBDD"],
 ["branche-coiffeur.webp","Coiffeur",3,"Termin buchen","201,164,90","Zeit für Ihren Schnitt.","e","#E3B3A8"],
 ["branche-physio.webp","Physiotherapie",3,"Termin buchen","110,170,170","Bewegung, Schritt für Schritt.","c","#2C7C77;--card:#FFFFFF"],
 ["branche-garage.webp","Garage",4,"Service buchen","150,170,180","Ihr Auto in guten Händen.","d","#E39A4C;--panel:#1A1F23"],
 ["branche-cnc.webp","Fertigung",4,"Offerte anfragen","110,170,170","Teile nach Mass, in Serie.","b","#BFD6E3"]];
const N=P.length,STEP=360/N;

/* Bühne aufbauen: die vorhandenen Reiter und Texte ziehen in die Bühne um */
sec.classList.add("dt-on");
const track=document.createElement("div");track.className="dt-track";
track.innerHTML='<div class="dt-pin"><div class="dt-word" aria-hidden="true"></div><div class="dt-glow" aria-hidden="true"></div>'+
 '<div class="dt-turn" aria-hidden="true"><div class="dt-disc"></div></div>'+
 '<div class="dt-txt"></div><p class="dt-note" aria-hidden="true">'+T('Beispielbilder und kurze Filme, mit KI erstellt · Restaurant: echte Aufnahme')+'</p></div>';
wrap.after(track);
const pin=track.querySelector(".dt-pin"),turn=track.querySelector(".dt-turn"),word=track.querySelector(".dt-word"),glow=track.querySelector(".dt-glow"),txt=track.querySelector(".dt-txt"),note=track.querySelector(".dt-note");
txt.appendChild(tabsEl);panels.forEach(p=>txt.appendChild(p));
const phones=P.map(([img,name,cat,btn,gc,head,v,ac])=>{const d=document.createElement("div");d.className="dt-ph v-"+v;d.style.cssText="--ac:"+ac;
  d.innerHTML='<div class="dt-scr"><img src="'+AS+img+'" alt="" loading="lazy" decoding="async"><div class="dt-top"><b>'+T('{n} Muster').replace('{n}',T(name))+'</b><i></i></div><div class="dt-hd"><span>'+T(name)+'</span><b>'+T(head)+'</b></div><div class="dt-btn">'+T(btn)+'</div><i class="dt-dim"></i></div>';
  turn.appendChild(d);d._dim=d.querySelector(".dt-dim");d._t="";d._z="";d._o="";return d;});

/* Lebendige Handybilder (22.12.2026): nur das vordere Handy spielt einen kurzen, stummen Film; nicht bei Datensparen oder reduzierter Bewegung */
const FILM={1:"dt-schreinerei.mp4",2:"dt-gartenbau.mp4",3:"barfussbar-handy.mp4",4:"dt-baeckerei.mp4"},sparen=!!(navigator.connection&&navigator.connection.saveData);
let ft=0;
function film(k){clearTimeout(ft);phones.forEach((ph,i)=>{const v=ph._v;if(i!==k){if(v&&!v.paused)v.pause();return;}
  if(!FILM[i]||reduce||sparen)return;
  if(v){v.play().catch(()=>{});return;}
  /* erst laden, wenn das Handy 350 ms vorne steht (schnelles Durchscrollen lädt keine Filme) */
  ft=setTimeout(()=>{if(active!==i||!near||ph._v)return;const n=document.createElement("video");n.muted=true;n.loop=true;n.playsInline=true;n.setAttribute("playsinline","");n.setAttribute("muted","");n.setAttribute("aria-hidden","true");n.tabIndex=-1;n.preload="auto";n.className="dt-v";n.src=AS+FILM[i];
  n.addEventListener("playing",()=>n.classList.add("an"),{once:true});ph.querySelector("img").after(n);ph._v=n;n.play().catch(()=>{});},350);});}
let cur=0,tgt=0,raf=0,prevT=0,active=-1,activeCat=-1,geo=null,near=false;
function measure(){
  const w=pin.clientWidth,h=pin.clientHeight,mob=w<760;
  let ph=mob?Math.min(h*.34,300):Math.min(h*.52,470),cy=mob?h*.52:h*.64;const ry=mob?h*.03:h*.055;
  /* Handy: Bildnachweis steht im Textblock (kann nie auf dem Text liegen); die Handys füllen genau den Platz
     zwischen Kopfzeile und dem längsten Text aller Branchen */
  if(mob){if(note.parentNode!==txt)txt.appendChild(note);
    let maxH=0;const was=panels.map(p=>p.hidden);panels.forEach((p,i)=>{panels.forEach((q,j)=>{q.hidden=j!==i;});maxH=Math.max(maxH,txt.offsetHeight);});panels.forEach((p,i)=>{p.hidden=was[i];});
    const hb=document.getElementById("top-bar"),top0=(hb?hb.offsetHeight:78)+14,bottom=parseFloat(getComputedStyle(txt).bottom)||38,txtTop=h-bottom-maxH;
    txt.style.minHeight=maxH+"px";
    ph=clamp((txtTop-top0-18-ry*.6)/1.132,150,Math.min(400,w*1.02));cy=top0+ph*1.012-ry;
  }else{if(note.parentNode!==pin)pin.appendChild(note);txt.style.minHeight="";}
  /* Handy quer (sehr niedrig): Handys rechts, Text links */
  const low=mob&&h<470;if(low){ph=Math.min(h*.6,300);cy=h*.9-ry;}
  geo={mob,ph,pw:ph*.49,rx:low?w*.13:mob?w*.34:Math.min(w*.21,330),ry,cx:low?w*.76:mob?w*.5:w*.69,cy};
  turn.style.setProperty("--pw",geo.pw+"px");turn.style.setProperty("--ph",geo.ph+"px");
  const disc=turn.querySelector(".dt-disc");disc.style.cssText=`left:${geo.cx-geo.rx-geo.pw*.5}px;top:${geo.cy-geo.ry*1.6}px;width:${(geo.rx+geo.pw*.5)*2}px;height:${geo.ry*3.2+geo.ph*.12}px`;
  word.style.top=(geo.mob?geo.cy-geo.ry-geo.ph*.42-geo.ph*.32:geo.cy-geo.ry-geo.ph*.42-geo.ph*.3)+"px";word.style.left=geo.mob?"0":(geo.cx-pin.clientWidth*.5)+"px";
  glow.style.left=(geo.cx)+"px";glow.style.top=(geo.cy-geo.ph*.45)+"px";
}
function select(cat){
  if(cat===activeCat)return;activeCat=cat;
  tabs.forEach((t,i)=>{const on=i===cat;t.setAttribute("aria-selected",on);t.tabIndex=on?0:-1;});
  panels.forEach((p,i)=>{p.hidden=i!==cat;});
}
function draw(){
  if(!geo)return;
  const t=cur*(N-1),i=Math.floor(t),f=t-i,rot=(i+(reduce?f:ss(.3,.7,f)))*STEP; // kurzer Halt bei jedem Handy
  const g=geo;
  phones.forEach((ph,k)=>{
    const a=(k*STEP-rot)*Math.PI/180,c=Math.cos(a),s=Math.sin(a),d=(c+1)/2; // d: 1 vorne, 0 hinten
    const sc=(.42+.5*d*d)*(1+.1*ss(.92,1,d)),x=g.cx+s*g.rx,y=g.cy+c*g.ry;
    /* nur schreiben, was sich ändert; die Abdunklung ist eine eigene Ebene (kein Neuzeichnen des Handys) */
    const tr=`translate(${(x-g.pw*sc/2).toFixed(1)}px,${(y-g.ph*sc).toFixed(1)}px) scale(${sc.toFixed(3)})`,z=String(Math.round(d*100)),o=(.8*(1-d)).toFixed(2);
    if(tr!==ph._t){ph._t=tr;ph.style.transform=tr;}
    if(z!==ph._z){ph._z=z;ph.style.zIndex=z;}
    if(o!==ph._o){ph._o=o;ph._dim.style.opacity=o;}
  });
  const front=((Math.round(rot/STEP)%N)+N)%N;
  if(front!==active){active=front;const p=P[front];
    word.textContent=T(p[1]);word.classList.remove("in");void word.offsetWidth;word.classList.add("in");
    glow.style.setProperty("--gc",p[4]);select(p[2]);if(near)film(front);}
}
function tick(tm){raf=0;const dt=prevT?Math.min(64,tm-prevT):16.7;prevT=tm;cur+=(tgt-cur)*(reduce?1:1-Math.pow(.82,dt/16.7));if(Math.abs(tgt-cur)<.0002)cur=tgt;draw();if(cur!==tgt)raf=requestAnimationFrame(tick);else prevT=0;}
function kick(){if(!raf)raf=requestAnimationFrame(tick);}
function progress(){const r=track.getBoundingClientRect(),total=r.height-pin.clientHeight;return total>0?clamp(-r.top/total,0,1):0;}
/* Klick auf einen Reiter: zum ersten Handy dieser Branche scrollen */
tabs.forEach((tb,ci)=>tb.addEventListener("click",()=>{const k=P.findIndex(p=>p[2]===ci);const r=track.getBoundingClientRect(),total=r.height-pin.clientHeight;
  const y=scrollY+r.top+total*(k/(N-1))+2;scrollTo({top:y,behavior:reduce?"auto":"smooth"});}));
/* nur rechnen, solange der Drehteller in der Nähe ist */
new IntersectionObserver(es=>{near=es.some(e=>e.isIntersecting);if(near){tgt=progress();kick();film(active);}else film(-1);},{rootMargin:"20% 0px"}).observe(track);
new ResizeObserver(()=>{measure();tgt=cur=progress();draw();}).observe(pin);
addEventListener("scroll",()=>{if(!near)return;tgt=progress();kick();},{passive:true});
measure();tgt=cur=progress();draw();
})();
