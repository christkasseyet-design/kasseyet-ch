/* Webdesign Winterthur: Einstieg «Punkte, Luftbild, Website, Anfrage» (05.12.)
   Läuft einmal etwa 3 Sekunden, sobald die Bühne sichtbar ist. Schwache Geräte, «Bewegung reduzieren»,
   Datensparen oder kein WebGL: sofort das ruhige Schlussbild. Alle Texte der Seite sind normales HTML. */
(()=>{
"use strict";
const T=s=>(window.KS_T&&window.KS_T[s])||s;
const vis=document.querySelector(".wp-vis"),stage=vis&&vis.querySelector(".wp-stage");if(!stage)return;
const cv=stage.querySelector(".wp-gl"),photo=stage.querySelector(".wp-photo"),again=vis.querySelector(".wp-again");
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
const weak=(navigator.connection&&navigator.connection.saveData)||(navigator.deviceMemory&&navigator.deviceMemory<=2);
const ss=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
let timers=[];const later=(f,ms)=>timers.push(setTimeout(f,ms));
function phase(n){stage.classList.remove("s1","s2","s3","s4");if(n)stage.classList.add("s"+n);vis.dataset.step=n||0;}
function finish(){timers.forEach(clearTimeout);timers=[];phase(4);vis.classList.add("done");}
/* Schlussbild ohne Animation */
function still(){vis.classList.add("static");finish();}

let gl=null;
if(!reduce&&!weak){try{gl=cv.getContext("webgl",{antialias:false,alpha:true,premultipliedAlpha:false});}catch(e){gl=null;}}
if(!gl){still();return;}

const VS=`attribute vec2 aT;attribute vec2 aR;attribute vec3 aC;attribute float aS;
uniform float uP,uSize,uTime;varying vec3 vC;varying float vK;
void main(){float row=.5-aT.y*.5;
 float k=clamp(uP*1.65-row*.45-aS*.2,0.,1.);k=k*k*(3.-2.*k);
 vec2 wob=aR+.02*vec2(sin(uTime*1.3+aS*30.),cos(uTime*1.1+aS*21.));
 vec2 p=mix(wob,aT,k);
 gl_Position=vec4(p,0.,1.);
 gl_PointSize=uSize*(1.+.9*(1.-k)*aS);
 vC=aC;vK=k;}`;
const FS=`precision mediump float;varying vec3 vC;varying float vK;
void main(){vec2 d=gl_PointCoord-.5;if(dot(d,d)>.25)discard;
 vec3 gold=vec3(.886,.788,.561);gl_FragColor=vec4(mix(gold,vC,vK),.55+.45*vK);}`;
function sh(t,s){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw 0;return o;}
let pr;try{pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);gl.useProgram(pr);}catch(e){still();return;}
const U={P:gl.getUniformLocation(pr,"uP"),Size:gl.getUniformLocation(pr,"uSize"),Time:gl.getUniformLocation(pr,"uTime")};
let N=0,cols=0,W=0,H=0,raf=0,started=false;

function build(){
  const r={width:stage.offsetWidth,height:stage.offsetHeight};if(!r.width)return false; /* Layoutgrösse, nicht die schräg gedrehte */
  const dpr=Math.min(devicePixelRatio||1,1.5);W=cv.width=Math.round(r.width*dpr);H=cv.height=Math.round(r.height*dpr);gl.viewport(0,0,W,H);
  cols=r.width<420?110:r.width<620?130:160;const rows=Math.round(cols*r.height/r.width);
  /* Bild wie «object-fit: cover» auf das Punkteraster legen, damit Punkte und Foto genau übereinander liegen */
  const c=document.createElement("canvas");c.width=cols;c.height=rows;const x=c.getContext("2d");
  const iw=photo.naturalWidth,ih=photo.naturalHeight,s=Math.max(cols/iw,rows/ih);x.drawImage(photo,(cols-iw*s)/2,(rows-ih*s)/2,iw*s,ih*s);
  const px=x.getImageData(0,0,cols,rows).data;N=cols*rows;
  const T=new Float32Array(N*2),R=new Float32Array(N*2),C=new Float32Array(N*3),S=new Float32Array(N);
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const n=j*cols+i,q=n*4;
    T[n*2]=((i+.5)/cols)*2-1;T[n*2+1]=1-((j+.5)/rows)*2;
    const a=Math.random()*Math.PI*2,rad=Math.sqrt(Math.random())*1.25;R[n*2]=Math.cos(a)*rad*1.15;R[n*2+1]=Math.sin(a)*rad*.9-.15;
    C[n*3]=px[q]/255;C[n*3+1]=px[q+1]/255;C[n*3+2]=px[q+2]/255;S[n]=Math.random();}
  [["aT",T,2],["aR",R,2],["aC",C,3],["aS",S,1]].forEach(([nm,arr,sz])=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,arr,gl.STATIC_DRAW);const l=gl.getAttribLocation(pr,nm);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,sz,gl.FLOAT,false,0,0);});
  gl.uniform1f(U.Size,(W/cols)*1.35);
  const st=vis.querySelector(".wp-steps li");if(st)st.textContent=N.toLocaleString("de-CH")+T(" Punkte");
  gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.clearColor(0,0,0,0);
  return true;
}
function play(){
  timers.forEach(clearTimeout);timers=[];cancelAnimationFrame(raf);vis.classList.remove("done");phase(1);
  const t0=performance.now(),DUR=1300;let ema=0,fr=0,prev=t0;
  const tick=now=>{const e=now-t0,dt=now-prev;prev=now;
    /* zu langsam? dann direkt zum Foto (ruhig statt ruckelig) */
    ema=ema?ema*.85+dt*.15:dt;if(++fr>8&&ema>42){phase(2);later(()=>phase(3),350);later(finish,900);return;}
    gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform1f(U.P,ss(0,1,e/DUR));gl.uniform1f(U.Time,e/1000);gl.drawArrays(gl.POINTS,0,N);
    if(e<DUR+250)raf=requestAnimationFrame(tick);};
  raf=requestAnimationFrame(tick);
  later(()=>phase(2),DUR-100);      /* Foto blendet über die fertigen Punkte */
  later(()=>phase(3),DUR+550);      /* daraus wird die Website */
  later(()=>{phase(4);vis.classList.add("done");},DUR+1500); /* neue Anfrage */
}
function start(){if(started)return;started=true;
  const go=()=>{try{if(!build()){still();return;}}catch(e){still();return;}play();};
  if(photo.complete&&photo.naturalWidth)go();else{photo.addEventListener("load",go,{once:true});photo.addEventListener("error",still,{once:true});}}
new IntersectionObserver((es,io)=>{if(es.some(e=>e.isIntersecting)){io.disconnect();start();}},{threshold:.35}).observe(stage);
if(again)again.addEventListener("click",()=>{if(!N){still();return;}play();});
/* nach dem Ablauf: Bühne folgt leicht der Maus (nur mit Maus, nicht bei «Bewegung reduzieren») */
if(matchMedia("(pointer:fine)").matches){let pr=0;
  vis.addEventListener("pointermove",e=>{if(!vis.classList.contains("done")||pr)return;pr=requestAnimationFrame(()=>{pr=0;const r=stage.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    vis.classList.add("tilt");stage.style.setProperty("--py",(x*7).toFixed(2)+"deg");stage.style.setProperty("--px",(-y*6).toFixed(2)+"deg");});});
  vis.addEventListener("pointerleave",()=>{stage.style.setProperty("--py","0deg");stage.style.setProperty("--px","0deg");});}
cv.addEventListener("webglcontextlost",e=>{e.preventDefault();still();});
})();
