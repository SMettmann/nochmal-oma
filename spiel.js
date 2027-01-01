'use strict';
// Original static cooperative adventure. No accounts, tracking, browser storage or live sync.
const PROLOG = 'Jeden Abend zieht Mumpf durch den Zauberwald und sagt seinen Freunden Gute Nacht. Heute ist der kleine Drache nicht gekommen. Niemand hat ihn gesehen. Nur aus der Ferne klingt es: Hicks! Hicks! Die Freunde machen sich Sorgen. Wir suchen Mumpf zusammen und bringen ihn nach Hause.';
const END_STORY = 'Da steht Mumpf, grün bis zur Nasenspitze! „Ich dachte, niemand würde mich mehr finden.“ Jetzt weiß er, dass er Freunde hat, auch wenn sie ihn einmal nicht sehen können. Auf dem Rückweg winkt er dem Riesen, quakt beim Frosch und bringt Wanda den Suppenlöffel zurück. An der blauen Tür kichert er noch einmal. Dann packt er seinen Koffer aus, zieht die warme Socke an und kuschelt sich in sein Bett. „Danke, ihr zwei! Auch wenn ihr weit voneinander weg seid: Euer Gruß findet immer zu mir.“';
const TURN_CHILD = 'Schau das Bild an und erzähl deinem Mitspieler, was du siehst. Warte, bis er den Tipp im Drachenbuch gefunden und dir gesagt hat. Tippe erst dann auf „Tipp gehört!“';
const TURN_ADULT = 'Lies den Abschnitt vor. Frage dein Kind nach dem Bild und warte auf seine Beschreibung. Wähle die passende Antwort im Drachenbuch. Sag ihm anschließend den Tipp und bitte es, auf „Tipp gehört!“ zu tippen.';
const STATIONS = [
  {
    name:'Die Kitzeltür', emblem:'🍄', place:'Vor der geheimnisvollen Tür',
    hintIcons:'🚪 🟡', hint:'Rundes goldenes Fenster in der blauen Tür',
    intro:'Am Anfang des Waldwegs steht die blaue Tür. Ein gewaltiges Hicks aus dem Wald hat sie zugeschlagen. Normalerweise kitzelt Mumpf sie jeden Abend auf, um seine Freunde zu besuchen. Was siehst du mitten in der Tür?',
    childPrompt:'Was siehst du mitten in der blauen Tür?',
    adultPrompt:'Welches Fenster beschreibt dein Mitspieler?',
    adultOptions:[
      {symbol:'🔺',label:'Rotes Dreieck'},{symbol:'🟡',label:'Goldener Kreis'},{symbol:'🟩',label:'Grünes Quadrat'}
    ], adultCorrect:1,
    key:['🪶'], keyText:'Das Buch kennt die Kitzeltür: Mit der Feder muss sie lachen, dann springt sie auf! Sag deinem Kind, es soll auf die Feder tippen.',
    childOptions:[{symbol:'🪮',label:'Bürste'},{symbol:'🥄',label:'Löffel'},{symbol:'🪶',label:'Feder'}], childCorrect:[2],
    wrong:'Hihi! Das kitzelt nur ein bisschen.',
    success:'Die Tür prustet vor Lachen und schwingt auf. „Mumpf begrüßt mich immer mit einem lustigen Geräusch! Erfindet zusammen eures, dann erkenne ich euch wieder. Mumpf wollte zu Wanda, Suppe essen.“ Macht euer Geräusch gemeinsam und merkt es euch. Jetzt folgt ihr dem Waldweg zu Wanda.',
    token:'👂', tokenName:'Unser Geräusch',
  },
  {
    name:'Wanda mit dem Topfhut', emblem:'🗝️', place:'Wandas verwunschener Waldweg',
    hintIcons:'🍲 🧣', hint:'Maulwurf mit rotem Topf und Ringelschal',
    intro:'Am Ende des Waldwegs steht Wanda, die Suppenköchin. Ihr Topf sitzt nicht mehr auf dem Herd! Was trägt Wanda auf dem Kopf und um den Hals?',
    childPrompt:'Was trägt Wanda auf dem Kopf und um den Hals?',
    adultPrompt:'Welche Sachen trägt Wanda?',
    adultOptions:[{symbol:'🍲 🧣',label:'Topf + Ringelschal'},{symbol:'🍲 ⚫',label:'Topf + Punkteschal'},{symbol:'👒 🧣',label:'Strohhut + Ringelschal'}], adultCorrect:0,
    key:['🌙'], keyText:'Das Buch erkennt Wanda. Sie zeigt euch auf den Mondweg – dort lief Mumpf hin, um beim Frosch Tee zu holen. Sag deinem Kind, es soll den Mond wählen.',
    childOptions:[{symbol:'🍃',label:'Blatt'},{symbol:'🌙',label:'Mond'},{symbol:'☁️',label:'Wolke'}], childCorrect:[1],
    wrong:'Hoppla! Dieser Weg macht einen kleinen Umweg.',
    success:'„Oh je!“, sagt Wanda. „Meine Zauberpfeffersuppe war zu scharf. Hicks! Da flog mir der Topf auf den Kopf, und Mumpf wurde ganz blass. Bei einem Farb-Hicks verliert ein Drache seine Farbe. Nur ein gemeinsamer Gruß aus Bewegung, Geräusch und Quatschwort kann sie zurückbringen!“ Wanda zeigt zum Nebelsteg, wo ihr den Teefrosch findet.',
  },
  {
    name:'Der Nebelsteg', emblem:'☂️', place:'Zwischen den Nebelsteinen',
    hintIcons:'🐸 🫖', hint:'Frosch mit einer Teekanne auf dem Kopf',
    intro:'Der Mondweg führt zum nebligen Bach. Hier wollte Mumpf Tee gegen den Schluckauf trinken. Doch es hat wieder gehickst – und der Frosch hat etwas auf dem Kopf. Was ist es?',
    childPrompt:'Was trägt der Frosch auf dem Kopf?',
    adultPrompt:'Was trägt der Frosch auf dem Kopf?',
    adultOptions:[{symbol:'🎩',label:'Zylinder'},{symbol:'👑',label:'Krone'},{symbol:'🫖',label:'Teekanne'}], adultCorrect:2,
    key:['🐚','🪶'], keyText:'Der Teefrosch kennt die sicheren Trittsteine über den Bach. Erst die Muschel, dann die Feder. Sage deinem Kind, in welcher Reihenfolge es die Steine antippen soll.',
    childOptions:[{symbol:'🌰',label:'Kastanie'},{symbol:'🪶',label:'Feder'},{symbol:'🍎',label:'Apfel'},{symbol:'🐚',label:'Muschel'}], childCorrect:[3,1],
    wrong:'Der Stein wackelt ein bisschen. Keine Sorge, du stehst sicher!',
    success:'Drüben quakt der Frosch: „Mit Tee wurde es nicht besser. Mumpf wurde immer blasser. Aber als ich unser Quatschwort gerufen habe und er es zurückgerufen hat, blitzte sein Schwanz kurz grün auf! Erfindet auch ein Quatschwort und sagt es zusammen.“ Merkt euch das Wort. Mumpf ging danach zum Riesen – er kennt einen Schluckauf-Trick!',
    token:'💬', tokenName:'Unser Quatschwort',
  },
  {
    name:'Der verknotete Riese', emblem:'🍐', place:'In der freundlichen Riesenhöhle',
    hintIcons:'👃 👂', hint:'Der Riese hält Nase und Ohr',
    intro:'Der Riese wollte Mumpf zeigen, wie man Schluckauf loswird: Nase zu, Ohr zu! Aber dann kam der größte Hicks von allen, und der Riese verknotete sich. Wo sind seine Hände jetzt?',
    childPrompt:'Wo sind die beiden Hände des Riesen? Beschreibe oder zeige seine Pose.',
    adultPrompt:'Wo sind die Hände des Riesen?',
    adultOptions:[{symbol:'🙆',label:'Am Kopf'},{symbol:'👃 👂',label:'Nase + Ohr'},{symbol:'🫃',label:'Am Bauch'}], adultCorrect:1,
    key:['🔵','🟨'], keyText:'Der Knoten löst sich mit einer lustigen Bewegung: Erst die Knie wackeln (blauer Kreis), dann den Bauch reiben (gelbes Quadrat). Macht es zusammen – im Sitzen geht es auch! Danach tippt das Kind die beiden Stellen an.',
    childOptions:[{symbol:'🔺',label:'Ellbogen'},{symbol:'🟨',label:'Bauch'},{symbol:'🔵',label:'Knie'}], childCorrect:[2,1],
    wrong:'Huch, jetzt kichert der Ellbogen! Probiert es noch einmal.',
    success:'Der Riese wackelt, lacht und bekommt die Hände frei! „Danke! Erfindet eine eigene lustige Bewegung, damit Mumpf euch nachmachen kann. Vorhin war er fast ganz unsichtbar und sagte traurig: Mich sieht ja keiner mehr. Dann lief er zu seinem Koffer in der Laternenhöhle.“ Zeigt euch eure Bewegung und merkt sie euch. Schnell, wir lassen Mumpf nicht allein!',
    token:'✋', tokenName:'Unsere Bewegung',
  },
  {
    name:'Die Laternenhöhle', emblem:'🏮', place:'Bei Mumpfs altem Koffer',
    hintIcons:'🧦 🥄', hint:'Rot geringelte Socke und Holzlöffel',
    intro:'In der Laternenhöhle steht ein offener Koffer. Will Mumpf etwa fortgehen? Darin liegen Dinge, die er für seine Reise eingepackt hat. Welche zwei Dinge siehst du?',
    childPrompt:'Welche zwei Sachen liegen im Koffer?',
    adultPrompt:'Welche beiden Dinge beschreibt dein Mitspieler?',
    adultOptions:[{symbol:'🧦 🔴',label:'Socke + Knopf'},{symbol:'🧢 🥄',label:'Mütze + Löffel'},{symbol:'🧦 🥄',label:'Socke + Löffel'}], adultCorrect:2,
    key:['🐉'], keyText:'Das Buch erkennt Mumpfs Sachen: seine warme Schlafsocke und Wandas Suppenlöffel. Mumpf muss ganz in der Nähe sein! Sag dem Kind, es soll nach seinem Schwanz mit Zacken suchen. Ein bisschen Grün hat er noch.',
    childOptions:[{symbol:'🐉',label:'Drachenschwanz'},{symbol:'🪢',label:'Seil'},{symbol:'🧣',label:'Schal'}], childCorrect:[0],
    wrong:'„Ich bin kein Drache! Ich bin nur gemütlich.“',
    success:'Hicks! Der Schwanz zuckt. Eine leise Stimme flüstert: „Mich sieht ja keiner mehr.“ Mumpf huscht verlegen in die Kristallhöhle nebenan. Wir wissen nun, was passiert ist, und haben alles für unseren gemeinsamen Gruß: Bewegung, Geräusch und Quatschwort. Kommt, wir rufen ihn!',
  },
  {
    name:'Mumpfs Hicks-Heilmittel', emblem:'👑', place:'In der magischen Kristallhöhle',
    hintIcons:'🌀', hint:'Eine magische Schluckauf-Spirale',
    intro:'In der Kristallhöhle hören wir Mumpfs Stimme. „Ich bin noch da, aber ihr könnt mich gar nicht sehen.“ Über ihm schwebt die letzte Hickswolke. Ihre Form verrät im Drachenbuch, welcher Teil des gemeinsamen Grußes zuerst kommt. Welche Form hat sie?',
    childPrompt:'Welche Form hat die Hickswolke?',
    adultPrompt:'Welche Form hat die magische Wolke?',
    adultOptions:[{symbol:'💧',label:'Tropfen'},{symbol:'🌀',label:'Spirale'},{symbol:'⚡',label:'Blitz'}], adultCorrect:1,
    key:['✋','👂','💬'], keyText:'Die Spirale zeigt von außen nach innen: zuerst eure Bewegung, dann euer Geräusch, zum Schluss euer Quatschwort. Macht jeden Teil zusammen, damit Mumpf mitmachen kann. Das Kind tippt danach Hand, Ohr, Mund. Falls ihr etwas vergessen habt, erfindet es einfach neu!',
    childOptions:[{symbol:'👂',label:'Geräusch'},{symbol:'💬',label:'Quatschwort'},{symbol:'✋',label:'Bewegung'}], childCorrect:[2,0,1],
    wrong:'Gleich! Erst kommt etwas anderes. Kein Problem.',
    success:'Mumpf ruft euer Quatschwort zurück. Seine Nase und sein Gesicht werden grün! Der letzte Hicks verpufft in der Luft. „Ihr habt mich gefunden! Und ich weiß wieder, dass ich nicht allein bin.“',
  },
];
const app=document.querySelector('#app');
const home=document.querySelector('#home-button');
const about=document.querySelector('#about-dialog');
let role=null, step=0;
let picked=[], errors=0, hint=0, solved=false, busy=false, heard=false;
let feedback='';
let speechMsg=null;
let page='home';
let copyReset=0;
const e=(v)=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function params(){
 const q=new URLSearchParams(location.search);
 const r=q.get('rolle');
 const s=q.get('s');
 role=r==='kind'||r==='oma'?r:null;
 if(!role){step=0;page='home';return;}
 if(s==='ende'){step=7;page='end';return;}
 const n=Number(s);
 step=Number.isInteger(n)&&n>=1&&n<=6?n:0;
 page=step?'game':'intro';
}
function url(r, s){
 const u=new URL(location.href);
 u.search='';u.hash='';
 if(r){u.searchParams.set('rolle',r); if(s)u.searchParams.set('s',s===7?'ende':s);}
 return u.href;
}
function resetLogic(){picked=[];errors=0;hint=0;solved=false;busy=false;heard=false;feedback='';}
function navigate(r,s=0,replace=false){
 if(window.speechSynthesis) window.speechSynthesis.cancel();
 const dest=url(r,s);
 (replace?history.replaceState:history.pushState).call(history,{},'',dest);
 params();resetLogic();render(true);
}
function speak(text){
 if(!('speechSynthesis' in window)) {feedback='Vorlesen ist in diesem Browser nicht verfügbar. Dein Mitspieler kann dir den Text vorlesen.';render();return;}
 speechSynthesis.cancel();
 speechMsg=new SpeechSynthesisUtterance(text);speechMsg.lang='de-DE';speechMsg.rate=.9;
 speechSynthesis.speak(speechMsg);
}
function copyLink(button,r){
 const v=url(r,0);
 const done=()=>{button.textContent='✓ Link kopiert';clearTimeout(copyReset);copyReset=setTimeout(()=>{if(button.isConnected)button.textContent='Link kopieren';},2500)};
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(v).then(done).catch(()=>window.prompt('Mitspieler-Link zum Kopieren:',v));}
 else window.prompt('Mitspieler-Link zum Kopieren:',v);
}
function homeView(){
 return `<section class="home">
   <div class="home-art"><img alt="Mumpf, ein freundlicher kleiner grüner Drache, in einer sonnigen Märchenhöhle" src="assets/mumpf-cover.webp"><div class="art-caption">Ein Abenteuer. Zwei Menschen. Ein Familiengruß.</div></div>
   <div class="home-content">
    <div class="eyebrow">Abenteuer 01 · Testversion 0.2</div>
    <h1>Der verschwundene Drache</h1>
    <p class="lead">Ein kleiner Drache ist verschwunden. Folgt seiner Spur durch den Zauberwald und findet heraus, was ihm passiert ist!</p>
    <div class="chips"><span>2 Spieler</span><span>4–7 Jahre + Erwachsene</span><span>ca. 15–25 Min.</span></div>
    <p><strong>Wer spielt auf diesem Gerät?</strong></p>
    <div class="role-buttons">
      <a class="role-option" href="${e(url('kind',0))}" data-role="kind"><span class="role-icon">🧭</span><span><strong>Ich bin das Kind</strong><small>Entdecke den geheimnisvollen Weg.</small></span><span class="role-arrow" aria-hidden="true">›</span></a>
      <a class="role-option adult" href="${e(url('oma',0))}" data-role="oma"><span class="role-icon">📖</span><span><strong>Ich bin Oma, Opa oder Begleitung</strong><small>Hilf mit dem magischen Drachenbuch.</small></span><span class="role-arrow" aria-hidden="true">›</span></a>
    </div>
   </div>
  </section>
  <section class="how"><h3>So spielt ihr zusammen</h3><div class="how-steps">
    <article><span class="num">1</span><span><strong>Ruft euch an.</strong>Telefon oder Videoanruf genügt.</span></article>
    <article><span class="num">2</span><span><strong>Wählt eure Rollen.</strong>Jeder öffnet seinen eigenen Link.</span></article>
    <article><span class="num">3</span><span><strong>Löst die Rätsel zusammen.</strong>Ihr braucht die Hinweise des anderen.</span></article>
  </div></section>`;
}
function introView(){
 const adult=role==='oma';
 return `<section class="intro">
   <div><img src="assets/mumpf-cover.webp" alt="Mumpf in seiner magischen Höhle"></div>
   <div class="intro-body">
    <span class="role-pill">${adult?'📖 Drachenbuch':'🧭 Entdecker'}</span>
    <h1>${adult?'Du hast das Drachenbuch!':'Du bist Mumpfs Entdecker!'}</h1>
    <div class="prolog"><span>Die Geschichte beginnt</span><p>${e(PROLOG)}</p><button class="secondary" id="read-intro">🔊 Geschichte vorlesen</button></div>
    <div class="role-guide"><strong>So löst ihr jede Aufgabe</strong><ol><li><b>👀 Entdecken:</b> Das Kind schaut das Bild an und beschreibt es.</li><li><b>📖 Nachschlagen:</b> Oma oder Opa findet den Tipp im Drachenbuch und sagt ihn.</li><li><b>✨ Zusammen handeln:</b> Das Kind tippt auf „Tipp gehört!“ und löst die Aufgabe gemeinsam mit Oma oder Opa.</li></ol><p>${adult?'Du hast das Drachenbuch. Lies die Geschichte vor und frage nach den Bildern.':'Du siehst die Bilder. Warte auf den Tipp von Oma oder Opa, bevor du auswählst.'}</p></div>
    <div class="invite"><strong>${adult?'Link für das Kind':'Link für Oma oder Opa'}</strong><p>Schickt diesen Link an den Mitspieler, wenn er noch nicht dabei ist. Ein Telefonanruf mit Lautsprecher reicht – Video ist nicht nötig.</p><button class="secondary copy-link" data-copy="${adult?'kind':'oma'}">Link kopieren</button></div>
    <p class="dialogue">Ihr startet auf beiden Geräten bei Station 1. Sprecht euch vor „Weiter“ ab – die Geräte synchronisieren sich nicht automatisch.</p>
    <button class="primary" id="begin">Wir sind beide bereit →</button>
    <button class="plain-button" id="back-home">Andere Rolle wählen</button>
    <div class="feedback" role="status">${e(feedback)}</div>
   </div>
  </section>`;
}
function renderOption(opt,i){
 const isPicked=picked.includes(i);
 const target=role==='oma'?STATIONS[step-1].adultCorrect:STATIONS[step-1].childCorrect[picked.length];
 const highlight=!solved&&!isPicked&&hint>=2&&target===i;
 return `<button class="option${isPicked?' picked':''}${highlight?' hint':''}" data-choice="${i}" ${solved||isPicked?'disabled':''} aria-label="${e(opt.label)}"><span class="symbol" aria-hidden="true">${e(opt.symbol)}</span><span class="opt-text">${e(opt.label)}</span></button>`;
}
function gameView(){
 const s=STATIONS[step-1], adult=role==='oma', options=adult?s.adultOptions:s.childOptions;
 let progress=STATIONS.map((_,i)=>`<span class="dot ${i+1<step?'done':i+1===step?'active':''}"></span>`).join('');
 let sequence='';
 if(!adult&&s.childCorrect.length>1){
   sequence=`<div class="sequence" aria-label="${picked.length} von ${s.childCorrect.length} gewählt">Reihenfolge ${s.childCorrect.map((_,i)=>`<span class="seq-slot ${picked[i]!==undefined?'filled':''}">${picked[i]!==undefined?e(options[picked[i]].symbol):i+1}</span>`).join('')}</div>`;
 }
 let complete='';
 if(solved){
   if(adult){
     complete=`<section class="success" aria-live="polite">
      <div class="success-title">✨ Das Drachenbuch hat den Hinweis gefunden!</div>
      <div class="key"><div class="key-symbols" aria-hidden="true">${s.key.map(e).join(' <i>→</i> ')}</div><p>${e(s.keyText)}</p></div>
      <p class="wait-note">Sage den Tipp und bitte dein Kind, auf das große Ohr („Tipp gehört!“) zu tippen. Warte, bis es die Aufgabe geschafft hat.</p>
      <div class="story-result"><strong>Danach gemeinsam weiterlesen</strong><p>${e(s.success)}</p></div><p>Geht erst weiter, wenn ihr beide bereit seid.</p>
      <button class="primary" id="next">${step===6?'Gemeinsam zum Finale':'Beide bereit? Weiter →'}</button>
     </section>`;
   }else{
     complete=`<section class="success" aria-live="polite"><div class="success-title">🌟 Eure Geschichte geht weiter!</div><p>${e(s.success)}</p>${s.token?`<div class="key-symbols">${e(s.token)} <span style="font-size:15px;font-weight:750">${e(s.tokenName)}</span></div>`:''}<p>Frag deinen Mitspieler: Sind wir beide bereit?</p><button class="primary" id="next">${step===6?'Gemeinsam zum Finale':'Weiter →'}</button></section>`;
   }
 }
 const art=adult?`<div class="scene-adult"><div class="book-page"><div class="book-symbol" aria-hidden="true">📖 ${s.emblem}</div><strong>Magisches Drachenbuch</strong><small>Kapitel ${step} · Nur für dich</small></div></div>`:
 step===6?`<div class="scene-art scene-secret" role="img" aria-label="${solved?'Mumpf ist wieder sichtbar':'Magische Schluckauf-Spirale; Mumpf gewinnt seine Farbe zurück'}"><img class="mumpf-reveal" src="assets/mumpf-cover.webp" alt="" style="opacity:${[0,.34,.68,1][picked.length]??0}"><span class="swirl" style="opacity:${[1,.76,.35,0][picked.length]??1}">🌀</span></div>`:
 `<div class="scene-art scene-${step-1}" role="img" aria-label="${e(s.place)}"></div>`;
 return `<div class="role-status"><span class="role-pill">${adult?'📖 Drachenbuch':'🧭 Entdecker'}</span><div class="progress-dots" aria-label="Station ${step} von 6">${progress}<span>${step}/6</span></div></div>
 <section class="stage ${adult?'adult-stage':'child-stage'}">
  <aside class="story-panel">${art}<div class="story-caption"><span>${s.emblem}</span><span>${e(adult?'Drachenbuch · '+s.name:s.place)}</span></div></aside>
  <div class="game-panel">
    <div class="stage-head"><span class="station-emblem" aria-hidden="true">${s.emblem}</span><div><div class="eyebrow">Station ${step} von 6</div><h1>${e(s.name)}</h1></div></div>
    <div class="dialogue story-text"><strong>${adult?'Geschichte · Zum Vorlesen':'📖 Die Geschichte'}</strong>${e(s.intro)}</div>
    <div class="greeting-trail" aria-label="Unser Familiengruß"><span>Unser Gruß</span>${[{icon:'👂',label:'Geräusch',station:1},{icon:'💬',label:'Quatschwort',station:3},{icon:'✋',label:'Bewegung',station:4}].map(t=>`<span class="trail-token ${step>t.station||(step===t.station&&solved)?'collected':''}" aria-label="${t.label} ${step>t.station||(step===t.station&&solved)?'gefunden':'noch nicht gelernt'}">${t.icon} <small>${t.label}</small></span>`).join('')}</div>
    ${adult?`<div class="turn-card"><b>${solved?'3 · Gib den Tipp weiter':'1 · Höre zu, 2 · schlage nach'}</b><p>${solved?'Das Kind löst jetzt die Aufgabe.':'Warte auf die Beschreibung deines Kindes. Wähle dann das passende Bild im Buch.'}</p></div>`:`<div class="turn-card"><b>${heard?'3 · Jetzt seid ihr dran!':'1 · Schau und erzähl'}</b><p>${heard?'Mach die Aufgabe so, wie es Oma oder Opa gesagt hat.':'Schau das Bild an und erzähl, was du siehst. Oma oder Opa sucht jetzt den Tipp im Drachenbuch.'}</p>${hint&&!heard?`<div class="clue-card"><span class="clue-symbol" aria-hidden="true">${e(s.hintIcons)}</span><div><small>Bildhilfe</small><strong>${e(s.hint)}</strong></div></div>`:''}</div>`}
    ${!adult&&!heard?`<div class="challenge-label">${e(s.childPrompt)}</div><button class="primary heard-button" id="heard">👂 Tipp gehört! Jetzt lösen</button><p class="small-note">Drücke erst, wenn Oma oder Opa den Tipp gesagt hat. Falls ihr beide noch nicht telefoniert, ruft euch zuerst an.</p>`:`
    <div class="challenge-label">${e(adult?s.adultPrompt:(step===6?'Unser Gruß für Mumpf':'Was hat Oma oder Opa dir geraten?'))}</div>
    ${!adult&&step===6&&!solved?`<p class="action-note">Macht jeden Teil eures Grußes zuerst zusammen. Tippe erst danach das passende Symbol.</p>`:''}
    ${sequence}
    <div class="options ${options.length===4?'four':''}">${options.map(renderOption).join('')}</div>`}
    <div class="feedback" role="status" aria-live="polite">${e(feedback)}</div>
    ${complete}
    <div class="tools"><button class="secondary" id="prev">← Zurück</button>${!solved?`<button class="secondary" id="help">💡 Hilfe</button>`:''}<span class="spacer"></span><button class="secondary" id="read" title="Text vorlesen">🔊 Vorlesen</button></div>
  </div>
 </section>`;
}
function endView(){
 return `<section class="end"><img src="assets/mumpf-cover.webp" alt="Mumpf ist wieder sichtbar"><div class="end-body"><div class="eyebrow">Alles ist wieder gut</div><h1>Mumpf ist wieder da!</h1><div class="end-story"><p>${e(END_STORY)}</p><button class="secondary" id="read-end">🔊 Ende vorlesen</button></div><div class="family-emblems" aria-label="Bewegung, Geräusch, Quatschwort">✋ 👂 💬</div><p>Macht noch einmal euren eigenen Familiengruß. Auch aus der Ferne gehört dieser Moment euch.</p><p class="end-quote">Wer gegrüßt wird, ist nie ganz allein.</p><div class="end-btns"><button class="primary" id="again">Das Abenteuer noch mal!</button><button class="secondary" id="return">Zur Startseite</button></div><p class="lead" style="font-size:14px">Danke, dass ihr unser erstes Abenteuer testet!</p></div></section>`;
}
function render(scroll=false){
 home.hidden=page==='home';
 app.innerHTML=page==='home'?homeView():page==='intro'?introView():page==='end'?endView():gameView();
 if(scroll)window.scrollTo(0,0);
 app.querySelectorAll('a[data-role]').forEach(a=>a.addEventListener('click',ev=>{ev.preventDefault();navigate(a.dataset.role,0);}));
 app.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',()=>copyLink(b,b.dataset.copy)));
 const on=(id,fn)=>{const a=document.querySelector('#'+id);if(a)a.addEventListener('click',fn)};
 on('read-intro',()=>speak(PROLOG+' '+(role==='oma'?TURN_ADULT:TURN_CHILD)));on('read-end',()=>speak(END_STORY));
 on('heard',()=>{heard=true;hint=0;feedback='';render(); app.querySelector('[data-choice]')?.focus();});
 on('begin',()=>navigate(role,1));on('back-home',()=>navigate(null));on('return',()=>navigate(null));on('again',()=>navigate(role,1));
 on('prev',()=>navigate(role,step-1));on('next',()=>{if(solved)navigate(role,step+1)});
 on('help',()=>{
   hint=Math.min(3,hint+1);
   feedback=role==='kind'&&!heard?'Schaut gemeinsam auf das Bild. Bitte deinen Mitspieler um den Tipp, bevor du weitermachst.':hint===1?(role==='oma'?'Bitte dein Kind, den Hinweis noch einmal zu beschreiben.':'Frag deinen Mitspieler noch einmal nach dem Tipp.'):'Schau auf die goldene Markierung. Gemeinsam schafft ihr das!';
   render();
 });
 on('read',()=>{
  let s=STATIONS[step-1];
  speak(solved?(role==='oma'?s.keyText+' '+s.success:s.success):role==='oma'?s.intro+' '+s.adultPrompt+' '+TURN_ADULT:heard?'Jetzt kannst du die Aufgabe lösen. '+(step===6?'Macht jeden Teil des Grußes zuerst gemeinsam und tippt dann.':'Höre auf den Tipp deines Mitspielers.'):s.intro+' '+s.childPrompt+' '+TURN_CHILD);
 });
 app.querySelectorAll('[data-choice]').forEach(b=>b.addEventListener('click',()=>choose(Number(b.dataset.choice),b)));
}
function choose(index,button){
 if (solved||busy||picked.includes(index)||(role==='kind'&&!heard))return;
 const s=STATIONS[step-1], adult=role==='oma', answer=adult?[s.adultCorrect]:s.childCorrect;
 if(index===answer[picked.length]){
   picked.push(index);errors=0;hint=0;
   solved=picked.length===answer.length;
   feedback=solved?'Wunderbar, das war richtig!':step===6&&role==='kind'?['','Mumpf macht mit: Seine Flügel werden grün!','Er lacht aus dem Bauch – der Schluckauf wird leiser!'][picked.length]:'Genau! Jetzt der nächste Hinweis.';
   render();
   if(solved) app.querySelector('.success')?.scrollIntoView({block:'nearest',behavior:'smooth'});
 } else {
   busy=true;errors+=1;hint=Math.max(hint,errors>=2?2:0);
   feedback=s.wrong;button.classList.add('wrong');button.setAttribute('aria-invalid','true');
   const f=app.querySelector('.feedback');if(f)f.textContent=feedback;
   const oldStep=step,oldRole=role;
   setTimeout(()=>{if(oldStep===step&&oldRole===role){busy=false;render();}},300);
 }
}
window.addEventListener('popstate',()=>{params();resetLogic();render(true);});
home.addEventListener('click',()=>navigate(null));
document.querySelector('#about-button').addEventListener('click',()=>about.showModal());
document.querySelector('.brand').addEventListener('click',ev=>{ev.preventDefault();navigate(null);});
params();render();
