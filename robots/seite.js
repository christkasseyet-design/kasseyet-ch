(function(){
"use strict";
var d=document,w=window,root=d.documentElement,T=w.T,ART=w.ART,L=0,SL=0,ML=0,slWahl=false,name="",art="serves",firma="",
 $=function(i){return d.getElementById(i)},$1=function(s){return d.querySelector(s)},alle=function(s,f){[].forEach.call(d.querySelectorAll(s),f)},MQ=function(q){return matchMedia(q)},
 ruhig=MQ("(prefers-reduced-motion:reduce)").matches,
 klemm=function(v){return v<0?0:v>1?1:v},gerade=function(a,b,x){return klemm((x-a)/(b-a))},weich=function(a,b,x){var t=gerade(a,b,x);return t*t*(3-2*t)},mix=function(a,b,t){return a+(b-a)*t},px=function(v){return v.toFixed(2)+"px"};
function sauber(s){return String(s).replace(/_/g," ").replace(/[^\p{L}\p{N} .&+'\-]/gu,"").replace(/\s+/g," ").trim().slice(0,20);}
function hash(){var h="";try{h=decodeURIComponent(location.hash.slice(1))}catch(e){}var m=h.match(/^(?:(ring|page|contact)~)?(floors|serves|hotel|carries|glass|plants)(?:-(.+))?$/);if(!m)return false;sprung=m[1]||"";art=m[2];name=sauber(m[3]||"");firma=sprung?"":name;return true;}
var sprung="";function springe(){if(!sprung)return;scrollTo({top:sprung!=="ring"?$(sprung).getBoundingClientRect().top+scrollY-10:flug?zielRing(0):$("robots").getBoundingClientRect().top+scrollY,behavior:"instant"});}

var KS={s:["en/showcase.html","schaufenster.html","fr/vitrine.html"],f:["en/#projekte","#projekte","fr/#projekte"],d:["en/terms.html#datenschutz","konditionen.html#datenschutz","fr/conditions.html#datenschutz"],i:["en/terms.html#impressum","konditionen.html#impressum","fr/conditions.html#impressum"],h:["en/","","fr/"]};
function n(){return name||T.dein[L];}
function setz(z){return z.replace(/\{N\}/g,function(m,i){var v=n();return !name&&L!==1&&i>0&&!/[.!?]\s*$/.test(z.slice(0,i))?v.charAt(0).toLowerCase()+v.slice(1):v;}).replace(/\{A\}/g,firma||T.akk[L]);}
function sprache(l){
  L=l;ML=l>2?0:l;if(!slWahl)SL=ML;root.lang=["en","de","fr","zh-Hans"][l];d.title=T.titel[l];
  alle("[data-t]",function(e){var k=e.getAttribute("data-t");if(T[k])e.textContent=setz(T[k][l]).replace(/(e-)(?=mail)/gi,"$1\u2060");});
  $("fuer").textContent=firma?T.fuer[l].replace("{N}",firma):T.fuer0[l];
  alle("[data-spr]",function(b){b.setAttribute("aria-pressed",String(+b.getAttribute("data-spr")===l))});
  chipText();
  alle("[data-alt]",function(e){e.alt=T[e.getAttribute("data-alt")][l]});alle("[data-l]",function(e){e.setAttribute("aria-label",T[e.getAttribute("data-l")][l])});
  alle("[data-h]",function(e){e.href="https://kasseyet.ch/"+KS[e.getAttribute("data-h")][l===3?0:l]});
  satz();post();rechne();brief();messeAlles();
}
var ce=-1,se=-1,MB="",MT="";
function post(){
  var w4=[$("q_f").value.trim(),$("q_m").value.trim(),$("q_r").value.trim(),$("q_l").value.trim(),ce<0?"":T["q_e"+(ce+1)][ML],se<0?"":T["q_p"+(se+1)][ML]];
  MB=T.m_b[ML].replace("{R}",w4[2]||T.m_r[ML]);MT=T.m_1[ML]+"\n"+T.m_z[ML].map(function(z,i){return z+w4[i]}).join("\n")+"\n"+T.m_e[ML];
  $("mail").href="mailto:info@kasseyet.ch?subject="+encodeURIComponent(MB)+"&body="+encodeURIComponent(MT);
  alle("#ce button",function(b,i){b.setAttribute("aria-pressed",String(i===ce))});alle("#se button",function(b,i){b.setAttribute("aria-pressed",String(i===se))});
  $("passt").textContent=ce>0?T.q_ohne[L]:se===2?T.q_serv[L]:ce<0||se<0?"":T.q_gut[L];
}
function chipText(){var k="k";alle("[data-art]",function(b){b.textContent=ART[b.getAttribute("data-art")][k][L]});alle("[data-ort]",function(a){var o=ART[a.getAttribute("data-ort")],n=o?o[k][L]+": "+o.n[L][0]:T.m_alle[L];a.title=n;a.setAttribute("aria-label",n)});if(kz>=0)mannName();alle("[data-br]",function(b){b.textContent=w.KU[+b.getAttribute("data-br")][L]});}
var br=1;function brVon(a){w.BR.forEach(function(b,i){if(b[0]===a)br=i});}
function bez(a,gross){var v=ART[a].n[SL][1];return gross?v:v.charAt(0).toLowerCase()+v.slice(1);}
function mitName(el,z){el.textContent="";var vor="";z.split("{N}").forEach(function(t,i){if(i){var m=d.createElement("mark");m.textContent=name||bez(w.BR[br][0],!vor||/[.!?]\s*$/.test(vor));el.appendChild(m);}vor=t;
  t.split("\n").forEach(function(q,j){if(j)el.appendChild(d.createElement("br"));el.appendChild(d.createTextNode(q))});});}
function brief(){
  var B=w.BR[br],la=["en","de","fr"][SL],tx=$("l_tx"),bl=$1(".blatt");bl.lang=la;$("l_to").textContent=B[1][SL];$("l_su").textContent=B[2][SL];tx.textContent="";
  B[3][SL].forEach(function(z){var e=d.createElement("p");mitName(e,z);tx.appendChild(e)});
  alle("[data-br]",function(b){b.setAttribute("aria-pressed",String(+b.getAttribute("data-br")===br))});
  var wo="example.html#"+la+"-"+B[0]+"-"+encodeURIComponent((name||"").replace(/ /g,"_"));$("auf").href=wo;$("auf2").href=wo;$("s_v").textContent=T["s_v"+SL][L];$("name").placeholder=ART[B[0]].n[L][0];if(BSP)BSP.setze(SL,B[0],name);
}
function rechne(){
  var e=$("preis"),v=+e.value,z=function(x){return "CHF "+String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g,L===1||L===2?"’":",")};
  $("preis_o").textContent=z(v);$("p_1").textContent=z(v*.9);$("p_2").textContent=z(v*.1);e.setAttribute("aria-valuetext",z(v));e.style.setProperty("--p",((v-e.min)/(e.max-e.min)).toFixed(4));
}
var MO=[["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],["Jan.","Feb.","März","April","Mai","Juni","Juli","Aug.","Sept.","Okt.","Nov.","Dez."],["janv.","févr.","mars","avril","mai","juin","juil.","août","sept.","oct.","nov.","déc."]];
function tag(z){var m=z.split("-"),t=+m[2],k=+m[1]-1;return L===3?(k+1)+"月"+t+"日":t+(L===1?". ":" ")+MO[L][k];}
function fuelle(k){
  var I=w.INS[k],tb=$("ins");$("s-h").textContent=I.h[L];$("s-p").textContent=I.p[L].replace("{N}",name||["Your robot","Ihr Roboter","Votre robot","您的机器人"][L]);tb.textContent="";
  I.z.forEach(function(z){var r=tb.insertRow(),h=d.createElement("th"),o=d.createElement("small");h.scope="row";h.appendChild(d.createTextNode(z[0][L]));o.textContent=" "+w.ORT[z[1]][L];h.appendChild(o);r.appendChild(h);var c=r.insertCell(),q=d.createElement("small");c.textContent=z[2][L];q.textContent=" "+z[3];c.appendChild(q);r.insertCell().textContent=tag(z[4]);});
}
function satz(){
  fuelle(art);
  alle("[data-art]",function(b){b.setAttribute("aria-pressed",String(b.getAttribute("data-art")===art))});
  alle("[data-sl]",function(b){b.setAttribute("aria-pressed",String(+b.getAttribute("data-sl")===SL))});
}

function Szene(stand,setze){
  var cur=-1,ziel=0,raf=0,t0=0;
  function bild(t){raf=0;var dt=t0?Math.min(60,t-t0):16.7;t0=t;cur+=(ziel-cur)*(1-Math.pow(.8,dt/16.7));if(Math.abs(ziel-cur)<.0003)cur=ziel;setze(cur);if(cur!==ziel)raf=requestAnimationFrame(bild);else t0=0;}
  this.los=function(sofort){ziel=stand();if(cur<0||sofort){cur=ziel;setze(cur);return;}if(cur!==ziel&&!raf)raf=requestAnimationFrame(bild);};
  this.nochmal=function(){if(cur>=0)setze(cur);};
}
function ecken(b,h,q){
  var x0=q[0],y0=q[1],x1=q[2],y1=q[3],x2=q[4],y2=q[5],x3=q[6],y3=q[7],dx1=x1-x2,dx2=x3-x2,sx=x0-x1+x2-x3,dy1=y1-y2,dy2=y3-y2,sy=y0-y1+y2-y3,z=dx1*dy2-dx2*dy1,g=(sx*dy2-dx2*sy)/z,k=(dx1*sy-sx*dy1)/z;
  return "matrix3d("+[(x1-x0+g*x1)/b,(y1-y0+g*y1)/b,0,g/b,(x3-x0+k*x3)/h,(y3-y0+k*y3)/h,0,k/h,0,0,1,0,x0,y0,0,1].map(function(v){return +v.toFixed(7)}).join(",")+")";
}

var klein=innerWidth<700;
var KI=$("kino").children,KO=["floors","serves","hotel","carries","glass","plants"],kz=-1,kT=0,kHalt=0,zeiger=!!(w.matchMedia&&matchMedia("(hover:hover)").matches);
function kinoBild(k){var e=KI[k];if(!e.bild){e.bild=1;e.style.backgroundImage="url(b/o-"+KO[k]+(klein?"-k":"")+".webp)";}return e;}
function mannName(){$("mann-n").textContent=ART[KO[kz]].k[L];}
function kino(k){clearTimeout(kT);if(k===kz)return;var e=kinoBild(k);if(kz>=0)KI[kz].classList.remove("an");e.classList.add("an");kz=k;alle("#mann a",function(a,i){a.classList.toggle("an",i===k)});mannName();kT=setTimeout(function(){kinoBild((k+1)%KO.length)},3000);}
function kinoTakt(){if(ruhig)return;setInterval(function(){if(!kHalt&&!d.hidden&&ph<.5)kino((kz+1)%KO.length)},5600);}
kino(0);kinoTakt();
alle("#mann a",function(a,i){a.addEventListener("mouseenter",function(){kHalt=1;kino(i)});a.addEventListener("focus",function(){kHalt=1;kino(i)});a.addEventListener("mouseleave",function(){kHalt=0});a.addEventListener("blur",function(){kHalt=0});});
var held=$("top"),hb=$1(".held-b"),ro=$("robo"),ges=$1(".ges"),ht=$1(".held-t"),gibt=$1(".gibt"),eis=$1(".wand-hell"),wt=$1(".worte"),DI=[$1(".d1"),$1(".d2"),$1(".d3")],TB=[$1(".t1"),$1(".t2"),$1(".t3")],
 EB={"Grüez":[1.833,2.343,2.853,2.995,3.135],Bon:[1.243,1.567,1.891,1.988,2.085],our:[1.084,1.336,1.586,1.661,1.737],Benvenut:[3.057,3.808,4.559,4.838,5.118],"Bun d":[1.831,2.277,2.723,2.848,2.973],"Grü":[1.141,1.469,1.795,1.859,1.922],ez:[.692,.874,1.058,1.136,1.213],i:[.206,.238,.271,.268,.266],"你好":[1.97,1.97,1.97,1.97,1.97]},
 WO=[["Grüezi","Grüez","",.03],["Bonjour","Bon","our"],["Benvenuti","Benvenut","",.075],["Bun di","Bun d",""],["你好","","你好"]],GP=[],wo=0,
 RD=[[0],[0],[1],[4]],LL=.1,LR=.085,
 CN=["M438 -852 581 -819Q559 -741 528 -664Q496 -588 459 -522Q422 -455 381 -406Q368 -419 346 -438Q325 -456 303 -474Q281 -491 264 -502Q303 -543 336 -599Q369 -655 395 -720Q421 -785 438 -852ZM404 -396 545 -367Q532 -305 512 -244Q491 -182 466 -128Q441 -74 414 -34Q401 -46 378 -61Q355 -76 332 -90Q308 -104 291 -112Q331 -162 360 -240Q389 -317 404 -396ZM478 -683H866V-549H424ZM570 -623H714V-63Q714 -14 704 18Q694 49 663 67Q633 84 594 90Q556 96 506 96Q502 64 488 22Q473 -21 457 -50Q486 -49 514 -49Q542 -49 552 -49Q562 -49 566 -52Q570 -55 570 -65ZM729 -364 859 -408Q884 -357 904 -300Q925 -242 940 -186Q954 -131 960 -86L820 -37Q816 -81 803 -138Q790 -195 771 -254Q752 -313 729 -364ZM828 -683H847L869 -687L972 -669Q964 -605 952 -538Q940 -470 929 -423L805 -445Q809 -473 814 -510Q818 -548 822 -588Q826 -629 828 -665ZM217 -851 354 -808Q322 -723 278 -636Q234 -549 182 -471Q131 -393 76 -335Q70 -353 56 -382Q43 -411 28 -440Q12 -470 0 -488Q43 -532 84 -590Q124 -648 158 -715Q193 -782 217 -851ZM125 -564 263 -702V-701V94H125Z","M308 -660H332L357 -664L446 -644Q431 -453 388 -311Q345 -169 272 -70Q198 30 88 95Q79 77 64 56Q48 34 32 14Q15 -7 0 -20Q93 -67 158 -154Q222 -242 260 -364Q297 -485 308 -633ZM460 -801H843V-670H460ZM423 -450H964V-312H423ZM624 -533H775V-57Q775 -4 762 26Q749 55 714 72Q679 88 632 92Q586 96 527 96Q522 65 508 25Q494 -15 479 -43Q502 -42 527 -42Q552 -41 572 -41Q593 -41 601 -41Q614 -41 619 -45Q624 -49 624 -60ZM787 -801H826L860 -808L957 -738Q925 -690 885 -638Q845 -585 800 -537Q754 -489 704 -453Q691 -471 666 -495Q641 -519 624 -533Q658 -564 690 -607Q722 -650 748 -694Q773 -738 787 -770ZM18 -660H346V-527H18ZM21 -310 105 -416Q150 -381 201 -340Q252 -300 302 -258Q351 -215 392 -174Q434 -134 460 -99L365 26Q340 -10 300 -53Q261 -96 214 -141Q166 -186 116 -230Q66 -273 21 -310ZM21 -310Q38 -363 54 -428Q70 -493 84 -565Q98 -637 109 -710Q120 -784 125 -852L270 -842Q261 -769 248 -691Q234 -613 218 -536Q202 -459 184 -388Q167 -316 149 -256Z"],
 R={W:1609,H:1847,cx:760,fuss:1748,hoch:1740,breit:672},H={};
function em(t,s){if(!t)return 0;var a=EB[t],i=Math.min(3,Math.max(0,Math.floor((s-75)/12.5)));return a[i]+(a[i+1]-a[i])*((s-75)/12.5-i);}
function strecke(t,z){var a=75,b=125,m;if(em(t,125)<=z)return 125;if(em(t,75)>=z)return 75;for(var i=0;i<14;i++){m=(a+b)/2;if(em(t,m)<z)a=m;else b=m;}return a;}
function gruppe(t){var e=d.createElement("span");e.className=t==="你好"?"gr han":"gr";t.split("").forEach(function(c,i){var b=d.createElement("b");if(t==="你好"){b.className="cn";b.innerHTML='<svg viewBox="0 -852 '+[1006,964][i]+' 948"><path d="'+CN[i]+'"/></svg>';}else b.textContent=c;e.appendChild(b)});$1(".worte").appendChild(e);return e;}
WO.forEach(function(x,i){GP[i]=[gruppe(x[1]),x[2]?gruppe(x[2]):null];});var GZ=[gruppe("Grü"),gruppe("ez")],GI=gruppe("i");GI.classList.add("gi");
function iLinks(P){return H.rand+P.f*(em("Grüez",P.s1)+.045);}
function setzeGr(e,x,boden,f,s){e.style.fontSize=px(f);e.style.fontStretch=s.toFixed(1)+"%";e.style.transform="translate3d("+px(x)+","+px(boden-.885*f)+",0)";}
function lage(i,schieb){
  var l=WO[i][1],r=WO[i][2],B=H.W-2*H.rand-(schieb||0),frei=H.boden-H.oben,f,s,q,x;
  if(H.zwei&&i===0){
    var hr=1.56,rb=.386*hr;f=Math.min(frei/1.6,B/(em("Grü",75)+.06+rb));s=strecke("Grü",(B/f-.06-rb));var bl=em("Grü",s);
    return {f:f,s1:s,s2:strecke("ez",bl),x:H.rand+f*(bl+.06+rb/2),u:hr*f/R.hoch,zwei:true};
  }
  hr=.96;rb=.386*hr;var L1=LL+(WO[i][3]||0),g=(l?L1:0)+(r?LR:0),T0=function(z){return em(l,z)+em(r,z)+g+rb};
  f=.95*Math.min(frei/hr,B/T0(75),(H.boden-H.mann)/(i===4?.97:.8));q=75;if(T0(125)*f<=B)q=125;else{var a=75,b=125;for(var k=0;k<14;k++){q=(a+b)/2;if(T0(q)*f<B)a=q;else b=q;}}
  x=H.rand+f*(em(l,q)+(l?L1:0)+rb/2);return {f:f,s1:q,s2:q,x:x,xr:x+f*(rb/2+LR),rb:rb,u:hr*f/R.hoch};
}
function legeWort(i,P){
  if(P.zwei){setzeGr(GZ[0],H.rand,H.boden-.8*P.f,P.f,P.s1);setzeGr(GZ[1],H.rand,H.boden,P.f,P.s2);}
  else{setzeGr(GP[i][0],H.rand,H.boden,P.f,P.s1);if(GP[i][1])setzeGr(GP[i][1],P.xr,H.boden,P.f,P.s2);if(i===0)setzeGr(GI,iLinks(P),H.boden,P.f,P.s1);}
}
function zeigeWort(i){GP.forEach(function(g,k){var an=i===k&&!(H.zwei&&k===0);g[0].classList.toggle("da",an);if(g[1])g[1].classList.toggle("da",an);});GZ.forEach(function(g){g.classList.toggle("da",i===0&&H.zwei)});if(i!==0)GI.classList.remove("da");}
var pose={x:0,y:0,u:1},anim=0,ph=0;
function robo(x,y,u){ro.style.transform="translate3d("+px(x-R.cx*u)+","+px(y-R.fuss*u)+",0) scale("+(u*R.W/H.b).toFixed(5)+")";}
function messeHeld(){
  H.W=hb.clientWidth;H.V=flug?hb.clientHeight:Math.max(430,innerHeight);H.hoch=H.W<=H.V;H.rand=ht.offsetLeft;H.oben=$("kopf").offsetHeight+(H.hoch?16:4);var ma=$("mann");H.mann=ma.offsetTop+ma.offsetHeight+10;if(!flug)root.style.setProperty("--hv",H.V+"px");
  var to=flug?ht.offsetTop:ht.offsetTop+Math.min($1(".ht-1").offsetTop,$1(".ht-2").offsetTop);H.boden=Math.round(to-Math.max(20,H.V*.038));hb.style.setProperty("--boden",(H.boden/H.V*100).toFixed(2)+"%");$("kino").style.height=px(H.boden);
  H.zwei=false;
  H.P=WO.map(function(x,i){return lage(i)});H.P.forEach(function(p,i){legeWort(i,p)});
  var k=$("kopf").offsetHeight,g;if(H.hoch){g=gibt.offsetTop-k;H.tu=Math.min(.94*g/860,H.W*.62/R.breit);H.tx=H.W*.5;H.ty=k+g*.5;}
  else{g=gibt.offsetLeft+gibt.offsetWidth;H.tu=Math.min(.84*(H.V-k*.6)/860,(H.W-g-30)/(R.breit*1.06));H.tx=g+(H.W-g)*.5;H.ty=k*.5+(H.V-k*.5)*.52;}
  if(!flug)H.tu=H.P[0].u;
  var r0=hb.getBoundingClientRect(),r1=ht.getBoundingClientRect(),r2=gibt.getBoundingClientRect();H.ht=r1.bottom-r0.top;H.gt=r2.top-r0.top;H.gr=r2.right-r0.left;
  H.alt=[$1(".fuer"),$("h1")].concat([].slice.call(ht.querySelectorAll(".eck>div,.akt,.tipp"))).map(function(e){return [e,e.getBoundingClientRect().bottom-r0.top]});H.neu=[gibt.querySelector("h2")].concat([].slice.call(gibt.querySelectorAll("li"))).map(function(e){return [e,e.getBoundingClientRect().top-r0.top]});
  H.tf=H.ty+(R.fuss-945)*H.tu;H.b=Math.ceil(R.W*H.P.reduce(function(m,q){return Math.max(m,q.u)},H.tu));ro.style.width=H.b+"px";
  var v=H.b/R.W;ges.style.transform=ecken(310,198,[555,66,865,62,821,260,511,265].map(function(z){return z*v}));
  $1(".mini").style.transform=ecken(300,200,[634,606,815,612,776,747,592,732].map(function(z){return z*v}));
}
function tief(p){return weich(.03,.19,p);}
function setzeHeld(p){
  ph=p;var P=H.P[wo],t=tief(p),q=1-Math.pow(1-t,1.6);if(!anim)pose={x:P.x,y:H.boden,u:P.u};
  var u=pose.u*Math.pow(H.tu/pose.u,q);robo(mix(pose.x,H.tx,q),mix(pose.y+.014*pose.u*R.hoch,H.tf,q),u);
  hb.classList.toggle("los",p>.012);hb.classList.toggle("g1",p>.33);ro.classList.toggle("an",p>.34||!flug);hb.classList.toggle("g2",p>.54);hb.classList.toggle("g3",p>.75);
  if(p>.3)ladeOrte();ro.style.pointerEvents=p>.012?"none":"";$("gruss").tabIndex=p>.012?-1:0;
  if(flug){wt.classList.toggle("sofort",p>.003);var hq=weich(.006,.13,p),ke=(1-hq)*H.V,ganz=hq>=1;eis.style.clipPath=ganz?"none":"inset("+px(ke)+" 0 0 0)";wt.style.clipPath=hq<=0?"none":"inset(0 0 "+px(H.V-ke)+" 0)";
   H.alt.forEach(function(x){x[0].classList.toggle("fort",ke<x[1]+8)});H.neu.forEach(function(x){x[0].classList.toggle("fort",ke>x[1]-34)});
   ht.style.clipPath=hq<=0?"none":"inset(-20px -60px "+px(Math.max(-20,H.ht-ke))+" -60px)";ht.style.visibility=ganz?"hidden":"";
   var re=H.hoch?-60:Math.max(-60,H.gr-(mix(pose.x,H.tx,q)-(R.breit*.53)*u)+10);gibt.style.clipPath=ganz&&re<=-60+1?"none":"inset("+px(ganz?-60:Math.max(-20,ke-H.gt))+" "+px(re)+" -60px -60px)";gibt.style.visibility=hq<=0?"hidden":"";zeigeWort(ganz?-1:wo);}
  else{zeigeWort(wo);H.alt.concat(H.neu).forEach(function(x){x[0].classList.remove("fort")});}
  DI.forEach(function(e,i){ding(e,i,gerade([.2,.41,.62][i],[.33,.55,.76][i],p),u,mix(pose.x,H.tx,q),mix(pose.y,H.tf,q));});
}
var DL=[[565,590,269],[506,884,452],[638,1153,167]],DS=[[.10,-.95,1.9],[.62,-.5,2.5],[.55,-.75,2.2]];
function ding(e,i,t,u,x,y){
  TB[i].style.opacity=t>=1?1:weich(.88,1,t).toFixed(2);if(t<=0||t>=1){e.style.visibility="hidden";return;}
  var z=1-Math.pow(1-t,2.4),D=DL[i],S=DS[i],b=D[2]*u,k=mix(S[2],1,z),X=x+(D[0]-R.cx)*u,Y=y+(D[1]-R.fuss)*u,bo=i===2?Math.abs(Math.sin(t*Math.PI*2.2))*(1-t)*.06*H.V:0,wa=i===1?Math.sin(t*9)*(1-t)*.03*H.V:0;
  X+=S[0]*H.W*(1-z)-b*(k-1)*.5;Y+=S[1]*H.V*(1-z)*(.55+.45*(1-z))-bo+wa-b*(k-1)*.2;
  e.style.visibility="visible";e.style.opacity=1-weich(.92,1,t)*(i===1?1:.0);e.style.width=px(D[2]*H.tu);e.style.transform="translate3d("+px(X)+","+px(Y)+",0) scale("+(k*u/H.tu).toFixed(4)+") rotate("+((1-z)*[-14,-9,16][i]).toFixed(2)+"deg)";
}
function blick(x,y){var r=ges.getBoundingClientRect(),dx=x-(r.left+r.width/2),dy=y-(r.top+r.height/2),n=Math.max(260,Math.sqrt(dx*dx+dy*dy));ges.style.setProperty("--bx",(13*dx/n).toFixed(1)+"px");ges.style.setProperty("--by",(8*dy/n).toFixed(1)+"px");}
if(!ruhig){held.addEventListener("pointermove",function(e){if(ph>.012)return;blick(e.clientX,e.clientY);},{passive:true});held.addEventListener("pointerleave",function(){ges.style.setProperty("--bx","0px");ges.style.setProperty("--by","0px")});}
var lauf=0;
function zeig(){if(flug)S1.nochmal();else setzeHeld(0);}
function gruss(i,schnell){
  if(ph>.012)return;hb.classList.remove("erst");var von={x:pose.x,y:pose.y,u:pose.u},P=H.P[i],t0=0,D=schnell?620:900;wo=i;zeigeWort(i);cancelAnimationFrame(anim);ges.classList.add("froh");clearTimeout(lauf);lauf=setTimeout(function(){ges.classList.remove("froh")},1500);
  $("gruss").setAttribute("aria-label",WO[i][0]);$("gruss").lang=["de-CH","fr","it","rm","zh"][i];
  if(i===0&&!ruhig){einzug(von,1750);return;}
  (function geh(t){if(!t0)t0=t||performance.now();P=H.P[i];var z=klemm(((t||t0)-t0)/D),q=z<.5?4*z*z*z:1-Math.pow(-2*z+2,3)/2;pose={x:mix(von.x,P.x,q),y:H.boden,u:von.u*Math.pow(P.u/von.u,q)};if(z<1){anim=requestAnimationFrame(geh);}else anim=0;zeig();})();
}
$("gruss").addEventListener("click",function(){reihe=false;gruss((wo+1)%(L===1||L===2?4:5));});
var reihe=!ruhig;
function runde(){var i=0,z=RD[L];if(z.length<2)return;(function weiter(){if(!reihe||ph>.012||d.hidden)return;i++;gruss(z[i]);if(i<z.length-1)setTimeout(weiter,2300);})();}
function einzug(von,warte,danach){
  var t0=0,D1=von?560:0,D2=1050;cancelAnimationFrame(anim);GI.classList.add("da");
  (function geh(t){if(!t0)t0=t||performance.now();var P=H.P[0],z=Math.max(0,(t||t0)-t0),u=P.u,x=P.x,q,tief;
    if(von&&z<D1){q=klemm(z/D1);tief=q*q;u=von.u;x=von.x;}
    else{q=1-Math.pow(1-klemm((z-D1-warte)/D2),3);tief=1-q;if(z>=D1+warte)GI.classList.remove("da");}
    var weiter=z<D1+warte+D2&&ph<=.012&&wo===0;if(!weiter)tief=0;
    pose={x:x,y:H.boden+tief*R.hoch*u*1.03,u:u};
    if(weiter){anim=requestAnimationFrame(geh);}else{anim=0;GI.classList.remove("da");ges.classList.add("wach");if(danach&&z>=D1+warte+D2)danach();}zeig();schnitt(tief);})();
}
function schnitt(tief){
  if(tief<=0){ro.style.clipPath="";return;}
  var u=pose.u,s=u*R.W/H.b,ty=pose.y+.014*u*R.hoch-R.fuss*u,lh=H.b*R.H/R.W,fuss=lh-(R.fuss-.014*R.hoch)*H.b/R.W,w=klemm((.2-tief)/.2);
  ro.style.clipPath="inset(0 0 "+px(Math.max(0,lh-(H.boden-ty)/s-fuss*w))+" 0)";
}
function herein(){
  var P=H.P[wo],t0=0,D=1250,weg=wo===4?-(P.x+R.breit*P.u*.6):Math.max(40,Math.min(H.W*.42,H.W-P.x-R.breit*P.u*.08));if(ph>.012||ruhig){ges.classList.add("wach");return;}
  if(wo===0){einzug(null,1900,function(){setTimeout(function(){ges.classList.add("zu");setTimeout(function(){ges.classList.remove("zu")},150)},460);blinzeln();setTimeout(runde,2600);});return;}
  (function geh(t){if(!t0)t0=t||performance.now();P=H.P[wo];var z=klemm(((t||t0)-t0)/D),q=1-Math.pow(1-z,3.2),x=P.x+weg*(1-q);pose={x:x,y:H.boden,u:P.u};
    if(wo===0&&!P.zwei){var s=strecke("Grüez",(x-H.rand)/P.f-LL-P.rb/2);setzeGr(GP[0][0],H.rand,H.boden,P.f,Math.max(P.s1,s));}
    if(z<1&&ph<=.012){anim=requestAnimationFrame(geh);}else{anim=0;legeWort(wo,P);ges.classList.add("wach");setTimeout(function(){ges.classList.add("zu");setTimeout(function(){ges.classList.remove("zu")},150)},460);blinzeln();setTimeout(runde,2600);}zeig();})();
}
function blinzeln(){if(ruhig)return;setTimeout(function(){if(!d.hidden&&ph<.95){ges.classList.add("zu");setTimeout(function(){ges.classList.remove("zu")},130);}blinzeln();},2600+Math.random()*2600);}
addEventListener("pointermove",function(e){if(ph>.98||!H.W)return;var r=hb.getBoundingClientRect(),x=(e.clientX-pose.x)/H.W,y=(e.clientY-r.top-H.V*.3)/H.V;ges.style.setProperty("--bx",(klemm(x*.8+.5)*52-26).toFixed(1)+"px");ges.style.setProperty("--by",(klemm(y*.8+.5)*36-18).toFixed(1)+"px");},{passive:true});

var tor=$1(".tor"),tb=$1(".tor-b"),cv=$1(".buehne"),cx=cv.getContext("2d"),tt=$1(".tor-t"),rt=$1(".ring-t"),G={},BU={},TUER=.36,V169=1343/756,k2=klein?"-k":"",
 FO=w.FOTO,lege=w.LEGE,
 EQ={n:"",b:1343,h:756,l:550,o:170,r:793,u:619.4,a:400,al:404,ar:940,au:641,ao:111,s:[419,128,506,496]},EH={n:"-h",b:755,h:1343,l:268.1,o:599.4,r:488,u:1006,a:807.5,al:136,ar:621,au:1025,ao:546,s:[149.6,561.4,457.9,448.9]},EI=EQ,
 REIHE=Object.keys(ART);
function foto(n){var m=BU[n];if(!m){m=BU[n]=new Image();m.decoding="async";m.onload=function(){m.da=1;if(m.decode)m.decode().catch(function(){}).then(neuZeichnen);else neuZeichnen();};m.src="b/"+n+k2+".webp";}return m;}
function neuZeichnen(){if(!G.W)return;if(flug)S2.nochmal();else zeigeOrt();}
function baueReihe(){REIHE=Object.keys(ART);var k=REIHE.indexOf(art);REIHE=REIHE.slice(k).concat(REIHE.slice(0,k));}
var geladen=false;function ladeOrte(){if(geladen)return;geladen=true;REIHE.forEach(function(a){foto("o-"+a)});}
Object.keys(ART).forEach(function(k){var b=d.createElement("button");b.type="button";b.setAttribute("data-art",k);$("chips").appendChild(b);b.addEventListener("click",function(){
  brVon(k);brief();if(flug){sperre=REIHE.indexOf(k);art=k;satz();scrollTo({top:zielRing(sperre),behavior:"smooth"});}else{art=k;satz();zeigeOrt();}});});
var mehrI=false;$("ins-m").addEventListener("click",function(){mehrI=true;messeTor();if(flug)S2.nochmal();else zeigeOrt();});
function messeTor(){
  var W=G.W=tb.clientWidth,V=G.H=flug?tb.clientHeight:cv.clientHeight,k=$("kopf").offsetHeight,x=Math.min(2,devicePixelRatio||1,2400/W);G.hoch=W<=V;G.rand=$1(".held-t").offsetLeft;
  cv.width=Math.round(W*x);cv.height=Math.round(V*x);G.x=x;cx.setTransform(x,0,0,x,0,0);cx.imageSmoothingQuality="high";
  var sb=$("s-b"),eng=["e1","e2","e3","e4","e5","e6"],hoehe=function(){var hoechst=0;sb.style.minHeight="";Object.keys(ART).forEach(function(q){fuelle(q);hoechst=Math.max(hoechst,sb.offsetHeight)});fuelle(art);sb.style.minHeight=hoechst+"px";},
   zuhoch=function(gr){if(G.hoch)return rt.offsetHeight>V*(gr||.7);if(rt.offsetLeft>=2)return rt.offsetHeight>V-k-16;
    var o=1e9,u=0;[].forEach.call(rt.children,function(e){var r=e.getBoundingClientRect();if(r.height){o=Math.min(o,r.top);u=Math.max(u,r.bottom);}});return u-o>V-k-18;},
   passe=function(liste,gr){var st=0;eng.forEach(function(c){rt.classList.remove(c)});hoehe();while(st<liste.length&&zuhoch(gr)){rt.classList.add(liste[st++]);hoehe();}return !zuhoch(gr);};
  if(hk.matches&&G.hoch){rt.classList.add("alle");var geht=passe(["e1","e2","e3","e5"],.86);rt.classList.toggle("fix",!geht);if(!(mehrI&&geht)){rt.classList.remove("alle");passe(eng);}$("ins-m").setAttribute("aria-expanded",String(mehrI&&geht));}
  else{rt.classList.remove("alle","fix");passe(eng);}
  var kb=rt.offsetWidth,kh=rt.offsetHeight,kl=rt.offsetLeft,alles={x:0,y:0,b:W,h:V};G.alles=alles;tb.style.setProperty("--kh",(G.hoch?kh:0)+"px");
  if(G.hoch){G.B={x:0,y:0,b:W,h:V-kh+1};G.F={x:0,y:k*.86,b:W,h:V-kh-k*.86-8};}
  else if(kl<2){G.B={x:kb-1,y:0,b:W-kb+1,h:V};G.F={x:kb,y:10,b:W-kb,h:V-20};}
  else{G.B=alles;G.F={x:kl+kb+14,y:k*.7,b:W-kl-kb-14,h:V-k*.7-6};}
  G.L={};REIHE.forEach(function(a){G.L[a]=lege(a,G.B,G.F)});G.L0=lege(REIHE[0],alles,G.B===alles?G.F:G.hoch?{x:0,y:0,b:W,h:V}:{x:W*.3,y:0,b:W*.7,h:V});G.mx=G.F.x+G.F.b/2;
  if(!flug)return;
  var E=EI=G.hoch?EH:EQ,ta=E.ar-E.al,m;
  if(G.hoch){tt.style.width=px(W-2*G.rand);G.tx=G.rand;G.ty=k+Math.max(10,V*.024);m=Math.max(W/E.b,Math.min(W*.8/ta,(V*.88-G.ty-tt.offsetHeight-16)/(E.au-E.ao)));G.dx=W/2;}
  else{m=Math.max(W/E.b,Math.min(1.27*W/E.b,.86*(V-k*.5)/(E.au-E.ao)));G.dx=Math.min(m*E.b/2,W-Math.max(24,.02*W)-ta/2*m);G.dx=Math.max(G.dx,W-m*E.b/2);}
  if(m*E.h<V)m=V/E.h;
  G.m=m;var yo=(V+k*.4)/2-(E.ao+E.au)/2*m;if(G.hoch)yo=V*.88-E.au*m;yo=Math.min(0,Math.max(V-E.h*m,yo));G.dy=yo+E.a*m;
  var tl=G.dx-(E.b/2-E.al)*m;if(!G.hoch){tt.style.width=px(Math.max(170,tl-G.rand-Math.max(16,W*.018)));G.tx=G.rand;G.ty=Math.max(k+8,yo+E.au*m-tt.offsetHeight-Math.max(22,V*.06));if(G.ty+tt.offsetHeight>V-14)G.ty=Math.max(k+4,V-14-tt.offsetHeight);}
  tt.style.transform="translate3d("+px(G.tx)+","+px(G.ty)+",0)";G.tw=tt.offsetWidth;
}
function male(m,R){if(m&&m.da)cx.drawImage(m,R.x,R.y,R.b,R.h);}
function mische(A,B,t){return {x:mix(A.x,B.x,t),y:mix(A.y,B.y,t),b:mix(A.b,B.b,t),h:mix(A.h,B.h,t)};}
function rahmen(x,s,H0,H1,br){var g=cx.createLinearGradient(x,0,x+br*s,0);g.addColorStop(0,"#0A3239");g.addColorStop(.18,"#1B6A74");g.addColorStop(.34,"#0F4A53");g.addColorStop(1,"#0B3A42");cx.fillStyle=g;cx.fillRect(s>0?x:x-br,H0,br,H1);}
function zeigeOrt(){ladeOrte();cx.fillStyle="#E9E5DD";cx.fillRect(0,0,G.W,G.H);male(foto("o-"+art),G.L[art]);}
var hin=-1,sperre=-1;["wheel","touchstart"].forEach(function(z){addEventListener(z,function(){if(sperre>=0){sperre=-1;hin=-1;}},{passive:true})});
var sbx=$("s-b");
function setzeTor(p){
  var W=G.W,V=G.H,E=EI,t=p/TUER,i,s,blende=1,a0=REIHE[0],m0=foto("o-"+a0);foto("e-wand"+E.n);foto("e-flg"+E.n);foto("e-seite");if(p>0)ladeOrte();
  var e=Math.pow(gerade(.3,.9,t),1.12);
  if(e<1){
    var auf=weich(.05,.36,t),kz=1.12*Math.max(W/(E.r-E.l),V/(E.u-E.o))/G.m,k=1/(1-(1-1/kz)*e),m=G.m*k,pan=weich(.3,.9,t),vx=mix(G.dx,W/2,pan),vy=mix(G.dy,V*.52,pan),X=function(u){return vx+(u-E.b/2)*m},Y=function(v){return vy+(v-E.a)*m},
     x0=X(E.l),x1=X(E.r),y0=Y(E.o),y1=Y(E.u),sx0=Math.max(0,x0),sx1=Math.min(W,x1),sy0=Math.max(0,y0),sy1=Math.min(V,y1),R1=G.L0,q=Math.pow(e,.9),f=FO[a0];
    cx.fillStyle="#D8D2C6";cx.fillRect(0,0,W,V);
    var b=Math.max(Math.min(mix((y1-y0)/k*V169*1.03,R1.b,q),(y1-y0)*V169*1.04),sx1-sx0,(sy1-sy0)*V169),h=b/V169,fx=(f[0]+f[2])/2,fy=(f[1]+f[3])/2,rx=mix(vx,R1.x+fx*R1.b,q)-fx*b,ry=mix(y1-h+fy*h,R1.y+fy*R1.h,q)-fy*h;
    rx=Math.min(sx0,Math.max(sx1-b,rx));ry=Math.min(sy0,Math.max(sy1-h,ry));
    cx.save();cx.beginPath();cx.rect(sx0,sy0,sx1-sx0,sy1-sy0);cx.clip();male(m0,{x:rx,y:ry,b:b,h:h});
    if(q<1){cx.fillStyle="rgba(16,30,34,"+(.2*(1-q)).toFixed(3)+")";cx.fillRect(sx0,sy0,sx1-sx0,sy1-sy0);}
    var fl=BU["e-flg"+E.n];if(auf<1&&fl.da){var hb=(x1-x0)/2,sch=auf*hb,fb=fl.naturalWidth/2;cx.drawImage(fl,0,0,fb,fl.naturalHeight,x0-sch,y0,hb,y1-y0);cx.drawImage(fl,fb,0,fb,fl.naturalHeight,x0+hb+sch,y0,hb,y1-y0);}
    cx.restore();
    male(BU["e-wand"+E.n],{x:X(0),y:Y(0),b:E.b*m,h:E.h*m});
    if(auf>.02){cx.globalAlpha=auf;male(BU["e-seite"],{x:X(E.s[0]),y:Y(E.s[1]),b:E.s[2]*m,h:E.s[3]*m});cx.globalAlpha=1;}
    tb.classList.toggle("x0",e>.02&&(G.hoch?Y(E.ao)<G.ty+tt.offsetHeight+10:X(E.al)<G.tx+G.tw+8)||e>.5);
  }else{
    tb.classList.add("x0");
    if(t<1.04){var z=weich(.92,1.04,t);cx.fillStyle="#F6F4F0";cx.fillRect(0,0,W,V);male(m0,mische(G.L0,G.L[a0],z));}
    else{
      i=gerade(TUER*1.04+.015,1,p)*5.5;s=Math.min(5,Math.floor(i));var u=s<5?gerade(.54,.98,i%1):0,A=REIHE[s],N=REIHE[s+1],B=G.B,halb=false;
      cx.fillStyle="#F6F4F0";cx.fillRect(0,0,W,V);cx.save();cx.beginPath();cx.rect(B.x,B.y,B.b,B.h);cx.clip();male(foto("o-"+A),G.L[A]);
      if(u>0){var w0=u*u*(3-2*u),mb=Math.max(G.mx-B.x,B.x+B.b-G.mx),br=Math.max(9,Math.min(20,W*.0125)),o=w0*(mb+br+2),L=G.L[N],zo=1+.07*(1-w0),mxx=G.mx,myy=B.y+B.h*.6;
        cx.save();cx.beginPath();cx.rect(mxx-o,B.y,2*o,B.h);cx.clip();male(foto("o-"+N),{x:mxx+(L.x-mxx)*zo,y:myy+(L.y-myy)*zo,b:L.b*zo,h:L.h*zo});cx.restore();
        rahmen(mxx-o,-1,B.y,B.h,br);rahmen(mxx+o,1,B.y,B.h,br);
        halb=o>=G.F.b*.25;var dk=Math.min(1,2*o/G.F.b);blende=Math.min(1,Math.abs(dk-.5)*2.7);}
      cx.restore();s+=halb?1:0;
    }
  }
  tb.classList.toggle("x1",t>.95);sbx.style.opacity=blende<1?blende.toFixed(2):"";
  i=t<1.04?0:s;if(i!==hin&&flug){hin=i;if(sperre>=0){if(i===sperre)sperre=-1;}else if(REIHE[i]!==art||i===0){art=REIHE[i];satz();}}
}
function zielRing(i){return Math.round(tor.getBoundingClientRect().top+scrollY+(TUER*1.04+.015+(1-TUER*1.04-.015)*(i+.2)/5.5)*weg2)+1;}
var sm=$("schirm"),vs=$("vorschau"),BSP=null,SB={},bahn=$1(".s-bahn"),werk=$1(".s-werk");
w.KU.forEach(function(x,i){var b=d.createElement("button");b.type="button";b.setAttribute("data-br",i);$("kunden").appendChild(b);});
function baueVorschau(){
  if(BSP||!vs.attachShadow||!w.BEISPIEL)return;var s=vs.attachShadow({mode:"open"}),offen=2;vs.style.visibility="hidden";
  s.innerHTML='<link rel="stylesheet" href="seite.css"><link rel="stylesheet" href="example.css"><style>:host{display:block}.e-kopf :is(nav,.spr){display:none!important}.e-held{height:calc(var(--voll) - 64px)!important}.e-kopf{top:0!important}.e-held .vis{display:none}</style><div class="bsp">'+$("bsp-v").innerHTML+"</main></div>";
  [].forEach.call(s.querySelectorAll("link"),function(l){l.onload=l.onerror=function(){if(--offen)return;messeSchau();vs.style.visibility="";BSP.stelle();setTimeout(function(){BSP.stelle();messeSchau()},400);};});
  BSP=w.BEISPIEL(s,true);BSP.setze(SL,w.BR[br][0],name);
}
function messeSchau(){
  var B=root.clientWidth,V=innerHeight,ma=$1(".s-mail"),cap=$1(".s-seite figcaption"),oben=BSP&&vs.shadowRoot.getElementById("data"),rb=parseFloat(getComputedStyle(sm).borderLeftWidth)||8;
  SB.B=B;SB.V=V;SB.rb=rb;SB.ma=ma;SB.cap=cap;cap.style.maxWidth="";SB.fest=flug&&getComputedStyle(werk).position==="sticky";vs.style.width=B+"px";sm.style.width=sm.style.marginTop="";
  SB.inh=oben?Math.max(0,oben.offsetTop+oben.offsetHeight-V+30):0;
  if(SB.fest){
    var C=werk.clientWidth,ch=cap.offsetHeight?cap.offsetHeight+16:4,h1=Math.min(V*(C-2*rb)/B+2*rb,V-ch-34);SB.w1=(h1-2*rb)/V*B+2*rb;SB.w2=Math.min(SB.w1,C*.63);SB.h1=h1;
    var ml=SB.w2-Math.min(34,B*.024);ma.style.left=px(ml);ma.style.width=px(C-ml);var mh=ma.offsetHeight;SB.hoch=Math.max(h1+ch,mh+4);ma.style.top=px((SB.hoch-mh)*.5);SB.mx=B-(werk.getBoundingClientRect().left+ml)+40;
    werk.style.height=px(SB.hoch);SB.oben=V>SB.hoch+16?(V-SB.hoch)/2+4:V-SB.hoch-8;werk.style.top=px(SB.oben);SB.weg=Math.max(1,bahn.offsetHeight-werk.offsetHeight);
  }else{werk.style.height=werk.style.top=ma.style.left=ma.style.width=ma.style.top=ma.style.transform="";var k=(sm.offsetWidth-2*rb)/B;sm.style.setProperty("--sk",k.toFixed(4));SB.k=k;SB.lauf=hk.matches?0:Math.min(SB.inh*k,sm.clientHeight*.95);}
  S3.los(true);
}
function setzeSchau(p){
  if(!SB.fest){vs.style.transform="translate3d(0,"+(-p*SB.lauf).toFixed(1)+"px,0) scale("+SB.k.toFixed(5)+")";return;}
  var a=gerade(0,.6,p),b=weich(.64,.9,p),wb=mix(SB.w1,SB.w2,b),k=(wb-2*SB.rb)/SB.B,h=k*SB.V+2*SB.rb;
  SB.cap.style.maxWidth=px(mix(SB.w1,SB.w2-SB.B*.024-26,Math.min(1,b*3)));
  sm.style.width=px(wb);sm.style.setProperty("--sk",k.toFixed(4));sm.style.marginTop=px((SB.h1-h)*.5);
  vs.style.transform="translate3d(0,"+(-a*SB.inh*k).toFixed(1)+"px,0) scale("+k.toFixed(5)+")";SB.ma.style.transform="translate3d("+px((1-b)*SB.mx)+",0,0)";
}
var weg1=1,weg2=1,flug=!ruhig&&innerHeight>=400&&!!(w.CSS&&CSS.supports&&CSS.supports("clip-path","circle(1px at 1px 1px)")),
 S1=new Szene(function(){return flug?klemm(-held.getBoundingClientRect().top/weg1):0},setzeHeld),S2=new Szene(function(){return flug?klemm(-tor.getBoundingClientRect().top/weg2):0},setzeTor),
 S3=new Szene(function(){if(!flug)return 0;var V=innerHeight;if(SB.fest)return gerade(.02,.98,(SB.oben-bahn.getBoundingClientRect().top)/SB.weg);var r=sm.getBoundingClientRect();return gerade(V*.08,-r.height*.62,r.top)},setzeSchau);
root.classList.toggle("flug",flug);
function messeAlles(){
  chipText();messeHeld();messeTor();weg1=Math.max(200,held.offsetHeight-hb.offsetHeight);weg2=Math.max(200,tor.offsetHeight-tb.offsetHeight);
  if(flug){S1.los(true);S2.los(true);}else{setzeHeld(0);zeigeOrt();}messeSchau();
}
alle("[data-br]",function(b){b.addEventListener("click",function(){br=+b.getAttribute("data-br");brief();})});
var hk=MQ("(max-width:760px)"),klapp=function(){alle(".kl details,.pap details,.o-alle",function(e){e.open=!hk.matches;e.firstChild.tabIndex=hk.matches?0:-1;})};klapp();if(hk.addEventListener)hk.addEventListener("change",klapp);
alle(".kl summary,.pap summary,.o-alle>summary",function(e){e.addEventListener("click",function(x){if(!hk.matches)x.preventDefault()})});
function neuerSatz(){satz();brief();messeTor();if(flug)S2.nochmal();else zeigeOrt();}
$("name").addEventListener("input",function(){name=sauber(this.value);neuerSatz();if(!hand)$("q_r").value=name;post();});
var hand=false;$("q_r").addEventListener("input",function(){hand=true});["q_f","q_m","q_r","q_l"].forEach(function(i){$(i).addEventListener("input",post)});
alle("#ce button",function(b,i){b.addEventListener("click",function(){ce=ce===i?-1:i;post();})});alle("#se button",function(b,i){b.addEventListener("click",function(){se=se===i?-1:i;post();})});$("preis").addEventListener("input",rechne);
var ZIEL="https://script.google.com/macros/s/AKfycbwxnpDfyDmP0_u0OYxoEiHJQ4mnnYMFOepzT0YeFc7HS8qp_t_0lQwdpIoPl7cN5mcb/exec",echt=w.KS_TEST||/(^|\.)kasseyet\.ch$/.test(location.hostname)&&!/^entwurf\./.test(location.hostname);
function melde(k,art2){var e=$("meld");e.setAttribute("data-t",k);e.textContent=T[k][L].replace("{M}",$("q_m").value.trim());e.className="klein"+(art2?" "+art2:"");if(art2&&e.scrollIntoView){var r=e.getBoundingClientRect();if(r.bottom>innerHeight-8)e.scrollIntoView({block:"end",behavior:ruhig?"auto":"smooth"});}}
$("q_m").addEventListener("input",function(){this.removeAttribute("aria-invalid")});
$("anfrage").addEventListener("submit",function(e){
  e.preventDefault();post();if($("q_z").value)return;var m=$("q_m"),kn=$("los");
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m.value.trim())){m.setAttribute("aria-invalid","true");melde("q_x","rot");m.focus();return;}
  if(!echt){melde("q_v","ja");return;}
  var da=new URLSearchParams({name:$("q_f").value.trim()||m.value.trim(),firma:$("q_f").value.trim(),email:m.value.trim(),tel:"",branche:"Robotik",paket:"Robotikseite: "+(["Englisch","Deutsch","Französisch","Chinesisch"][L]),text:MT,"bot-field":""}),ab=w.AbortController?new AbortController():null,uhr=setTimeout(function(){if(ab)ab.abort()},8000);
  kn.disabled=true;melde("q_w");
  fetch(ZIEL,{method:"POST",body:da,signal:ab?ab.signal:undefined}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){if(!j||j.ok!==true)throw 0;melde("q_j","ja");},function(){throw 0}).catch(function(){melde("q_n","rot")}).then(function(){clearTimeout(uhr);kn.disabled=false;});
});
$("regler").addEventListener("submit",function(e){e.preventDefault();$("name").blur();});
alle("[data-sl]",function(b){b.addEventListener("click",function(){SL=+b.getAttribute("data-sl");slWahl=true;neuerSatz();})});
alle("[data-spr]",function(b){b.addEventListener("click",function(){var l=+b.getAttribute("data-spr"),tun=function(){
  var hier=null,y0=0;if(scrollY>innerHeight*.5)[].forEach.call(d.querySelectorAll("main>section"),function(e){var r=e.getBoundingClientRect();if(r.top<=innerHeight*.45&&r.bottom>innerHeight*.45){hier=e;y0=r.top;}});
  sprache(l);if(hier&&hier!==tor&&hier!==held)scrollBy({top:hier.getBoundingClientRect().top-y0,behavior:"instant"});var zi=RD[L][RD[L].length-1];if(ph<=.012&&zi!==wo){reihe=false;gruss(zi);}try{sessionStorage.setItem("kr-l",L)}catch(e){}};
  if(ruhig||l===L){tun();return;}d.body.classList.add("sw");setTimeout(function(){tun();d.body.classList.remove("sw")},150);})});
function hin2(y){if(ruhig||Math.abs(y-scrollY)<innerHeight*.5){scrollTo(0,y);return;}
  var von=scrollY,t0=0,dauer=Math.min(4200,1100+Math.abs(y-von)*.8),halt=false,stop=function(){halt=true};addEventListener("wheel",stop,{once:true,passive:true});addEventListener("touchstart",stop,{once:true,passive:true});
  (function geh(t){if(halt)return;if(!t0)t0=t||performance.now();var p=klemm(((t||t0)-t0)/dauer);scrollTo(0,von+(y-von)*(p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2));if(p<1)requestAnimationFrame(geh);})();}
alle('a[href="#gets"]',function(a){a.addEventListener("click",function(e){e.preventDefault();hin2(flug?Math.round(held.getBoundingClientRect().top+scrollY+weg1*.9):gibt.getBoundingClientRect().top+scrollY-70);})});
alle('a[href="#robots"]',function(a){a.addEventListener("click",function(e){e.preventDefault();var o=a.getAttribute("data-ort");if(o&&!zeiger&&!a.classList.contains("an")){kHalt=1;kino(KO.indexOf(o));setTimeout(function(){kHalt=0},9000);return;}if(o&&o!=="alle"){brVon(o);brief();art=o;satz();if(flug){sperre=REIHE.indexOf(o);hin2(zielRing(sperre));}else{zeigeOrt();hin2($("robots").getBoundingClientRect().top+scrollY);}return;}hin2(flug?zielRing(0):$("robots").getBoundingClientRect().top+scrollY);})});
alle('a[href="#contact"]',function(a){a.addEventListener("click",function(e){e.preventDefault();hin2(Math.min(d.documentElement.scrollHeight-innerHeight,$("contact").getBoundingClientRect().top+scrollY));})});
if(flug){
  addEventListener("keydown",function(e){if(e.key==="Tab")d.documentElement.classList.add("tasten")});
  $1(".ring-t").addEventListener("focusin",function(){if(!tb.classList.contains("x1"))scrollTo(0,zielRing(0));});
  ht.addEventListener("focusin",function(){if(hb.classList.contains("los"))scrollTo(0,0);});
}
hash();brVon(art);if(name){$("name").value=name;$(firma?"q_f":"q_r").value=name;}baueReihe();
var nl=(navigator.language||"en").slice(0,2),start=nl==="de"?1:nl==="fr"?2:nl==="zh"?3:0;try{var g0=sessionStorage.getItem("kr-l");if(g0!==null)start=+g0}catch(e){}
wo=RD[start][0];sprache(start);
addEventListener("scroll",function(){if(flug){S1.los(held.getBoundingClientRect().bottom<0);S2.los(tor.getBoundingClientRect().bottom<0);S3.los(bahn.getBoundingClientRect().bottom<0);}if(scrollY>innerHeight)baueVorschau();},{passive:true});
addEventListener("resize",messeAlles);addEventListener("load",function(){setTimeout(baueVorschau,flug?2600:200);messeAlles();if(scrollY<innerHeight||!los)springe();});
var los=false,an=function(){if(los)return;los=true;messeAlles();springe();herein();};if(d.fonts&&d.fonts.load)d.fonts.load('700 40px Mona','Grüez').then(an,an);setTimeout(an,1600);
(function(){var alt=scrollY,k=$("kopf");function f(){var y=Math.max(0,scrollY);if(y<=20)k.classList.remove("weg");else if(y>alt+5)k.classList.add("weg");else if(y<alt-7)k.classList.remove("weg");if(Math.abs(y-alt)>5||y<=20)alt=y;k.classList.toggle("fest",y>40);}addEventListener("scroll",f,{passive:true});f();k.addEventListener("focusin",function(){k.classList.remove("weg")});})();
$("kopie").addEventListener("click",function(){var e=this,ok=function(){e.textContent=T.q_ok[L];setTimeout(function(){e.textContent=T.q_k[L]},1800)},t="info@kasseyet.ch\n"+MB+"\n\n"+MT;
  try{navigator.clipboard.writeText(t).then(ok,function(){})}catch(x){}});
addEventListener("hashchange",function(){if(hash()){$("name").value=name;$(firma?"q_f":"q_r").value=name;hin=-1;brVon(art);baueReihe();sprache(L);springe();}});
[["zf","halt"],["zl","halt2"]].forEach(function(f){var v=$(f[0]),k=$(f[1]),lo=f[0]==="zf"?$("f-los"):null,aus=lo?true:ruhig,da=false,sicht=v.parentNode;
  function stand(){k.classList.toggle("zu",aus);k.setAttribute("data-l",aus?"v_a":"v_p");k.setAttribute("aria-label",T[aus?"v_a":"v_p"][L]);if(lo){lo.hidden=!aus;k.hidden=aus;}v.setAttribute("data-an",da&&!aus?"1":"0");
    if(da&&!aus){if(!v.currentSrc&&f[0]==="zl")v.src="b/limmat"+(innerWidth<innerHeight||innerWidth<700?"-k":"")+".mp4";var p=v.play();if(p&&p.catch)p.catch(function(){})}else v.pause();}
  v.addEventListener("playing",function(){v.classList.add("da")});
  k.addEventListener("click",function(){aus=!aus;stand();if(lo&&aus)lo.focus();});if(lo)lo.addEventListener("click",function(){aus=false;stand();k.focus();});if(w.IntersectionObserver)new IntersectionObserver(function(e){da=e[0].isIntersecting;stand();},{threshold:.2}).observe(sicht);stand();});
(function(){var l=$("lz");if(!l)return;if(ruhig||!w.IntersectionObserver){l.classList.add("an");return;}var o=new IntersectionObserver(function(e){if(e[0].isIntersecting){l.classList.add("an");o.disconnect();}},{threshold:.3});o.observe(l);})();
(function(){var b=$("wl-b"),k=$("halt3"),aus=ruhig;if(!b)return;function stand(){b.classList.toggle("steht",aus);k.classList.toggle("zu",aus);k.setAttribute("data-l",aus?"b_a":"b_p");k.setAttribute("aria-label",T[aus?"b_a":"b_p"][L]);}
 k.addEventListener("click",function(){aus=!aus;stand()});if(w.IntersectionObserver)new IntersectionObserver(function(e){b.classList.toggle("sicht",e[0].isIntersecting)},{threshold:.05}).observe(b);else b.classList.add("sicht");stand();})();
(function(){var u=$("unten"),en=$("contact"),alt=scrollY,hoch=false;function f(){var y=scrollY;if(y<alt-7)hoch=true;else if(y>alt+5)hoch=false;if(Math.abs(y-alt)>5)alt=y;u.classList.toggle("da",hoch&&tor.getBoundingClientRect().bottom<innerHeight*.5&&en.getBoundingClientRect().top>innerHeight*.72)}addEventListener("scroll",f,{passive:true});f();})();
})();
