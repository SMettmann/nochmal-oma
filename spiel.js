'use strict';
// Original static cooperative adventure. No accounts, tracking, browser storage or live sync.
const PROLOG = 'Jeden Abend zieht Mumpf durch den Zauberwald und sagt seinen Freunden Gute Nacht. Heute ist der kleine Drache nicht gekommen. Niemand hat ihn gesehen. Nur aus der Ferne klingt es: Hicks! Hicks! Die Freunde machen sich Sorgen. Wir suchen Mumpf zusammen und bringen ihn nach Hause.';
const END_STORY = 'Da steht Mumpf, grün bis zur Nasenspitze! „Ich dachte, niemand würde mich mehr finden.“ Jetzt weiß er, dass er Freunde hat, auch wenn sie ihn einmal nicht sehen können. Auf dem Rückweg winkt er dem Riesen, quakt beim Frosch und bringt Wanda den Suppenlöffel zurück. An der blauen Tür kichert er noch einmal. Dann packt er seinen Koffer aus, zieht die warme Socke an und kuschelt sich in sein Bett. „Danke, ihr zwei! Auch wenn ihr weit voneinander weg seid: Euer Gruß findet immer zu mir.“';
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
    key:['🪶'], storyHint:'Die Tür mit dem goldenen Fenster klemmt noch vor Schreck. „Jeden Abend kitzelt mich Mumpf mit einer weichen Feder“, seufzt sie. „Dann muss ich so lachen, dass ich vor lauter Kichern von ganz allein aufspringe!“',
    childOptions:[{symbol:'🪮',label:'Bürste'},{symbol:'🥄',label:'Löffel'},{symbol:'🪶',label:'Feder'}], childCorrect:[2],
    wrong:'Hihi! Das kitzelt nur ein bisschen.',
    success:'Die Tür prustet vor Lachen und schwingt auf. „Mumpf begrüßt mich immer mit einem lustigen Geräusch! Wie klingt euer eigener Gruß? Lasst ihn mich hören. Merkt ihn euch, dann erkenne ich euch wieder. Mumpf wollte übrigens zu Wanda, Suppe essen.“ Ihr folgt dem Waldweg zu Wanda.',
    token:'👂', tokenName:'Unser Geräusch',
  },
  {
    name:'Wanda mit dem Topfhut', emblem:'🗝️', place:'Wandas verwunschener Waldweg',
    hintIcons:'🍲 🧣', hint:'Maulwurf mit rotem Topf und Ringelschal',
    intro:'Am Ende des Waldwegs steht Wanda, die Suppenköchin. Ihr Topf sitzt nicht mehr auf dem Herd! Was trägt Wanda auf dem Kopf und um den Hals?',
    childPrompt:'Was trägt Wanda auf dem Kopf und um den Hals?',
    adultPrompt:'Welche Sachen trägt Wanda?',
    adultOptions:[{symbol:'🍲 🧣',label:'Topf + Ringelschal'},{symbol:'🍲 ⚫',label:'Topf + Punkteschal'},{symbol:'👒 🧣',label:'Strohhut + Ringelschal'}], adultCorrect:0,
    key:['🌙'], storyHint:'Wanda schiebt ihren Topf ein Stück nach oben und schaut in die Nacht. „Mumpf wollte beim Frosch Tee gegen seinen Schluckauf holen. Er nahm den Weg, über dem der goldene Mond scheint.“ Sie winkt euch zu. „Dort führt die Spur weiter!“',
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
    key:['🐚','🪶'], storyHint:'„Mumpf hüpft immer über dieselben Steine“, quakt der Frosch, und seine Teekanne wackelt. „Zuerst landet er auf dem Stein mit der Muschel. Von dort springt er weiter auf den Stein mit der Feder, ganz leicht, als könnte er schon fliegen.“',
    childOptions:[{symbol:'🌰',label:'Kastanie'},{symbol:'🪶',label:'Feder'},{symbol:'🍎',label:'Apfel'},{symbol:'🐚',label:'Muschel'}], childCorrect:[3,1],
    wrong:'Der Stein wackelt ein bisschen. Keine Sorge, du stehst sicher!',
    success:'Drüben quakt der Frosch: „Mit Tee wurde es nicht besser. Mumpf wurde immer blasser. Aber als ich unser Quatschwort gerufen habe und er es zurückgerufen hat, blitzte sein Schwanz kurz grün auf! Wie könnte euer eigenes Quatschwort klingen? Sagt es beide und merkt es euch gut!“ Er zeigt mit seiner Schwimmflosse zur nächsten Höhle. „Mumpf ging danach zum Riesen – er kennt einen Schluckauf-Trick!“',
    token:'💬', tokenName:'Unser Quatschwort',
  },
  {
    name:'Der verknotete Riese', emblem:'🍐', place:'In der freundlichen Riesenhöhle',
    hintIcons:'👃 👂', hint:'Der Riese hält Nase und Ohr',
    intro:'Der Riese wollte Mumpf einen Trick gegen den Schluckauf zeigen. Doch dann kam der größte Hicks von allen, und der Riese verknotete sich wie ein Wollknäuel. Wo sind seine beiden Hände jetzt?',
    childPrompt:'Wo sind die beiden Hände des Riesen? Beschreibe oder zeige seine Pose.',
    adultPrompt:'Wo sind die Hände des Riesen?',
    adultOptions:[{symbol:'🙆',label:'Am Kopf'},{symbol:'👃 👂',label:'Nase + Ohr'},{symbol:'🫃',label:'Am Bauch'}], adultCorrect:1,
    key:['🔵','🟨'], storyHint:'„Mein Knoten sitzt zuerst in den Knien“, brummt der Riese. „Die müssen wackeln, wackel, wackel, bis er locker wird. Und danach muss ich meinen Bauch reiben, bis das Lachen herauskommt! Wackelt und reibt ihr mit mir? Das geht auch im Sitzen.“',
    childOptions:[{symbol:'🔺',label:'Ellbogen'},{symbol:'🟨',label:'Bauch'},{symbol:'🔵',label:'Knie'}], childCorrect:[2,1],
    wrong:'Huch, jetzt kichert der Ellbogen! Probiert es noch einmal.',
    success:'Der Riese wackelt, lacht und bekommt die Hände frei! „Danke! Welche lustige Bewegung könnt ihr beide erfinden, damit Mumpf sie euch nachmachen kann? Merkt sie euch gut! Vorhin war er fast ganz unsichtbar und sagte traurig: Mich sieht ja keiner mehr. Dann lief er zu seinem Koffer in der Laternenhöhle.“ Schnell, ihr wollt Mumpf nicht allein lassen!',
    token:'✋', tokenName:'Unsere Bewegung',
  },
  {
    name:'Die Laternenhöhle', emblem:'🏮', place:'Bei Mumpfs altem Koffer',
    hintIcons:'🧦 🥄', hint:'Rot geringelte Socke und Holzlöffel',
    intro:'In der Laternenhöhle steht ein offener Koffer. Will Mumpf etwa fortgehen? Darin liegen Dinge, die er für seine Reise eingepackt hat. Welche zwei Dinge siehst du?',
    childPrompt:'Welche zwei Sachen liegen im Koffer?',
    adultPrompt:'Welche beiden Dinge beschreibt dein Mitspieler?',
    adultOptions:[{symbol:'🧦 🔴',label:'Socke + Knopf'},{symbol:'🧢 🥄',label:'Mütze + Löffel'},{symbol:'🧦 🥄',label:'Socke + Löffel'}], adultCorrect:2,
    key:['🐉'], storyHint:'Das Drachenbuch erkennt Mumpfs warme Socke und Wandas Suppenlöffel. Hinter dem Koffer rührt sich etwas. „Ein kleines bisschen Farbe hat Mumpf noch in seinem grünen Drachenschwanz mit den Zacken“, flüstert das Buch. Da hört ihr ein leises „Hicks!“',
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
    key:['✋','👂','💬'], storyHint:'Die Hickswolke dreht sich, und die Kristalle flüstern: „Zuerst wollen Mumpfs Flügel tanzen, darum beginnt der Gruß mit eurer Bewegung. Dann wartet sein Bauch auf euer lustiges Geräusch. Und ganz zuletzt lauscht Mumpf auf euer Quatschwort, damit er euch antworten kann.“',
    childOptions:[{symbol:'👂',label:'Geräusch'},{symbol:'💬',label:'Quatschwort'},{symbol:'✋',label:'Bewegung'}], childCorrect:[2,0,1],
    wrong:'Gleich! Erst kommt etwas anderes. Kein Problem.',
    success:'Mumpf ruft euer Quatschwort zurück. Seine Nase und sein Gesicht werden grün! Der letzte Hicks verpufft in der Luft. „Ihr habt mich gefunden! Und ich weiß wieder, dass ich nicht allein bin.“',
  },
];
const app=document.querySelector('#app');
const home=document.querySelector('#home-button');
const about=document.querySelector('#about-dialog');
let role=null, step=0;
let picked=[], errors=0, hint=0, solved=false, busy=false, heard=false, confirmed=false;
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
function resetLogic(){picked=[];errors=0;hint=0;solved=false;busy=false;heard=false;confirmed=false;feedback='';}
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
    <div class="eyebrow">Abenteuer 01 · Testversion 0.3</div>
    <h1>Der verschwundene Drache</h1>
    <p class="lead">Ein kleiner Drache ist verschwunden. Folgt seiner Spur durch den Zauberwald und findet heraus, was ihm passiert ist!</p>
    <div class="chips"><span>2 Spieler</span><span>4–7 Jahre + Erwachsene</span><span>ca. 15–25 Min.</span></div>
    <p><strong>Wer spielt auf diesem Gerät?</strong></p>
    <div class="role-buttons">
      <a class="role-option" href="${e(url('kind',0))}" data-role="kind"><span class="role-icon">🧭</span><span><strong>Ich bin das Kind</strong><small>Entdecke den geheimnisvollen Weg.</small></span><span class="role-arrow" aria-hidden="true">›</span></a>
      <a class="role-option adult" href="${e(url('oma',0))}" data-role="oma"><span class="role-icon">📖</span><span><strong>Ich bin Oma, Opa oder Begleitung</strong><small>Lies die Geschichte aus dem Drachenbuch vor.</small></span><span class="role-arrow" aria-hidden="true">›</span></a>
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
    <div class="prolog reading-card"><span class="reading-heading">${adult?'📖 Laut vorlesen · Die Geschichte beginnt':'📖 Die Geschichte beginnt'}</span><p class="reading-text">${e(PROLOG)}</p><button class="secondary" id="read-intro">🔊 Geschichte vorlesen</button></div>
    <div class="role-guide"><strong>${adult?'Deine Rolle: Erzählerin oder Erzähler':'Deine Rolle: Entdeckerin oder Entdecker'}</strong><ol><li>📖 <b>Vorlesen:</b> Oma oder Opa liest die Geschichte vor. Das Kind beschreibt, was es sieht.</li><li>👂 <b>Zuhören:</b> Oma oder Opa wählt im Drachenbuch das passende Bild und liest weiter. Die Lösung steckt in der Geschichte.</li><li>✨ <b>Entdecken:</b> Das Kind öffnet die Auswahlbilder und löst die Aufgabe. Danach geht die Geschichte weiter.</li></ol>${adult?'<p><b>Merke:</b> Lies nur die cremefarbenen Geschichtentexte laut. Die grünen Hinweise und die Knöpfe sind nur für dich.</p>':'<p>Hör gut zu – die Geschichte verrät dir, welches Bild du auswählen musst!</p>'}</div>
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
function taleCard(text, part, adult){
 return `<article class="reading-card" aria-label="Geschichte"><div class="reading-heading"><span aria-hidden="true">📖</span><strong>${adult?'Laut vorlesen':'Die Geschichte'} · ${part}</strong></div><p class="reading-text">${e(text)}</p><button class="read-inline" id="read" type="button">🔊 Diesen Abschnitt anhören</button></article>`;
}
function pastStory(s, hasHint){
 return `<details class="past-story"><summary>Den bisherigen Kapiteltext noch einmal lesen</summary><p>${e(s.intro)}</p>${hasHint?`<p>${e(s.storyHint)}</p>`:''}</details>`;
}
function chapterDone(){return role==='oma'?confirmed:solved;}
function currentStory(){
 const s=STATIONS[step-1];
 if(chapterDone())return s.success;
 if(role==='oma'&&solved)return s.storyHint;
 return s.intro;
}
function gameView(){
 const s=STATIONS[step-1], adult=role==='oma', options=adult?s.adultOptions:s.childOptions, done=chapterDone();
 const progress=STATIONS.map((_,i)=>`<span class="dot ${i+1<step?'done':i+1===step?'active':''}"></span>`).join('');
 const trail=[{icon:'👂',label:'Geräusch',station:1},{icon:'💬',label:'Quatschwort',station:3},{icon:'✋',label:'Bewegung',station:4}].map(t=>{const got=step>t.station||(step===t.station&&done);return `<span class="trail-token ${got?'collected':''}" aria-label="${t.label} ${got?'gefunden':'noch nicht gelernt'}">${t.icon} <small>${t.label}</small></span>`;}).join('');
 const art=adult?`<div class="scene-adult"><div class="book-page"><div class="book-symbol" aria-hidden="true">📖 ${s.emblem}</div><strong>Magisches Drachenbuch</strong><small>Kapitel ${step} · Nur für dich</small></div></div>`:
 step===6?`<div class="scene-art scene-secret" role="img" aria-label="${solved?'Mumpf ist wieder sichtbar':'Magische Schluckauf-Spirale; Mumpf gewinnt seine Farbe zurück'}"><img class="mumpf-reveal" src="assets/mumpf-cover.webp" alt="" style="opacity:${[0,.34,.68,1][picked.length]??0}"><span class="swirl" style="opacity:${[1,.76,.35,0][picked.length]??1}">🌀</span></div>`:
 `<div class="scene-art scene-${step-1}" role="img" aria-label="${e(s.place)}"></div>`;
 const choices=`<div class="options ${options.length===4?'four':''}">${options.map(renderOption).join('')}</div>`;
 const seq=!adult&&s.childCorrect.length>1?`<div class="sequence" aria-label="${picked.length} von ${s.childCorrect.length} gewählt">Reihenfolge ${s.childCorrect.map((_,i)=>`<span class="seq-slot ${picked[i]!==undefined?'filled':''}">${picked[i]!==undefined?e(options[picked[i]].symbol):i+1}</span>`).join('')}</div>`:'';
 let body='';
 if(done){
   body=`${pastStory(s,true)}${taleCard(s.success,'3 · Weiter geht’s',adult)}<div class="reader-controls"><span class="reader-label">${adult?'Nur für dich · Nicht vorlesen':'Gemeinsam weiter'}</span><p>${adult?'Lies den letzten Absatz vor. Geht erst weiter, wenn ihr beide bereit seid.':'Hör dir das Ende des Kapitels an. Sprecht euch ab, bevor ihr weitergeht.'}</p>${s.token?`<div class="earned-token">${e(s.token)} ${e(s.tokenName)}</div>`:''}<button class="primary" id="next">${step===6?'Gemeinsam zum Finale':'Beide bereit? Weiter →'}</button></div>`;
 }else if(adult&&solved){
   const answer=s.childCorrect.map(i=>s.childOptions[i]);
   body=`${pastStory(s,false)}${taleCard(s.storyHint,'2 · Die Spur',true)}
     <aside class="private-solution"><span class="reader-label">🔒 Nur für dich · Nicht vorlesen</span><span class="solution-caption">Richtige Lösung des Kindes</span><div class="answer-chips">${answer.map((a,i)=>`<span>${answer.length>1?(i+1)+'. ':''}${e(a.symbol)} ${e(a.label)}</span>`).join('')}</div><p>Wenn du den Absatz vorgelesen hast, lass das Kind selbst lösen. Das Kind tippt auf „Jetzt lösen“. Hilf bei Bedarf, indem du den Absatz wiederholst.</p></aside>
     <button class="primary" id="confirm-child">Kind hat es geschafft →</button>`;
 }else if(adult){
   body=`${taleCard(s.intro,'1 · Entdecken',true)}<div class="reader-controls"><span class="reader-label">Nur für dich · Nicht vorlesen</span><p>Warte nach dem Vorlesen auf die Antwort deines Kindes. Wähle das passende Bild.</p><div class="challenge-label">${e(s.adultPrompt)}</div>${choices}</div>`;
 }else if(!heard){
   body=`${taleCard(s.intro,'1 · Entdecken',false)}<div class="reader-controls"><b>👀 Schau und erzähl</b><p>Schau auf das Bild und beantworte die Frage aus der Geschichte. Oma oder Opa liest gleich weiter. Hör gut zu: Die Lösung steckt in der Geschichte!</p>${hint?`<div class="clue-card"><span class="clue-symbol" aria-hidden="true">${e(s.hintIcons)}</span><div><small>Bildhilfe</small><strong>${e(s.hint)}</strong></div></div>`:''}<button class="primary heard-button" id="heard">👂 Jetzt lösen</button><small>Tippe erst, wenn Oma oder Opa den nächsten Absatz vorgelesen hat.</small></div>`;
 }else{
   body=`${pastStory(s,false)}<div class="reader-controls child-challenge"><b>👂 Was hast du in der Geschichte gehört?</b><p>${s.childCorrect.length>1?'Wähle die Bilder in der richtigen Reihenfolge.':'Wähle das Bild, das zur Geschichte passt.'}</p>${step===4||step===6?`<p class="action-note">${step===4?'Macht die Bewegungen des Riesen gemeinsam und tippe dann die passenden Bilder.':'Macht jeden Teil eures Grußes gemeinsam, bevor du das passende Bild antippst.'}</p>`:''}${seq}${choices}</div>`;
 }
 return `<div class="role-status"><span class="role-pill">${adult?'📖 Drachenbuch':'🧭 Entdecker'}</span><div class="progress-dots" aria-label="Station ${step} von 6">${progress}<span>${step}/6</span></div></div>
 <section class="stage ${adult?'adult-stage':'child-stage'}">
 <aside class="story-panel">${art}<div class="story-caption"><span>${s.emblem}</span><span>${e(adult?'Drachenbuch · '+s.name:s.place)}</span></div></aside>
 <div class="game-panel">
 <div class="stage-head"><span class="station-emblem" aria-hidden="true">${s.emblem}</span><div><div class="eyebrow">Kapitel ${step} von 6</div><h1>${e(s.name)}</h1></div></div>
 <div class="greeting-trail" aria-label="Unser Familiengruß"><span>Unser Gruß</span>${trail}</div>
 ${body}
 <div class="feedback" role="status" aria-live="polite">${e(feedback)}</div>
 <div class="tools"><button class="secondary" id="prev">← Zurück</button>${!solved?`<button class="secondary" id="help">💡 Hilfe</button>`:''}</div>
 </div></section>`;
}
function endView(){
 return `<section class="end"><img src="assets/mumpf-cover.webp" alt="Mumpf ist wieder sichtbar"><div class="end-body"><div class="eyebrow">Alles ist wieder gut</div><h1>Mumpf ist wieder da!</h1><div class="end-story reading-card"><span class="reading-heading">${role==='oma'?'📖 Laut vorlesen · Ende':'📖 Die Geschichte endet'}</span><p class="reading-text">${e(END_STORY)}</p><button class="secondary" id="read-end">🔊 Ende vorlesen</button></div><div class="family-emblems" aria-label="Bewegung, Geräusch, Quatschwort">✋ 👂 💬</div><p>Macht noch einmal euren eigenen Familiengruß. Auch aus der Ferne gehört dieser Moment euch.</p><p class="end-quote">Wer gegrüßt wird, ist nie ganz allein.</p><div class="end-btns"><button class="primary" id="again">Das Abenteuer noch mal!</button><button class="secondary" id="return">Zur Startseite</button></div><p class="lead" style="font-size:14px">Danke, dass ihr unser erstes Abenteuer testet!</p></div></section>`;
}
function render(scroll=false){
 home.hidden=page==='home';
 app.innerHTML=page==='home'?homeView():page==='intro'?introView():page==='end'?endView():gameView();
 if(scroll)window.scrollTo(0,0);
 app.querySelectorAll('a[data-role]').forEach(a=>a.addEventListener('click',ev=>{ev.preventDefault();navigate(a.dataset.role,0);}));
 app.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',()=>copyLink(b,b.dataset.copy)));
 const on=(id,fn)=>{const a=document.querySelector('#'+id);if(a)a.addEventListener('click',fn)};
 on('read-intro',()=>speak(PROLOG));on('read-end',()=>speak(END_STORY));
 on('heard',()=>{heard=true;hint=0;feedback='';render();app.querySelector('.child-challenge')?.scrollIntoView({block:'nearest',behavior:'smooth'});app.querySelector('[data-choice]')?.focus();});
 on('confirm-child',()=>{if(role==='oma'&&solved&&!confirmed){confirmed=true;feedback='';render();app.querySelector('.reading-card')?.scrollIntoView({block:'start',behavior:'smooth'});}});
 on('begin',()=>navigate(role,1));on('back-home',()=>navigate(null));on('return',()=>navigate(null));on('again',()=>navigate(role,1));
 on('prev',()=>navigate(role,step-1));on('next',()=>{if(chapterDone())navigate(role,step+1)});
 on('help',()=>{
   hint=Math.min(3,hint+1);
   feedback=role==='kind'&&!heard?'Schaut gemeinsam auf das Bild und hört der Geschichte zu.':hint===1?(role==='oma'?'Bitte dein Kind, das Bild noch einmal zu beschreiben.':'Bitte Oma oder Opa, den Abschnitt noch einmal vorzulesen.'):'Schau auf die goldene Markierung. Gemeinsam schafft ihr das!';
   render();
 });
 on('read',()=>speak(currentStory()));
 app.querySelectorAll('[data-choice]').forEach(b=>b.addEventListener('click',()=>choose(Number(b.dataset.choice),b)));
}
function choose(index,button){
 if (solved||busy||picked.includes(index)||(role==='kind'&&!heard))return;
 const s=STATIONS[step-1], adult=role==='oma', answer=adult?[s.adultCorrect]:s.childCorrect;
 if(index===answer[picked.length]){
   picked.push(index);errors=0;hint=0;
   solved=picked.length===answer.length;
   feedback=solved?(adult?'Das Drachenbuch ist bereit.':'Wunderbar, das war richtig!'):step===6&&role==='kind'?['','Mumpf macht mit: Seine Flügel werden grün!','Er lacht aus dem Bauch – der Schluckauf wird leiser!'][picked.length]:'Genau! Jetzt der nächste Hinweis.';
   render();
   if(solved) app.querySelector('.reading-card')?.scrollIntoView({block:'start',behavior:'smooth'});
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
