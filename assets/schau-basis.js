/* Korall (22.12.2026): Marke im Menü (wo bin ich?) und Lichtband unter den Scroll-Filmen (wie weit ist der Flug?) */
(function(){
"use strict";
var d=document,F=[["arenaflug",".af-stage"],["vf-flug",".vf-stage"]].map(function(z){
  var b=d.getElementById(z[0]),s=b&&b.querySelector(z[1]);if(!s)return null;
  var f=d.createElement("i");f.className="film-f";f.setAttribute("aria-hidden","true");s.appendChild(f);return [b,s,f,-1];}).filter(Boolean),fw=0;
function film(){fw=0;F.forEach(function(z){var r=z[0].getBoundingClientRect(),g=r.height-z[1].clientHeight,p=g>0?Math.max(0,Math.min(1,-r.top/g)):0;if(p!==z[3]){z[3]=p;z[2].style.transform="scaleX("+p.toFixed(4)+")";z[2].style.opacity=p>.995?0:1; /* am Ziel verschwindet das Band */}});}
if(F.length){fw=requestAnimationFrame(film);addEventListener("scroll",function(){if(!fw)fw=requestAnimationFrame(film)},{passive:true});addEventListener("resize",film);}
var menu=d.getElementById("menu"),bar=d.getElementById("top-bar");if(!menu||!bar)return;
var L=[].filter.call(menu.children,function(a){return a.tagName==="A"&&a.hash&&!a.classList.contains("btn")});
var fest=bar.getAttribute("data-hier"),S=L.map(function(a){return fest?null:d.getElementById(a.hash.slice(1))}),mk=d.createElement("i"),jetzt=-2,w=0;
mk.className="mk";mk.setAttribute("aria-hidden","true");menu.appendChild(mk);
function setze(i,neu){
  if(i===jetzt&&!neu)return;
  L.forEach(function(a,k){if(k===i)a.setAttribute("aria-current",fest?"true":"location");else a.removeAttribute("aria-current");});
  if(i>=0){var a=L[i],x=a.offsetLeft+(a.offsetWidth-22)/2;if(jetzt<0||neu){mk.style.transition="none";mk.style.transform="translateX("+x+"px)";mk.offsetWidth;mk.style.transition="";}else mk.style.transform="translateX("+x+"px)";}
  mk.classList.toggle("da",i>=0);jetzt=i;
}
function pruefe(neu){
  w=0;if(fest){setze(L.findIndex(function(a){return a.hash==="#"+fest}),neu===true);return;}
  var m=innerHeight*.42,i=S.findIndex(function(s){if(!s)return false;var r=s.getBoundingClientRect();return r.top<=m&&r.bottom>m;});
  setze(i,neu===true);
}
w=requestAnimationFrame(function(){pruefe(true)}); /* erst messen, wenn alles eingefügt ist */
if(!fest)addEventListener("scroll",function(){if(!w)w=requestAnimationFrame(pruefe)},{passive:true});
addEventListener("resize",function(){pruefe(true)});
if(d.fonts&&d.fonts.ready)d.fonts.ready.then(function(){pruefe(true)});
})();

/* 22.12.2026 abends: Korallring am Pausenknopf, Preis-Kleingedrucktes zum Aufklappen */
(function(){
"use strict";
var d=document,T=function(s){return (window.KS_T&&window.KS_T[s])||s};
var hv=d.getElementById("heroVideo"),vc=d.getElementById("vctl");
if(hv&&vc&&!matchMedia("(max-width:700px)").matches){ /* am Handy ohne Ring: ruhiger und spart Rechenzeit */
  var NS="http://www.w3.org/2000/svg",sv=d.createElementNS(NS,"svg"),ci=d.createElementNS(NS,"circle"),U=2*Math.PI*25,rf=0;
  sv.setAttribute("viewBox","0 0 54 54");sv.setAttribute("class","vr");sv.setAttribute("aria-hidden","true");
  ci.setAttribute("cx","27");ci.setAttribute("cy","27");ci.setAttribute("r","25");ci.style.strokeDasharray=U;ci.style.strokeDashoffset=U;
  sv.appendChild(ci);vc.appendChild(sv);
  /* Ring rückt 10 Mal pro Sekunde in 2-Pixel-Schritten vor (keine Dauerschleife pro Bild: schont schwache Handys) */
  var alt=-9,iv=0,mal=function(){if(d.hidden)return;var t=hv.duration?hv.currentTime/hv.duration:0,o=Math.round(U*(1-t)/2)*2;if(o!==alt){alt=o;ci.style.strokeDashoffset=o;}};
  var an=function(){if(!iv)iv=setInterval(mal,100)},aus=function(){clearInterval(iv);iv=0;mal()};
  hv.addEventListener("playing",an);hv.addEventListener("pause",aus);hv.addEventListener("ended",aus);hv.addEventListener("seeked",mal);if(!hv.paused)an();
}
var pf=d.querySelector("#preise .preis-fuss");
if(pf){var de=d.createElement("details"),su=d.createElement("summary");de.className="pf-d";su.textContent=T("Zahlung, Betreuung und Rabatte im Detail");
  pf.parentNode.insertBefore(de,pf);de.appendChild(su);de.appendChild(pf);
  if(location.hash==="#konditionen-kurz")de.open=true;}
})();
