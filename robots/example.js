window.BEISPIEL=function(rt,vor){
"use strict";
var d=document,w=window,ART=w.ART,B=w.B,T=w.T,SL=1,art="serves",name="",$=function(i){return rt.getElementById(i)},$1=function(s){return rt.querySelector(s)},alle=function(s,f){[].forEach.call(rt.querySelectorAll(s),f)},px=function(v){return v.toFixed(1)+"px"};
function sauber(s){return String(s).replace(/_/g," ").replace(/[^\p{L}\p{N} .&+'\-]/gu,"").replace(/\s+/g," ").trim().slice(0,20);}
var h="";if(!vor)try{h=decodeURIComponent(location.hash.slice(1))}catch(e){}var m=h.match(/^(en|de|fr)-(floors|serves|hotel|carries|glass|plants)(?:-(.*))?$/);if(m){SL={en:0,de:1,fr:2}[m[1]];art=m[2];name=sauber(m[3]||"");}
var klein=innerWidth<700?"-k":"",dran=0;
var UL=SL,RAHMEN={leiste:1,leiste_k:1,zurueck:1,w_k:1,w_h:1,fuss:1};if(!vor)try{var g0=sessionStorage.getItem("kr-l");if(g0!==null&&+g0>=0&&+g0<4){UL=+g0;if(!m)SL=UL>2?0:UL;}}catch(e){}
function stelle(){
  var he=$1(".e-held"),t=he.querySelector(".e-t"),W=he.clientWidth,H=he.clientHeight,hoch=W<=H,b=t.offsetWidth,L=hoch?w.LEGE(art,{x:0,y:0,b:W,h:H-t.offsetHeight+1},{x:0,y:4,b:W,h:H-t.offsetHeight-8}):w.LEGE(art,{x:0,y:0,b:W,h:H},{x:b+10,y:6,b:W-b-10,h:H-12}),f=$("ef");
  f.style.width=px(L.b);f.style.height=px(L.h);f.style.transform="translate("+px(L.x)+","+px(L.y)+")";
}
function N(){return name||ART[art].n[SL][0];}
function setz(z){return z.replace(/\{N\}/g,function(q,i){if(name)return name;var v=ART[art].n[SL][1];return i>0&&!/[.!?]\s*$/.test(z.slice(0,i))?v.charAt(0).toLowerCase()+v.slice(1):v;});}
function zahl(x){return Math.round(x).toString().replace(/\B(?=(\d{3})+(?!\d))/g,"’");}
function el(t,z){var e=d.createElement(t);if(z)e.textContent=z;return e;}
var wahl={tage:1,zeiten:2,orte:0};
function rechne(){var st=+$("std").value,l=+$("lohn").value,an=+$("ant").value,k=+$("kost").value,r=st*52*l*an/100-12*k,geld=function(x){return (x<0?"− ":"")+B.chf[SL]+" "+zahl(Math.abs(x))};
  $("std_o").textContent=st+" "+B.h[SL];$("lohn_o").textContent=B.chf[SL]+" "+l;$("ant_o").textContent=an+" %";$("kost_o").textContent=k?B.chf[SL]+" "+zahl(k):B.r_k0[SL];
  var z2=geld(r);$("su2").textContent=z2;$1(".summe").style.setProperty("--n",Math.max(9,z2.length));$1(".summe span").textContent=setz(B[k?"r_f2":"r_f"][SL]);
  $("fo").textContent=B[k?"r_fo2":"r_fo"][SL].replace("{S}",st).replace("{L}",l).replace("{A}",an).replace("{K}",zahl(k)).replace("{R}",z2);
  ["std","lohn","ant","kost"].forEach(function(i){var e=$(i);e.style.setProperty("--p",((e.value-e.min)/(e.max-e.min)*100).toFixed(1)+"%")});}
function alles(){
  var A=ART[art];if(!vor){d.documentElement.lang=["en","de","fr"][SL];d.title=B.titel[SL].replace("{N}",N());}
  alle(".s-name",function(e){e.textContent=N()});var nm=$1(".e-name");nm.firstChild.textContent=N();nm.style.setProperty("--n",Math.max(5,N().length));
  alle("[data-b]",function(e){var k=e.getAttribute("data-b");e.textContent=setz(B[k][RAHMEN[k]?UL:SL]);if(RAHMEN[k])e.lang=["en","de","fr","zh-Hans"][UL];});
  alle("[data-sl]",function(b){b.setAttribute("aria-pressed",String(+b.getAttribute("data-sl")===SL))});
  $("eh").textContent=setz(A.h[SL]);$("ep").textContent=A.p[SL];$("r_q").textContent=A.r[SL];
  $("aussagen").textContent="";A.a.forEach(function(z){$("aussagen").appendChild(el("li",z[SL]))});
  $("fragen").textContent="";B.q.forEach(function(q,i){var z=(i===0&&B.q1[art])||(i===2&&B.q3[art])||q,r=el("tr"),th=el("th",z[0][SL]);th.scope="row";r.appendChild(th);r.appendChild(el("td",z[1][SL]));$("fragen").appendChild(r)});
  alle("[data-w]",function(e){var k=e.getAttribute("data-w");e.textContent="";B[k][SL].forEach(function(t,i){var b=el("button",t);b.type="button";b.setAttribute("aria-pressed",String(wahl[k]===i));b.addEventListener("click",function(){wahl[k]=i;[].forEach.call(e.children,function(c,j){c.setAttribute("aria-pressed",String(j===i))});$("antwort").textContent=""});e.appendChild(b)})});
  $("antwort").textContent="";if(!vor){var wo=art+(name?"-"+encodeURIComponent(name.replace(/ /g,"_")):"");$("zurueck").href="index.html#page~"+wo;$("weiter").href=$("weiter2").href="index.html#contact~"+wo;}
  $("ef").src="b/o-"+art+klein+".webp";$("en").src="b/n-"+art+klein+".webp";$("ev").src="b/o-"+(art==="serves"?"vor":art)+klein+".webp";$("ev").style.objectPosition=w.FOTO?(w.FOTO[art][0]+w.FOTO[art][2])*50+"% 50%":"";rechne();stelle();
}
alle("[data-sl]",function(b){b.addEventListener("click",function(){SL=+b.getAttribute("data-sl");alles()})});
["std","lohn","ant","kost"].forEach(function(i){$(i).addEventListener("input",rechne)});
$("termin").addEventListener("submit",function(e){e.preventDefault();$("antwort").textContent=B.d_ok[SL].replace("{T}",B.tage[SL][wahl.tage]).replace("{Z}",B.zeiten[SL][wahl.zeiten]).replace("{O}",B.orte[SL][wahl.orte])});
alles();
addEventListener("resize",stelle);addEventListener("load",stelle);if(d.fonts&&d.fonts.load)d.fonts.load('680 40px Mona','A').then(stelle);
return {stelle:stelle,setze:function(sl,a,n){
  var z=++dran;SL=sl;name=n;if(a===art){alles();return;}var m=new Image();m.onload=m.onerror=function(){if(z!==dran)return;art=a;alles();};m.src="b/o-"+a+klein+".webp";}};
};
if(document.body.classList.contains("bsp"))window.BEISPIEL(document);
