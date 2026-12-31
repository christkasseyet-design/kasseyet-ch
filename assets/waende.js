/* Wandbilder im Schaufenster (31.12.2026): Jede Szene steht in einem fotografierten Raum.
   Dieses Skript legt das Bild hinter Satz und Tür, setzt die Tür genau in die Öffnung und den Satz dorthin,
   wo kein Gegenstand steht. schau.js ruft KSwaende() vor jedem Messen auf. Ohne dieses Skript bleibt die alte Wand. */
(function(){
"use strict";
var d=document,w=window,ich=d.currentScript,src=(ich&&ich.src)||"",A=src.replace(/waende\.js.*$/,""),V=(src.match(/\?.*$/)||[""])[0];
/* Datei: Breite, Höhe, Lage des Originals (1774 × 887) darin */
var BILD={"konditorei":[2474,1747,700,600],"flachdach":[2474,1747,700,600],"eis":[2474,1747,700,600],"architektur":[2474,1747,700,600],"halle":[1774,1747,0,600],"cafe":[2474,1687,700,0],"cafe-hoch":[1400,1537,0,900],
  "konditorei-hoch":[1120,1887,-700,600],"flachdach-hoch":[1140,1987,-560,600],"halle-hoch":[1080,1957,0,600],"eis-hoch":[944,1702,-830,600],"architektur-hoch":[941,1987,-960,600]};
/* Computer, Masse in Bildpunkten des Originals. tor: Öffnung (links, oben, rechts, unten); deko: Gegenstände von links bis rechts;
   oben: höchster Gegenstand; boden: Bodenkante; gross: wie breit das Bild höchstens wird (Anteil am Fenster) */
var SZ={
  konditorei:{tor:[1162,72,1514,580],deko:[810,1750],oben:30,boden:828},
  flachdach:{tor:[1005,227,1410,679],deko:[766,1690],oben:180,boden:735,gross:1.14},
  eis:{tor:[1152,98,1603,558],deko:[915,1660],oben:34,boden:828},
  architektur:{tor:[1209,116,1480,766],deko:[915,1774],oben:94,boden:772},
  halle:{tor:[173,268,654,769],boden:768},
  cafe:{}
};
/* Handy: eigene Bilder mit hoher Öffnung. zone: Zeilen, in denen es nur Wand und senkrechte Kanten gibt, dort lässt sich das Bild unsichtbar kürzen;
   sicht: gewünschter Ausschnitt; ende: weiter rechts steht etwas, das ein Schnitt träfe; kopf: Zeilen über der Öffnung bis zum Rahmen;
   fuss: wenigstens und höchstens so viel unter der Öffnung; form: gewünschte Höhe geteilt durch Breite */
var HY={
  konditorei:{tor:[1162,72,1514,720],zone:[250,564],sicht:[1000,1556],ende:1585,kopf:38,fuss:[112,292],form:1.4},
  flachdach:{tor:[1005,227,1410,919],zone:[240,638],sicht:[824,1486],kopf:38,fuss:[96,200],form:1.45},
  halle:{tor:[173,268,654,979],zone:[290,762],sicht:[20,706],kopf:20,fuss:[60,170],form:1.35},
  architektur:{tor:[1209,116,1670,1006],zone:[128,490],sicht:[1183,1868],kopf:22,fuss:[72,190],form:1.45},
  eis:{tor:[1152,98,1603,558],sicht:[1094,1660],oben:18,unten:[752,836]}
};
/* Glace-Coupe: Datei 1040 × 915, Mitte des Kelchs, Rand und Fuss darin; gross: Breite des Kelchs, x und fy/fyh: Standplatz im Bild (Computer, Handy);
   kugel und ueber: Grösse der gelben Kugel und wie weit ihre Mitte über dem Glasrand liegt. Zwei Kugeln sind im Bild, die gelbe liegt darauf und fliegt */
var GLAS={b:1040,h:915,mx:521,rand:106,fuss:847,kelch:900,gross:420,x:1377,fy:762,fyh:717,kugel:252,ueber:78};
var zw=function(v,a,b){return v<a?a:v>b?b:v},px=function(v){return v.toFixed(1)+"px"};
var HOCH=matchMedia("(max-aspect-ratio:1/1)");
var S=[].slice.call(d.querySelectorAll(".sz[data-wand]")).filter(function(el){return SZ[el.getAttribute("data-wand")]&&el.querySelector(".wa")&&el.querySelector(".wa-t h2")&&el.querySelector(".wa-hof");});
if(!S.length)return;
S.forEach(function(el){
  var wa=el.querySelector(".wa"),im=d.createElement("img");
  im.className="wa-foto";im.alt="";im.setAttribute("aria-hidden","true");im.decoding="async";im.loading="lazy";
  wa.insertBefore(im,wa.firstChild);el.wFoto=im;
  el.wBilder=[im];
  var dazu=function(kl,wo,vor){var i=d.createElement("img");i.className=kl;i.alt="";i.setAttribute("aria-hidden","true");i.decoding="async";i.loading="lazy";wo.insertBefore(i,vor);el.wBilder.push(i);return i;};
  if(HY[el.getAttribute("data-wand")]&&HY[el.getAttribute("data-wand")].zone)el.wUnten=dazu("wa-lage",wa,im); /* Handy: untere Hälfte, liegt unter der oberen */
  if(el.getAttribute("data-wand")==="konditorei"&&el.querySelector(".sz-f picture"))el.wOhne=dazu("wa-ohne",el.querySelector(".sz-f"),el.querySelector(".sz-f picture").nextSibling); /* Torte ohne das grosse Wort dahinter: Beim Hindurchgehen blendet das Wort ein (schau.js) */
  if(el.getAttribute("data-wand")==="eis"){el.wHinten=dazu("wa-glas",wa,im.nextSibling);el.wVorn=dazu("wa-glas vorn",el.querySelector(".sz-b"),null);}
  var ki=el.querySelector(".kg img"); /* Kugel oder Tasse noch nicht geladen: ohne ihren Schatten, sonst sähe man einen dunklen Fleck im Fenster */
  if(ki)ki.decoding="sync"; /* Kugel und Tasse sofort malen, sonst stünde nach einem Sprung kurz ein leeres Glas da */
  if(ki&&!ki.complete){ki.parentNode.classList.add("laedt");ki.addEventListener("load",function(){ki.parentNode.classList.remove("laedt");},{once:true});}
});
/* Wandbild schon rund anderthalb Bildschirme vorher laden, damit beim schnellen Scrollen keine leere Wand erscheint */
if("IntersectionObserver" in w){var vor=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.wBilder.forEach(function(i){i.loading="eager";});vor.unobserve(e.target);}});},{rootMargin:"160% 0px"});S.forEach(function(el){vor.observe(el);});}
function probe(wo,css){var p=d.createElement("i");p.style.cssText="position:absolute;visibility:hidden;left:0;top:0;width:0;height:0;"+css;wo.appendChild(p);var r=[p.offsetWidth,p.offsetHeight];p.remove();return r;}
function lade(im,n){var u=A+n+".webp"+V;if(im.getAttribute("src")!==u)im.setAttribute("src",u);}
function bild(im,name,k,x,y){
  var b=BILD[name],s=im.style;lade(im,"wand-"+name);
  s.display="";s.width=px(b[0]*k);s.height=px(b[1]*k);s.left=px(x-b[2]*k);s.top=px(y-b[3]*k);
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
  t.style.cssText="";h2.style.fontSize=h2.style.width="";t.classList.remove("eng");el.wFoto.style.webkitMaskImage=el.wFoto.style.maskImage=el.wFoto.style.transform="";if(el.wUnten)el.wUnten.style.display="none";el.kgOrt=null;el.wFlug=null;el.wAus=el.wSchub=0;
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
      X=zw(W/2-360*k,W-1400*k,0);Y=H-637*k;bild(el.wFoto,"cafe-hoch",k,X,Y); /* links nie über den Bildrand hinaus: dort ist das Foto zu Ende */
      var cy=tb+gap+Math.max(d0,H-270*k-gap-tb-gap)/2;
      el.kgOrt={x:W/2,y:cy,g:d0};tuer(el,W/2-.4*d0,cy-.4*d0,W/2+.4*d0,cy+.4*d0,k);el.setAttribute("data-z","0");
      return;
    }
    c=HY[name];var bi=BILD[name+"-hoch"],breit=c.sicht[1]-c.sicht[0],mitte=(c.sicht[0]+c.sicht[1])/2,x0=-bi[2],x1=x0+bi[0],oben=0;
    if(!c.zone){ /* Glace: rundes Fenster, nichts zu kürzen */
      k=Math.max(Math.min(W/breit,frei/(c.unten[0]-c.oben),1.25),W/bi[0]);
      Y=sv-zw(c.oben+frei/k,c.unten[0],c.unten[1])*k;
    }else{
      /* Die Öffnung wird so gross wie möglich: erst so breit wie der Ausschnitt, dann so hoch, wie unter dem Satz Platz ist */
      var tw=c.tor[2]-c.tor[0],nat=c.tor[3]-c.tor[1],saum=16,klein=Math.max(nat-(c.zone[1]-c.zone[0]-2*saum),.78*tw),auf,fuss,rest;
      k=Math.max(Math.min(W/breit,frei/(c.kopf+klein+c.fuss[0]),1.25),W/bi[0]);
      rest=frei/k-c.kopf;auf=zw(rest-c.fuss[0],klein,Math.min(nat,c.form*tw));fuss=zw(rest-auf,c.fuss[0],c.fuss[1]);auf=zw(rest-fuss,klein,nat);
      fuss+=Math.max(0,rest-fuss-auf)*.5; /* sehr hohe Handys: übrige Höhe halb als Boden, halb als Wand über der Tür */
      oben=(nat-auf)*k;Y=sv-(c.tor[3]+fuss)*k;el.wAus=.1;
    }
    X=W/2-mitte*k;if(oben>1&&c.ende)X=Math.max(X,W-c.ende*k);X=zw(X,W-x1*k,-x0*k);
    bild(el.wFoto,name+"-hoch",k,X,Y+oben);
    if(oben>1){ /* zwei Lagen desselben Bildes: oben Wand und Oberkante der Öffnung, unten Unterkante und Gegenstände. In der Zone gehen sie weich ineinander über */
      bild(el.wUnten,name+"-hoch",k,X,Y);
      var naht=(c.zone[0]+saum+Math.max(0,c.zone[1]-c.zone[0]-2*saum-oben/k)/2+bi[3])*k,g="linear-gradient(to bottom,#000 "+px(naht-saum*k)+",transparent "+px(naht+saum*k)+")";
      el.wFoto.style.webkitMaskImage=el.wFoto.style.maskImage=g;
    }
  }else{
    var lue=Math.max(24,.028*W),Tm=Math.max(16,.045*sv),start=Math.min(.057*W,.116*sv,118),links,recht,unten,obenY,hat;
    var satz=function(x0,x1){t.style.cssText="position:absolute;left:"+px(x0)+";right:auto;bottom:auto;top:0;width:"+px(x1-x0);};
    if(cafe){
      k=Math.min(sv/887,W/1692);X=W-1774*k;Y=0;bild(el.wFoto,name,k,X,Y);
      var cx=X+384*k,cy2=409*k,dm=603.5*k;
      links=Math.max(rand,cx+dm/2+lue+(W<1100&&W/H<1.6?.02:.05)*dm); /* neben dem Schatten der Untertasse, auf kleinen Tablets etwas näher */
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
      /* Halle: Satz zwischen Tür und Lampe. In niedrigen Fenstern das Bild grösser, dann rückt die Lampe rechts aus dem Bild und der Satz hat Platz */
      k=W/1774;X=0;recht=1492*k-lue;
      if(recht-(690*k+lue)<320){k=Math.max(k,Math.min(sv/(907-c.tor[1]),(W-rand-300-lue)/690));recht=Math.min(W-rand,1322*k-lue);}
      Y=sv-887*k;links=690*k+lue;unten=Y+c.boden*k-8;obenY=Tm;
      if(recht-links<220){links=rand;recht=Math.min(W-rand,1492*k-lue);unten=Y+c.tor[1]*k-lue*.6;}
    }else{
      var minT=zw(.34*W,290,520),lk=c.deko[0],re=c.deko[1];
      k=Math.min((sv-Tm)/(887-c.oben),(W-12-rand-minT-lue)/(re-lk),(c.gross||1.04)*W/1774,1.18);
      k=Math.max(k,sv/1480,W/2474);
      X=Math.min(Math.max(W-1774*k,rand+minT+lue-lk*k),700*k);Y=sv-887*k;
      links=rand;recht=X+lk*k-lue;unten=Y+c.boden*k-10;obenY=Tm;
    }
    satz(links,recht);
    if(name!=="eis"){el.wAus=.1;el.wSchub=film?(links>rand?X+690*k:0):X+c.deko[0]*k;}
    passe(t,h2,start,unten-obenY);
    hat=t.offsetHeight;
    t.style.top=px(Math.max(obenY,Math.min(unten-hat,obenY+(unten-obenY-hat)*.52)));
  }
  if(!hoch)bild(el.wFoto,name,k,X,Y);
  var to=Y+c.tor[1]*k+(hoch?oben:0),tu=Y+c.tor[3]*k;
  tuer(el,X+c.tor[0]*k,to,X+c.tor[2]*k,tu,k);
  if(name==="eis"){glas(el,k,X,Y,hoch);el.wFlug=fenster(el,W,H,X,Y,k,BILD[hoch?"eis-hoch":"eis"]);}
  /* wie gross das Bild hinter der Tür ist: Der Gegenstand der Website soll in der Öffnung zu sehen sein */
  var bw=(c.tor[2]-c.tor[0])*k,bh=tu-to;
  if(name==="konditorei"){
    if(!hoch)el.setAttribute("data-z",(.8*bw/(.2725*W)).toFixed(3));
    else{ /* Torte am Handy: Von der Himbeere bis zum Tortenboden soll alles ganz im Fenster stehen. Bild je Format: Höhe, Himbeere oben, Torte unten, Breite der Torte (Bildbreite 780) */
      var q=function(v){return matchMedia("(max-aspect-ratio:"+v+"/1000)").matches;},f=q(539)?[1536,206,708,372]:q(607)?[1364,180,697,372]:[1208,160,632,327],lb=el.querySelector(".lb"),ph=H-(lb?lb.offsetHeight:0),
          g0=Math.max(W/780,ph/f[0]),weg=(f[0]*g0-ph)*(W/ph>.7?.5:0),z=Math.min(.8*bh/((f[2]-f[1])*g0),.76*bw/(f[3]*g0),1);
      z=Math.max(z,bw/W,bh/ph);el.setAttribute("data-z",z.toFixed(3));el.setAttribute("data-oy",((((f[1]+f[2])/2*g0-weg)-.012*bh/z)/ph).toFixed(4));
    }
  }
  else if(film){var q=H>=W,v=q?9/16:16/9,Pw=Math.max(W,H*v),B=q?1+(+el.getAttribute("data-wl")||0)+(+el.getAttribute("data-wr")||0):1,z=(1.16*Math.max(bw/(Pw*B),bh/(Pw/v))).toFixed(3);el.setAttribute(q?"data-zo":"data-z",z);}
  else el.setAttribute("data-z","0");
}
/* Glace: Die Coupe steht vor dem runden Fenster auf der Theke, die gelbe Kugel liegt zuoberst. Hintere Glaswand und zwei Kugeln hinter ihr, vordere Glaswand davor */
function glas(el,k,X,Y,hoch){
  var q=GLAS.gross/GLAS.kelch*k,l=X+GLAS.x*k-GLAS.mx*q,t=Y+(hoch?GLAS.fyh:GLAS.fy)*k-GLAS.fuss*q,d0=GLAS.kugel*k;
  [el.wHinten,el.wVorn].forEach(function(im,i){lade(im,i?"glas-vorn":"glas-hinten");var s=im.style;s.width=px(GLAS.b*q);s.height=px(GLAS.h*q);s.left=px(l);s.top=px(t);s.transform=s.opacity=s.visibility="";im.wx=l;im.wy=t;});
  el.kgOrt={x:l+GLAS.mx*q,y:t+GLAS.rand*q-GLAS.ueber*k,g:d0,hub:.36*d0}; /* hub: So weit steigt die Kugel zuerst, bis sie frei über den anderen schwebt */
}
/* Beim Scrollen hebt sich die Kugel zuerst von der Coupe, die Wand steht noch. Dann rückt das Fenster um die Kugel und wird so gross wie der Kreis, in dem die Website erscheint, als ginge man hindurch */
function fenster(el,W,H,X,Y,k,b){
  var im=el.wFoto,x0=X+1377.5*k,y0=Y+328*k,r0=225.5*k,l=X-b[2]*k,t=Y-b[3]*k,re=l+b[0]*k,un=t+b[1]*k,film=el.querySelector(".sz-bild"),G=[el.wHinten,el.wVorn],
      weich=function(a,z,v){v=zw((v-a)/(z-a),0,1);return v*v*(3-2*v);};
  im.style.transform="";im.style.transformOrigin=px(x0-l)+" "+px(y0-t);
  G.forEach(function(g){g.style.transformOrigin=px(x0-g.wx)+" "+px(y0-g.wy);});
  return function(e,x,y,r){
    if(e<=0||e>=1){im.style.transform="";film.style.background="";G.forEach(function(g){g.style.transform=g.style.opacity="";g.style.visibility=e>=1?"hidden":"";});return;}
    var f=weich(.14,.42,e),s=Math.max(1,r/(r0+1)),dx=zw((x-x0)*f,W-(x0+(re-x0)*s),-(x0+(l-x0)*s)),dy=zw((y-y0)*f,H-(y0+(un-y0)*s),-(y0+(t-y0)*s)),
        lage="translate("+px(dx)+","+px(dy)+") scale("+s.toFixed(4)+")",wx=x0+dx,wy=y0+dy,R=r0*s+.6,rr=Math.min(r,R),ab=Math.hypot(x-wx,y-wy),m=ab>.5?Math.min(1,(R-rr)/ab):1,o=1-weich(.23,.32,e);
    im.style.transform=lage;
    film.style.background=e<.5?"#A2DAF0":""; /* Kante des Kreises ohne dunkle Linie; später wieder die Grundfarbe für die Fussleiste */
    film.style.clipPath="circle("+px(rr)+" at "+px(wx+(x-wx)*m)+" "+px(wy+(y-wy)*m)+")"; /* Die Website ist nur durch das Fenster zu sehen, nie auf der Wand daneben */
    G.forEach(function(g){g.style.transform=lage;g.style.opacity=o.toFixed(3);g.style.visibility=o<=0?"hidden":"";});
  };
}
w.KSwaende=function(){S.forEach(lege);};
})();
