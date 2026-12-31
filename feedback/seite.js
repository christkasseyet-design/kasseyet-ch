var GOOGLE='', NUMMER='41765710662', POST='info@kasseyet.ch';
var T={
de:{emp:'Würden Sie uns weiterempfehlen?',empJ:'Ja',empV:'Vielleicht',empN:'Nein',mEmp:'Weiterempfehlen',gutH:'Zum Beispiel: Wie war es vorher, und was hat sich geändert?',merci:'Danke für Ihre Zeit und Ihre offenen Worte.',nochmal:'Es hat sich nichts geöffnet? Nochmals öffnen',titel:'Wie war die Arbeit mit uns?',ein:'Wenige Fragen, etwa zwei Minuten. Sagen Sie offen, was Sie gestört hat. Das hilft uns am meisten.',ich:'liest Ihre Antwort selbst',
t1:'Wie zufrieden sind Sie?',h1:'1 heisst gar nicht, 5 heisst sehr. Was nicht passt, lassen Sie leer.',p:['Wie gefällt Ihnen das Ergebnis?','Hat es gebracht, was Sie sich erhofft haben?','Ist es einfach zu bedienen, auch am Handy?','Wie war der Kontakt mit uns?','Hat das Tempo gestimmt?','Stimmt der Preis für das, was Sie bekommen?'],
k:['Ergebnis','Erwartung erfüllt','Bedienung','Kontakt','Tempo','Preis'],w:['Gar nicht zufrieden','Eher nicht zufrieden','In Ordnung','Zufrieden','Sehr zufrieden'],von:' von 5',
t2:'In Ihren Worten',gut:'Was hat Ihnen am meisten gebracht?',besser:'Was sollen wir besser machen?',besserH:'Auch Kleinigkeiten zählen.',
t3:'Dürfen wir Ihre Worte zeigen?',h3:'Auf unserer Webseite kasseyet.ch, genau so, wie Sie sie oben geschrieben haben. Sie können es jederzeit zurücknehmen, eine Nachricht genügt.',jaName:'Ja, mit Name und Firma',jaOhne:'Ja, aber ohne Namen',nein:'Nein, nur für Kasseyet Studio',
name:'Ihr Name',firma:'Ihre Firma',
wa:'Mit WhatsApp senden',mail:'Per E-Mail senden',privat:'Ihre Antworten gehen nur an Kasseyet Studio. Diese Seite speichert nichts.',leer:'Bitte beantworten Sie zuerst mindestens einen Punkt.',satzFehlt:'Bitte schreiben Sie oben, was Ihnen am meisten gebracht hat, oder wählen Sie «Nein».',nameFehlt:'Bitte schreiben Sie Ihren Namen dazu, damit wir ihn zeigen dürfen.',
danke:'Noch ein Schritt',dankeP:'In WhatsApp oder in Ihrer E-Mail auf Senden tippen. Erst dann ist Ihre Antwort bei uns.',zurueck:'Zurück zu meinen Antworten',
gT:'Möchten Sie es auch auf Google schreiben?',gP:'Das ist freiwillig, und jede ehrliche Meinung ist willkommen. Ihre eigenen Worte sind schon bereit:',gLeer:'(Hier stehen Ihre eigenen Worte, sobald Sie oben etwas geschrieben haben.)',kopie:'Meine Worte kopieren',kopiert:'Kopiert',gLink:'Google öffnen',
kopf:'Meine Meinung zu Kasseyet Studio',mGut:'Am meisten gebracht',mBesser:'Besser machen',mZeig:'Auf kasseyet.ch zeigen',seite:'Ihre Meinung zu Kasseyet Studio'},
fr:{emp:'Nous recommanderiez-vous ?',empJ:'Oui',empV:'Peut-être',empN:'Non',mEmp:'Recommandation',gutH:'Par exemple : comment était-ce avant, et qu’est-ce qui a changé ?',merci:'Merci pour votre temps et votre franchise.',nochmal:'Rien ne s’est ouvert ? Ouvrir à nouveau',titel:'Comment s’est passée notre collaboration ?',ein:'Quelques questions, environ deux minutes. Dites franchement ce qui vous a gêné. C’est ce qui nous aide le plus.',ich:'lit votre réponse lui-même',
t1:'Êtes-vous satisfait ?',h1:'1 veut dire pas du tout, 5 veut dire très. Laissez vide ce qui ne vous concerne pas.',p:['Le résultat vous plaît-il ?','Vous a-t-il apporté ce que vous espériez ?','Est-ce facile à utiliser, aussi au téléphone ?','Comment était le contact avec nous ?','Le rythme vous a-t-il convenu ?','Le prix est-il juste pour ce que vous recevez ?'],
k:['Résultat','Attentes remplies','Utilisation','Contact','Rythme','Prix'],w:['Pas du tout satisfait','Plutôt pas satisfait','Correct','Satisfait','Très satisfait'],von:' sur 5',
t2:'Avec vos mots',gut:'Qu’est-ce qui vous a le plus apporté ?',besser:'Que devons-nous améliorer ?',besserH:'Même les petites choses comptent.',
t3:'Pouvons-nous montrer vos mots ?',h3:'Sur notre site kasseyet.ch, exactement comme vous les avez écrits plus haut. Vous pouvez changer d’avis à tout moment, un message suffit.',jaName:'Oui, avec mon nom et mon entreprise',jaOhne:'Oui, mais sans mon nom',nein:'Non, seulement pour Kasseyet Studio',
name:'Votre nom',firma:'Votre entreprise',
wa:'Envoyer par WhatsApp',mail:'Envoyer par e-mail',privat:'Vos réponses vont seulement à Kasseyet Studio. Cette page n’enregistre rien.',leer:'Répondez d’abord à au moins un point.',satzFehlt:'Écrivez plus haut ce qui vous a le plus apporté, ou choisissez « Non ».',nameFehlt:'Ajoutez votre nom pour que nous puissions le montrer.',
danke:'Encore une étape',dankeP:'Touchez Envoyer dans WhatsApp ou dans votre e-mail. C’est seulement là que nous recevons votre réponse.',zurueck:'Revenir à mes réponses',
gT:'Voulez-vous aussi l’écrire sur Google ?',gP:'C’est libre, et tout avis honnête est le bienvenu. Vos propres mots sont déjà prêts :',gLeer:'(Vos propres mots s’affichent ici dès que vous avez écrit quelque chose plus haut.)',kopie:'Copier mes mots',kopiert:'Copié',gLink:'Ouvrir Google',
kopf:'Mon avis sur Kasseyet Studio',mGut:'Ce qui m’a le plus apporté',mBesser:'À améliorer',mZeig:'Montrer sur kasseyet.ch',seite:'Votre avis sur Kasseyet Studio'},
it:{emp:'Ci consiglierebbe ad altri?',empJ:'Sì',empV:'Forse',empN:'No',mEmp:'Raccomandazione',gutH:'Per esempio: com’era prima e che cosa è cambiato?',merci:'Grazie per il suo tempo e la sua sincerità.',nochmal:'Non si è aperto nulla? Apri di nuovo',titel:'Com’è andato il lavoro con noi?',ein:'Poche domande, circa due minuti. Dica apertamente cosa non le è piaciuto. È ciò che ci aiuta di più.',ich:'legge la sua risposta di persona',
t1:'Quanto è soddisfatto?',h1:'1 vuol dire per niente, 5 vuol dire molto. Lasci vuoto ciò che non la riguarda.',p:['Le piace il risultato?','Ha portato ciò che sperava?','È facile da usare, anche sul telefono?','Com’è stato il contatto con noi?','I tempi andavano bene?','Il prezzo è giusto per ciò che riceve?'],
k:['Risultato','Aspettative','Uso','Contatto','Tempi','Prezzo'],w:['Per niente soddisfatto','Poco soddisfatto','Va bene','Soddisfatto','Molto soddisfatto'],von:' su 5',
t2:'Con parole sue',gut:'Che cosa le è stato più utile?',besser:'Che cosa dobbiamo migliorare?',besserH:'Contano anche le piccole cose.',
t3:'Possiamo mostrare le sue parole?',h3:'Sul nostro sito kasseyet.ch, esattamente come le ha scritte sopra. Può cambiare idea in ogni momento, basta un messaggio.',jaName:'Sì, con nome e azienda',jaOhne:'Sì, ma senza nome',nein:'No, solo per Kasseyet Studio',
name:'Il suo nome',firma:'La sua azienda',
wa:'Invia con WhatsApp',mail:'Invia per e-mail',privat:'Le sue risposte vanno solo a Kasseyet Studio. Questa pagina non salva nulla.',leer:'Risponda prima ad almeno un punto.',satzFehlt:'Scriva sopra che cosa le è stato più utile, oppure scelga «No».',nameFehlt:'Aggiunga il suo nome, così possiamo mostrarlo.',
danke:'Ancora un passo',dankeP:'Tocchi Invia in WhatsApp o nella sua e-mail. Solo allora riceviamo la sua risposta.',zurueck:'Torna alle mie risposte',
gT:'Vuole scriverlo anche su Google?',gP:'È facoltativo e ogni opinione sincera è benvenuta. Le sue parole sono già pronte:',gLeer:'(Qui appaiono le sue parole, appena ha scritto qualcosa sopra.)',kopie:'Copia le mie parole',kopiert:'Copiato',gLink:'Apri Google',
kopf:'La mia opinione su Kasseyet Studio',mGut:'Più utile',mBesser:'Da migliorare',mZeig:'Mostrare su kasseyet.ch',seite:'La sua opinione su Kasseyet Studio'},
en:{emp:'Would you recommend us?',empJ:'Yes',empV:'Maybe',empN:'No',mEmp:'Would recommend',gutH:'For example: What was it like before, and what has changed?',merci:'Thank you for your time and your honesty.',nochmal:'Nothing opened? Open again',titel:'How was it to work with us?',ein:'A few questions, about two minutes. Tell us openly what bothered you. That helps us most.',ich:'reads your answer himself',
t1:'How satisfied are you?',h1:'1 means not at all, 5 means very. Leave out what does not apply.',p:['Do you like the result?','Did it bring what you hoped for?','Is it easy to use, also on a phone?','How was the contact with us?','Was the pace right?','Is the price fair for what you get?'],
k:['Result','Expectations met','Ease of use','Contact','Pace','Price'],w:['Not satisfied at all','Not really satisfied','All right','Satisfied','Very satisfied'],von:' out of 5',
t2:'In your words',gut:'What helped you most?',besser:'What should we do better?',besserH:'Small things count too.',
t3:'May we show your words?',h3:'On our website kasseyet.ch, exactly as you wrote them above. You can change your mind at any time, one message is enough.',jaName:'Yes, with name and company',jaOhne:'Yes, but without my name',nein:'No, only for Kasseyet Studio',
name:'Your name',firma:'Your company',
wa:'Send with WhatsApp',mail:'Send by email',privat:'Your answers go only to Kasseyet Studio. This page stores nothing.',leer:'Please answer at least one point first.',satzFehlt:'Please write above what helped you most, or choose “No”.',nameFehlt:'Please add your name so that we may show it.',
danke:'One more step',dankeP:'Tap Send in WhatsApp or in your email. Only then will we receive your answer.',zurueck:'Back to my answers',
gT:'Would you like to post it on Google too?',gP:'This is optional, and every honest opinion is welcome. Your own words are ready:',gLeer:'(Your own words appear here once you have written something above.)',kopie:'Copy my words',kopiert:'Copied',gLink:'Open Google',
kopf:'My opinion on Kasseyet Studio',mGut:'Helped most',mBesser:'Do better',mZeig:'Show on kasseyet.ch',seite:'Your opinion on Kasseyet Studio'}};
T.tu=Object.assign({},T.fr,{emp:'Tu me recommanderais ?',merci:'Merci pour ton temps et ta franchise.',ein:'Quelques questions, environ deux minutes. Dis franchement ce qui t’a gêné. C’est ce qui m’aide le plus.',ich:'lit ta réponse lui-même',t1:'Es-tu satisfait ?',h1:'1 veut dire pas du tout, 5 veut dire très. Laisse vide ce qui ne te concerne pas.',
p:['Le résultat te plaît ?','Il t’a apporté ce que tu espérais ?','C’est facile à utiliser, aussi au téléphone ?','Comment était le contact avec nous ?','Le rythme t’a convenu ?','Le prix est juste pour ce que tu reçois ?'],t2:'Avec tes mots',gut:'Qu’est-ce qui t’a le plus apporté ?',t3:'On peut montrer tes mots ?',h3:'Sur mon site kasseyet.ch, exactement comme tu les as écrits plus haut. Tu peux changer d’avis à tout moment, un message suffit.',nein:'Non, seulement pour toi et moi',name:'Ton nom',firma:'Ton entreprise',
privat:'Tes réponses vont seulement à Kasseyet Studio. Cette page n’enregistre rien.',leer:'Réponds d’abord à au moins un point.',satzFehlt:'Écris plus haut ce qui t’a le plus apporté, ou choisis « Non ».',nameFehlt:'Ajoute ton nom pour qu’on puisse le montrer.',danke:'Encore une étape',dankeP:'Touche Envoyer dans WhatsApp ou dans ton e-mail. C’est seulement là que je reçois ta réponse.',gT:'Tu veux aussi l’écrire sur Google ?',gP:'C’est libre, et tout avis honnête est le bienvenu. Tes propres mots sont déjà prêts :',gLeer:'(Tes propres mots s’affichent ici dès que tu as écrit quelque chose plus haut.)',seite:'Ton avis sur Kasseyet Studio'});
var q=new URLSearchParams(location.search), du=q.has('tu'), $=function(i){return document.getElementById(i)};
var L=q.get('l')||(navigator.language||'de').slice(0,2); if(!/^(de|fr|it|en)$/.test(L)) L='de';
var X=[10,30,50,70,90], Y=[32,32,32,32,32], D='M10 32H90';
function t(){return (L==='fr'&&du)?T.tu:T[L]}
var P=$('punkte');
for(var i=0;i<6;i++){var h='<fieldset class="punkt" data-i="'+i+'"><legend></legend><span class="wort" aria-live="polite"></span><div class="kurve"><svg viewBox="0 0 100 64" preserveAspectRatio="none" aria-hidden="true"><path d="'+D+'"/></svg><svg class="an" viewBox="0 0 100 64" preserveAspectRatio="none" aria-hidden="true"><path d="'+D+'"/></svg>';
 for(var n=0;n<5;n++) h+='<label style="left:'+(X[n]-10)+'%;top:'+Y[n]+'px"><input type="radio" name="p'+i+'" value="'+(n+1)+'"><i>'+(n+1)+'</i></label>';
 P.insertAdjacentHTML('beforeend',h+'</div></fieldset>')}
function wert(i){var e=document.querySelector('input[name=p'+i+']:checked');return e?+e.value:0}
function zeichne(){for(var i=0;i<6;i++){var f=P.children[i],v=wert(i);f.querySelector('.an').style.setProperty('--w',v?X[v-1]+'%':'0%');f.querySelector('.wort').textContent=v?t().w[v-1]:'';f.querySelectorAll('.kurve label').forEach(function(l,n){l.classList.toggle('bis',n<v)})}}
function sprache(){var x=t();document.documentElement.lang=L;document.title=x.seite;document.querySelectorAll('[data-t]').forEach(function(e){e.textContent=x[e.dataset.t]});
 for(var i=0;i<6;i++){P.children[i].querySelector('legend').textContent=x.p[i];P.children[i].querySelectorAll('input').forEach(function(e,n){e.setAttribute('aria-label',(n+1)+x.von+', '+x.w[n])})}
 document.querySelectorAll('#spr button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.l===L)});$('fehler').textContent='';zeichne()}
[['de','Deutsch'],['fr','Français'],['it','Italiano'],['en','English']].forEach(function(a){var b=document.createElement('button');b.type='button';b.dataset.l=a[0];b.lang=a[0];b.textContent=a[0].toUpperCase();b.setAttribute('aria-label',a[1]);b.onclick=function(){L=a[0];sprache()};$('spr').appendChild(b)});
P.addEventListener('change',zeichne);
function zeig(){var e=document.querySelector('input[name=zeigen]:checked');return e?e.value:''}
function emp(){var e=document.querySelector('input[name=emp]:checked');return e?e.value:''}
function v(i){return $(i).value.trim()}
function nachricht(){var x=t(),z=[x.kopf,''],a=0,i,s=zeig();for(i=0;i<6;i++)if(wert(i)){z.push(x.k[i]+': '+wert(i)+x.von);a++}
 if(emp()){z.push(x.mEmp+': '+x['emp'+emp()]);a++}
 if(v('gut')){z.push('',x.mGut+': '+v('gut'));a++}if(v('besser')){z.push('',x.mBesser+': '+v('besser'));a++}
 if(!a)return {f:x.leer};
 if(s==='name'||s==='anonym'){if(!v('gut'))return {f:x.satzFehlt,o:'gut'};if(s==='name'&&!v('name'))return {f:x.nameFehlt,o:'name'}}
 if(s){z.push('',x.mZeig+': '+(s==='name'?x.jaName:s==='anonym'?x.jaOhne:x.nein))}
 var w=[v('name'),v('firma')].filter(Boolean).join(', ');if(w)z.push('',w);return {t:z.join('\n')}}
function sende(weg){var m=nachricht(),x=t();$('fehler').textContent=m.f||'';if(m.f){if(m.o)$(m.o).focus();else $('fehler').scrollIntoView({block:'center'});return}
 var u=weg==='wa'?'https://wa.me/'+NUMMER+'?text='+encodeURIComponent(m.t):'mailto:'+POST+'?subject='+encodeURIComponent(x.kopf)+'&body='+encodeURIComponent(m.t.replace(/\n/g,'\r\n'));
 function auf(){if(weg==='wa')window.open(u,'_blank','noopener');else location.href=u}auf();$('nochmal').onclick=auf;
 $('form').hidden=true;$('danke').hidden=false;$('google').hidden=!GOOGLE;
 var w=v('gut');$('gText').textContent=w||x.gLeer;$('kopie').hidden=!w;if(GOOGLE)$('gLink').href=GOOGLE;$('dankeT').focus({preventScroll:true});$('danke').scrollIntoView({block:'start'})}
$('wa').onclick=function(){sende('wa')};$('mail').onclick=function(){sende('mail')};
$('zurueck').onclick=function(){$('danke').hidden=true;$('form').hidden=false};
$('kopie').onclick=function(){var b=this,w=$('gText').textContent;function ok(){b.textContent=t().kopiert;setTimeout(function(){b.textContent=t().kopie},2500)}if(navigator.clipboard)navigator.clipboard.writeText(w).then(ok,function(){getSelection().selectAllChildren($('gText'))});else getSelection().selectAllChildren($('gText'))};
$('form').addEventListener('input',function(){$('fehler').textContent=''});
$('form').addEventListener('submit',function(e){e.preventDefault()});
sprache();
