/* Unterseite Drohnenaufnahmen: Vom Flug zur Website (05.12.) */
{
const T=s=>(window.KS_T&&window.KS_T[s])||s,AS=new URL(".",document.currentScript.src).href;
const N=120,D=document,stage=D.getElementById('vf-stage'),film=D.getElementById('vf-flug'),cv=D.getElementById('vf-cv'),ctx=cv.getContext('2d');
const dev=D.getElementById('vf-dev'),scr=dev.querySelector('.vf-scr'),lys=[...dev.querySelectorAll('.vf-ly')],mks=lys.map(l=>l.querySelector('.vf-mk'));
const ex=D.getElementById('vf-ex'),exs=D.getElementById('vf-exs'),labs=[...ex.querySelectorAll('.vf-lab')],chs=[...D.querySelectorAll('.vf-ch')],osd=D.getElementById('vf-osd');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const lite=(navigator.connection&&navigator.connection.saveData)||(navigator.deviceMemory&&navigator.deviceMemory<=2);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;
const ss=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
/* Zeitplan über den Scrollweg */
const P={a0:0,a1:.27,b1:.5,land:.6,build:.68,ex0:.7,ex1:.84,back:.92,end:1};
const NS='http://www.w3.org/2000/svg';
const lines=labs.map(()=>{const l=D.createElementNS(NS,'line'),c=D.createElementNS(NS,'circle');c.setAttribute('r','3');exs.append(l,c);return [l,c];});

let set=null,W=0,H=0,dpr=1,cur=0,tgt=0,raf=0,prevT=0,mob=false,scrRect=null,inView=true;
const imgs={d:[],m:[]},ok={d:[],m:[]},blobs={d:[],m:[]},got={d:0,m:0},want={d:0,m:0},started={};
const BM=typeof createImageBitmap==='function',cache=new Map(),pending=new Set();let wantF=1,dirF=1,lastKey='';
const pick=()=>(stage.clientWidth<720||stage.clientHeight>stage.clientWidth*1.1)?'m':'d';
const src=(s,i)=>AS+'flug-frames/'+s+'/'+String(i).padStart(4,'0')+'.webp';
/* nur jedes zweite Bild (ungerade Nummern), das gerade Nachbarbild zeigt dasselbe */
const fileOf=i=>i%2?i:i-1;
function order(){const o=[],seen=new Set();for(const st of [8,4,2])for(let i=1;i<=N;i+=st){if(lite&&(i%4)!==1)continue;if(!seen.has(i)){seen.add(i);o.push(i);}}o.unshift(N-1);return [...new Set(o)];}
/* Leistung (05.12.): Bilder als kleine Dateien laden, entpackt werden nur die Bilder rund um die aktuelle Stelle, im Hintergrund */
function load(s){if(started[s])return;started[s]=true;const q=order();want[s]=q.length;let n=0;
  const next=()=>{while(n<6&&q.length){const i=q.shift();n++;
    const fin=()=>{n--;got[s]++;if(s===set){if(BM)warm();if(inView){lastKey='';kick();}}next();};
    const viaImg=()=>{const im=new Image();im.onload=()=>{(im.decode?im.decode():Promise.resolve()).catch(()=>{}).then(()=>{imgs[s][i]=im;ok[s][i]=1;fin();});};im.onerror=fin;im.src=src(s,i);};
    if(BM){fetch(src(s,i)).then(r=>r.ok?r.blob():null).then(b=>{if(b){blobs[s][i]=b;ok[s][i]=1;fin();}else viaImg();}).catch(viaImg);}  /* blockiert? dann klassisch als Bild */
    else viaImg();}};
  next();}
function warm(){if(!BM||!set)return;const s=set,list=[wantF,N-1];for(let d=1;d<=8;d++)list.push(wantF+2*d*dirF);for(let d=1;d<=3;d++)list.push(wantF-2*d*dirF);
  for(const f of list){const key=s+f;if(f<1||f>N||cache.has(key)||pending.has(key)||!blobs[s][f])continue;if(pending.size>=3)break;pending.add(key);
    createImageBitmap(blobs[s][f]).then(b=>{pending.delete(key);if(s!==set){b.close&&b.close();return;}cache.set(key,b);
      if(cache.size>16){const ks=[...cache.keys()].filter(k=>+k.slice(1)!==N-1).sort((a,c)=>Math.abs(+c.slice(1)-wantF)-Math.abs(+a.slice(1)-wantF));while(cache.size>16&&ks.length){const k=ks.shift();if(k===lastKey)continue;const o=cache.get(k);cache.delete(k);o.close&&o.close();}}
      if(inView){lastKey='';kick();}warm();}).catch(()=>{pending.delete(key);});}}
function getF(f){return cache.get(set+f)||imgs[set][f];}
function frame(i,lo,hi){const f0=fileOf(i);if(f0!==wantF){dirF=f0>wantF?1:-1;wantF=f0;warm();}
  const L=fileOf(lo)<lo?fileOf(lo)+2:fileOf(lo),H2=fileOf(hi);
  if(getF(f0)&&f0>=L)return [getF(f0),f0];for(let d=2;d<=hi-lo+1;d+=2){if(f0-d>=L&&getF(f0-d))return [getF(f0-d),f0-d];if(f0+d<=H2&&getF(f0+d))return [getF(f0+d),f0+d];}return [null,0];}
function coverIn(im,x,y,w,h,fx){const nw=im.naturalWidth||im.width,nh=im.naturalHeight||im.height,s=Math.max(w/nw,h/nh),iw=Math.ceil(nw*s),ih=Math.ceil(nh*s);return{x:Math.floor(x+(w-iw)*fx),y:Math.floor(y+(h-ih)/2),w:iw,h:ih};}
function rr(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();}
function paintFull(i,lo,hi){const [im,f]=frame(i,lo,hi);const key='f'+f;if(key===lastKey&&im)return;lastKey=im?key:'';if(!im){ctx.fillStyle='#071E22';ctx.fillRect(0,0,W,H);return;}const r=coverIn(im,0,0,W,H,.5);ctx.drawImage(im,r.x,r.y,r.w,r.h);}
function paintLanding(k){const key='l'+k.toFixed(4);if(key===lastKey)return;lastKey=key;ctx.fillStyle='#071E22';ctx.fillRect(0,0,W,H);const [im]=frame(N,1,N);if(!im||!scrRect)return;
  const e=ease(k),x=lerp(0,scrRect.x*dpr,e),y=lerp(0,scrRect.y*dpr,e),w=lerp(W,scrRect.w*dpr,e),h=lerp(H,scrRect.h*dpr,e),rad=lerp(0,scrRect.r*dpr,e);
  ctx.save();rr(x,y,w,h,rad);ctx.clip();const r=coverIn(im,x,y,w,h,.5);ctx.drawImage(im,r.x,r.y,r.w,r.h);ctx.restore();}
let chNow=-1;function chapter(n){if(n===chNow)return;chNow=n;chs.forEach((c,j)=>c.classList.toggle('on',j===n));}
/* nur schreiben, was sich ändert */
const memo=new WeakMap();function put(el,k,v){let m=memo.get(el);if(!m){m={};memo.set(el,m);}if(m[k]===v)return;m[k]=v;if(k[0]==='-')el.style.setProperty(k,v);else el.style[k]=v;}
function measure(){dev.style.transform='none';const mm=memo.get(dev);if(mm)delete mm.transform;const r=scr.getBoundingClientRect(),s=stage.getBoundingClientRect();scrRect={x:r.left-s.left,y:r.top-s.top,w:r.width,h:r.height,r:parseFloat(getComputedStyle(lys[0]).borderTopLeftRadius)||30};}
function draw(){
  if(!W)return;const p=cur;let blink=0;
  /* Film */
  if(p<P.b1){
    if(p<P.a1){const k=p/P.a1;paintFull(1+Math.round(k*59),1,60);chapter(0);blink=ss(.9,1,k);}
    else{const k=(p-P.a1)/(P.b1-P.a1);paintFull(61+Math.round(k*59),61,120);chapter(1);blink=1-ss(0,.1,k);}
    put(dev,'opacity','0');
  }else if(p<P.land){const k=(p-P.b1)/(P.land-P.b1);paintLanding(k);chapter(2);put(dev,'opacity',k>.98?'1':'0');}
  else{if(lastKey!=='x'){lastKey='x';ctx.fillStyle='#071E22';ctx.fillRect(0,0,W,H);}put(dev,'opacity','1');}
  put(stage,'--blink',reduce?'0':blink.toFixed(3));
  put(stage,'--word',ss(P.b1+.04,P.land+.02,p).toFixed(3));
  /* Website baut sich auf */
  const b=ss(P.land,P.build,p);
  lys.forEach((l,i)=>{if(i===0)return;const t=ss((i-1)/4,(i-1)/4+.45,b);put(l,'opacity',t.toFixed(3));l._b=t;});
  /* Auffächern und zurück */
  const eOut=ease(ss(P.ex0,P.ex0+.07,p)),eIn=ease(ss(P.ex1,P.back,p)),e=eOut*(1-eIn);
  put(dev,'--e',e.toFixed(3));
  const gap=(mob?.1:.125)*dev.clientHeight;
  put(dev,'transform',e>0?`translate(${(mob?-12:-6)*e}%,${(mob?20:20)*e}%) rotateX(${52*e}deg) rotateZ(${-32*e}deg) scale(${1-(mob?.22:.1)*e})`:'none');
  lys.forEach((l,i)=>{const y=(i===0?0:(1-(l._b||0))*18);put(l,'transform',`translateZ(${(i*gap*e).toFixed(1)}px) translateY(${y.toFixed(1)}px)`);});
  if(p>=P.land&&p<P.ex0)chapter(2);else if(p>=P.ex0&&p<P.ex1+.03)chapter(3);else if(p>=P.ex1+.03)chapter(4);
  /* Beschriftungen mit Linien */
  const la=ss(P.ex0+.05,P.ex0+.1,p)*(1-ss(P.ex1-.01,P.ex1+.04,p));
  put(ex,'opacity',mob?'0':la.toFixed(3));
  if(la>0&&!mob){const s=stage.getBoundingClientRect(),sw=stage.clientWidth;
    const pts=mks.map(m=>{const r=m.getBoundingClientRect();return [r.left-s.left,r.top-s.top];});
    const right=Math.max(...lys.map(l=>l.getBoundingClientRect().right-s.left));
    const col=mob?sw-120:Math.min(sw-240,right+36);
    const ys=pts.map(q=>q[1]),idx=ys.map((y,i)=>i).sort((a,b)=>ys[a]-ys[b]),gapY=mob?40:60,ly=ys.slice();
    for(let k=1;k<idx.length;k++){const a=idx[k-1],b=idx[k];if(ly[b]-ly[a]<gapY)ly[b]=ly[a]+gapY;}
    pts.forEach(([mx,my],i)=>{const lb=labs[i],o=ss(i*.12,i*.12+.3,la).toFixed(3);lb.style.opacity=o;lb.style.transform=`translate(${col+8}px,${ly[i]}px) translateY(-50%)`;
      const [ln,c]=lines[i];ln.setAttribute('x1',mx);ln.setAttribute('y1',my);ln.setAttribute('x2',col);ln.setAttribute('y2',ly[i]);ln.style.opacity=o;c.setAttribute('cx',mx);c.setAttribute('cy',my);c.style.opacity=o;});}
  /* Benachrichtigung */
  put(dev,'--nt',ss(P.back+.01,P.back+.05,p).toFixed(3));
  const done=got[set]>=(want[set]||1);
  const ot=!done?T('Film lädt ')+Math.round(100*got[set]/(want[set]||1))+' %':T(p<P.b1?'Echte Aufnahme: Barfussbar Zürich, geflogen von Nebo Bürgin':'Luftbild: echte Aufnahme · Website: Beispiel');if(ot!==osd.textContent)osd.textContent=ot;
  if(ok[set][1]||ok[set][N])cv.classList.add('ready');
}
function tick(t){raf=0;const dt=prevT?Math.min(64,t-prevT):16.7;prevT=t;cur+=(tgt-cur)*(reduce?1:1-Math.pow(.84,dt/16.7));if(Math.abs(tgt-cur)<.00015)cur=tgt;draw();if(cur!==tgt)raf=requestAnimationFrame(tick);else prevT=0;}
function kick(){if(!raf)raf=requestAnimationFrame(tick);}
function progress(){const r=film.getBoundingClientRect(),total=r.height-stage.clientHeight;return total>0?clamp(-r.top/total,0,1):0;}
/* Handy und niedrige Fenster: das Handy-Modell bekommt genau den Platz zwischen Kopfzeile und dem höchsten Kapiteltext.
   So liegt nie Text auf dem Modell und das Modell nie unter der Kopfzeile. */
function fitDev(){const box=stage.querySelector('.vf-chs');const hb=D.getElementById('top-bar');
  if(!box){return;}
  const sh=stage.clientHeight,sw=stage.clientWidth,side=sw>=900&&!mob;
  if(side){dev.style.removeProperty('--ph');dev.style.removeProperty('top');dev.style.removeProperty('left');
    /* PC: nur die Höhe begrenzen (Kopfzeile oben, Bildnachweis unten) */
    const top0=(hb?hb.offsetHeight:78)+18,av=sh-top0-56,ph=Math.max(140,Math.min(av,660,sh*.74));dev.style.setProperty('--ph',ph+'px');dev.style.top=(top0+av/2)+'px';
    /* Kapiteltext endet immer vor dem Handy (schmale PC-Fenster) */
    box.style.maxWidth=Math.max(260,Math.round(sw*.64-ph*.485/2-32-box.offsetLeft))+'px';return;}
  box.style.removeProperty('max-width');
  const top0=(hb?hb.offsetHeight:78)+14,bot=sh-box.offsetTop-box.offsetHeight;
  const room=()=>{let mx=0;chs.slice(2).forEach(c=>{mx=Math.max(mx,c.offsetHeight);});return sh-bot-mx-top0-18;};
  stage.classList.remove('vf-side','vf-tight');let av=room();
  if(av<170&&sw<sh){stage.classList.add('vf-tight');av=room();}          /* kleines Handy: Kapitel kürzer, mehr Platz fürs Modell */
  if(av<120){/* Handy quer: Modell rechts neben den Text, höchstens ein Drittel der Breite */
    stage.classList.add('vf-side');const ph=Math.max(110,Math.min(sh-top0-20,sw*.3/.485));dev.style.setProperty('--ph',ph+'px');dev.style.top=(top0+(sh-top0-20)/2)+'px';dev.style.left='70%';}
  else{const ph=Math.min(av,500);dev.style.setProperty('--ph',ph+'px');dev.style.top=(top0+ph/2+(av-ph)/2)+'px';dev.style.left='50%';}
}
function size(){const ns=pick();if(ns!==set){set=ns;for(const b of cache.values())b.close&&b.close();cache.clear();load(set);}mob=ns==='m'||stage.clientWidth<720;dpr=Math.min(devicePixelRatio||1,set==='m'?1.25:2);lastKey='';W=cv.width=Math.round(stage.clientWidth*dpr);H=cv.height=Math.round(stage.clientHeight*dpr);fitDev();measure();tgt=cur=progress();draw();}
new ResizeObserver(()=>size()).observe(stage);
/* Höhe des Bildnachweises für den Abstand der Kapitel */
new ResizeObserver(()=>stage.style.setProperty('--osdH',osd.offsetHeight+'px')).observe(osd);
new IntersectionObserver(es=>{inView=es.some(e=>e.isIntersecting);if(inView){tgt=progress();lastKey='';kick();}}).observe(film);
addEventListener('scroll',()=>{if(!inView)return;tgt=progress();kick();},{passive:true});
load(pick());size();
}
