/* Wandbilder im Schaufenster (31.12.2026): Jede Szene steht in einem fotografierten Raum.
   Dieses Skript legt das Bild hinter Satz und Tür, setzt die Tür genau in die Öffnung und den Satz dorthin,
   wo kein Gegenstand steht. schau.js ruft KSwaende() vor jedem Messen auf. Ohne dieses Skript bleibt die alte Wand. */
(function(){
"use strict";
var d=document,w=window,ich=d.currentScript,src=(ich&&ich.src)||"",A=src.replace(/waende\.js.*$/,""),V=(src.match(/\?.*$/)||[""])[0];
/* Datei: Breite, Höhe, Lage des Originals (1774 × 887) darin */
var BILD={"konditorei":[2474,1747,700,600],"flachdach":[2474,1747,700,600],"eis":[2474,1747,700,600],"architektur":[2474,1747,700,600],"halle":[1774,1747,0,600],"cafe":[2474,1687,700,0],"cafe-hoch":[1400,1537,0,900]};
/* Masse in Bildpunkten des Originals. tor: Öffnung (links, oben, rechts, unten); deko: Gegenstände von links bis rechts;
   oben: höchster Gegenstand; unten: bis hier soll man am Handy sehen; boden: Bodenkante; hoch: Ausschnitt am Handy; kabel: Lampenkabel am Handy ausblenden */
var SZ={
  konditorei:{tor:[1162,72,1514,580],deko:[810,1750],oben:30,boden:828,unten:872,hoch:[880,1745],kabel:true},
  flachdach:{tor:[1005,227,1410,679],deko:[766,1774],oben:180,boden:735,unten:780,hoch:[752,1462],kabel:true},
  eis:{tor:[1152,98,1603,558],deko:[915,1720],oben:34,boden:828,unten:868,hoch:[935,1735],kabel:true},
  architektur:{tor:[1209,116,1480,766],deko:[915,1774],oben:94,boden:772,unten:812,hoch:[1180,1774]},
  halle:{tor:[173,268,654,769],oben:28,boden:768,unten:815,hoch:[0,700]},
  cafe:{}
};
/* Lampen aus den Wandbildern, freigestellt: Breite, Höhe in Bildpunkten */
var LAMPE={flachdach:[175,164],halle:[214,235]};
var zw=function(v,a,b){return v<a?a:v>b?b:v},px=function(v){return v.toFixed(1)+"px"};
var HOCH=matchMedia("(max-aspect-ratio:1/1)");
var S=[].slice.call(d.querySelectorAll(".sz[data-wand]")).filter(function(el){return SZ[el.getAttribute("data-wand")]&&el.querySelector(".wa")&&el.querySelector(".wa-t h2")&&el.querySelector(".wa-hof");});
if(!S.length)return;
S.forEach(function(el){
  var wa=el.querySelector(".wa"),im=d.createElement("img");
  im.className="wa-foto";im.alt="";im.setAttribute("aria-hidden","true");im.decoding="async";im.loading="lazy";
  wa.insertBefore(im,wa.firstChild);el.wFoto=im;
  if(LAMPE[el.getAttribute("data-wand")]){var l=d.createElement("span");l.className="wa-lampe";l.setAttribute("aria-hidden","true");l.innerHTML='<i class="wa-schein"></i><i class="wa-kabel"></i><img alt="" decoding="async">';wa.insertBefore(l,im.nextSibling);el.wLampe=l;}
  var ki=el.querySelector(".kg img"); /* Kugel oder Tasse noch nicht geladen: ohne ihren Schatten, sonst sähe man einen dunklen Fleck im Fenster */
  if(ki&&!ki.complete){ki.parentNode.classList.add("laedt");ki.addEventListener("load",function(){ki.parentNode.classList.remove("laedt");},{once:true});}
});
/* Wandbild schon rund anderthalb Bildschirme vorher laden, damit beim schnellen Scrollen keine leere Wand erscheint */
if("IntersectionObserver" in w){var vor=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.wFoto.loading="eager";vor.unobserve(e.target);}});},{rootMargin:"160% 0px"});S.forEach(function(el){vor.observe(el);});}
function probe(wo,css){var p=d.createElement("i");p.style.cssText="position:absolute;visibility:hidden;left:0;top:0;width:0;height:0;"+css;wo.appendChild(p);var r=[p.offsetWidth,p.offsetHeight];p.remove();return r;}
/* Handy: Bleibt zwischen Satz und Tür viel leere Wand, hängt dort dieselbe Lampe wie im Computer-Bild.
   oben: Unterkante des Satzes, unten: Oberkante der Tür. Auf kurzen Handys ohne Platz bleibt sie weg */
function lampe(el,name,W,X,k,oben,unten,rand){
  var l=el.wLampe;if(!l||X+(name==="halle"?1509:1546)*k<W)return; /* sehr breites Hochformat: Die Lampe im Bild ist dann selbst zu sehen */
  var m=LAMPE[name],frei=unten-oben,h,b,x,y,im=l.querySelector("img"),kabel=l.querySelector(".wa-kabel"),schein=l.querySelector(".wa-schein"),u=A+"lampe-"+name+".webp"+V;
  if(name==="halle"){h=Math.min(m[1]*k*.85,frei-28);if(h<54)return;b=h*m[0]/m[1];x=W-rand-b;y=oben+(frei-h)/2;}
  else{h=Math.min(m[1]*k,frei-70);if(h<62)return;b=h*m[0]/m[1];x=Math.max(8,W*.2-b/2);y=oben+(frei-h)*.66;}
  if(im.getAttribute("src")!==u)im.setAttribute("src",u);
  im.style.cssText="left:"+px(x)+";top:"+px(y)+";width:"+px(b)+";height:"+px(h);
  if(name==="halle"){kabel.style.display="none";schein.style.cssText="left:"+px(x-1.3*b)+";top:"+px(y+.05*h)+";width:"+px(2.6*b)+";height:"+px(2.1*h);}
  else{var kw=Math.max(1.6,4.5*k*h/(m[1]*k));schein.style.display="none";kabel.style.cssText="left:"+px(x+.489*b-kw/2)+";top:"+px(oben+6)+";width:"+px(kw)+";height:"+px(y-oben-6+3);}
  l.style.display="block";
}
/* am Handy eine eigene Fassung: oben gleichmässig in der Grundfarbe, damit zwischen Satz und Tür kein dunkler Streifen steht */
function bild(el,name,k,x,y){
  var b=BILD[name],im=el.wFoto,u=A+"wand-"+name+(HOCH.matches&&name!=="cafe-hoch"?"-hoch":"")+".webp"+V,s=im.style;
  if(im.getAttribute("src")!==u)im.setAttribute("src",u);
  s.width=px(b[0]*k);s.height=px(b[1]*k);s.left=px(x-b[2]*k);s.top=px(y-b[3]*k);
}
function tuer(el,x0,y0,x1,y1,k){
  var h=el.querySelector(".wa-hof").style;
  h.cssText="position:absolute;margin:0;flex:none;aspect-ratio:auto;max-width:none;max-height:none;min-height:0;left:"+Math.floor(x0)+"px;top:"+Math.floor(y0)+"px;width:"+Math.ceil(x1-Math.floor(x0))+"px;height:"+Math.ceil(y1-Math.floor(y0))+"px";
  h.setProperty("--k",k.toFixed(3));
}
/* Schrift so gross wie möglich, aber der Satz passt in Breite und Höhe und hat höchstens drei Zeilen */
function passe(t,h2,start,maxH){
  var fs=start,n=0;t.classList.remove("eng");h2.style.fontSize=px(fs);
  var zu=function(){return t.offsetHeight>maxH||h2.scrollWidth>h2.clientWidth+1||h2.offsetHeight>fs*3.1;};
  while(zu()&&fs>30&&n++<40){fs*=.95;h2.style.fontSize=px(fs);}
  if(t.offsetHeight>maxH){t.classList.add("eng");while(zu()&&fs>24&&n++<60){fs*=.95;h2.style.fontSize=px(fs);}}
  /* wie in der freigegebenen Vorschau: lieber zwei Zeilen, solange die Schrift höchstens 15 % kleiner wird */
  if(h2.offsetHeight>fs*2.2){var f2=fs;while(h2.offsetHeight>f2*2.2&&f2*.97>=.85*fs){f2*=.97;h2.style.fontSize=px(f2);}if(h2.offsetHeight>f2*2.2)h2.style.fontSize=px(fs);else fs=f2;}
  return fs;
}
function lege(el){
  var name=el.getAttribute("data-wand"),c=SZ[name],b=el.querySelector(".sz-b"),wa=el.querySelector(".wa"),t=el.querySelector(".wa-t"),h2=t.querySelector("h2"),
      W=b.clientWidth,H=b.clientHeight,sv=probe(wa,"height:var(--sv)")[1]||H,rand=probe(wa,"width:var(--rand)")[0]||20,hoch=HOCH.matches,film=name==="halle",cafe=name==="cafe";
  if(!W||!H)return;
  el.classList.add("wand"); /* erst hier: Ohne den Aufruf aus schau.js bleibt die alte Wand stehen */
  if(el.wLampe)el.wLampe.style.display="none";
  t.style.cssText="";h2.style.fontSize=h2.style.width="";t.classList.remove("eng");el.wFoto.style.webkitMaskImage=el.wFoto.style.maskImage=el.wFoto.style.transform="";el.kgOrt=null;el.wFlug=null;
  var k,X,Y,ball=null;
  if(hoch){
    var gap=Math.max(14,.022*sv),fs=parseFloat(getComputedStyle(h2).fontSize),ende=function(){return t.offsetTop+t.offsetHeight;},n=0;
    /* lange Sätze auf kurzen Handys: Überschrift etwas kleiner, damit die Wand Platz behält */
    while(sv-ende()-gap<.42*sv&&fs>30&&n++<20){fs*=.95;h2.style.fontSize=px(fs);}
    if(sv-ende()-gap<.4*sv)t.classList.add("eng");
    var tb=ende(),frei=sv-tb-gap;
    if(cafe){
      k=W/720;
      var d0=Math.min(.86*W,H-270*k-tb-2*gap);
      if(d0<.62*W){k=Math.max(W/1300,Math.min(k,(H-tb-2*gap-.62*W)/270));d0=Math.min(.86*W,H-270*k-tb-2*gap);}
      d0=Math.max(d0,.4*W);
      X=zw(W/2-360*k,W-1400*k,0);Y=H-637*k;bild(el,"cafe-hoch",k,X,Y); /* links nie über den Bildrand hinaus: dort ist das Foto zu Ende */
      var cy=tb+gap+Math.max(d0,H-270*k-gap-tb-gap)/2;
      el.kgOrt={x:W/2,y:cy,g:d0};tuer(el,W/2-.4*d0,cy-.4*d0,W/2+.4*d0,cy+.4*d0,k);el.setAttribute("data-z","0");
      return;
    }
    var breit=c.hoch[1]-c.hoch[0],ox=BILD[name][2];
    k=Math.min(W/breit,frei/(c.unten-c.oben),1.15);
    k=Math.max(k,W/(1774+ox));
    X=zw(W/2-(c.hoch[0]+c.hoch[1])/2*k,W-1774*k,ox*k);Y=sv-c.unten*k;
    lampe(el,name,W,X,k,tb,Y+c.tor[1]*k,rand);
    if(c.kabel){var oben=Y-BILD[name][3]*k,m0=tb-oben-24,m1=m0+Math.max(90,.13*sv),g="linear-gradient(to bottom,transparent "+px(m0)+",#000 "+px(m1)+")";el.wFoto.style.webkitMaskImage=el.wFoto.style.maskImage=g;}
  }else{
    var lue=Math.max(24,.028*W),Tm=Math.max(16,.045*sv),start=Math.min(.057*W,.116*sv,118),links,recht,unten,obenY,hat;
    var satz=function(x0,x1){t.style.cssText="position:absolute;left:"+px(x0)+";right:auto;bottom:auto;top:0;width:"+px(x1-x0);};
    if(cafe){
      k=Math.min(sv/887,W/1692);X=W-1774*k;Y=0;bild(el,name,k,X,Y);
      var cx=X+384*k,cy2=409*k,dm=603.5*k;
      links=Math.max(rand,cx+dm/2+lue);
      /* drei freie Felder: zwischen Croissant und Schale, links neben der Schale, links neben beidem */
      var felder=[[Math.min(W-rand,X+1632*k),350*k+4,648*k-8],[Math.min(W-rand,X+1240*k-14),270*k+8,sv-Tm],[Math.min(W-rand,X+1090*k-14),Tm,sv-Tm]],best=null;
      felder.forEach(function(f){if(f[0]-links<280)return;satz(links,f[0]);var s=passe(t,h2,start,f[2]-f[1]),gut=t.offsetHeight<=f[2]-f[1];if(gut&&(!best||s>best.s*1.04))best={s:s,f:f};});
      if(!best)best={s:0,f:[W-rand,Tm,sv-Tm]};
      /* Überschrift darf zwischen Croissant und Schale weiter nach rechts, der kleine Text bleibt links der Schale */
      var sp=Math.min(W-rand,X+1240*k-14),o2=350*k+4,zwei=false;
      if(sp-links>=280){
        satz(links,sp);h2.style.width=px(Math.min(W-rand,X+1632*k)-links);
        var s2=passe(t,h2,start,sv-Tm-o2),h=t.offsetHeight,y2=zw(cy2-h/2,o2,Math.max(o2,sv-Tm-h));
        if(h<=sv-Tm-o2&&h2.offsetHeight<=s2*2.2&&y2+h2.offsetHeight<=648*k-8&&s2>=.9*best.s){t.style.top=px(y2);zwei=true;}
      }
      if(!zwei){
        h2.style.width="";satz(links,best.f[0]);passe(t,h2,start,best.f[2]-best.f[1]);
        t.style.top=px(zw(cy2-t.offsetHeight/2,best.f[1],Math.max(best.f[1],best.f[2]-t.offsetHeight)));
      }
      el.kgOrt={x:cx,y:cy2,g:dm};tuer(el,cx-.4*dm,cy2-.4*dm,cx+.4*dm,cy2+.4*dm,k);el.setAttribute("data-z","0");
      return;
    }
    if(film){
      /* Halle: Satz zwischen Tür und Bank. In niedrigen Fenstern das Bild grösser, dann rücken Lampe und Bank rechts aus dem Bild und der Satz hat Platz */
      k=W/1774;X=0;recht=1300*k-lue;
      if(recht-(690*k+lue)<320){k=Math.max(k,Math.min(sv/(907-c.tor[1]),(W-rand-300-lue)/690));recht=Math.min(W-rand,1322*k-lue);}
      Y=sv-887*k;links=690*k+lue;unten=Y+c.boden*k-8;obenY=Tm;
      if(recht-links<220){links=rand;recht=Math.min(W-rand,1300*k-lue);unten=Y+c.tor[1]*k-lue*.6;}
    }else{
      var minT=zw(.34*W,290,520),lk=c.deko[0],re=c.deko[1];
      k=Math.min((sv-Tm)/(887-c.oben),(W-12-rand-minT-lue)/(re-lk),1.04*W/1774,1.18);
      k=Math.max(k,sv/1480,W/2474);
      X=Math.min(Math.max(W-1774*k,rand+minT+lue-lk*k),700*k);Y=sv-887*k;
      links=rand;recht=X+lk*k-lue;unten=Y+c.boden*k-10;obenY=Tm;
    }
    satz(links,recht);
    if(film&&links>rand)h2.style.width=px(Math.max(recht,Math.min(W-rand,X+1510*k-lue))-links); /* Halle: Die Überschrift darf bis kurz vor die Lampe */
    passe(t,h2,start,unten-obenY);
    hat=t.offsetHeight;
    t.style.top=px(Math.max(obenY,Math.min(unten-hat,obenY+(unten-obenY-hat)*.52)));
  }
  bild(el,name,k,X,Y);
  tuer(el,X+c.tor[0]*k,Y+c.tor[1]*k,X+c.tor[2]*k,Y+c.tor[3]*k,k);
  if(name==="eis"){el.kgOrt={x:X+1377.5*k,y:Y+328*k,g:.74*451*k};el.wFlug=fenster(el,W,H,X,Y,k);}
  /* wie gross das Bild hinter der Tür ist: Der Gegenstand der Website soll in der Öffnung zu sehen sein */
  var bw=(c.tor[2]-c.tor[0])*k,bh=(c.tor[3]-c.tor[1])*k;
  if(name==="konditorei"){el.setAttribute("data-z",((hoch?.74:.8)*bw/((hoch?.42:.2725)*W)).toFixed(3));if(hoch){var lb=el.querySelector(".lb"),ph=H-(lb?lb.offsetHeight:0);el.setAttribute("data-oy",(W/ph>.7?.35:Math.min(.37,.114+.41*W/ph)).toFixed(3));}} /* Torte am Handy: Die Himbeere bleibt ganz im Fenster (hohe Handys schneiden sie sonst an) */
  else if(film){var q=H>=W,v=q?9/16:16/9,Pw=Math.max(W,H*v),B=q?1+(+el.getAttribute("data-wl")||0)+(+el.getAttribute("data-wr")||0):1,z=(1.16*Math.max(bw/(Pw*B),bh/(Pw/v))).toFixed(3);el.setAttribute(q?"data-zo":"data-z",z);}
  else el.setAttribute("data-z",hoch&&name==="architektur"?".68":"0"); /* Architektur am Handy: schmale Tür, darum das Haus etwas näher */
}
/* Glace: Beim Scrollen wächst die Website aus der Kugel im runden Fenster. Das Fenster geht mit und wird so gross wie dieser Kreis, als ginge man hindurch */
function fenster(el,W,H,X,Y,k){
  var b=BILD.eis,im=el.wFoto,x0=X+1377.5*k,y0=Y+328*k,r0=225.5*k,
      l=X-b[2]*k,t=Y-b[3]*k,re=l+b[0]*k,un=t+b[1]*k;
  im.style.transform="";im.style.transformOrigin=px(x0-l)+" "+px(y0-t);
  return function(e,x,y,r){
    if(e<=0||e>=1){im.style.transform="";return;}
    var s=Math.max(1,r/(r0+1)),dx=zw(x-x0,W-(x0+(re-x0)*s),-(x0+(l-x0)*s)),dy=zw(y-y0,H-(y0+(un-y0)*s),-(y0+(t-y0)*s));
    im.style.transform="translate("+px(dx)+","+px(dy)+") scale("+s.toFixed(4)+")";
  };
}
w.KSwaende=function(){S.forEach(lege);};
})();
