/* Schaufenster (23.12.2026): Jede Szene ist eine farbige Wand mit einer Tür. Beim Scrollen kommt die Wand ganz normal herein und steht, man liest, dann geht die Kamera auf die Tür zu und hindurch.
   Wand, Boden und Satz wachsen als Ganzes (ein Massstab um die Türmitte), das Bild dahinter wächst langsamer mit, weil es weiter weg ist. Nichts blendet, nichts wird dunkel.
   Ohne Bibliothek. Bei «Bewegung reduzieren» stehen alle Szenen still untereinander. */
(function(){
"use strict";
var d=document,w=window,root=d.documentElement,ich=(d.currentScript&&d.currentScript.src)||"",A=ich.replace(/schau\.js.*$/,""),V=(ich.match(/\?v=[^&#]*/)||[""])[0],
    MQ=function(q){return matchMedia(q)},ruhig=MQ("(prefers-reduced-motion:reduce)").matches,klein=MQ("(max-width:700px)"),
    sparen=!!(navigator.connection&&navigator.connection.saveData),
    klemm=function(v){return v<0?0:v>1?1:v},zw=function(v,a,b){return v<a?a:v>b?b:v},gerade=function(a,b,x){return klemm((x-a)/(b-a))},weich=function(a,b,x){var t=gerade(a,b,x);return t*t*(3-2*t)},
    io=function(el,f,o){if("IntersectionObserver" in w)new IntersectionObserver(f,o).observe(el);else f([{isIntersecting:true,target:el}]);};
var PAUSE='<rect x="3" y="2" width="3.5" height="12" rx="1"/><rect x="9.5" y="2" width="3.5" height="12" rx="1"/>',PLAY='<path d="M4 2.5v11l9-5.5z"/>';

/* ---- Bildfolge: ein echter Film, Bild für Bild. Lädt grob nach fein, entpackt nur rund um die aktuelle Stelle ---- */
/* Direktlink schaufenster#haus=Name: zuerst lädt das Haus des Besuchers, die Flüge warten */
var direkt=/[#&]haus=/.test(location.hash),wartend=[];
function freigeben(){if(direkt){direkt=false;wartend.splice(0).forEach(function(f){f()})}}
function Folge(cv,ordner,N,schnitte,durch){
  var ctx=cv.getContext("2d",{alpha:!!durch}),B=[],C=new Map(),P=new Set(),satz="",soll=1,ri=1,letzt="",W=0,H=0,lief=false,runde=0,ich=this,JE=klein.matches?15:17,ruhig0=0;
  ich.neu=function(){};
  function entpacke(b){return typeof createImageBitmap==="function"?createImageBitmap(b):new Promise(function(ok,weg){var im=new Image();im.onload=function(){ok(im)};im.onerror=weg;im.src=URL.createObjectURL(b)});}
  function raus(i){var b=C.get(i);C.delete(i);if(b&&b.close)b.close();}
  function waerme(){
    var L=[soll],k;for(k=1;k<=10;k++)L.push(soll+k*ri);for(k=1;k<=4;k++)L.push(soll-k*ri);
    for(k=0;k<L.length&&P.size<3;k++)(function(i,r){
      if(i<1||i>N||C.has(i)||P.has(i)||!B[i])return;P.add(i);
      entpacke(B[i]).then(function(b){P.delete(i);if(r!==runde){if(b.close)b.close();return;}C.set(i,b);
        if(C.size>JE)Array.from(C.keys()).sort(function(a,z){return Math.abs(z-soll)-Math.abs(a-soll)}).slice(0,C.size-JE).forEach(raus);
        letzt="";ich.neu();waerme();},function(){P.delete(i)});
    })(L[k],runde);
  }
  ich.lade=function(){
    if(direkt){if(wartend.indexOf(ich.lade)<0)wartend.push(ich.lade);return;}
    if(lief)return;lief=true;var q=[1,3,6,10,N].filter(function(i){return i<=N}),g={},n=0,r=runde;q.forEach(function(i){g[i]=1});
    [8,4,2,1].forEach(function(st){for(var i=1;i<=N;i+=st)if(!g[i]&&!(sparen&&i%2===0)){g[i]=1;q.push(i);}});
    (function weiter(){while(n<6&&q.length)(function(i){n++;
      fetch(A+ordner+"/"+satz+"/"+("000"+i).slice(-4)+".webp"+V).then(function(x){return x.ok?x.blob():null}).then(function(b){n--;if(r!==runde)return;if(b){B[i]=b;if(Math.abs(i-soll)<16)waerme();}weiter();},function(){n--;if(r===runde)weiter();});
    })(q.shift());})();
  };
  ich.groesse=function(hoch,cw,vh){ /* Leinwand höchstens so gross wie die Einzelbilder (1600 mal 900; hochkant Terrasse 768 mal 960, Halle 1000 mal 800; vh: Breite durch Höhe) */
    var s=hoch?"m":"d",B0=hoch?(vh<1?768:960):1600,x=Math.min(B0,Math.max(.5*B0,cw*(devicePixelRatio||1)));
    if(s!==satz){satz=s;runde++;B=[];C.forEach(function(b){if(b.close)b.close()});C.clear();P.clear();var war=lief;lief=false;if(war)ich.lade();}
    var nw=Math.round(x),nh=Math.round(hoch?x/(vh||1):x*9/16);if(nw!==W||nh!==H){W=cv.width=nw;H=cv.height=nh;letzt="";}
  };
  /* Fassade: Bildsatz und Leinwand frei wählen. Die Leinwand hat das Format der Bühne, höchstens max Pixel an der langen Seite. Gibt Leinwandpixel pro CSS-Pixel zurück */
  ich.flaeche=function(s,cw,ch,max){
    if(s!==satz){satz=s;runde++;B=[];C.forEach(function(b){if(b.close)b.close()});C.clear();P.clear();var war=lief;lief=false;if(war)ich.lade();}
    var k=Math.min(devicePixelRatio||1,max/Math.max(cw,ch)),nw=Math.round(cw*k),nh=Math.round(ch*k);if(nw!==W||nh!==H){W=cv.width=nw;H=cv.height=nh;letzt="";}
    return k;
  };
  /* Ist die Szene vorbei, gibt sie den Arbeitsspeicher frei; die Bilder bleiben geladen und sind beim Zurückscrollen gleich wieder da */
  ich.ruhe=function(ja){if(!ja){clearTimeout(ruhig0);ruhig0=0;}else if(!ruhig0)ruhig0=setTimeout(function(){Array.from(C.keys()).forEach(raus);letzt="";},1500);};
  function naechst(i,lo,hi){if(C.has(i))return i;if(ich.nurVor)for(var v=i;v>=lo;v--)if(C.has(v))return v;for(var k=1;k<=hi-lo;k++){if(i-k>=lo&&C.has(i-k))return i-k;if(i+k<=hi&&C.has(i+k))return i+k;}return 0;}
  function mal(i,al,z,fx,fy){var b=C.get(i);if(ich.rahmen){var q=ich.rahmen;ctx.clearRect(0,0,W,H);ctx.drawImage(b,q.x,q.y,q.w,q.h);return;}var iw=b.width,ih=b.height,s=Math.max(W/iw,H/ih),bw=iw*s,bh=ih*s;ctx.globalAlpha=al;ctx.drawImage(b,fx*W-(fx*W-(W-bw)/2)*z,fy*H-(fy*H-(H-bh)/2)*z,bw*z,bh*z);ctx.globalAlpha=1;}
  /* f: Bildnummer mit Nachkommastellen; z: Vergrösserung um den Punkt fx, fy (Anteile). Gibt an, ob ein Bild auf der Leinwand steht */
  ich.zeichne=function(f,z,fx,fy){
    if(!W)return false;var i=Math.max(1,Math.min(N,Math.round(f))),lo=1,hi=N,cu=0,k;
    for(k=0;k<schnitte.length;k++){if(schnitte[k]<=i)lo=schnitte[k];else{hi=schnitte[k]-1;cu=schnitte[k];break;}}
    if(i!==soll){ri=i>soll?1:-1;soll=i;waerme();}
    var a=cu&&cu-f<5?weich(0,5,5-(cu-f)):0,n1=naechst(i,lo,hi),n2=a>0?naechst(cu,cu,schnitte[k+1]?schnitte[k+1]-1:N):0;
    if(!n1){waerme();return false;}
    z=z||1;ich.ist=n1;var kn=n1+"/"+n2+"/"+(n2?a.toFixed(2):0)+"/"+z.toFixed(3)+(ich.rahmen?"/"+ich.rahmen.x.toFixed(1)+"/"+ich.rahmen.y.toFixed(1)+"/"+ich.rahmen.w.toFixed(1):"");if(kn===letzt)return true;letzt=kn;
    mal(n1,1,z,fx||.5,fy||.5);if(n2)mal(n2,a,z,fx||.5,fy||.5);return true;
  };
}
/* gemeinsamer Takt: eine Szene folgt dem Scrollstand (in Pixeln) weich nach und steht still, wenn sie angekommen ist */
function Takt(stand,setze){
  var cur=0,ziel=0,raf=0,t0=0,da=false;
  function bild(t){raf=0;var dt=t0?Math.min(60,t-t0):16.7;t0=t;cur+=(ziel-cur)*(1-Math.pow(.8,dt/16.7));if(Math.abs(ziel-cur)<.4)cur=ziel;setze(cur);if(cur!==ziel)raf=requestAnimationFrame(bild);else t0=0;}
  this.los=function(sofort){ziel=stand();if(!da||sofort||Math.abs(ziel-cur)>1.4*innerHeight){da=true;cur=ziel;setze(cur);return;}if(cur!==ziel&&!raf)raf=requestAnimationFrame(bild);};
  this.nochmal=function(){if(da)setze(cur);};
}

/* ---- Eine Tür: messen und hindurchgehen ---- */
var flug=!ruhig&&!!(w.CSS&&CSS.supports&&CSS.supports("clip-path","inset(1px round 9px 9px 0 0)")),ZU="inset(100% 0 0 0)";
if(!flug)root.classList.remove("flug");else root.classList.add("flug");
/* Mitte und Breite der freigestellten Bilder ding-eis.webp und ding-cafe.webp im ersten Bild der Filme (Anteile), gemessen mit ding_messen.py; FM: Bildgrösse je Format */
var DING={"eis":{"handy768":[0.4986,0.2915,0.186],"handy682":[0.4986,0.3239,0.186],"handy604":[0.498,0.3608,0.186],"pc1016":[0.7083,0.2399,0.1056],"pc904":[0.7083,0.2635,0.105],"pc800":[0.6911,0.2872,0.1024],"pc680":[0.5944,0.3042,0.0868]},"cafe":{"handy768":[0.6705,0.4668,0.8026],"handy682":[0.701,0.4749,0.7114],"handy604":[0.7308,0.447,0.6308],"pc1016":[0.755,0.3858,0.36],"pc904":[0.7548,0.3775,0.3272],"pc800":[0.7548,0.3928,0.289],"pc680":[0.755,0.4088,0.2475]}},FM={handy768:[780,1536],handy682:[780,1364],handy604:[780,1208],pc1016:[1600,1016],pc904:[1600,904],pc800:[1600,800],pc680:[1600,680]};
function Tuer(el){
  var s=this,q=function(x){return el.querySelector(x)},zahl=function(n,v){var a=el.getAttribute("data-"+n);return a===null?v:+a;};
  s.el=el;s.b=q(".sz-b");s.wa=q(".wa");s.satz=q(".wa-t");s.oeff=q(".wa-b");s.im=s.oeff.querySelector("img");s.bild=q(".sz-bild");s.f=q(".sz-f");s.film=!!q(".sz-cv");s.kg=q(".kg");s.lb=q(".lb");s.e=-1;s.y=0;s.L=0;s.F=1;s.M=1;
  /* Geometrie: W, H Bühne; x, y0, w, h Türöffnung; P Bild in voller Grösse (Film: ganzes Bild, auch was neben dem Bildschirm liegt); k0, X0, Y0 seine Lage, solange man davor steht; S Massstab der Wand, wenn man durch ist */
  s.messe=function(){
    var W=s.b.clientWidth,H=s.b.clientHeight,x=0,y=0,e=s.oeff,hoch=H>=W,halle=el.getAttribute("data-art")==="halle",u=zahl("u",0),fx=hoch?zahl("ox",.5):zahl("fx",.5),fy=zahl(hoch?"oy":"fy",.5),v=s.film?(hoch?(halle?9/16:1):16/9):0,U=s.lb?s.lb.offsetHeight:0,P={w:W,h:H-U,x:0,y:0},bl=hoch&&halle?zahl("wl",0):0,br=hoch&&halle?zahl("wr",0):0,B=1+bl+br;
    /* Halle am Handy: Der Film ist hochkant (720 × 1280) und folgt dem Ball. Im Tor steht ein weites Bild (ganzer Ball, ganzes Tor); es ragt links um bl und rechts um br Filmbreiten über den Film hinaus. Beim Gang fährt die Kamera auf den Ball zu, bis der hohe Film den Bildschirm füllt */
    while(e&&e!==s.b){x+=e.offsetLeft;y+=e.offsetTop;e=e.offsetParent;}
    if(v){P.w=Math.max(W,H*v);P.h=P.w/v;P.x=(W-P.w)/2;P.y=(H-P.h)*(halle?.82:.5);} /* Halle: in niedrigen Fenstern steht zuerst der Ball ganz im Bild */
    var bw=s.oeff.offsetWidth,bh=s.oeff.offsetHeight,k=Math.min(1,Math.max(bw/(P.w*B),bh/(P.h*(1-u)),zahl(hoch&&el.hasAttribute("data-zo")?"zo":"z",0))); /* z: Das Bild ist grösser als die Tür. Man sieht wie im echten Leben nur einen Teil des Raums, bis man drin ist */
    if(s.satz){s.ta=s.satz.offsetLeft;s.tb=s.satz.offsetTop;}
    s.W=W;s.H=H;s.U=U;s.P=P;s.x=x;s.y0=y;s.w=bw;s.h=bh;s.k0=k;s.u=u;s.fx=fx;s.fy=fy;s.bl=bl;s.br=br;
   s.zx=x+bw/2;s.zy=y+.52*bh;
    s.X0=zw(x+bw/2-fx*P.w*k,x+bw-(1+br)*P.w*k,x+bl*P.w*k);s.Y0=zw(y+bh/2-fy*P.h*k,y+bh-P.h*(1-u)*k,y);
    s.f.style.width=P.w.toFixed(2)+"px";s.f.style.height=P.h.toFixed(2)+"px";
    if(s.im){var c=s.im.style;c.width=(P.w*B*k).toFixed(2)+"px";c.height=(P.h*k).toFixed(2)+"px";c.left=(s.X0-x-bl*P.w*k).toFixed(2)+"px";c.top=(s.Y0-y).toFixed(2)+"px";c.objectPosition=v?"50% 50%":"50% "+OY*100+"%";}
    s.r=Math.min(parseFloat(getComputedStyle(s.oeff).borderTopLeftRadius)||0,bw/2);
    for(s.S=1.05;s.S<40;s.S*=1.02){var r=s.r*s.S,a=W/2-bw*s.S/2,t=H/2-(s.zy-y)*s.S;if(a<=0&&t<=0&&(-a>=r||-t>=r||(r+a)*(r+a)+(r+t)*(r+t)<=r*r)&&H/2+(y+bh-s.zy)*s.S>=H)break;}s.S*=1.03;
    s.wa.style.transformOrigin=s.zx.toFixed(1)+"px "+s.zy.toFixed(1)+"px";s.e=-1;if(s.kg)s.ziel();
  };
  /* 30.12.2026 (Astra: zwei Türen streichen): Beim Glace liegt eine grosse Kugel an der Wand, beim Kaffee eine Tasse, grösser als der Bildschirm. Beim Scrollen fliegen sie genau an ihren Platz in der Website (DING, gemessen im ersten Bild des Films), und von ihnen aus öffnet sich die Seite im Kreis.
     Anfang: immer im freien Platz neben oder unter dem Satz, darum überdeckt nie ein Bild den Text */
  s.ziel=function(){
    var W=s.W,H=s.H-s.U,ku=el.getAttribute("data-ohne")==="kugel",c=ku?[.5075,.5046,.9036]:[.4582,.4582,.7018],f=form(),m=DING[el.getAttribute("data-k")][f],a=FM[f],k=Math.max(W/a[0],H/a[1]),b=m[2]*a[0]*k,t=s.satz,spalte=getComputedStyle(t).position==="static",
        pr=d.createElement("i"),sv,x,y,g,u;
    pr.style.cssText="position:absolute;visibility:hidden;width:0;height:var(--sv)";s.wa.appendChild(pr);sv=pr.offsetHeight||H;pr.remove();
    if(spalte){u=t.offsetTop+t.offsetHeight+Math.max(18,.03*sv);var frei=sv-u-Math.max(18,.03*sv);
      if(ku){g=Math.min(.78*W,frei);x=W/2;y=u+frei/2;}else{g=Math.min(1.24*W,frei/.6);x=.56*W;y=u+g/2;}}
    else if(ku){var li=t.offsetLeft+t.offsetWidth+.025*W,re=W-Math.max(24,.04*W);g=Math.min(.7*sv,re-li);x=(li+re)/2;y=.5*sv;}
    else{var gr=t.offsetLeft-.035*W;g=Math.min(1.16*sv,2*(gr-.13*W));x=gr-g/2;y=.5*sv;}
    var o=el.kgOrt;if(o){x=o.x;y=o.y;g=o.g;} /* Wandbild: Kugel im runden Fenster, Tasse auf dem Tisch */
    s.D={x0:x,y0:y,d0:g,x1:(W-a[0]*k)/2+m[0]*a[0]*k+(c[0]-.5)*b,y1:(H-a[1]*k)*OY+m[1]*a[1]*k+(c[1]-.5)*b,d1:c[2]*b,c:c,B:g/c[2],rot:ku?-64:-28,glas:!!(o&&o.hub),bogen:ku?Math.max(.07*H,o&&o.hub?1.4*(o.hub-.25*(y-((H-a[1]*k)*OY+m[1]*a[1]*k+(c[1]-.5)*b))):0):0} /* hub: Die Kugel steigt zuerst ganz aus dem Glas (waende.js) */;
    var z=s.kg.style;z.width=z.height=s.D.B.toFixed(1)+"px";z.transformOrigin=100*c[0]+"% "+100*c[1]+"%";s.kg.firstElementChild.style.transformOrigin=z.transformOrigin;
    s.wa.style.setProperty("--kx",x.toFixed(0)+"px");s.wa.style.setProperty("--ky",y.toFixed(0)+"px");s.wa.style.setProperty("--kr",(g*.95).toFixed(0)+"px");
  };
  s.fliege=function(e){
    var D=s.D,W=s.W,H=s.H-s.U,q=weich(.03,.92,e),g=Math.pow(D.d1/D.d0,q),v=1-Math.pow(1-q,1.6),x=D.x0+(D.x1-D.x0)*v,y=D.y0+(D.y1-D.y0)*v-D.bogen*Math.sin(Math.PI*v),o=weich(.12,1,e),r=.42*D.d0*g*(1-o)+Math.hypot(Math.max(x,W-x),Math.max(y,s.H-y))*Math.pow(o,1.4),da=e>=.97,
        z=Math.max(D.d0*g/D.d1,Math.min(r,W-x)/(W-D.x1),Math.min(r,x)/D.x1,Math.min(r,H-y)/(H-D.y1),Math.min(r,y)/D.y1); /* Der Film hängt an Kugel oder Tasse: Seine eigene liegt immer genau unter der fliegenden, darum sieht man nie zwei. Er ist so gross, dass er den Kreis immer füllt, und kommt mit ihr zur Ruhe */
    s.f.style.transform=e>=1||e<=0?"none":"translate3d("+(x-D.x1*z).toFixed(2)+"px,"+(y-D.y1*z).toFixed(2)+"px,0) scale("+z.toFixed(4)+")";
    s.satz.style.opacity=e<=.02?"":(1-weich(.02,.2,e)).toFixed(3);
    s.bild.style.clipPath=e<=0?ZU:e>=1?"none":"circle("+r.toFixed(1)+"px at "+x.toFixed(1)+"px "+y.toFixed(1)+"px)";
    s.kg.style.transform="translate3d("+(x-D.c[0]*D.B).toFixed(2)+"px,"+(y-D.c[1]*D.B).toFixed(2)+"px,0) scale("+g.toFixed(4)+")";
    if(el.wFlug)el.wFlug(e,x,y,r); /* Wandbild mit rundem Fenster: Das Fenster geht mit der Kugel mit (waende.js) */
    s.kg.style.opacity=(1-weich(.93,.99,e)).toFixed(3);s.kg.style.visibility=e>=.99?"hidden":"";s.kg.style.setProperty("--s",(1-q).toFixed(3));
    s.kg.firstElementChild.style.transform="rotate("+(D.rot*(1-(D.glas?weich(.03,.31,e):q))).toFixed(2)+"deg)"; /* aus dem Glas: gerade gedreht, bevor der Film neben ihr erscheint, sonst sähe man seine Kugel am Rand vorstehen */
    if(da!==s.da){s.da=da;s.el.classList.toggle("da",da);if(!da){var fi=s.f.querySelector("video");if(fi&&fi.readyState){try{fi.currentTime=0}catch(x2){}}}} /* zurück an der Wand: Der Film steht wieder am Anfang, sonst wären zwei Kugeln zu sehen */
  };
  /* Die Wand wächst pro Scrollschritt immer um denselben Faktor. Mit 1 durch Abstand (wie eine echte Kamera) schoss der Rahmen am Schluss weg und wirkte wie ein Sprung. Das Bild dahinter bleibt fast stehen und rückt nur so weit nach, dass die Öffnung immer ganz gefüllt ist */
  s.lage=function(e){
    var g=Math.pow(s.S,e),W=s.W,H=s.H,P=s.P,cx=s.zx+(W/2-s.zx)*e,cy=s.zy+(H/2-s.zy)*e,l=cx-(s.zx-s.x)*g,t=cy-(s.zy-s.y0)*g,w=s.w*g,u=cy+(s.y0+s.h-s.zy)*g,
        li=Math.max(0,l),ob=Math.max(0,t),re=Math.min(W,l+w),un=Math.min(H-s.U*(el.hasAttribute("data-wand")?weich(.78,.96,e):weich(0,.7,e)),u) /* Wandbild: Der Film füllt die Tür bis fast zuletzt, erst dann kommt die Fussleiste (sonst stand unter dem Film ein einfarbiger Streifen) */,q=e*e*(3-2*e),h=P.h*(1-s.u*(1-weich(.5,.95,e))) /* u: der helle Streifen unter dem Bild bleibt auch beim Gehen draussen, erst zuletzt kommt er dazu */,k=Math.max(s.k0+(1-s.k0)*q,(re-li)/(P.w*(1+s.bl+s.br)),(un-ob)/h);
    return {g:g,tx:cx-s.zx,ty:cy-s.zy,l:l,t:t,w:w,u:u,k:k,X:zw((cx-s.fx*P.w*k)*(1-q)+P.x*q,re-(1+s.br)*P.w*k,li+s.bl*P.w*k),Y:zw(((t+u)/2-s.fy*P.h*k)*(1-q)+P.y*q,un-h*k,ob)}; /* der Gegenstand (fx, fy) bleibt in der Mitte der Tür, bis man fast drin ist */
  };
  /* e: 0 vor der Tür, 1 hindurch */
  s.geh=function(e){
    if(e===s.e)return;s.e=e;
    if(s.kg){s.fliege(e);return;}
    s.el.classList.toggle("geht",e>0&&e<1);
    if(s.satz){s.satz.style.opacity=e<=.005?"":(1-weich(el.wAus?.005:.02,el.wAus||.2,e)).toFixed(3); /* wAus: Neben den Wandbildern ist der Satz früher weg, bevor Tür und Gegenstände bei ihm sind */if(e<=0||e>.22)s.satz.style.transform="";}
    if(el.wOhne){var ow=e<=0?1:1-weich(.3,.75,e);el.wOhne.style.opacity=ow.toFixed(3);el.wOhne.style.visibility=ow?"":"hidden";}
    if(el.wAus)s.bild.style.background=e>0&&e<.5?"transparent":""; /* sonst schimmert am Türrand je nach Bildschirm ein feiner Strich in der Wandfarbe durch */
    if(e<=0||e>=1){s.wa.style.transform="none";s.f.style.transform=s.P?"translate3d("+s.P.x.toFixed(2)+"px,"+s.P.y.toFixed(2)+"px,0)":"none";s.bild.style.clipPath=e<=0?ZU:"none";}
    else{var a=s.lage(e),r=s.r*a.g;
      s.wa.style.transform="translate3d("+a.tx.toFixed(2)+"px,"+a.ty.toFixed(2)+"px,0) scale("+a.g.toFixed(4)+")";
      s.f.style.transform="translate3d("+a.X.toFixed(2)+"px,"+a.Y.toFixed(2)+"px,0) scale("+a.k.toFixed(4)+")";
      /* Der Satz bleibt beim Losgehen an seinem Platz und blendet aus. Wüchse er mit der Wand, stünden halbe Wörter am Bildrand */
      /* wSchub: Er weicht dabei dem Gegenstand oder der Tür neben ihm aus, in genau dem Mass, wie sie auf ihn zukommen (waende.js) */
      if(s.satz&&e<=.22){var sx=el.wSchub?Math.max(10-s.ta,s.zx+a.tx+(el.wSchub-s.zx)*a.g-el.wSchub):0,sy=el.wAus&&!el.wSchub?Math.min(0,a.t-s.y0):0;s.satz.style.transform="translate("+((s.ta+sx-s.zx-a.tx)/a.g+s.zx-s.ta).toFixed(2)+"px,"+((s.tb+sy-s.zy-a.ty)/a.g+s.zy-s.tb).toFixed(2)+"px) scale("+(1/a.g).toFixed(5)+")";}
      s.bild.style.clipPath="inset("+a.t.toFixed(1)+"px "+(s.W-a.l-a.w).toFixed(1)+"px "+(s.H-a.u).toFixed(1)+"px "+a.l.toFixed(1)+"px round "+r.toFixed(1)+"px "+r.toFixed(1)+"px 0 0)";}
    var da=e>=.97;if(da!==s.da){s.da=da;if(!s.spaet)s.el.classList.toggle("da",da);}
  };
}
/* ---- Einstieg: das Haus der Fenster, in Blender gebaut. 36 Bilder, die Tür und die Bildschirme sind durchsichtig: Dahinter liegen der echte Flug und die laufenden Websites.
   Jedes Bild ist ein Quadrat; quer sieht man den mittleren Streifen (Satz d, 4:3), hochkant die mittlere Spalte (Satz m, 3:4).
   BAHN: pro Bild die Lage eines Bretts (8 x 6 m = 1600 x 1200 px) auf der Wand, SCHIRM: dasselbe auf der Ebene der Bildschirme, TOR: die Türöffnung (links, oben, rechts, unten).
   Alles in Anteilen des Quadrats, fensterbilder.py schreibt die Zahlen. Zwischen zwei Bildern wird das frühere entlang der Wand weitergezogen, darum läuft der Anflug auch mit wenigen Bildern stufenlos ---- */
var BAHN=/*BAHN*/[[0.000281484,1.09272e-05,0.2265,2.62876e-05,0.000267133,0.38934,6.10515e-05,2.18518e-05,1.0],[0.000304712,1.25669e-05,0.20456,2.9685e-05,0.000288774,0.37792,6.96883e-05,2.51327e-05,1.0],[0.000329931,1.44168e-05,0.17881,3.30369e-05,0.00031256,0.35978,7.84132e-05,2.88407e-05,1.0],[0.000357118,1.64278e-05,0.15068,3.62505e-05,0.000338445,0.33609,8.69309e-05,3.28563e-05,1.0],[0.0003861,1.85555e-05,0.12167,3.91454e-05,0.000366383,0.30786,9.47499e-05,3.71108e-05,1.0],[0.000416571,2.07013e-05,0.09328,4.15628e-05,0.000396116,0.27607,0.000101302,4.14077e-05,1.0],[0.00044799,2.2725e-05,0.0669,4.32583e-05,0.000427202,0.24173,0.000105875,4.54462e-05,1.0],[0.000479737,2.44819e-05,0.04358,4.40166e-05,0.000459153,0.20583,0.000107792,4.89563e-05,1.0],[0.000511157,2.58069e-05,0.02387,4.36787e-05,0.000491441,0.16931,0.000106576,5.16128e-05,1.0],[0.000541734,2.65748e-05,0.00763,4.21242e-05,0.000523634,0.13294,0.000102003,5.31571e-05,1.0],[0.000571256,2.67124e-05,-0.00592,3.94059e-05,0.000555541,0.09718,9.43173e-05,5.34379e-05,1.0],[0.000599903,2.62181e-05,-0.01809,3.56643e-05,0.000587246,0.06215,8.41274e-05,5.2447e-05,1.0],[0.000628148,2.51561e-05,-0.03041,3.11258e-05,0.000619062,0.02765,7.2206e-05,5.03163e-05,1.0],[0.000656778,2.36001e-05,-0.04436,2.61055e-05,0.000651498,-0.0068,5.94827e-05,4.72053e-05,1.0],[0.000686748,2.16916e-05,-0.06119,2.0917e-05,0.000685228,-0.04183,4.68166e-05,4.33888e-05,1.0],[0.000719042,1.95447e-05,-0.08185,1.58696e-05,0.000720951,-0.07811,3.49075e-05,3.90872e-05,1.0],[0.000754634,1.72423e-05,-0.10698,1.12196e-05,0.00075941,-0.11634,2.4276e-05,3.44885e-05,1.0],[0.000794486,1.4862e-05,-0.13703,7.17567e-06,0.000801365,-0.1572,1.52864e-05,2.97278e-05,1.0],[0.000839616,1.24517e-05,-0.17236,3.92064e-06,0.000847678,-0.2014,8.2331e-06,2.49042e-05,1.0],[0.000891058,1.00321e-05,-0.21331,1.59427e-06,0.000899265,-0.24969,3.30287e-06,2.00615e-05,1.0],[0.000950035,7.60579e-06,-0.26032,3.35882e-07,0.000957201,-0.30291,6.88212e-07,1.52116e-05,1.0],[0.00101721,5.16266e-06,-0.31378,1.12922e-08,0.00102232,-0.3617,2.06204e-08,1.03263e-05,1.0],[0.00109244,2.86585e-06,-0.37395,-3.46945e-20,0.00109529,-0.42664,5.30383e-20,5.7317e-06,1.0],[0.0011772,1.18021e-06,-0.44176,0.0,0.00117839,-0.4997,-2.45802e-20,2.36042e-06,1.0],[0.00127361,2.04571e-07,-0.51889,0.0,0.00127382,-0.58239,0.0,4.09143e-07,1.0],[0.00138429,0.0,-0.60743,0.0,0.00138429,-0.67665,-4.17716e-20,0.0,1.0],[0.00151103,0.0,-0.70882,0.0,0.00151103,-0.78437,0.0,0.0,1.0],[0.00165708,0.0,-0.82566,0.0,0.00165707,-0.90851,3.48955e-20,0.0,1.0],[0.00182744,0.0,-0.96195,0.0,0.00182743,-1.05332,0.0,0.0,1.0],[0.00202899,0.0,-1.12319,0.0,0.00202899,-1.22464,0.0,0.0,1.0],[0.00227149,0.0,-1.31719,1.38778e-19,0.00227148,-1.43076,-5.09131e-20,0.0,1.0],[0.00256921,0.0,-1.55537,1.38778e-19,0.00256921,-1.68383,-4.50132e-20,0.0,1.0],[0.002944,0.0,-1.8552,-2.77556e-19,0.002944,-2.0024,7.85654e-20,0.0,1.0],[0.00343087,0.0,-2.2447,0.0,0.00343088,-2.41625,0.0,0.0,1.0],[0.00408996,0.0,-2.77197,0.0,0.00408997,-2.97647,0.0,0.0,1.0],[0.00503361,0.0,-3.52689,2.77556e-19,0.00503362,-3.77857,-4.59504e-20,0.0,1.0]]/*ENDE*/,SCHIRM=/*SCHIRM*/[[0.000281418,1.09288e-05,0.22652,2.62844e-05,0.000267077,0.38935,6.10419e-05,2.18569e-05,1.0],[0.000304631,1.25685e-05,0.20458,2.96669e-05,0.000288718,0.37793,6.96573e-05,2.51379e-05,1.0],[0.000329854,1.44024e-05,0.17884,3.30373e-05,0.000312458,0.3598,7.84099e-05,2.88058e-05,1.0],[0.000357011,1.64301e-05,0.15071,3.62316e-05,0.000338365,0.33611,8.6892e-05,3.28642e-05,1.0],[0.000385995,1.85557e-05,0.12171,3.91439e-05,0.000366282,0.30789,9.47364e-05,3.71011e-05,1.0],[0.000416426,2.06925e-05,0.09334,4.15408e-05,0.00039598,0.27612,0.000101259,4.13849e-05,1.0],[0.000447838,2.27096e-05,0.06698,4.32412e-05,0.000427053,0.24179,0.000105841,4.543e-05,1.0],[0.000479551,2.44672e-05,0.04368,4.40008e-05,0.00045897,0.20591,0.00010775,4.89283e-05,1.0],[0.000510952,2.57937e-05,0.02398,4.36577e-05,0.000491235,0.16941,0.000106528,5.15887e-05,1.0],[0.000541488,2.65633e-05,0.00777,4.21051e-05,0.000523395,0.13306,0.000101947,5.3124e-05,1.0],[0.000570998,2.67117e-05,-0.00576,3.93925e-05,0.000555298,0.09732,9.42815e-05,5.34224e-05,1.0],[0.000599608,2.62101e-05,-0.0179,3.56466e-05,0.000586955,0.06233,8.40854e-05,5.24242e-05,1.0],[0.000627809,2.51323e-05,-0.03018,3.11103e-05,0.000618719,0.02786,7.21662e-05,5.02664e-05,1.0],[0.000656419,2.35865e-05,-0.0441,2.60915e-05,0.00065114,-0.00656,5.94543e-05,4.71703e-05,1.0],[0.000686345,2.16874e-05,-0.0609,2.09039e-05,0.00068483,-0.04154,4.67889e-05,4.3367e-05,1.0],[0.000718591,1.95251e-05,-0.08151,1.58623e-05,0.000720493,-0.07778,3.48869e-05,3.90519e-05,1.0],[0.000754141,1.72314e-05,-0.1066,1.12107e-05,0.00075891,-0.11596,2.42612e-05,3.44639e-05,1.0],[0.000793945,1.48592e-05,-0.1366,7.17535e-06,0.000800823,-0.15677,1.52898e-05,2.97127e-05,1.0],[0.000839006,1.2449e-05,-0.17187,3.91723e-06,0.000847061,-0.2009,8.23929e-06,2.48897e-05,1.0],[0.000890359,1.00207e-05,-0.21275,1.59073e-06,0.000898556,-0.24911,3.29949e-06,2.00467e-05,1.0],[0.000949249,7.59383e-06,-0.25968,3.39058e-07,0.000956401,-0.30225,6.99942e-07,1.51963e-05,1.0],[0.00101628,5.15691e-06,-0.31304,1.13015e-08,0.00102139,-0.36093,2.06388e-08,1.03148e-05,1.0],[0.00109137,2.86382e-06,-0.3731,0.0,0.00109423,-0.42575,-2.65447e-20,5.72764e-06,1.0],[0.00117597,1.17699e-06,-0.44078,0.0,0.00117715,-0.49866,0.0,2.35397e-06,1.0],[0.00127218,2.04803e-07,-0.51774,0.0,0.00127238,-0.58117,0.0,4.09605e-07,1.0],[0.00138259,0.0,-0.60607,0.0,0.00138259,-0.6752,-4.1823e-20,0.0,1.0],[0.001509,0.0,-0.7072,0.0,0.001509,-0.78265,-3.83195e-20,0.0,1.0],[0.00165464,0.0,-0.82371,0.0,0.00165463,-0.90644,3.49468e-20,0.0,1.0],[0.00182447,0.0,-0.95958,0.0,0.00182448,-1.0508,-6.33871e-20,0.0,1.0],[0.00202534,0.0,-1.12027,1.38778e-19,0.00202534,-1.22154,-5.71006e-20,0.0,1.0],[0.00226691,0.0,-1.31353,0.0,0.00226692,-1.42688,0.0,0.0,1.0],[0.00256338,0.0,-1.5507,1.38778e-19,0.00256338,-1.67887,-4.51156e-20,0.0,1.0],[0.00293633,0.0,-1.84906,0.0,0.00293633,-1.99588,0.0,0.0,1.0],[0.00342048,0.0,-2.23638,0.0,0.00342047,-2.4074,0.0,0.0,1.0],[0.00407517,0.0,-2.76014,-2.77556e-19,0.00407517,-2.9639,5.67574e-20,0.0,1.0],[0.00501124,-1.03933e-09,-3.50899,2.77556e-19,0.00501125,-3.75956,-4.61554e-20,-2.07866e-09,1.0]]/*ENDE*/,TOR=/*TOR*/[[0.3576,0.490183,0.484197,0.665428],[0.346357,0.486317,0.481245,0.673064],[0.333022,0.477477,0.476989,0.676441],[0.31901,0.464905,0.472819,0.676781],[0.305763,0.449686,0.470099,0.675146],[0.294572,0.432747,0.470007,0.672413],[0.286506,0.414941,0.473441,0.669377],[0.282253,0.396399,0.480969,0.666717],[0.281968,0.377907,0.492652,0.664995],[0.285238,0.360238,0.508328,0.664621],[0.291186,0.343625,0.527295,0.665839],[0.29859,0.328076,0.548182,0.668717],[0.306194,0.313421,0.569826,0.673168],[0.312857,0.299379,0.591185,0.679022],[0.317742,0.285638,0.611481,0.686082],[0.320326,0.271913,0.63025,0.694178],[0.320385,0.25797,0.647317,0.703198],[0.317915,0.243634,0.662744,0.713122],[0.313048,0.228797,0.67673,0.723982],[0.306026,0.213378,0.689607,0.735889],[0.297077,0.197313,0.701714,0.748989],[0.28649,0.180596,0.713467,0.763457],[0.274598,0.162968,0.725402,0.77911],[0.261784,0.143718,0.738216,0.79547],[0.247938,0.122854,0.752062,0.81282],[0.232921,0.100325,0.767079,0.83148],[0.21666,0.0759994,0.783339,0.85166],[0.199021,0.0496008,0.800979,0.87355],[0.179796,0.0208333,0.820204,0.89742],[0.158731,-0.0106951,0.841269,0.92356],[0.135526,-0.0454243,0.864474,0.95236],[0.109793,-0.0839228,0.890207,0.9843],[0.0810714,-0.126907,0.918929,1.01995],[0.0487577,-0.175259,0.951242,1.06005],[0.0120871,-0.230142,0.987913,1.10556],[-0.0299379,-0.293025,1.02994,1.15773]]/*ENDE*/,NH=36;
function misch(L,f){var i=Math.min(L.length-1,Math.floor(f)),a=f-i,p=L[i],q=L[Math.min(L.length-1,i+1)];return a?p.map(function(v,k){return v+(q[k]-v)*a}):p;}
function mal3(a,b){var r=[],i,k;for(i=0;i<3;i++)for(k=0;k<3;k++)r.push(a[3*i]*b[k]+a[3*i+1]*b[3+k]+a[3*i+2]*b[6+k]);return r;}
function um3(m){var a=m[0],b=m[1],c=m[2],e=m[3],f=m[4],g=m[5],h=m[6],i=m[7],j=m[8],D=a*(f*j-g*i)-b*(e*j-g*h)+c*(e*i-f*h);return [(f*j-g*i)/D,(c*i-b*j)/D,(b*g-c*f)/D,(g*h-e*j)/D,(a*j-c*h)/D,(c*e-a*g)/D,(e*i-f*h)/D,(b*h-a*i)/D,(a*f-b*e)/D];}
function punkt(m,x,y){var w=m[6]*x+m[7]*y+m[8];return [(m[0]*x+m[1]*y+m[2])/w,(m[3]*x+m[4]*y+m[5])/w];}
function stil(m){return "matrix3d("+[m[0],m[3],0,m[6],m[1],m[4],0,m[7],0,0,1,0,m[2],m[5],0,m[8]].map(function(v){return +v.toPrecision(9)}).join(",")+")";}
function buehne(Q){return [Q.S,0,Q.ox,0,Q.S,Q.oy,0,0,1];}
var HM=null; /* Handy: Anfang des Hauses, gemessen aus schau.css (--S0, --ox0, --oy0). Dort steht die Rechnung, damit das stehende erste Bild ohne Skript genau gleich liegt */
function quadrat(W,H,satz,e){ /* Lage des ganzen Quadrats auf der Bühne. In niedrigen Fenstern rückt der Ausschnitt so, dass die oberen Fenster unter der Kopfzeile und die Schwelle der Tür zu sehen sind.
     Reicht die Höhe nicht, bleiben die Fenster ganz und die Schwelle liegt knapp unter dem Rand (Christs Laptop: 1220 × 497). Erst bei sehr flachen Fenstern (tief) bekommt die Kopfzeile einen festen Grund.
     Hochkant (29.12.2026): Am Anfang ist die ganze Wand zu sehen, vom Schild bis zum rechten Bildschirm. Dafür ist das Quadrat kleiner als die Bühne (HM.S), oben und unten decken zwei weiche Ränder ab.
     Beim Anflug wächst es bis zur vollen Grösse (b: 0 am Anfang, 1 ab einem Drittel des Wegs) */
  var m=satz==="m",Sc=1024*(m?Math.max(W/768,H/1024):Math.max(W/1024,H/768)),b=m?weich(0,.34,e):1,S=m&&HM?HM.S+(Sc-HM.S)*b:Sc,f=H/S,mitte=(1-f)/2,vt=mitte,tief=false;
  if(f<1&&satz==="d"){var kopf=84/S;vt=Math.min(mitte,.318-kopf);if(vt+f<.705){vt=Math.min(mitte,.318-72/S);if(vt+f<.64){vt=Math.min(.705-f,mitte+.02);tief=vt+kopf>.322;}}vt=zw(vt,0,1-f);}
  var ox=(W-S)/2,oy;
  if(m){ /* hochkant folgt der Ausschnitt unserem Schild: Es beginnt dort, wo auch die Überschrift beginnt, bleibt beim Anflug ganz im Bild, und rechts haben die Fenster mehr Platz (Anfang gleich in schau.css bei .hf).
            Die Bilder reichen von 0.125 bis 0.96875 des Quadrats; ganz rechts (über 0.875) schaut man nur am Anfang hin */
    var R=.875+.09375*(1-b),lo=W-R*S,hi=-.125*S,sl=ox+S*punkt(misch(BAHN,e*(NH-1)),482,160)[0]-Math.max(20,.05*W);ox-=zw(sl,ox-hi,ox-lo)*(sl<0?1-weich(.35,.6,e):1);
    oy=-(Sc-H)/2;if(HM)oy=HM.oy+(oy-HM.oy)*b;}
  else{vt=mitte+(vt-mitte)*(1-weich(.15,.7,e));oy=-vt*S;}
  return {S:S,ox:ox,oy:oy,tief:tief,b:b};
}
function Haus(el,still){
  var s=this,q=function(x){return el.querySelector(x)},cv=q(".hf-cv"),brett=q(".hf-brett"),live=q(".hf-live"),im=q(".hf-0 img"),halt1=q(".hf-halt"),G=still?null:new Folge(cv,"haus",NH,[],true),satz="d",
      A5=[].slice.call(el.querySelectorAll(".anz")).map(function(a){return {el:a,v:a.querySelector("video"),da:false};}),bereit=false,laufen=false,an=false;
  s.el=el;s.b=q(".sz-b");s.wa=q(".hf");s.bild=q(".sz-bild");s.f=q(".sz-f");s.film=true;s.e=-1;s.y=0;s.L=0;s.F=1;s.M=1;s.k=1;
  if(G){G.neu=function(){var e=s.e;s.e=-1;s.geh(e<0?0:e);};G.nurVor=true;
    /* erst umschalten, wenn die Websites in den Fenstern und der Film in der Tür als Bild da sind: sonst wären dort kurz Löcher */
    var L=[].slice.call(el.querySelectorAll(".anz img,.sz-f img")).map(function(b){return b.decode?b.decode().catch(function(){}):Promise.resolve();});
    Promise.all(L).then(function(){bereit=true;G.neu();});}
  s.messe=function(){
    var W=s.b.clientWidth,H=s.b.clientHeight,v=H>=W?.8:16/9,P={};P.w=Math.max(W,H*v);P.h=P.w/v;P.x=(W-P.w)/2;P.y=(H-P.h)/2;s.W=W;s.H=H;s.P=P;s.v=v;
    s.f.style.width=P.w.toFixed(2)+"px";s.f.style.height=P.h.toFixed(2)+"px";s.bild.style.clipPath="none";
    satz=W/H<.9?"m":"d";HM=null;
    if(satz==="m"){var pr=d.createElement("i");pr.style.cssText="position:absolute;visibility:hidden;left:var(--ox0);top:var(--oy0);width:var(--S0);height:0";s.wa.appendChild(pr);
      var r1=pr.getBoundingClientRect(),r0=s.wa.getBoundingClientRect();if(r1.width>1)HM={S:r1.width,ox:r1.left-r0.left,oy:r1.top-r0.top};pr.remove();}
    var Q=quadrat(W,H,satz,0),bh=(satz==="m"?1:.75)*Q.S,y0=Q.oy+(satz==="m"?0:.125*Q.S);root.classList.toggle("tief",Q.tief); /* das stehende erste Bild liegt genau wie die Bildfolge */
    var bw=(satz==="m"?.84375:1)*Q.S;im.style.objectPosition=HM?"":(Math.abs(W-bw)<.5?50:zw(100*(Q.ox+(satz==="m"?.125*Q.S:0))/(W-bw),0,100)).toFixed(2)+"% "+(Math.abs(H-bh)<.5?50:zw(100*y0/(H-bh),0,100)).toFixed(2)+"%"; /* hochkant legt schau.css das Bild selbst (HM) */
    if(G){s.k=G.flaeche(satz,W,H,satz==="m"?1280:1600);G.lade();A5.forEach(function(x){var r=x.el,l=parseFloat(r.style.left),t=parseFloat(r.style.top),m=mal3(buehne(Q),SCHIRM[0]),c=punkt(m,l,t),d1=punkt(m,l+parseFloat(r.style.width),t+parseFloat(r.style.height));x.sicht=c[0]<W-8&&d1[0]>8&&d1[1]>0;});}
    s.e=-1;if(still)s.geh(0);
  };
  /* der Film in der Tür: am Anfang klein und an die Tür geheftet, am Ende bildschirmfüllend. Er deckt die Öffnung immer ganz */
  function film(f,Q){
    var P=s.P,t0=TOR[0],q0=quadrat(s.W,s.H,satz,0),r=misch(TOR,f),l=Q.ox+Q.S*r[0],o=Q.oy+Q.S*r[1],re=Q.ox+Q.S*r[2],un=Q.oy+Q.S*r[3],e=f/(NH-1),g=e*e*(3-2*e),A=satz==="m"?[1.12,.5,.52]:[1.12,.60,.52],k0=A[0]*(t0[3]-t0[1])*q0.S/P.h, /* am Anfang sieht man durch die Tür genau die Terrasse am See (gleich in fensterbilder.py) */
        L=Math.max(0,l),O=Math.max(0,o),X=Math.min(s.W,re),U=Math.min(s.H,un),k=Math.max(k0+(1-k0)*g,1.02*(X-L)/P.w,1.02*(U-O)/P.h),x=(l+re)/2-A[1]*P.w*k,y=(o+un)/2-A[2]*P.h*k;
    x=zw(x+(P.x-x)*g,X-P.w*k,L);y=zw(y+(P.y-y)*g,U-P.h*k,O);s.f.style.transform="translate3d("+x.toFixed(2)+"px,"+y.toFixed(2)+"px,0) scale("+k.toFixed(5)+")";el.tor=[L,O,X,U]; /* fürs Prüfskript */
  }
  function steht(){s.f.style.transform="translate3d("+s.P.x.toFixed(2)+"px,"+s.P.y.toFixed(2)+"px,0)";}
  /* e: 0 vor dem Haus, 1 durch die Tür */
  s.geh=function(e){
    if(e===s.e)return;s.e=e;var durchs=e>=1;el.classList.toggle("geht",e>0&&e<1);el.classList.toggle("weg",e>.05);
    s.wa.style.visibility=durchs?"hidden":"visible";spiel();if(durchs){steht();return;}
    var Q=quadrat(s.W,s.H,satz,e),k=s.k,f=e*(NH-1),da=false,B=buehne(Q);
    if(G){G.rahmen=satz==="m"?{x:(Q.ox+.125*Q.S)*k,y:Q.oy*k,w:.84375*Q.S*k,h:Q.S*k}:{x:Q.ox*k,y:(Q.oy+.125*Q.S)*k,w:Q.S*k,h:.75*Q.S*k};
      da=G.zeichne(1+Math.floor(f+1e-6),1,.5,.5);if(da&&bereit&&!s.laeuft){s.laeuft=true;s.wa.classList.add("laeuft");spiel();}}
    if(!s.laeuft){f=0;Q=quadrat(s.W,s.H,satz,0);B=buehne(Q);}
    else{var n=G.ist-1;cv.style.transform=Math.abs(f-n)<1e-4?"none":stil(mal3(mal3(B,mal3(misch(BAHN,f),um3(BAHN[n]))),um3(B)));live.style.transform=stil(mal3(B,misch(SCHIRM,f)));}
    var ra=HM?Q.b.toFixed(4):"0";if(ra!==s.ra){s.ra=ra;s.wa.style.setProperty("--a",ra);} /* die Ränder oben und unten (hf-r) schrumpfen mit dem Wachsen des Quadrats */
    /* die Überschrift bleibt stehen und ist weg, bevor unser Schild bei ihr ankommt; mitgezogen war sie links angeschnitten («reten ie ein.») */
    brett.style.opacity=e<=.015?"":(1-weich(.015,.1,e)).toFixed(3);brett.style.visibility=e>=.1?"hidden":"";film(f,Q);
  };
  /* die Websites in den Fenstern laufen, solange man vor dem Haus ist */
  function spiel(){
    var ja=laufen&&!halt&&s.laeuft&&s.e<.92&&!d.hidden;if(ja===an)return;an=ja;
    A5.forEach(function(x){if(!x.sicht)return;if(ja){if(!x.v.getAttribute("src")){x.v.src=x.v.getAttribute("data-f");x.v.addEventListener("playing",function(){x.v.classList.add("sichtbar")});}var r=x.v.play();if(r&&r.catch)r.catch(function(){});}else x.v.pause();});
  }
  s.los=function(){laufen=true;spiel();};s.spiel=function(){an=!an;spiel();an=laufen&&!halt&&s.laeuft&&s.e<.92&&!d.hidden;};
  if(!still){var los=function(){setTimeout(s.los,900)};if(d.readyState==="complete")los();else addEventListener("load",los);d.addEventListener("visibilitychange",spiel);
    if(halt1)halt1.addEventListener("click",function(){halt=!halt;knoepfe();bilder();if(halt)P.forEach(function(x){x.v.pause()});else{jetzt=-1;welche();}spiel();});}
  s.halt1=halt1;
}
/* der Weg der Szenen in Pixeln: direkt aus schau.css gemessen, die Zahlen stehen nur dort */
function wege(wo){var p=d.createElement("i"),g={};p.style.cssText="position:fixed;left:0;top:0;width:0;visibility:hidden";wo.appendChild(p); /* pro Szene gemessen: ab der dritten Tür ist der Gang kürzer (--gf) */
  ["lesen","gang","anflug","bar","halle"].forEach(function(n){p.style.height=n==="gang"?"calc(var(--gf,1)*var(--gang))":"var(--"+n+")";g[n]=p.getBoundingClientRect().height;});p.remove();return g;}
var halt=ruhig||sparen,jetzt=-1,P=[],T=flug?[].slice.call(d.querySelectorAll(".sz")).map(function(e){return e.getAttribute("data-art")==="bar"?new Haus(e):new Tuer(e)}):[],Z=[],
    fest=!flug&&d.querySelector(".sz-bar")?new Haus(d.querySelector(".sz-bar"),true):null; /* ohne Bewegung: das Haus steht, die Schrift klebt trotzdem auf der Wand */

/* ---- Barfussbar und Halle: hinter der Tür läuft ein echter Drohnenflug, Bild für Bild mit dem Scrollen ---- */
T.forEach(function(s,nr){
  var art=s.el.getAttribute("data-art"),F=null,auf=false;
  if(art==="bar"||art==="halle"){
    F=new Folge(s.el.querySelector(".sz-cv"),art==="bar"?"tuer":"halle",art==="bar"?64:72,[]);s.F0=F;s.spaet=art==="bar";
    if(nr)io(s.el,function(es){if(es.some(function(e){return e.isIntersecting}))F.lade();},{rootMargin:"160% 0px"});
    else{addEventListener("scroll",F.lade,{passive:true,once:true});addEventListener("load",function(){setTimeout(F.lade,sparen?6000:500);});}
  }
  s.setze=function(y){
    s.y=y;var e=klemm((y-s.L)/s.F),p=klemm((y-s.L-s.F)/s.M);
    if(F){
      var N=art==="bar"?64:72,vor=art==="bar"?7:1,f=e<1?1+vor*e*e:1+vor+(N-1-vor)*gerade(0,art==="bar"?.86:1,p),da=F.zeichne(f,art==="bar"?1+.26*Math.pow(gerade(.6,.86,p),2):1,.62,.42);
      if(da&&!F.sicht){F.sicht=true;s.f.lastElementChild.classList.add("sichtbar");} /* bis dahin steht das erste Bild des Films da */
      if(s.spaet){var z=p>.8;if(z!==auf){auf=z;s.el.classList.toggle("da",z);}}
      F.ruhe(y>s.L+s.F+s.M+innerHeight*1.2);
    }
    s.geh(e);
    if(art==="halle"&&e>=1&&s.P.h>s.H+4)s.f.style.transform="translate3d("+s.P.x.toFixed(2)+"px,"+((s.H-s.P.h)*(.82*(1-weich(.16,.38,p))+.5*weich(.70,.82,p))).toFixed(2)+"px,0)"; /* niedriges Fenster: Die Kamera schaut dem Ball nach oben nach */
    welche();
  };
  if(F)F.neu=function(){s.t.nochmal()};
  s.t=new Takt(function(){return zw(-s.el.getBoundingClientRect().top,-1,s.el.offsetHeight)},s.setze);
});

/* ---- Entwürfe: Es läuft immer nur der Film, der gerade den Bildschirm füllt ---- */
var P=[].slice.call(d.querySelectorAll(".sp")).map(function(el){return {el:el,v:el.querySelector("video"),c:el.querySelector(".bb-ctl"),s:T.filter(function(t){return t.el===el})[0],ersatz:false};}),W=0,H=0,LH=0,OY=0; /* OY: Tablet hochkant, der Film ist höher als der Platz. Dort steht seine Mitte im Bild (.5), sonst sein Anfang (0) */ /* LH: Höhe der Leiste unter dem Beispiel; der Film hat den Platz darüber */
P.forEach(function(p){
  p.v.addEventListener("playing",function(){p.v.classList.add("sichtbar")});
  p.v.addEventListener("timeupdate",function(){if(p.v.duration)p.c.style.setProperty("--p",(p.v.currentTime/p.v.duration).toFixed(3))});
  p.c.addEventListener("click",function(){halt=!halt;knoepfe();bilder();if(halt)P.forEach(function(x){x.v.pause()});else{jetzt=-1;welche();}});
  p.c.addEventListener("focus",function(){if(flug&&p.s&&p.s.e<.97)hin(p.s);});
});
function knoepfe(){P.map(function(p){return p.c}).concat(T[0]&&T[0].halt1||[]).forEach(function(c){c.firstElementChild.innerHTML=halt?PLAY:PAUSE;c.setAttribute("aria-label",c.getAttribute(halt?"data-aus":"data-an"));});}
/* Für jede Bildschirmform gibt es eine eigene Aufnahme: Der Entwurf füllt den Bildschirm, nichts wird abgeschnitten */
function form(){var v=W/Math.max(1,H-LH);return v<.539?"handy768":v<.607?"handy682":v<1?"handy604":v<1.67?"pc1016":v<1.88?"pc904":v<2.17?"pc800":"pc680";}
function url(p,x){return A+"ev-"+p.el.getAttribute("data-k")+"-"+form()+x+V;}
function setzeBild(pic,u){[].forEach.call(pic.querySelectorAll("source,img"),function(e){var a=e.tagName==="IMG"?"src":"srcset";if(e.getAttribute(a)!==u)e.setAttribute(a,u);});}
/* In der Tür steht nur das Bild des Betriebs; beim Durchgehen dasselbe, dann startet der Film mit der Website. Ohne Film (angehalten, Datensparen) gleich die ganze Website */
function bilder(){P.forEach(function(p){var o=p.el.wOhne,u=url(p,o?"-ohne.webp":"-bild.webp");setzeBild(p.el.querySelector(".wa-b"),u);setzeBild(p.el.querySelector(".sz-f picture"),url(p,flug&&!halt&&!p.ersatz?"-bild.webp":".webp"));if(o&&o.getAttribute("src")!==u)o.src=u;});} /* wOhne: im Fenster dasselbe Bild ohne das grosse Wort, das dort angeschnitten wäre (waende.js) */
/* Startet der Film nicht (langsames Netz), steht die fertige Website als Bild da */
function ersatz(p){if(!p.ersatz&&!p.v.classList.contains("sichtbar")){p.ersatz=true;bilder();}}
function quelle(p){var u=url(p,".mp4");if(p.v.getAttribute("src")!==u){p.v.classList.remove("sichtbar");p.v.preload="auto";p.v.src=u;}}
function welche(){
  if(!P.length||!W)return;var neu=-1,h=innerHeight,i,n;
  if(flug)for(i=0;i<P.length;i++){n=P[i].el.nextElementSibling;if(P[i].s.e>=.97&&n.getBoundingClientRect().top>h*.3)neu=i;}
  else P.forEach(function(p,i){var r=p.el.querySelector(".sz-f").getBoundingClientRect();if(r.top<h*.5&&r.bottom>h*.5)neu=i;});
  if(!halt)P.forEach(function(p,i){var t=p.el.getBoundingClientRect();if(flug?t.top<h*1.6&&t.bottom>0:i===neu)quelle(p);});
  if(neu===jetzt)return;
  if(jetzt>=0)P[jetzt].v.pause();
  var ab=neu>jetzt||jetzt<0;jetzt=neu;if(neu<0||halt||P[neu].demo)return;
  var q=P[neu],v=q.v;if(ab){try{v.currentTime=0}catch(e){}}var r=v.play();if(r&&r.catch)r.catch(function(e){var n=e&&e.name;if(n==="NotAllowedError"){if(!halt){halt=true;knoepfe();bilder();}}else if(n!=="AbortError")ersatz(q)}); /* gesperrt (iPhone im Stromsparmodus): Taste zeigt «Abspielen», ein Tippen startet den Film */
  setTimeout(function(){if(jetzt===neu&&!halt&&!q.demo)ersatz(q)},2800);
}
/* 30.12.2026 Astra: Solange eine Demo offen ist, steht der Film dahinter still. Beim Schliessen läuft er weiter, ausser man hat ihn selbst angehalten */
d.addEventListener("demo",function(ev){var p=P.filter(function(x){return x.el.contains(ev.target)})[0];if(!p)return;p.demo=ev.detail;
  if(p.demo)p.v.pause();else if(!halt&&P[jetzt]===p){var r=p.v.play();if(r&&r.catch)r.catch(function(){});}});
d.addEventListener("visibilitychange",function(){if(jetzt>=0&&!halt){if(d.hidden)P[jetzt].v.pause();else if(!P[jetzt].demo)P[jetzt].v.play().catch(function(){});}});

function messe(){
  var b=d.querySelector(".sz-b");W=b.clientWidth;H=flug?b.clientHeight:P.length?P[0].el.querySelector(".sz-f").clientHeight:1;LH=flug&&P.length?P[0].el.querySelector(".lb").offsetHeight:0;OY=flug&&W<H&&W/(H-LH)>.7?.5:0;root.style.setProperty("--oy",OY*100+"%");bilder();
  if(w.KSwaende)w.KSwaende(); /* Wandbilder setzen Tür und Satz, erst dann wird gemessen (waende.js) */
  if(fest)fest.messe();
  T.forEach(function(s){var a=s.el.getAttribute("data-art"),g=wege(s.el);s.L=a==="bar"?0:g.lesen;s.F=a==="bar"?g.anflug:g.gang;s.M=a==="bar"?g.bar:a==="halle"?g.halle:1;s.el.weg=[s.L,s.F,s.M];s.messe();if(s.F0)s.F0.groesse(s.H>=s.W,s.P.w,s.P.w/s.P.h);});
}
function hin(s){scrollTo({behavior:"instant",top:Math.round(s.el.getBoundingClientRect().top+scrollY+s.L+s.F+(s.spaet?s.M*.95:6))});}
function alle(sofort){if(!flug){welche();return;}T.forEach(function(s){s.t.los(sofort===true)});}
function neu(){messe();alle(true);}
if(P.length){
  knoepfe();neu();
  addEventListener("scroll",function(){alle()},{passive:true});addEventListener("resize",neu);addEventListener("load",neu);if(d.fonts&&d.fonts.ready)d.fonts.ready.then(neu);
  /* Links zu weit entfernten Abschnitten springen direkt hin, statt durch alle Türen zu rasen */
  /* Fenster am Haus: ein Klick führt durch die Tür direkt in den Entwurf, ohne den ganzen Weg zu scrollen */
  [].forEach.call(d.querySelectorAll(".anz,.ub-k"),function(a){a.addEventListener("click",function(e){
    var z=T.filter(function(s){return s.el.getAttribute("data-k")===a.getAttribute("data-k")})[0];if(!z)return;e.preventDefault();
    scrollTo({top:Math.round(z.el.getBoundingClientRect().top+scrollY+z.L+z.F+12),behavior:"instant"});history.replaceState(null,"",a.hash);var h=z.el.querySelector("h2");if(h){h.tabIndex=-1;h.focus({preventScroll:true});}});});
  d.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest('a[href^="#"]'),z=a&&a.hash.length>1&&d.getElementById(a.hash.slice(1));if(!z||e.defaultPrevented)return;var y=z.getBoundingClientRect().top;
    if(Math.abs(y)<2.5*innerHeight)return;e.preventDefault();scrollTo({top:Math.round(y+scrollY),behavior:"instant"});history.replaceState(null,"",a.hash);var f=z.querySelector("h1,h2");if(f){f.tabIndex=-1;f.focus({preventScroll:true});}});
  /* Tastatur: Ein Link auf einer Wand, durch die man schon gegangen ist, holt die Wand zurück */
  T.forEach(function(s){s.wa.addEventListener("focusin",function(){if(s.e>.02)scrollTo({top:Math.round(s.el.getBoundingClientRect().top+scrollY),behavior:"instant"});});});
}

/* ---- Kopfzeile: beim Lesen nach unten weg, beim Hochscrollen da. WhatsApp kommt mit ---- */
(function(){
  var alt=scrollY,weg=false,kopf=d.getElementById("top-bar");
  function pruefe(){
    var y=Math.max(0,scrollY),unten=y+innerHeight>root.scrollHeight-900;
    if(d.body.classList.contains("open")){weg=false;}
    else if(y<=20)weg=false;else if(y>alt+5)weg=true;else if(y<alt-7)weg=false;
    if(Math.abs(y-alt)>5||y<=20)alt=y;
    root.classList.toggle("kopf-weg",weg);if(kopf)kopf.classList.toggle("solid",(y>60||root.classList.contains("tief"))&&!weg);root.classList.toggle("fab-da",unten||(!weg&&y>innerHeight));
  }
  addEventListener("scroll",pruefe,{passive:true});addEventListener("resize",pruefe);pruefe();
  if(kopf)kopf.addEventListener("focusin",function(){weg=false;root.classList.remove("kopf-weg");if(scrollY>60)kopf.classList.add("solid");});
})();

/* ---- Höhenlinien leuchten unter dem Mauszeiger auf ---- */
if(!ruhig&&MQ("(hover:hover) and (pointer:fine)").matches)[].forEach.call(d.querySelectorAll(".k-topo"),function(t){
  var s=t.parentNode,r=0,ev;
  s.addEventListener("pointermove",function(e){ev=e;if(!r)r=requestAnimationFrame(function(){r=0;var b=t.getBoundingClientRect();t.style.setProperty("--mx",(ev.clientX-b.left)+"px");t.style.setProperty("--my",(ev.clientY-b.top)+"px");});},{passive:true});
  s.addEventListener("pointerenter",function(){s.classList.add("k-lit")});s.addEventListener("pointerleave",function(){s.classList.remove("k-lit")});
});

/* ---- Ihr Haus: Der Name steht sofort auf dem Schild und in der Website im Fenster; Bild, Farben und Texte wechseln nach einer kurzen Tipp-Pause ---- */
var vf=d.getElementById("nv-f"),KV=w.KS_vorschau;
if(vf&&KV)(function(){
  var ab=vf.closest(".ih"),feld=d.getElementById("bk-firma"),bild=vf.querySelector(".nv-bild"),schild=ab.querySelector(".ih-schild"),b=schild.querySelector("b"),zeile=schild.querySelector("small"),
      fen=ab.querySelector(".hs-fen"),adr=ab.querySelector(".hs-adr"),bsp=adr.textContent,lauf=ab.querySelector(".nv-lauf"),schmal=MQ("(max-width:999px) and (max-aspect-ratio:1/1),(max-width:999px) and (min-height:601px)"),
      demo=vf.getAttribute("data-demo").split("|").map(function(z){return z.split("=")}),leer=vf.getAttribute("data-leer"),
      FILM={"branche-baeckerei":"dt-baeckerei.mp4","branche-schreinerei":"dt-schreinerei.mp4","branche-gartenbau":"dt-gartenbau.mp4"},
/* Hinter der Tür: ein anderes Bild oder ein Detail, damit Tür und Website nicht dasselbe zeigen: [Bild, Mitte x, Mitte y, Vergrösserung] */
      INNEN={"branche-attika":["branche-attika-innen",.40,.5,1],"branche-gartenbau":["branche-garten",.62,.5,1.12],"branche-baeckerei":["branche-baeckerei",.87,.66,1.8],"branche-schreinerei":["branche-schreinerei",.87,.36,1.8],"branche-handwerk":["branche-handwerk",.80,.62,1.35],"branche-cnc":["branche-cnc",.24,.72,1.9],"branche-garage":["branche-garage",.86,.55,1.5],"branche-coiffeur":["branche-coiffeur",.15,.42,1.6],"branche-physio":["branche-physio",.86,.42,1.6],"still-terrasse":["still-terrasse",.80,.5,1],"poster-barfussbar":["poster-barfussbar",.80,.5,1]},
      jetzt="",nr=0,seite=null,letzter="",echt=false,sicht=false,di=0,iv=0,tm=0,TT=KV.T;
  function datei(q){return (q.match(/([\w-]+)\.\w+(?:\?.*)?$/)||[])[1]}
  function laden(q,ok){var im=new Image();im.alt="";im.decoding="async";im.onload=function(){ok(im)};im.onerror=function(){ok(null)};im.src=q;}
  /* Schild: so gross, wie der Name es zulässt; lange Namen stehen auf zwei Zeilen (Masse in Metern an der Wand) */
  var stift=d.createElement("canvas").getContext("2d");
  function breit(t){stift.font="600 100px Newsreader,Georgia,serif";return stift.measureText(t).width/100-.012*t.length}
  function passe(t){
    var M=schmal.matches?5.3:8.6,gross=schmal.matches?.84:.88,kl=schmal.matches?.5:.62,g=breit(t)||1,n=Math.min(gross,M/g),zwei=false,best=g;
    if(n<kl){for(var i=1;i<t.length-1;i++)if(/[\s-]/.test(t[i]))best=Math.min(best,Math.max(breit(t.slice(0,i+(t[i]==="-"?1:0))),breit(t.slice(i+1))));if(best<g){zwei=true;n=Math.min(kl*.96,M/best*.98);}}
    schild.style.setProperty("--n",n.toFixed(3));schild.classList.toggle("zwei",zwei);
  }
  /* Kleine Zeile unter dem Namen: die Branche, wenn sie nicht schon im Namen steht */
  function branchenzeile(s,name){var k=TT(s.P.kick);return s.b==="andere"||name.toLowerCase().indexOf(k.toLowerCase().slice(0,5))>=0?"":k}
  function schreib(t,s,neu){
    if(s)zeile.textContent=branchenzeile(s,t);
    if(b.textContent===t)return;b.textContent=t;passe(t);if(neu){schild.classList.remove("neu");b.offsetWidth;schild.classList.add("neu");}
  }
  /* Adresszeile über der Tür: beim eigenen Namen die passende Adresse, sonst «Beispiel-Website» */
  function adresse(n){var a=n.toLowerCase().replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/['’]/g,"").replace(/[^a-z0-9]+/g," ").replace(/\b(ag|gmbh|sa|sarl|sagl|klg|kg|ltd|inc)\b/g," ").trim().replace(/\s+/g,"-");return a.length>1?a+".ch":bsp}
  function name(){return feld.value.trim()}
  function marke(t){letzter=t;if(seite)seite.querySelector("b").textContent=t;adr.textContent=echt&&name()?adresse(name()):bsp;}
  /* Die Website im Fenster: dieselben Farben, Texte und Bilder wie im grossen Beispiel, das «Tür öffnen» zeigt */
  function baue(s,q){
    var P=s.P,e=d.createElement("div"),setz=function(a,t){e.querySelector(a).textContent=TT(t)};e.className="hs-s";e.setAttribute("data-b",s.b);
    e.innerHTML='<div class="hs-m"><img alt="" decoding="async"></div><div class="hs-k"><b></b><span></span><span></span><em></em></div><div class="hs-t"><i></i><strong></strong><p></p><u></u></div>';
    e.querySelector("img").src=q;var sp=e.querySelectorAll("span");sp[0].textContent=TT(P.nav[0]);sp[1].textContent=TT(P.nav[1]);setz("em",P.cta);setz("i",P.kick);setz("strong",P.h1);setz("p",P.lead);setz("u",P.cta);return e;
  }
  function wechsle(kiste,neu,weg){var alt=[].filter.call(kiste.children,function(a){return a!==lauf});kiste.insertBefore(neu,weg||null);neu.offsetWidth;neu.classList.add("sichtbar");setTimeout(function(){alt.forEach(function(a){if(a.parentNode)a.parentNode.removeChild(a)})},800);}
  function zeichne(s,t,neu){
    var q=KV.A(s.P.img),art=s.b+"|"+s.P.kick,n=datei(q),dr=INNEN[n]||[n,.5,.5,1],ti=dr[0]===n?q:KV.A("assets/"+dr[0]+".webp"),ich,da=false,offen=2,im=null;
    if(!neu)schreib(t,s);letzter=t;
    if(art===jetzt){marke(t);if(neu)schreib(t,s,true);return;}
    jetzt=art;ich=++nr;lauf.classList.remove("laeuft");lauf.offsetWidth;lauf.classList.add("laeuft");
    function los(){
      if(da||ich!==nr)return;da=true;seite=baue(s,q);marke(letzter);if(neu)schreib(letzter,s,true);wechsle(fen,seite,lauf);if(im)tuer(im);film();
    }
    function tuer(im){
      /* Ausschnitt um (x, y) des Bildes, dr[3]-fach vergrössert, nie über den Bildrand hinaus */
      var B=bild.offsetWidth||1,H=bild.offsetHeight||1,k=Math.max(B/im.naturalWidth,H/im.naturalHeight)*dr[3],w1=im.naturalWidth*k,h1=im.naturalHeight*k,e=d.createElement("span");
      im.style.cssText="position:absolute;max-width:none;width:"+(100*w1/B).toFixed(2)+"%;height:"+(100*h1/H).toFixed(2)+"%;left:"+(100*zw(B/2-dr[1]*w1,B-w1,0)/B).toFixed(2)+"%;top:"+(100*zw(H/2-dr[2]*h1,H-h1,0)/H).toFixed(2)+"%";
      e.appendChild(im);wechsle(bild,e);
    }
    function film(){
      if(!FILM[n]||ruhig||sparen||!sicht||!seite)return;var v=d.createElement("video"),pr;v.muted=true;v.loop=true;v.playsInline=true;v.setAttribute("muted","");v.setAttribute("playsinline","");v.setAttribute("aria-hidden","true");
      v.src=KV.A("assets/"+FILM[n]);v.addEventListener("playing",function(){v.classList.add("sichtbar")});seite.querySelector(".hs-m").appendChild(v);pr=v.play();if(pr&&pr.catch)pr.catch(function(){});
    }
    laden(q,function(){if(!--offen)los()});laden(ti,function(x){im=x;if(!--offen)los();else if(da&&ich===nr&&x)tuer(x);});
    setTimeout(los,1100); /* langsames Netz: Texte und Farben zuerst, das Bild kommt nach */
  }
  /* Fassade: bis das scharfe Bild da ist, steht eine unscharfe Vorschau aus dem CSS */
  var kiste=ab.querySelector(".hs-haus"),fassade=kiste.querySelector("img"),steht=function(){kiste.classList.add("da");setTimeout(freigeben,500)};
  if(direkt){fassade.loading="eager";if("fetchPriority" in fassade)fassade.fetchPriority="high";setTimeout(freigeben,6000);}
  if(fassade.complete&&fassade.naturalWidth)steht();else fassade.addEventListener("load",steht);
  var neuMessen=function(){if(b.textContent)passe(b.textContent)};
  if(schmal.addEventListener)schmal.addEventListener("change",neuMessen);if(d.fonts&&d.fonts.load)d.fonts.load("600 100px Newsreader").then(neuMessen,function(){});
  var chips=[].slice.call(ab.querySelectorAll(".bk-chip")),selbst=false;
  /* Die Branche, die am Namen erkannt ist, steht auch bei den Knöpfen, solange man nicht selbst wählt */
  function branche(s){if(!selbst&&feld.value.trim())chips.forEach(function(c){c.setAttribute("aria-pressed",String(c.getAttribute("data-b")===s.b))});if(!selbst)rueck('[aria-pressed="true"]');}
  /* Am Handy ist die Branche eine Zeile zum Wischen: die gewählte rückt ins Bild */
  function rueck(k){var z=ab.querySelector(".bk-chips"),c=z.querySelector(k);if(!c||z.scrollWidth<=z.clientWidth+2)return;var a=z.getBoundingClientRect(),q=c.getBoundingClientRect();z.scrollTo({left:Math.max(0,z.scrollLeft+q.left-a.left-6),behavior:ruhig?"auto":"smooth"});}
  /* 30.12.2026 Astra: Name und Branche stehen gleich auch im Kontaktformular, solange dort niemand selbst etwas eingetragen hat. Eine nicht erkannte Branche bleibt auf «Bitte wählen» */
  var ff=d.getElementById("f-firma"),fb=d.getElementById("f-branche"),ffs=false,fbs=false;
  if(ff)ff.addEventListener("input",function(){ffs=true});if(fb)fb.addEventListener("change",function(){fbs=true});
  function formular(s){if(!echt)return;if(ff&&!ffs)ff.value=name();
    if(fb&&!fbs&&fb.options.length===chips.length+1){var i=chips.map(function(c){return c.getAttribute("data-b")}).indexOf(s.b);fb.selectedIndex=name()&&(selbst||s.b!=="andere")?i+1:0;}}
  var letzte=null; /* zuletzt erkannte Branche: das Seitenskript stellt bei jedem Buchstaben auf seine eigene zurück */
  function eigen(){clearTimeout(tm);tm=0;var s=letzte=KV.state();branche(s);formular(s);zeichne(s,name()?s.name:leer);}
  function weiter(){var z=demo[di%demo.length],s=KV.state(z[0]);di++;ab.classList.add("probe");chips.forEach(function(c){c.classList.toggle("zeigt",c.getAttribute("data-b")===s.b)});rueck(".zeigt");zeichne(s,z[1],true);}
  function schluss(){if(echt)return;echt=true;clearInterval(iv);iv=0;ab.classList.remove("probe");}
  function neutral(){if(feld.value.trim())return;schluss();zeichne(KV.state("-"),leer);}
  feld.addEventListener("focus",neutral);
  feld.addEventListener("input",function(){schluss();var t=name()||leer;schreib(t);marke(t);clearTimeout(tm);if(letzte)branche(letzte);tm=setTimeout(eigen,400);}); /* Branche und Bild erst nach einer kurzen Pause, sonst springt die Auswahl beim Tippen */
  feld.addEventListener("change",function(){if(echt)eigen();});
  /* Eingabetaste: am Computer geht die Tür auf; hochkant geht zuerst die Tastatur zu und man sieht das ganze Haus mit dem eigenen Namen */
  feld.addEventListener("keydown",function(e){if(e.key!=="Enter")return;e.preventDefault();
    if(!schmal.matches){d.getElementById("bk-see").click();return;}
    feld.blur();setTimeout(function(){var r=ab.querySelector(".ih-tuer").getBoundingClientRect();scrollTo({top:Math.round(scrollY+r.top-Math.max(16,(innerHeight-r.height)*.4)),behavior:ruhig?"auto":"smooth"})},ruhig?0:180);});
  chips.forEach(function(c){c.addEventListener("click",function(){selbst=true;setTimeout(function(){schluss();eigen();},0)})});
  /* «Tür öffnen»: Die grosse Vorschau geht aus der Tür heraus auf, wie bei allen anderen Türen */
  d.getElementById("bk-see").addEventListener("click",function(){var q=vf.getBoundingClientRect(),da=q.top<innerHeight-80&&q.bottom>80,b0=root.clientWidth,z=function(n,v){root.style.setProperty(n,Math.max(0,Math.round(v))+"px")};
    z("--dt",da?q.top:innerHeight);z("--dr",da?b0-q.right:b0*.2);z("--db",da?innerHeight-q.bottom:0);z("--dl",da?q.left:b0*.2);},true);
  /* Das Seitenskript setzt die Branche bei jedem Wunsch auf seine eigene zurück: danach gilt wieder die am Namen erkannte */
  [].forEach.call(ab.querySelectorAll(".bk-goal"),function(g){g.addEventListener("click",function(){branche(KV.state())})});
  /* Wer auf die Tür oder das Fenster tippt, öffnet das Beispiel ebenfalls */
  [vf,fen].forEach(function(e){e.addEventListener("click",function(){d.getElementById("bk-see").click()})});
  /* Persönlicher Link: schaufenster#firma=Muster+AG schreibt den Namen gleich aufs Schild; schaufenster#haus=Muster+AG springt dazu direkt vor das Haus (für Nachrichten an Interessenten) */
  var m=/[#&](firma|haus)=([^&]*)/.exec(location.hash);
  if(m){try{feld.value=decodeURIComponent(m[2].replace(/\+/g," ")).slice(0,60);feld.dispatchEvent(new Event("input"));}catch(e){}
    if(m[1]==="haus"){var hin=function(){ab.scrollIntoView({behavior:"instant",block:"start"})},wo;
      if("scrollRestoration" in history)history.scrollRestoration="manual";hin();requestAnimationFrame(function(){hin();wo=scrollY;root.classList.remove("direkt")});
      w.addEventListener("load",function(){setTimeout(function(){if(Math.abs(scrollY-wo)<3)hin()},60)});}}
  function takt(){if(sicht&&!jetzt){if(echt)eigen();else weiter();}clearInterval(iv);iv=0;if(sicht&&!echt&&!ruhig&&!sparen)iv=setInterval(weiter,4600);}
  io(ab.querySelector(".ih-tuer"),function(es){sicht=es[0].isIntersecting;
    [].forEach.call(fen.querySelectorAll("video"),function(v){if(sicht){var q=v.play();if(q&&q.catch)q.catch(function(){});}else v.pause();});
    takt();
  },{rootMargin:"0px 0px 220px 0px"});
})();
})();

/* 30.12.2026 Demo zum Bedienen in drei Beispielen: zwei Fragen, dann die Zusammenfassung, wie sie beim Betrieb ankäme. Es wird nichts gesendet und nichts gespeichert */
(function(){
  document.addEventListener("click",function(ev){
    var z=ev.target.closest&&ev.target.closest(".dm-auf,.dm-x,.dm-o,.dm-n,.dm-c"),fi=!z&&ev.target.closest&&ev.target.closest(".da .sz-f"),fd=fi&&fi.parentNode.querySelector(".dm");
    if(fd)z=fd.querySelector(fd.querySelector(".dm-p").hidden?".dm-auf":".dm-x"); /* ein Tippen auf die Beispiel-Website selbst öffnet die Demo auch, denn dort steht «Torte anfragen» */
    if(!z)return;var dm=z.closest(".dm"),p=dm.querySelector(".dm-p"),auf=dm.querySelector(".dm-auf");
    function schritt(n){[].forEach.call(dm.querySelectorAll(".dm-s"),function(s){s.hidden=s.getAttribute("data-s")!==String(n);});}
    function offen(o){p.hidden=!o;auf.setAttribute("aria-expanded",o?"true":"false");dm.dispatchEvent(new CustomEvent("demo",{bubbles:true,detail:o}));}
    if(z===auf&&!p.hidden)offen(false);
    else if(z===auf){dm.wahl=[];dm.classList.add("war");schritt(1);offen(true);var e=p.querySelector(".dm-o");if(e)e.focus({preventScroll:true});}
    else if(z.classList.contains("dm-x")){offen(false);auf.focus({preventScroll:true});}
    else if(z.classList.contains("dm-n")){dm.wahl=[];schritt(1);}
    else if(z.classList.contains("dm-c")){offen(false);}
    else{var n=+z.closest(".dm-s").getAttribute("data-s");dm.wahl=(dm.wahl||[]).slice(0,n-1);dm.wahl.push(z.closest(".dm-s").querySelector("p").textContent+" "+z.textContent);
      if(n===2)dm.querySelector(".dm-e").textContent=dm.wahl.join("\n");schritt(n+1);}
  });
})();
