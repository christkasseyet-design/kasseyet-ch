/* Korall (22.12.2026): Marke im Menü (wo bin ich?) und Lichtband unter den Scroll-Filmen (wie weit ist der Flug?) */
(function(){
"use strict";
var d=document,F=[["arenaflug",".af-stage"],["vf-flug",".vf-stage"]].map(function(z){
  var b=d.getElementById(z[0]),s=b&&b.querySelector(z[1]);if(!s)return null;
  var f=d.createElement("i");f.className="film-f";f.setAttribute("aria-hidden","true");s.appendChild(f);return [b,s,f,-1];}).filter(Boolean),fw=0;
function film(){fw=0;F.forEach(function(z){var r=z[0].getBoundingClientRect(),g=r.height-z[1].clientHeight,p=g>0?Math.max(0,Math.min(1,-r.top/g)):0;if(p!==z[3]){z[3]=p;z[2].style.transform="scaleX("+p.toFixed(4)+")";}});}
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
  if(i<0){var ek=d.getElementById("entwuerfe"),er=ek&&ek.getBoundingClientRect();if(er&&er.top<=m&&er.bottom>m)i=L.findIndex(function(a){return a.hash==="#leistungen"});} /* Entwürfe gehören im Menü zu den Leistungen */
  setze(i,neu===true);
}
w=requestAnimationFrame(function(){pruefe(true)}); /* erst messen, wenn alles eingefügt ist */
if(!fest)addEventListener("scroll",function(){if(!w)w=requestAnimationFrame(pruefe)},{passive:true});
addEventListener("resize",function(){pruefe(true)});
if(d.fonts&&d.fonts.ready)d.fonts.ready.then(function(){pruefe(true)});
})();

/* 22.12.2026 abends: Korallring am Pausenknopf, Startangebot im Einstieg, Preis-Kleingedrucktes zum Aufklappen */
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
var hm=d.querySelector(".hero .hero-meta");
if(hm&&window.PROMO&&window.PROMO.on&&!hm.querySelector(".promo-pill")){
  var a=d.createElement("a");a.className="promo-pill";a.href="#preise";a.setAttribute("data-promo","");
  a.innerHTML="<b></b><span></span><span class=\"arrow\" aria-hidden=\"true\">→</span>";
  a.firstChild.textContent=T("Startangebot");
  var sp=a.children[1],e=d.createElement("span");e.setAttribute("data-promo-end","");e.textContent=window.PROMO.label||"";
  sp.textContent=T("20 % auf Website-Pakete bis ");sp.appendChild(e);
  /* grosser Bildschirm: oben rechts neben dem Pausenknopf (schon im ersten Blick), sonst unter den Knöpfen */
  var mq=matchMedia("(min-width:1180px)"),hero=hm.closest(".hero"),ort=function(){(mq.matches?hero:hm).appendChild(a)};
  ort();if(mq.addEventListener)mq.addEventListener("change",ort);
}
var pf=d.querySelector("#preise .preis-fuss");
if(pf){var de=d.createElement("details"),su=d.createElement("summary");de.className="pf-d";su.textContent=T("Zahlung, Betreuung und Rabatte im Detail");
  pf.parentNode.insertBefore(de,pf);de.appendChild(su);de.appendChild(pf);
  if(location.hash==="#konditionen-kurz")de.open=true;}
})();

/* 22.12.2026, 16 Uhr: Baukasten am Handy in zwei Schritten (Betrieb, dann Ziele mit Ergebnis); Kennzahlen zählen hoch */
(function(){
"use strict";
var d=document,T=function(s){return (window.KS_T&&window.KS_T[s])||s};
var ask=d.querySelector(".bk-ask"),grid=d.querySelector(".bk-grid"),goals=ask&&ask.querySelector(".bk-goals"),chips=ask&&ask.querySelector(".bk-chips"),name=d.getElementById("bk-firma");
if(ask&&grid&&goals&&chips&&name){
  var st=d.createElement("ol");st.className="bk-st";st.setAttribute("aria-label",T("Schritte"));
  st.innerHTML="<li><button type=\"button\"><i aria-hidden=\"true\">1</i><span></span></button></li><li><button type=\"button\"><i aria-hidden=\"true\">2</i><span></span></button></li>";
  var sb=[st.children[0].firstChild,st.children[1].firstChild];
  sb[0].lastChild.textContent=T("Ihr Betrieb");sb[1].lastChild.textContent=T("Ihre Ziele");
  name.closest("label").before(st);
  var adr=d.createElement("button");adr.type="button";adr.className="bk-adr";adr.textContent=T("Adresse für das Luftbild hinzufügen");
  chips.before(adr);adr.addEventListener("click",function(){ask.classList.add("adr");var a=d.getElementById("bk-adresse");if(a)a.focus();});
  var nav=d.createElement("div");nav.className="bk-nav";
  var back=d.createElement("button");back.type="button";back.className="bk-back";back.textContent=T("Zurück");
  var next=d.createElement("button");next.type="button";next.className="btn btn-gold bk-next";next.innerHTML="<span></span> <span class=\"arrow\" aria-hidden=\"true\">→</span>";next.firstChild.textContent=T("Weiter zu den Zielen");
  nav.appendChild(back);nav.appendChild(next);ask.appendChild(nav);
  var mq=matchMedia("(max-width:700px)");
  var setze=function(n,geh){ask.setAttribute("data-s",n);grid.setAttribute("data-s",n);
    sb.forEach(function(b,k){if(k+1===n)b.setAttribute("aria-current","step");else b.removeAttribute("aria-current");});
    if(geh&&mq.matches){var y=st.getBoundingClientRect().top+scrollY-96;scrollTo({top:y,behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"});}};
  next.addEventListener("click",function(){setze(2,true)});back.addEventListener("click",function(){setze(1,true)});
  sb.forEach(function(b,k){b.addEventListener("click",function(){setze(k+1,false)});});
  if(d.getElementById("bk-adresse")&&d.getElementById("bk-adresse").value)ask.classList.add("adr");
  setze(1,false);
}
/* Kennzahlen zählen einmal hoch, wenn sie ins Bild kommen */
var nums=d.querySelectorAll(".statement .st-nums b");
if(nums.length&&"IntersectionObserver" in window&&!matchMedia("(prefers-reduced-motion:reduce)").matches){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io.unobserve(e.target);
    var tn=e.target.firstChild,ziel=parseInt(tn.nodeValue,10),t0=0;if(!ziel)return;
    var schritt=function(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/900),q=1-Math.pow(1-p,3);tn.nodeValue=String(Math.round(ziel*q));if(p<1)requestAnimationFrame(schritt);};
    tn.nodeValue="0";requestAnimationFrame(schritt);});},{threshold:.6});
  nums.forEach(function(b){if(b.firstChild&&b.firstChild.nodeType===3)io.observe(b)});
}
})();

/* 22.12.2026, 19 Uhr: Entwürfe-Bühne. Vier kurze Filme der echten Entwürfe laufen der Reihe nach; wer einen Reiter wählt,
   bleibt bei diesem Entwurf. Filme laden erst, wenn die Bühne im Bild ist; nicht bei Datensparen oder reduzierter Bewegung. */
(function(){
"use strict";
var d=document,sec=d.getElementById("entwuerfe");if(!sec)return;
var tabs=[].slice.call(sec.querySelectorAll(".ek-tab")),bu=sec.querySelector(".ek-buehne"),vp=sec.querySelector(".ek-pc video"),vh=sec.querySelector(".ek-ph video"),
    ip=sec.querySelector(".ek-pc img"),ih=sec.querySelector(".ek-ph img"),cap=sec.querySelector(".ek-cap"),nm=sec.querySelector(".ek-name"),ctl=sec.querySelector(".ek-ctl");
if(!tabs.length||!bu||!vp||!vh||!ip||!ih||!ctl)return;
var m=ip.getAttribute("src").match(/^(.*)ek-[a-z]+-pc\.webp(.*)$/);if(!m)return;
var AS=m[1],V=m[2],klein=matchMedia("(max-width:700px)"),reduce=matchMedia("(prefers-reduced-motion:reduce)").matches,sparen=!!(navigator.connection&&navigator.connection.saveData);
var PAUSE='<rect x="3" y="2" width="3.5" height="12" rx="1"/><rect x="9.5" y="2" width="3.5" height="12" rx="1"/>',PLAY='<path d="M4 2.5v11l9-5.5z"/>';
var i=0,reihe=true,near=false,halt=reduce||sparen,iv=0;
function lead(){return klein.matches?vh:vp}
function aktive(){return klein.matches?[vh]:[vp,vh]}
function knopf(){ctl.firstChild.innerHTML=halt?PLAY:PAUSE;ctl.setAttribute("aria-label",ctl.getAttribute(halt?"data-aus":"data-an"));}
function fort(){var v=lead();tabs[i].style.setProperty("--p",(v.duration?v.currentTime/v.duration:0).toFixed(3));}
function stopp(){[vp,vh].forEach(function(v){if(!v.paused)v.pause()});clearInterval(iv);iv=0;}
function spiel(){
  if(!near||halt)return;
  var k=tabs[i].getAttribute("data-k");
  aktive().forEach(function(v){
    if(v.getAttribute("data-k")!==k){v.classList.remove("an");v.setAttribute("data-k",k);v.src=AS+"ek-"+k+"-"+(v===vp?"pc":"handy")+".mp4"+V;}
    v.loop=!reihe||v!==lead();
    var p=v.play();if(p&&p.catch)p.catch(function(){});
  });
  if(!iv)iv=setInterval(fort,120);
}
function zeige(k,fokus){
  tabs[i].style.setProperty("--p","0");i=k;
  tabs.forEach(function(t,n){t.setAttribute("aria-selected",n===k?"true":"false");t.tabIndex=n===k?0:-1;});
  var t=tabs[k],name=t.getAttribute("data-k");
  bu.setAttribute("aria-labelledby",t.id);sec.style.setProperty("--g",t.getAttribute("data-g"));
  [vp,vh].forEach(function(v){v.classList.remove("an");v.pause();});
  ip.src=AS+"ek-"+name+"-pc.webp"+V;ih.src=AS+"ek-"+name+"-handy.webp"+V;ip.alt=t.getAttribute("data-a");
  cap.textContent=t.getAttribute("data-c");if(nm)nm.textContent=t.firstChild.nodeValue;
  if(fokus)t.focus();
  spiel();
}
[vp,vh].forEach(function(v){
  v.addEventListener("playing",function(){v.classList.add("an")});
  v.addEventListener("ended",function(){if(v===lead()&&reihe&&!halt)zeige((i+1)%tabs.length,false);});
});
tabs.forEach(function(t,n){
  t.addEventListener("click",function(){reihe=false;zeige(n,false);});
  t.addEventListener("keydown",function(e){var z=e.key==="ArrowRight"?(n+1)%tabs.length:e.key==="ArrowLeft"?(n+tabs.length-1)%tabs.length:e.key==="Home"?0:e.key==="End"?tabs.length-1:-1;
    if(z>=0){e.preventDefault();reihe=false;zeige(z,true);}});
});
ctl.addEventListener("click",function(){halt=!halt;knopf();if(halt)stopp();else spiel();});
knopf();
if("IntersectionObserver" in window)new IntersectionObserver(function(es){near=es[0].isIntersecting;if(near)spiel();else stopp();},{threshold:.25}).observe(bu);
if("IntersectionObserver" in window)new IntersectionObserver(function(es){d.documentElement.classList.toggle("ek-nah",es[0].intersectionRatio>.55);},{threshold:[.5,.6]}).observe(bu);
if(!("IntersectionObserver" in window)){near=true;spiel();}
var um=function(){stopp();[vp,vh].forEach(function(v){v.classList.remove("an")});spiel();};
if(klein.addEventListener)klein.addEventListener("change",um);
d.addEventListener("visibilitychange",function(){if(d.hidden)stopp();else spiel();});
})();
