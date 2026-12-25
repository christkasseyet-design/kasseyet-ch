/* Sprachwahl (22.12.2026): Aufklappliste schliessen, sanfter Hinweis in der Sprache des Besuchers.
   Niemand wird automatisch umgeleitet. Es wird nichts gespeichert (keine Cookies). */
(function(){
"use strict";
var d=document,h=d.documentElement,cur=(h.lang||"de").slice(0,2),m=d.querySelector(".spr-m"),bar=d.querySelector(".top");
if(m){
  d.addEventListener("click",function(e){if(m.open&&!m.contains(e.target))m.open=false;});
  d.addEventListener("keydown",function(e){if(e.key==="Escape"&&m.open){m.open=false;m.querySelector("summary").focus();}});
}
var N={de:["Diese Seite auf Deutsch ansehen","Hinweis schliessen"],fr:["Voir cette page en français","Fermer"],it:["Vedere questa pagina in italiano","Chiudi"],en:["View this page in English","Close"]};
var L=(navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||""]).map(function(l){return String(l).slice(0,2).toLowerCase();});
var w=L.filter(function(l){return N[l];})[0];
/* Die Klasse spr-da setzt schon ein kleines Skript im Seitenkopf (reserviert den Platz vor dem ersten Bild, damit nichts springt) */
var z=w&&d.querySelector('.spr a[hreflang="'+w+'"]');
if(!w||w===cur||!bar||!z||/bot|crawl|spider/i.test(navigator.userAgent)||(d.referrer&&d.referrer.indexOf(location.origin+"/")===0)){h.classList.remove("spr-da");return;}
var t=d.createElement("div"),a=d.createElement("a"),x=d.createElement("button"),H=48;
t.className="spr-tipp";t.lang=w;a.href=z.getAttribute("href");a.hreflang=w;a.textContent=N[w][0];
x.type="button";x.setAttribute("aria-label",N[w][1]);
x.innerHTML='<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13"/></svg>';
t.appendChild(a);t.appendChild(x);var sk=d.querySelector("a.skip");if(sk&&sk.parentNode===d.body)sk.after(t);else d.body.insertBefore(t,d.body.firstChild); /* «Zum Inhalt springen» bleibt der erste Tastaturschritt */h.classList.add("spr-da");
function lage(){bar.style.top=Math.max(0,H-scrollY)+"px";}
lage();addEventListener("scroll",lage,{passive:true});
x.addEventListener("click",function(){removeEventListener("scroll",lage);bar.style.top="";h.classList.remove("spr-da");t.remove();});
})();
