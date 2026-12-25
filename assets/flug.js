/* kasseyet.ch – zweiter Flug: echter Arena-Film läuft beim Scrollen Bild für Bild (05.12.)
   Leistung (05.12., überarbeitet): Die Bilder kommen als kleine Dateien (Blobs) in den Speicher.
   Entpackt werden immer nur die Bilder rund um die aktuelle Stelle, im Hintergrund (createImageBitmap).
   So ruckelt der Film auch auf schwachen Handys nicht, und der Speicher bleibt klein. */
(()=>{
"use strict";
const AS=new URL(".",document.currentScript.src).href;
const box=document.getElementById("arenaflug");if(!box)return;
const stage=box.querySelector(".af-stage"),cv=box.querySelector(".af-cv"),ctx=cv.getContext("2d",{alpha:false}),chs=[...box.querySelectorAll(".af-ch")];
const N=120,reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
const lite=(navigator.connection&&navigator.connection.saveData)||(navigator.deviceMemory&&navigator.deviceMemory<=2);
const CH=[[1,24],[25,114],[115,120]]; // Kapitel an den echten Schnitten
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),ss=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
const BM=typeof createImageBitmap==="function";
const blobs={d:[],m:[]},imgs={d:[],m:[]},started={};
const cache=new Map(),pending=new Set();             // entpackte Bilder rund um die aktuelle Stelle
let set=null,W=0,H=0,dpr=1,cur=0,tgt=0,raf=0,prevT=0,active=-1,near=false,inView=false,lastIm=null,lastNo=1e9,lastF="",lastIm2=null,want=1,dir=1;
const AHEAD=14,BEHIND=6,KEEP=26;
const pick=()=>(stage.clientWidth<720||stage.clientHeight>stage.clientWidth*1.1)?"m":"d";
const src=(s,i)=>AS+"arena-frames/"+s+"/"+String(i).padStart(4,"0")+".webp";
function order(){const o=[],seen=new Set();for(const st of [8,4,2,1])for(let i=1;i<=N;i+=st){if(lite&&i%2===0)continue;if(!seen.has(i)){seen.add(i);o.push(i);}}return o;}

/* Laden: Reihenfolge jedes 8., 4., 2., dann jedes Bild, höchstens 6 gleichzeitig */
function load(s){if(started[s]||!near)return;started[s]=true;const q=order();let n=0;
  const next=()=>{while(n<6&&q.length){const i=q.shift();n++;
    const fin=()=>{n--;if(s===set){if(BM)warm();if(inView&&!lastIm){kick();}else if(inView&&imgs[s][i]){lastIm=null;kick();}}next();};
    const viaImg=()=>{const im=new Image();im.onload=()=>{(im.decode?im.decode():Promise.resolve()).catch(()=>{}).then(()=>{imgs[s][i]=im;fin();});};im.onerror=fin;im.src=src(s,i);};
    if(BM){fetch(src(s,i)).then(r=>r.ok?r.blob():null).then(b=>{if(b){blobs[s][i]=b;fin();}else viaImg();}).catch(viaImg);}  /* blockiert? dann klassisch als Bild */
    else viaImg();
  }};next();}

/* Entpacken im Hintergrund: zuerst die gewünschte Stelle, dann in Scrollrichtung voraus */
function warm(){if(!BM||!set)return;const s=set,list=[want];
  for(let d=1;d<=AHEAD;d++)list.push(want+d*dir);for(let d=1;d<=BEHIND;d++)list.push(want-d*dir);
  for(const i of list){const key=s+i;if(i<1||i>N||cache.has(key)||pending.has(key)||!blobs[s][i])continue;
    if(pending.size>=3)break;pending.add(key);
    createImageBitmap(blobs[s][i]).then(b=>{pending.delete(key);
      if(s!==set){b.close&&b.close();return;}cache.set(key,b);trim();
      if(inView&&Math.abs(i-want)<Math.abs(lastNo-want)){lastIm=null;kick();}warm();
    }).catch(()=>{pending.delete(key);});}}
function trim(){if(cache.size<=KEEP)return;const ks=[...cache.keys()].sort((a,b)=>Math.abs(+b.slice(1)-want)-Math.abs(+a.slice(1)-want));
  for(const k of ks){if(cache.size<=KEEP)break;const b=cache.get(k);if(b===lastIm)continue;cache.delete(k);b.close&&b.close();}}

/* nächstes vorhandenes Bild im selben Kapitel (nie über einen Schnitt hinweg) */
function frame(i,lo,hi){
  const g=k=>cache.get(set+k)||imgs[set][k];
  if(g(i))return [g(i),i];for(let d=1;d<=hi-lo;d++){if(i-d>=lo&&g(i-d))return [g(i-d),i-d];if(i+d<=hi&&g(i+d))return [g(i+d),i+d];}return [null,1e9];}
function draw(){
  if(!W)return;
  const p=cur,seg=Math.min(2,p<.2?0:p<.88?1:2),[lo,hi]=CH[seg];
  const a=seg===0?0:seg===1?.2:.88,b=seg===0?.2:seg===1?.88:1,k=clamp((p-a)/(b-a),0,1);
  const no=lo+Math.round(k*(hi-lo));if(no!==want){dir=no>want?1:-1;want=no;warm();}
  const [im,at]=frame(no,lo,hi);
  /* nur zeichnen, wenn sich das Bild wirklich ändert */
  const f=!reduce&&seg<2?ss(.86,1,k):0,im2=f>0?frame(CH[seg+1][0],CH[seg+1][0],CH[seg+1][1])[0]:null,fx=im2?f.toFixed(3):"0";
  if(im!==lastIm||!im||fx!==lastF||im2!==lastIm2){lastIm=im;lastNo=at;lastF=fx;lastIm2=im2;const mal=(im,al)=>{const iw=im.naturalWidth||im.width,ih=im.naturalHeight||im.height,s=Math.max(W/iw,H/ih),w=Math.ceil(iw*s),h=Math.ceil(ih*s);ctx.globalAlpha=al;ctx.drawImage(im,Math.floor((W-w)/2),Math.floor((H-h)/2),w,h);ctx.globalAlpha=1;};
    if(im){mal(im,1);if(im2)mal(im2,+fx);cv.classList.add("ready");}
    else{ctx.fillStyle="#071E22";ctx.fillRect(0,0,W,H);}}
  if(seg!==active){active=seg;chs.forEach((c,j)=>c.classList.toggle("on",j===seg));}
}
function tick(t){raf=0;const dt=prevT?Math.min(64,t-prevT):16.7;prevT=t;cur+=(tgt-cur)*(reduce?1:1-Math.pow(.84,dt/16.7));if(Math.abs(tgt-cur)<.0002)cur=tgt;draw();if(cur!==tgt)raf=requestAnimationFrame(tick);else prevT=0;}
function kick(){if(!raf)raf=requestAnimationFrame(tick);}
function progress(){const r=box.getBoundingClientRect(),total=r.height-stage.clientHeight;return total>0?clamp(-r.top/total,0,1):0;}
function size(){const ns=pick();if(ns!==set){set=ns;for(const b of cache.values())b.close&&b.close();cache.clear();load(set);}
  /* Handy: Zeichenfläche etwa in Bildgrösse (die Filmbilder sind 540 px breit), PC bis doppelte Dichte */
  dpr=Math.min(devicePixelRatio||1,set==="m"?1.25:2);W=cv.width=Math.round(stage.clientWidth*dpr);H=cv.height=Math.round(stage.clientHeight*dpr);
  lastIm=null;tgt=cur=progress();draw();}
new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){near=true;load(set||pick());warm();kick();}},{rootMargin:"150% 0px"}).observe(box);
new IntersectionObserver(es=>{inView=es.some(e=>e.isIntersecting);if(inView){tgt=progress();lastIm=null;kick();}}).observe(box);
new ResizeObserver(()=>size()).observe(stage);
addEventListener("scroll",()=>{if(!inView)return;tgt=progress();kick();},{passive:true});
size();
})();
