/* kasseyet.ch – «Ihre Website in 10 Sekunden» (Idee M, 04.12.2026, Fassung 2)
   Aus Name, Branche, Wünschen und freiwilliger Adresse entsteht eine Beispiel-Website.
   - erkennt die Branche am Namen (z. B. Bäckerei, Malerei, Coiffeur) und schreibt passende Texte
   - mit Adresse: kurzer Moment «Ihr Betrieb von oben» im echten Luftbild von swisstopo,
     danach liegt das Luftbild im Abschnitt «So finden Sie uns» (Open Government Data, Quelle genannt)
   - jede Branche hat eigene Gestaltung und eigenen Aufbau
   Alle Texte des Besuchers werden nur mit textContent eingesetzt. */
(function(){
"use strict";
/* T: Text in der Sprache der Seite (assets/sprache-xx.js), AS: Ordner der Bilder, auch aus /fr, /it, /en */
const T=s=>(window.KS_T&&window.KS_T[s])||s,AS=new URL(".",document.currentScript.src).href;
const A=p=>AS+p.replace(/^assets\//,"");
/* im Schaufenster wirkt das Beispiel fertig: kein «Ihre Region», kein «Platzhalter» (Gemini, 24.12.2026) */
const SF=!!document.querySelector(".ih");
const sec=document.getElementById("zusammenstellen"),see=document.getElementById("bk-see");
if(!sec||!see)return;
const still=matchMedia("(prefers-reduced-motion: reduce)").matches;
let chipTouched=false;
sec.querySelectorAll(".bk-chip").forEach(c=>c.addEventListener("click",()=>{chipTouched=true;}));

const H_GASTRO=[["Montag bis Freitag","11:30 – 14:00 · 17:30 – 23:00"],["Samstag","17:00 – 24:00"],["Sonntag","Ruhetag"]];
/* Gestaltung je Branche (Thema) */
const BR={
 bau:{nav:["Leistungen","Ablauf","Über uns"],cta:"Offerte anfragen",kick:"Handwerk & Bau",h1:"Sauber gemacht. Termingerecht.",
  lead:"Von der ersten Besichtigung bis zur Abnahme: ein Ansprechpartner, ein klarer Plan, eine verbindliche Offerte.",
  img:"assets/branche-handwerk.webp",imgLab:"Beispielbild",svcH:"Was wir für Sie machen",
  svc:[["Umbau & Renovation","Planung, Ausführung, Abnahme"],["Neubau","Vom Rohbau bis zur Übergabe"],["Reparaturen","Schnell vor Ort in der Region"]]},
 gastro:{nav:["Menü","Zeiten","Anlässe"],cta:"Tisch reservieren",kick:"Restaurant",h1:"Ein Tisch wartet auf Sie.",
  lead:"Saisonale Küche, ein Platz an der Sonne und Zeit für Ihren Anlass.",
  img:"assets/still-terrasse.webp",imgLab:"Echte Aufnahme · Barfussbar Zürich",svcH:"Auf der Karte",hours:H_GASTRO,
  svc:[["Mittagsmenü","wechselt jede Woche"],["Abendkarte","saisonal und aus der Region"],["Anlässe","Geburtstag, Firma, Apéro"]]},
 immo:{nav:["Objekte","Lage","Kontakt"],cta:"Besichtigung anfragen",kick:"Immobilien",h1:"Wohnen mit Aussicht.",
  lead:"Alle Wohnungen, Pläne und die Lage an einem Ort. Die Besichtigung fragen Sie direkt online an.",
  img:"assets/branche-attika.webp",imgLab:"Beispielbild",svcH:"Aktuelle Objekte",
  svc:[["3½ Zimmer","Beispielobjekt mit Balkon"],["4½ Zimmer","Beispielobjekt mit Garten"],["Attika","Beispielobjekt mit Terrasse"]]},
 praxis:{nav:["Angebot","Team","Termine"],cta:"Termin buchen",kick:"Praxis, Studio & Sport",h1:"Ihr Termin, online gebucht.",
  lead:"Angebot, Team und freie Zeiten auf einen Blick. Gebucht wird, wann es Ihren Kundinnen und Kunden passt.",
  img:"assets/branche-physio.webp",imgLab:"Beispielbild",svcH:"Unser Angebot",
  svc:[["Erstgespräch","Kennenlernen und Beratung"],["Angebot","Nach Bedarf und Ziel"],["Kurse","In kleinen Gruppen"]]},
 industrie:{nav:["Leistungen","Technik","Karriere"],cta:"Offene Stellen",kick:"Industrie & Gewerbe",h1:"Präzision, die man sieht.",
  lead:"Fertigung, Service und Know-how aus der Region. Überzeugend für Kunden und für neue Mitarbeitende.",
  img:"assets/branche-cnc.webp",imgLab:"Beispielbild",svcH:"Leistungen",formCta:"Anfrage senden",
  svc:[["Fertigung","Einzelteile und Serien"],["Service","Wartung und Reparatur"],["Montage","Bei Ihnen vor Ort"]]},
 andere:{nav:["Angebot","Über uns","Kontakt"],cta:"Kontakt aufnehmen",kick:"Ihr Betrieb",h1:"Persönlich und nah.",
  lead:"Was Sie anbieten, wer Sie sind und wie man Sie erreicht. Klar, schnell und fürs Handy gebaut.",
  img:"assets/poster-barfussbar.webp",imgLab:"Echte Aufnahme · Barfussbar Zürich",svcH:"Unser Angebot",
  svc:[["Angebot","Was Sie anbieten"],["Über uns","Wer Sie sind"],["Kontakt","Wie man Sie erreicht"]]}
};

/* Branche am Namen erkennen: passende Texte, Gestaltung vom Thema */
const KW=[
 [/b(ä|ae)ckerei|konditorei|confiserie|\bbeck\b|boulanger|p(â|a)tisser|panett|panific|pasticc|bakery/i,"gastro",{kick:"Bäckerei",h1:"Frisch gebacken. Jeden Morgen.",lead:"Brot, Gipfeli und Torten auf Bestellung. Vorbestellen geht online, abholen bei uns.",cta:"Vorbestellen",nav:["Sortiment","Zeiten","Bestellen"],svcH:"Aus der Backstube",img:"assets/branche-baeckerei.webp",imgLab:"Beispielbild",
  hours:[["Montag bis Freitag","06:00 – 18:30"],["Samstag","06:30 – 16:00"],["Sonntag","07:00 – 12:00"]],svc:[["Brot & Gipfeli","jeden Morgen frisch"],["Torten","auf Bestellung"],["Apéro","für Firma und Feste"]]}],
 [/maler|gipser|peintre|peinture|pittur|imbianchin|\bpaint|pl(â|a)tr/i,"bau",{kick:"Malerei",h1:"Farbe, die hält.",lead:"Innen, aussen und an der Fassade: sauber abgedeckt, termingerecht fertig, mit verbindlicher Offerte.",svc:[["Innenräume","Wände, Decken, Türen"],["Fassaden","Schutz und neue Farbe"],["Spachtel & Tapeten","saubere Oberflächen"]]}],
 [/schreiner|holzbau|zimmerei|tischler|menuis|charpent|falegnam|carpent|joiner/i,"bau",{kick:"Schreinerei",img:"assets/branche-schreinerei.webp",h1:"Massarbeit aus Holz.",lead:"Küchen, Möbel und Innenausbau, geplant und gefertigt in der eigenen Werkstatt.",svc:[["Küchen","nach Mass geplant"],["Möbel & Einbauten","aus der eigenen Werkstatt"],["Innenausbau","Türen, Böden, Treppen"]]}],
 [/sanit(ä|ae)r|heizung|haustechnik|spengler|sanitaire|sanitari|plomb|chauffag|idraulic|riscaldament|plumb|heating/i,"bau",{kick:"Sanitär & Heizung",h1:"Wasser und Wärme, zuverlässig.",lead:"Neubau, Umbau und Service. Bei einem Notfall sind wir schnell bei Ihnen.",svc:[["Sanitär","Bad, Küche, Leitungen"],["Heizung","Ersatz und Wartung"],["Service","schnell vor Ort"]]}],
 [/elektr|(é|e)lectri|elettric/i,"bau",{kick:"Elektro",h1:"Strom, sicher installiert.",lead:"Installationen, Service und Kontrollen, sauber dokumentiert.",svc:[["Installationen","Neubau und Umbau"],["Service","Störungen und Reparaturen"],["Kontrollen","sicher und dokumentiert"]]}],
 [/garten|g(ä|ae)rtner|landschaft|jardin|paysag|giardin|garden|landscap/i,"bau",{kick:"Gartenbau",img:"assets/branche-gartenbau.webp",h1:"Gärten, die man gerne zeigt.",lead:"Planung, Bau und Pflege, damit Ihr Garten das ganze Jahr Freude macht.",svc:[["Planung","Ideen für Ihren Garten"],["Bau","Wege, Mauern, Bepflanzung"],["Pflege","das ganze Jahr"]]}],
 [/reinigung|hauswart|facility|nettoyage|conciergerie|puliz|cleaning/i,"bau",{kick:"Reinigung",h1:"Sauber. Zuverlässig. Jede Woche.",lead:"Büros, Treppenhäuser und Wohnungen, mit festen Zeiten und einem festen Team.",svc:[["Unterhaltsreinigung","feste Tage, festes Team"],["Endreinigung","bei Auszug und Umzug"],["Hauswartung","Umgebung und Technik"]]}],
 [/umz(u|ü)g|z(ü|ue)gel|d(é|e)m(é|e)nag|trasloc|removals|\bmoving\b/i,"bau",{kick:"Umzüge",h1:"Ihr Umzug, gut geplant.",lead:"Besichtigung, Offerte, Umzugstag: alles aus einer Hand und ohne Überraschungen.",svc:[["Privatumzug","mit Packservice"],["Firmenumzug","auch am Wochenende"],["Entsorgung","was nicht mit soll"]]}],
 [/garage|carrosserie|pneu|carrozz|gommist|autofficin|auto(?!mati|mazi)/i,"industrie",{kick:"Garage",h1:"Ihr Auto in guten Händen.",lead:"Service, Reparaturen und Reifen. Den Termin buchen Sie direkt online.",cta:"Termin buchen",nav:["Service","Occasionen","Kontakt"],img:"assets/branche-garage.webp",imgLab:"Beispielbild",svc:[["Service","nach Herstellervorgaben"],["Reparaturen","alle Marken"],["Reifen","Wechsel und Einlagerung"]],jobs:false}],
 [/coiff|friseur|barber|beauty|kosmetik|nail|nagel|parrucch|estetic|\bhair|salon de beaut/i,"praxis",{kick:"Coiffeur & Beauty",h1:"Ihr nächster Termin ist frei.",img:"assets/branche-coiffeur.webp",imgLab:"Beispielbild",lead:"Schneiden, Farbe, Pflege. Wählen Sie Zeit und Person direkt online.",svcH:"Leistungen",svc:[["Schneiden & Föhnen","Damen, Herren, Kinder"],["Farbe","Strähnen und Tönung"],["Pflege","Behandlungen und Produkte"]]}],
 [/physio|therap|th(é|e)rap|massage|praxis|zahn|osteo|kin(é|e)sith|fisio|dentist|clini/i,"praxis",{kick:"Praxis",h1:"Gut betreut. Schnell ein Termin.",img:"assets/branche-physio.webp",imgLab:"Beispielbild",lead:"Angebot, Team und freie Zeiten auf einen Blick. Neue Patientinnen und Patienten buchen direkt online.",svc:[["Erstgespräch","Kennenlernen und Abklärung"],["Behandlung","nach Ihrem Bedarf"],["Nachsorge","Übungen für zu Hause"]]}],
 [/fitness|yoga|pilates|tanz|\bgym\b|boxing|palestra|danse|danza/i,"praxis",{kick:"Studio",h1:"Trainieren, wann es passt.",lead:"Kurse, Probetraining und freie Plätze auf einen Blick.",cta:"Probetraining buchen",img:"assets/still-bubble.webp",imgLab:"Echte Aufnahme · 360 Football Arena",svc:[["Probetraining","kostenlos kennenlernen"],["Kurse","in kleinen Gruppen"],["Personal Training","eins zu eins"]]}],
 [/restaurant|caf(é|e)\b|bistro|pizzeria|bar\b|hotel|h(ô|o)tel|gasthaus|gasthof|beiz|kebab|sushi|ristorante|trattoria|osteria|auberge|brasserie|locanda|\binn\b|\bpub\b/i,"gastro",{}],
 [/immobil|verwaltung|wohnbau|liegenschaft|g(é|e)rance|real estate|propert/i,"immo",{}],
 [/metall|mechanik|maschinen|cnc|stahl|m(é|e)tal|meccanic|m(é|e)canique|usinage|machin|steel/i,"industrie",{}]
];

/* Nachtrag 22.12.2026: Namen, die KW nicht oder falsch zuordnete. In JavaScript greift \b nicht nach é und Umlauten
   («Café Central» galt darum als Handwerk), und «Beck» ist oft nur ein Familienname. */
const wie=k=>KW.find(e=>e[2].kick===k),MEHR=[
 [/patisserie|pasticceria/i,wie("Bäckerei")],
 [/verputz/i,wie("Malerei")],[/zimmermann|küchenbau/i,wie("Schreinerei")],[/lüftung/i,wie("Sanitär & Heizung")],
 [/\bhair/i,wie("Coiffeur & Beauty")],[/arzt|podolog/i,wie("Praxis")],
 [/caf(é|e)(?![a-zà-ÿ])|cafeteria|tea-?room|rösterei|trattoria|imbiss|take-?away|(sport|wein|cocktail|snack)bar/i,[0,"gastro",{}]],
 [/schlosserei/i,[0,"industrie",{}]],
 [/dachdeck|bedachung|dachbau|flachdach|abdichtung|platten|bodenbel|bodenleg|parkett|fliesen|\bbau\b|bauunternehm|renovation|umbau|sanierung/i,[0,"bau",{}]]
];
const finde=n=>KW.find(k=>k[0].test(n))||(MEHR.find(m=>m[0].test(n))||[])[1];
const treffer=n=>finde(n.replace(/\bbeck\b|autobahn/ig," "))||(/\bbeck\b/i.test(n)?wie("Bäckerei"):null);

function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=T(text);return e;}
function add(p,...c){c.forEach(x=>x&&p.appendChild(x));return p;}

function state(probe){
 if(probe){const h=treffer(probe)||[0,"andere",{}];return {b:h[1],P:Object.assign({},BR[h[1]]||BR.andere,h[2]),goals:[],name:probe,adr:""};}
 const chip=sec.querySelector('.bk-chip[aria-pressed="true"]');
 const goals=[...sec.querySelectorAll('.bk-goal[aria-pressed="true"]')].map(b=>b.dataset.g);
 const name=(document.getElementById("bk-firma").value||"").trim().slice(0,60)||T("Ihr Betrieb");
 const adr=((document.getElementById("bk-adresse")||{}).value||"").trim().slice(0,120);
 let b=chip?chip.dataset.b:"bau",P=Object.assign({},BR[b]||BR.andere);
 const hit=treffer(name),getippt=!!document.getElementById("bk-firma").value.trim();
 if(hit&&(!chipTouched||hit[1]===b)){b=hit[1];P=Object.assign({},BR[b],hit[2]);}
 else if(getippt&&!hit&&!chipTouched){b="andere";P=Object.assign({},BR.andere);} /* nicht erkannt: neutral statt Handwerk */
 return {b,P,goals,name,adr};
}

window.KS_vorschau={state,A,T};
/* swisstopo: Adresse suchen (Bund, frei nutzbar) */
async function geocode(q){
 const u="https://api3.geo.admin.ch/rest/services/api/SearchServer?type=locations&sr=4326&limit=5&lang="+(document.documentElement.lang||"de").slice(0,2)+"&searchText="+encodeURIComponent(q);
 const ctl=new AbortController();const t=setTimeout(()=>ctl.abort(),6000);
 try{const r=await fetch(u,{signal:ctl.signal});if(!r.ok)return {err:1};const j=await r.json();
  const list=(j.results||[]).map(x=>x.attrs||{});const a=list.find(x=>x.origin==="address")||list[0];
  if(!a||typeof a.lat!=="number")return null;
  const label=String(a.label||"").replace(/<[^>]*>/g,"").replace(/\s+/g," ").trim().replace(/^(.*\S)\s+(\d{4}\s)/,"$1, $2");
  const ort=(label.match(/\b\d{4}\s+([^,(]+)/)||[])[1];
  return {lat:a.lat,lon:a.lon,label,ort:ort?ort.trim():""};
 }catch(e){return {err:1};}finally{clearTimeout(t);}
}

/* Luftbild aus Kacheln (WMTS, Web-Mercator), die Adresse liegt in der Mitte */
function tiles(box,lat,lon,z){
 const W=box.clientWidth||800,H=box.clientHeight||600,n=2**z,m=arguments[4]||1;
 const fx=(lon+180)/360*n,r=lat*Math.PI/180,fy=(1-Math.log(Math.tan(r)+1/Math.cos(r))/Math.PI)/2*n;
 const cx=fx*256,cy=fy*256,px=cx-W/2,py=cy-H/2;
 /* m>1: Kacheln über den Rand hinaus (für die verkleinerte Schärfe-Ebene) */
 const x0=Math.floor((cx-W*m/2)/256),y0=Math.floor((cy-H*m/2)/256),x1=Math.floor((cx+W*m/2)/256),y1=Math.floor((cy+H*m/2)/256);
 if(arguments[5]&&(x1-x0+1)*(y1-y0+1)>arguments[5])return Promise.resolve(null);
 const layer=el("div","ew-tiles");layer.dataset.z=z;let left=(x1-x0+1)*(y1-y0+1),bad=0;
 return new Promise(res=>{
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
   const im=new Image();im.alt="";im.decoding="async";im.width=256;im.height=256;
   im.style.left=Math.round(x*256-px)+"px";im.style.top=Math.round(y*256-py)+"px";
   im.onload=im.onerror=e=>{if(e.type==="error")bad++;if(--left===0)res(bad===0);};
   im.src="https://wmts.geo.admin.ch/1.0.0/ch.swisstopo.swissimage/default/current/3857/"+z+"/"+x+"/"+y+".jpeg";
   layer.appendChild(im);
  }
  box.prepend(layer);
 });
}
function pin(name){const p=el("span","ew-pin");add(p,el("i"),el("b",null,name));return p;}

/* Abschnitt «Angebot»: je Branche anders aufgebaut */
function services(b,P){
 const s=el("section","ew-sec ew-svc ew-svc-"+b);add(s,el("h2",null,P.svcH||"Unser Angebot"));
 if(b==="immo"){const g=el("div","cards");P.svc.forEach(([a,t],i)=>{const c=el("article");const im=el("img");im.src=A(["assets/branche-wohnung.webp","assets/branche-garten.webp","assets/branche-attika-innen.webp"][i]);im.alt="";im.loading="lazy";add(c,im,el("b",null,a),el("span",null,t),el("em",null,"Details ansehen"));g.appendChild(c);});
  return add(s,g,el("p","ew-note","Beispielobjekte: Ihre echten Wohnungen kommen mit Plänen und Fotos."));}
 if(b==="gastro"){const ul=el("ul","ew-karte");P.svc.forEach(([a,t])=>{const li=el("li");add(li,el("b",null,a),el("i"),el("span",null,t));ul.appendChild(li);});return add(s,ul);}
 const ul=el("ul");P.svc.forEach(([a,t],i)=>{const li=el("li");add(li,el("span","n",String(i+1).padStart(2,"0")),el("b",null,a),el("span",null,t));ul.appendChild(li);});return add(s,ul);
}
/* was diese Branche zusätzlich zeigen muss */
function extra(b,P){
 if(b==="bau"){const s=el("section","ew-sec ew-steps");add(s,el("h2",null,"So arbeiten wir"));const o=el("ol");
  [["Besichtigung","Wir schauen es uns bei Ihnen an."],["Offerte","Verbindlich und klar, ohne Überraschungen."],["Ausführung","Termingerecht, sauber, mit Abnahme."]].forEach(([a,t])=>{const li=el("li");add(li,el("b",null,a),el("span",null,t));o.appendChild(li);});return add(s,o);}
 if(b==="gastro"){const s=el("section","ew-sec ew-hours");add(s,el("h2",null,"Öffnungszeiten"));const d=el("dl");
  (P.hours||H_GASTRO).forEach(([a,t])=>add(d,el("dt",null,a),el("dd",null,t)));return add(s,d,el("p","ew-note","Beispielzeiten: Ihre echten Zeiten tragen wir ein."));}
 if(b==="industrie"&&P.jobs!==false){const s=el("section","ew-sec ew-jobs");add(s,el("h2",null,"Karriere"));const ul=el("ul");
  [["Fachkraft Produktion","100 %, ab sofort"],["Lernende Polymechanik","Lehrbeginn im August"],["Servicetechnikerin oder Servicetechniker","80 bis 100 %"]].forEach(([a,t])=>{const li=el("li");add(li,el("b",null,a),el("span",null,t),el("em",null,"Bewerben"));ul.appendChild(li);});
  return add(s,ul,el("p","ew-note","Beispielstellen: Ihre offenen Stellen tragen Sie selbst ein."));}
 return null;
}

let ov=null,lastFocus=null;
function close(){if(!ov)return;const o=ov;ov=null;document.documentElement.classList.remove("ew-open");
 o.classList.remove("on");setTimeout(()=>o.remove(),still?0:350);if(lastFocus)lastFocus.focus();}

async function open(){
 const s=state(),P=s.P,b=s.b,want=new Set(s.goals.length?s.goals:["auftritt","anfragen"]);
 if(b==="praxis")want.add("termin");
 lastFocus=document.activeElement;
 ov=el("div","ew");ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");ov.setAttribute("aria-label",T("Beispiel-Website für ")+s.name);
 const r=see.getBoundingClientRect(),cl=(v,m)=>Math.max(0,Math.min(m,v));
 ov.style.setProperty("--ox",Math.round(cl(r.left+r.width/2,innerWidth))+"px");ov.style.setProperty("--oy",Math.round(cl(r.top+r.height/2,innerHeight))+"px");
 const site=el("div","ew-site");site.dataset.b=b;

 /* Kopf der Beispiel-Website */
 const nav=el("header","ew-nav");const navl=el("nav");P.nav.forEach(t=>add(navl,el("span",null,t)));add(navl,el("em",null,P.cta));
 add(nav,el("b","ew-brand",s.name),navl);

 /* erstes Bild: immer das Branchenbild */
 const hero=el("section","ew-hero");const media=el("div","ew-media");
 const img=el("img");img.src=A(P.img);img.alt="";img.decoding="async";add(media,img,el("small","ew-lab",P.imgLab));
 const copy=el("div","ew-copy");const kick=el("i",null,T(P.kick)+(SF?"":" · "+T("Ihre Region")));
 add(copy,kick,el("h1",null,P.h1),el("p",null,P.lead),el("span","ew-btn",P.cta));
 add(hero,media,copy);

 /* Abschnitte nach Branche und Wünschen */
 const body=el("div","ew-body");
 add(body,services(b,P));
 if(want.has("termin")){const t=el("section","ew-sec ew-slots");add(t,el("h2",null,"Freie Termine diese Woche"));const g=el("div","g");
  ["Mo 08:30","Di 14:00","Mi 10:30","Do 16:15","Fr 09:00"].forEach(x=>add(g,el("span",null,x)));add(t,g,el("p","ew-note","Beispiel: Die Zeiten kommen später direkt aus Ihrem Kalender."));add(body,t);}
 add(body,extra(b,P));
 if(want.has("anfragen")){const f=el("section","ew-sec ew-form");add(f,el("h2",null,"Anfrage in einem Schritt"));const g=el("div","g");
  ["Name","Telefon","Ihr Anliegen"].forEach(x=>{const l=el("span","fld");add(l,el("small",null,x),el("i"));g.appendChild(l);});
  add(f,g,el("span","ew-btn",P.formCta||P.cta),el("p","ew-note","Die Anfrage kommt sofort als Nachricht bei Ihnen an."));add(body,f);}
 const find=el("section","ew-sec ew-find");add(find,el("h2",null,"So finden Sie uns"));
 const map=el("div","ew-map");const info=el("div","info");
 const adrTxt=el("p","ew-adr",s.adr||"Ihre Adresse");add(info,adrTxt,el("p",null,"Öffnungszeiten nach Ihren Angaben"),el("span","ew-btn ew-btn2","Route planen"));
 if(want.has("google"))add(info,el("p","ew-note","Mit Google-Profil: Route, Anrufen und Bewertungen direkt in der Suche."));
 add(find,map,info);add(body,find);
 if(want.has("drohne")){const d=el("section","ew-sec ew-drone");const fig=el("figure");const di=el("img");di.src=A("assets/still-terrasse.webp");di.alt="";di.loading="lazy";
  add(fig,di,el("figcaption",null,"Echte Drohnenaufnahme als Beispiel (Barfussbar Zürich). Für Sie fliegt unser Partner-Pilot Nebo Bürgin."));add(d,el("h2",null,"Ihr Betrieb von oben"),fig);add(body,d);}
 const foot=el("footer","ew-foot");add(foot,el("b",null,s.name),el("span",null,s.adr||(SF?P.kick:"Ihre Region")),el("small",null,"Website von Kasseyet Studio"));add(body,foot);
 if(want.has("chat")){const c=el("span","ew-chat");add(c,el("b",null,s.name),el("span",null,"Grüezi! Wie können wir helfen?"));add(site,c);}
 add(site,nav,hero,body);

 /* Leiste von Kasseyet: klar als Beispiel markiert */
 const bar=el("div","ew-bar");const bl=el("div","l");const note=el("span",null,(SF?T("So könnte «")+s.name+T("» aussehen. Ihre Bilder und Texte machen es echt."):T("Ihr Entwurf für «")+s.name+T("». Bilder und Texte sind Platzhalter.")));add(bl,el("b",null,"Beispiel"),note);
 const go=el("button","btn btn-gold");go.type="button";add(go,el("span","lg","Diesen Entwurf echt machen lassen"),el("span","sm","Echt machen lassen"));
 const x=el("button","ew-x");x.type="button";x.setAttribute("aria-label",T("Beispiel schliessen"));x.textContent=T("Schliessen");
 const br=el("div","r");add(br,go,x);add(bar,bl,br);

 /* nur mit Adresse: kurzer Moment «Ihr Betrieb von oben» */
 let rev=null,revT=null,revB=null;
 if(s.adr){rev=el("div","ew-reveal");revB=el("div","rb");const cap=el("div","cap");revT=el("b",null,"Wir suchen Ihren Betrieb …");
  const skip=el("button","ew-skip","Weiter zur Website");skip.type="button";skip.addEventListener("click",()=>hideRev());
  add(cap,el("i",null,"Ihr Betrieb von oben"),revT,el("small",null,"Luftbild: © swisstopo"));add(rev,revB,cap,skip);}
 function hideRev(){if(!rev||rev.classList.contains("gone"))return;const rv=rev;rv.classList.add("gone");
  setTimeout(()=>rv.remove(),still?0:800);if(ov&&ov.contains(document.activeElement)&&rv.contains(document.activeElement))x.focus({preventScroll:true});}

 add(ov,site,bar,rev);
 document.body.appendChild(ov);document.documentElement.classList.add("ew-open");
 requestAnimationFrame(()=>requestAnimationFrame(()=>ov&&ov.classList.add("on")));
 const o2=ov;o2.addEventListener("scroll",()=>o2.classList.toggle("sc",o2.scrollTop>160),{passive:true});
 (rev?rev.querySelector(".ew-skip"):x).focus({preventScroll:true});

 go.addEventListener("click",()=>{const t=document.getElementById("f-text");close();
  const bg=document.getElementById("bk-go");if(bg)bg.click();
  if(t&&s.adr&&t.value.indexOf(T("Adresse: "))<0)t.value=(t.value?t.value+"\n":"")+T("Adresse: ")+s.adr;
  const k=document.getElementById("kontakt");if(k)k.scrollIntoView({behavior:still?"auto":"smooth"});});
 x.addEventListener("click",close);
 ov.addEventListener("keydown",e=>{
  if(e.key==="Escape"){e.preventDefault();if(rev&&rev.isConnected&&!rev.classList.contains("gone"))hideRev();else close();return;}
  if(e.key==="Tab"){const f=[...o2.querySelectorAll("button")].filter(n=>n.offsetParent!==null&&!n.closest(".gone"));if(!f.length)return;const a=f[0],z=f[f.length-1];
   if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus();}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus();}}});

 if(!s.adr)return;
 const tStart=performance.now();
 const g=await geocode(s.adr);
 if(ov!==o2)return;
 if(!g||g.err){hideRev();note.textContent+=T(g&&g.err?" Das Luftbild konnte nicht geladen werden.":" Zu dieser Adresse fanden wir kein Luftbild.");return;}
 kick.textContent=T(P.kick)+(g.ort?" · "+g.ort:SF?"":" · "+T("Ihre Region"));adrTxt.textContent=g.label||s.adr;
 /* das Luftbild bleibt danach im Abschnitt «So finden Sie uns» */
 find.classList.add("hm");map.classList.add("on");
 tiles(map,g.lat,g.lon,18).then(ok=>{if(ok){map.appendChild(pin(s.name));add(map,el("small","ew-lab","Luftbild: © swisstopo"));}else{find.classList.remove("hm");map.classList.remove("on");}});
 /* Zoom aus dem All (05.12., überarbeitet): kurz die Region zeigen, dann weich bis aufs Dach fliegen.
    Oben gedämpfte Farben (die Luftbilder der Region stammen aus verschiedenen Flügen), die echten Farben kommen beim Sinkflug. */
 const LV=still?[19]:[8,11,14,17,19];
 const oks=await Promise.all(LV.map(z=>tiles(revB,g.lat,g.lon,z)));
 if(ov!==o2)return;
 if(!oks[oks.length-1]){hideRev();note.textContent+=T(" Das Luftbild konnte nicht geladen werden.");return;}
 revT.textContent=s.name;
 if(still){revB.appendChild(pin(s.name));rev.classList.add("air");setTimeout(hideRev,2000);return;}
 /* scharfes Schlussbild auf Handys und Retina-Bildschirmen: Stufe 20, halb so gross gezeigt (wird nicht abgewartet) */
 let crisp=null;
 if((window.devicePixelRatio||1)>=1.5)tiles(revB,g.lat,g.lon,20,2,64).then(ok=>{if(ok)crisp=revB.querySelector('.ew-tiles[data-z="20"]');});
 const wait=Math.max(0,1100-(performance.now()-tStart));if(wait)await new Promise(r=>setTimeout(r,wait));
 if(ov!==o2)return;
 const grade=el("i","ew-grade");revB.appendChild(grade);
 rev.classList.add("zoom","air");
 const lay=LV.map(z=>revB.querySelector('.ew-tiles[data-z="'+z+'"]'));
 lay.forEach((l,i)=>{if(l)l.style.zIndex=String(i+1);});
 const pn=pin(s.name);revB.appendChild(pn);
 const HOLD=800,FLY=3600,ZH=8.3,Z1=19,t0=performance.now();
 const io=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;            /* weich an, weich aus */
 const ss=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};
 let landed=false;
 const step=now=>{if(ov!==o2||!rev.isConnected)return;
  const e=now-t0;
  const Z=e<HOLD?8+(ZH-8)*ss(0,HOLD,e):ZH+(Z1-ZH)*io(Math.min(1,(e-HOLD)/FLY));
  LV.forEach((L,i)=>{const l=lay[i];if(!l)return;
   const o=i===0?1:Math.max(0,Math.min(1,(Z-(L-.9))/.8));
   /* verdeckte Ebenen ausblenden: die nächste Stufe deckt ab doppelter Grösse alles ab (spart Arbeit auf Handys) */
   const covered=i<LV.length-1&&Z>=LV[i+1]+1;
   l.style.visibility=o>0&&!covered?"visible":"hidden";
   l.style.setProperty("--s",Math.pow(2,Z-L).toFixed(4));l.style.setProperty("--o",o.toFixed(3));});
  if(crisp){const oc=ss(18.55,19,Z);crisp.style.zIndex="6";crisp.style.visibility=oc>0?"visible":"hidden";crisp.style.setProperty("--s",Math.pow(2,Z-20).toFixed(4));crisp.style.setProperty("--o",oc.toFixed(3));}
  grade.style.opacity=(1-ss(10.5,15,Z)).toFixed(3);
  if(!landed&&Z>18.7){landed=true;pn.classList.add("land");}
  if(e<HOLD+FLY)requestAnimationFrame(step);else setTimeout(hideRev,1700);};
 requestAnimationFrame(step);
}
see.addEventListener("click",open);
})();
