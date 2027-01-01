'use strict';
// Original static cooperative adventure. No accounts, tracking, browser storage or live sync.
const PROLOG = 'Der kleine Drache Mumpf ist weg! Jeden Abend kommt er vor dem Schlafen nach Hause. Doch heute fehlt er. Aus dem Wald hören wir: Hicks! Das klingt nach Mumpf. Wir suchen ihn und bringen ihn nach Hause. Mumpf, wir kommen!';
const END_STORY = 'Auf dem Heimweg winkt Mumpf dem Riesen und dem Frosch. Wanda bekommt ihren Suppenlöffel zurück. Die blaue Tür kichert noch einmal. Zu Hause packt Mumpf seinen Koffer aus, zieht die warme Socke an und kuschelt sich ins Bett. „Danke, ihr zwei! Jetzt weiß ich: Ihr mögt mich auch ohne Farbe. Wenn ich euch vermisse, mache ich unseren Gruß.“ Gute Nacht, Mumpf. Du bist nicht allein.';
const STATIONS = [
  {
    name:'Die Kitzeltür', emblem:'🍄', place:'Vor der geheimnisvollen Tür',
    hintIcons:'🚪 🟡', hint:'Rundes goldenes Fenster in der blauen Tür',
    intro:'Am Eingang zum Wald steht die blaue Tür. Ein lautes Hicks hat sie zugeschlagen. Durch sie ist Mumpf gegangen! Wie sieht ihr Fenster aus?',
    childPrompt:'Wie sieht ihr Fenster aus?',
    adultPrompt:'Welches Fenster beschreibt dein Mitspieler?',
    adultOptions:[
      {symbol:'🔺',label:'Rotes Dreieck'},{symbol:'🟡',label:'Goldener Kreis'},{symbol:'🟩',label:'Grünes Quadrat'}
    ], adultCorrect:1,
    key:['🪶'], storyHint:'„Mumpf kitzelt mich immer mit einer Feder“, flüstert die Tür. „Das kitzelt so schön, dass ich lachen muss. Dann gehe ich auf!“',
    childOptions:[{symbol:'🪮',label:'Bürste'},{symbol:'🥄',label:'Löffel'},{symbol:'🪶',label:'Feder'}], childCorrect:[2],
    wrong:'Hihi! Das kitzelt nur ein bisschen.',
    success:'„Hihihi!“ Die Tür geht auf. „Mumpf begrüßt mich immer mit einem lustigen Geräusch. Erfindet auch eins! Macht es zusammen und merkt es euch. Mumpf hatte Hunger und ging zu Wanda.“ Mumpf, wir kommen!',
    token:'👂', tokenName:'Unser Geräusch',
  },
  {
    name:'Wanda mit dem Topfhut', emblem:'🗝️', place:'Wandas verwunschener Waldweg',
    hintIcons:'🍲 🧣', hint:'Maulwurf mit rotem Topf und Ringelschal',
    intro:'Bei Wanda ist die Suppe überall. Was trägt Wanda auf dem Kopf? Und was um den Hals?',
    childPrompt:'Was trägt Wanda auf dem Kopf und um den Hals?',
    adultPrompt:'Welche Sachen trägt Wanda?',
    adultOptions:[{symbol:'🍲 🧣',label:'Topf + Ringelschal'},{symbol:'🍲 ⚫',label:'Topf + Punkteschal'},{symbol:'👒 🧣',label:'Strohhut + Ringelschal'}], adultCorrect:0,
    key:['🌙'], storyHint:'„Meine Suppe war zu scharf!“, sagt Wanda. „Mumpf bekam Schluckauf. Bei jedem Hicks verliert er ein bisschen Farbe. Er ging zum Frosch, um Tee zu trinken. Sein Weg führt unter dem goldenen Mond entlang.“',
    childOptions:[{symbol:'🍃',label:'Blatt'},{symbol:'🌙',label:'Mond'},{symbol:'☁️',label:'Wolke'}], childCorrect:[1],
    wrong:'Hoppla! Dieser Weg macht einen kleinen Umweg.',
    success:'„Ich wollte Mumpf den Zaubergruß zeigen. Aber er lief sofort los“, ruft Wanda. „Wenn zwei Freunde den Gruß machen, kommt seine Farbe zurück. Ihr braucht ein Geräusch, ein Quatschwort und eine Bewegung. Fragt den Frosch nach dem Wort!“ Unser Geräusch haben wir schon. Mumpf, wir kommen!',
  },
  {
    name:'Der Frosch am Bach', emblem:'☂️', place:'Zwischen den Nebelsteinen',
    hintIcons:'🐸 🫖', hint:'Frosch mit einer Teekanne auf dem Kopf',
    intro:'Der Mondweg führt zum Frosch am Bach. Mumpf hat hier wieder laut gehickst. Was hat der Frosch nun auf dem Kopf?',
    childPrompt:'Was trägt der Frosch auf dem Kopf?',
    adultPrompt:'Was trägt der Frosch auf dem Kopf?',
    adultOptions:[{symbol:'🎩',label:'Zylinder'},{symbol:'👑',label:'Krone'},{symbol:'🫖',label:'Teekanne'}], adultCorrect:2,
    key:['🐚','🪶'], storyHint:'„Mumpf hüpfte über die Steine“, quakt der Frosch. „Erst auf den Stein mit der Muschel. Dann auf den mit der Feder. Die anderen Steine wackeln!“',
    childOptions:[{symbol:'🌰',label:'Kastanie'},{symbol:'🪶',label:'Feder'},{symbol:'🍎',label:'Apfel'},{symbol:'🐚',label:'Muschel'}], childCorrect:[3,1],
    wrong:'Der Stein wackelt ein bisschen. Keine Sorge, du stehst sicher!',
    success:'„Der Tee hat nicht geholfen“, sagt der Frosch. „Aber Mumpf rief mein Quatschwort zurück. Da wurde seine Schwanzspitze grün! Er hat sie nur nicht gesehen. Ein Wort allein reicht nicht. Erfindet auch eins und sagt es zusammen! Mumpf ging zum Riesen. Der kennt einen Trick gegen Schluckauf.“ Mumpf, wir kommen!',
    token:'💬', tokenName:'Unser Quatschwort',
  },
  {
    name:'Der verknotete Riese', emblem:'🍐', place:'In der freundlichen Riesenhöhle',
    hintIcons:'👃 👂', hint:'Der Riese hält Nase und Ohr',
    intro:'Der Riese wollte Mumpf helfen. Doch Mumpf hat so laut gehickst, dass der Riese sich verknotet hat. Wo sind seine Hände?',
    childPrompt:'Wo sind die Hände des Riesen?',
    adultPrompt:'Wo sind die Hände des Riesen?',
    adultOptions:[{symbol:'🙆',label:'Am Kopf'},{symbol:'👃 👂',label:'Nase + Ohr'},{symbol:'🫃',label:'Am Bauch'}], adultCorrect:1,
    key:['🔵','🟨'], storyHint:'„Erst muss ich mit den Knien wackeln“, brummt der Riese. „Dann reibe ich den Bauch, bis ich lachen muss. So löst sich der Knoten. Macht ihr mit?“',
    childOptions:[{symbol:'🔺',label:'Ellbogen'},{symbol:'🟨',label:'Bauch'},{symbol:'🔵',label:'Knie'}], childCorrect:[2,1],
    wrong:'Huch, jetzt kichert der Ellbogen! Probiert es noch einmal.',
    success:'Der Riese ist frei! „Danke! Erfindet eine lustige Bewegung für Mumpf. Macht sie zusammen! Ich rief vorhin: Mumpf, ich sehe dich kaum! Da wurde er traurig. Er wollte weg und lief zu seinem Koffer in der Laternenhöhle.“ Jetzt haben wir alle drei Teile. Mumpf, wir kommen!',
    token:'✋', tokenName:'Unsere Bewegung',
  },
  {
    name:'Mumpfs Koffer', emblem:'🏮', place:'Bei Mumpfs altem Koffer',
    hintIcons:'🧦 🥄', hint:'Rot geringelte Socke und Holzlöffel',
    intro:'In der Laternenhöhle steht ein offener Koffer. Dahinter hören wir ein leises Hicks. Mumpf muss in der Nähe sein! Welche zwei Sachen liegen im Koffer?',
    childPrompt:'Welche zwei Sachen liegen im Koffer?',
    adultPrompt:'Welche beiden Dinge beschreibt dein Mitspieler?',
    adultOptions:[{symbol:'🧦 🔴',label:'Socke + Knopf'},{symbol:'🧢 🥄',label:'Mütze + Löffel'},{symbol:'🧦 🥄',label:'Socke + Löffel'}], adultCorrect:2,
    key:['🐉'], storyHint:'Das Drachenbuch erkennt Mumpfs Schlafsocke und Wandas Suppenlöffel. Hinter dem Koffer zuckt eine grüne Spitze. Das ist die Spitze von Mumpfs Drachenschwanz! Der Frosch hatte recht.',
    childOptions:[{symbol:'🐉',label:'Drachenschwanz'},{symbol:'🪢',label:'Seil'},{symbol:'🧣',label:'Schal'}], childCorrect:[0],
    wrong:'„Ich bin kein Drache! Ich bin nur gemütlich.“',
    success:'„Ich bin nicht mehr grün. Ihr mögt mich bestimmt nicht mehr“, flüstert Mumpf. Er versteckt sich in der Kristallhöhle. „Wir mögen dich immer!“, rufen wir. „Wir haben einen Zaubergruß für dich!“ Mumpf, wir kommen!',
  },
  {
    name:'Mumpfs Zaubergruß', emblem:'👑', place:'In der magischen Kristallhöhle',
    hintIcons:'🌀', hint:'Eine Spirale',
    intro:'Mumpf versteckt sich in der Kristallhöhle. Wir sehen ihn nicht, nur eine Zauberwolke. Das Drachenbuch kennt diese Wolken. Ihre Form verrät, wie der Gruß geht. Welche Form hat sie?',
    childPrompt:'Welche Form hat die Wolke?',
    adultPrompt:'Welche Form hat die magische Wolke?',
    adultOptions:[{symbol:'💧',label:'Tropfen'},{symbol:'🌀',label:'Spirale'},{symbol:'⚡',label:'Blitz'}], adultCorrect:1,
    key:['✋','👂','💬'], storyHint:'Die Spirale dreht sich. Im Drachenbuch steht: „Zuerst kommt eure Bewegung für die Flügel. Dann euer lustiges Geräusch für den Bauch. Zum Schluss euer Quatschwort für den Mund. Macht den Gruß zusammen, damit Mumpf mitmachen kann!“',
    childOptions:[{symbol:'👂',label:'Geräusch'},{symbol:'💬',label:'Quatschwort'},{symbol:'✋',label:'Bewegung'}], childCorrect:[2,0,1],
    wrong:'Gleich! Erst kommt etwas anderes. Kein Problem.',
    success:'Mumpf macht mit. Seine Flügel werden grün. Sein Bauch wird grün. Seine Nase wird grün. Der Schluckauf ist weg! „Ihr habt mich gefunden! Jetzt möchte ich nach Hause!“',
  },
];
const app=document.querySelector('#app');
const home=document.querySelector('#home-button');
const about=document.querySelector('#about-dialog');
let role=null, step=0;
let picked=[], errors=0, hint=0, solved=false, busy=false, heard=false, confirmed=false;
let feedback='';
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
 const dest=url(r,s);
 (replace?history.replaceState:history.pushState).call(history,{},'',dest);
 params();resetLogic();render(true);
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
    <div class="eyebrow">Abenteuer 01 · Testversion 0.4</div>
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
    <div class="prolog reading-card"><span class="reading-heading">${adult?'📖 Laut vorlesen · Die Geschichte beginnt':'📖 Die Geschichte beginnt'}</span><p class="reading-text">${e(PROLOG)}</p></div>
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
 return `<article class="reading-card" aria-label="Geschichte"><div class="reading-heading"><span aria-hidden="true">📖</span><strong>${adult?'Laut vorlesen':'Die Geschichte'} · ${part}</strong></div><p class="reading-text">${e(text)}</p></article>`;
}
function pastStory(s, hasHint){
 return `<details class="past-story"><summary>Den bisherigen Kapiteltext noch einmal lesen</summary><p>${e(s.intro)}</p>${hasHint?`<p>${e(s.storyHint)}</p>`:''}</details>`;
}
function chapterDone(){return role==='oma'?confirmed:solved;}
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
   body=`${pastStory(s,true)}${taleCard(s.success,'3 · Weiter geht’s',adult)}<div class="reader-controls"><span class="reader-label">${adult?'Nur für dich · Nicht vorlesen':'Gemeinsam weiter'}</span><p>${adult?'Lies den letzten Absatz vor. Geht erst weiter, wenn ihr beide bereit seid.':'Hör zu, wie die Geschichte weitergeht. Seid ihr beide bereit?'}</p>${s.token?`<div class="earned-token">${e(s.token)} ${e(s.tokenName)}</div>`:''}<button class="primary" id="next">${step===6?'Gemeinsam zum Finale':'Beide bereit? Weiter →'}</button></div>`;
 }else if(adult&&solved){
   const answer=s.childCorrect.map(i=>s.childOptions[i]);
   body=`${pastStory(s,false)}${taleCard(s.storyHint,'2 · Die Spur',true)}
     <aside class="private-solution"><span class="reader-label">🔒 Nur für dich · Nicht vorlesen</span><span class="solution-caption">Richtige Lösung des Kindes</span><div class="answer-chips">${answer.map((a,i)=>`<span>${answer.length>1?(i+1)+'. ':''}${e(a.symbol)} ${e(a.label)}</span>`).join('')}</div><p>Wenn du den Absatz vorgelesen hast, lass das Kind selbst lösen. Das Kind tippt auf „Jetzt lösen“. Hilf bei Bedarf, indem du den Absatz wiederholst.${step===6?' Wenn ihr einen Teil eures Grußes vergessen habt, erfindet ihn einfach neu.':''}</p></aside>
     <button class="primary" id="confirm-child">Kind hat es geschafft →</button>`;
 }else if(adult){
   body=`${taleCard(s.intro,'1 · Entdecken',true)}<div class="reader-controls"><span class="reader-label">Nur für dich · Nicht vorlesen</span><p>Warte nach dem Vorlesen auf die Antwort deines Kindes. Wähle das passende Bild.</p><div class="challenge-label">${e(s.adultPrompt)}</div>${choices}</div>`;
 }else if(!heard){
   body=`${taleCard(s.intro,'1 · Entdecken',false)}<div class="reader-controls"><b>👀 Schau und erzähl</b><p>Schau aufs Bild. Erzähl Oma oder Opa, was du siehst. Dann hör gut zu!</p>${hint?`<div class="clue-card"><span class="clue-symbol" aria-hidden="true">${e(s.hintIcons)}</span><div><small>Bildhilfe</small><strong>${e(s.hint)}</strong></div></div>`:''}<button class="primary heard-button" id="heard">👂 Jetzt lösen</button><small>Erst zuhören, dann tippen.</small></div>`;
 }else{
   body=`${pastStory(s,false)}<div class="reader-controls child-challenge"><b>👂 Was hast du gehört?</b><p>${s.childCorrect.length>1?'Tippe auf die Bilder in der richtigen Reihenfolge.':'Tippe auf das passende Bild.'}</p>${step===4||step===6?`<p class="action-note">${step===4?'Macht die Bewegungen des Riesen gemeinsam und tippe dann die passenden Bilder.':'Macht jeden Teil eures Grußes gemeinsam, bevor du das passende Bild antippst.'}</p>`:''}${seq}${choices}</div>`;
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
 return `<section class="end"><img src="assets/mumpf-cover.webp" alt="Mumpf ist wieder sichtbar"><div class="end-body"><div class="eyebrow">Alles ist wieder gut</div><h1>Mumpf ist wieder da!</h1><div class="end-story reading-card"><span class="reading-heading">${role==='oma'?'📖 Laut vorlesen · Ende':'📖 Die Geschichte endet'}</span><p class="reading-text">${e(END_STORY)}</p></div><div class="family-emblems" aria-label="Bewegung, Geräusch, Quatschwort">✋ 👂 💬</div><p>Macht noch einmal euren eigenen Familiengruß. Auch aus der Ferne gehört dieser Moment euch.</p><p class="end-quote">Wir finden dich immer, Mumpf.</p><div class="end-btns"><button class="primary" id="again">Das Abenteuer noch mal!</button><button class="secondary" id="return">Zur Startseite</button></div><p class="lead" style="font-size:14px">Danke, dass ihr unser erstes Abenteuer testet!</p></div></section>`;
}
function render(scroll=false){
 home.hidden=page==='home';
 app.innerHTML=page==='home'?homeView():page==='intro'?introView():page==='end'?endView():gameView();
 if(scroll)window.scrollTo(0,0);
 app.querySelectorAll('a[data-role]').forEach(a=>a.addEventListener('click',ev=>{ev.preventDefault();navigate(a.dataset.role,0);}));
 app.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',()=>copyLink(b,b.dataset.copy)));
 const on=(id,fn)=>{const a=document.querySelector('#'+id);if(a)a.addEventListener('click',fn)};
 on('heard',()=>{heard=true;hint=0;feedback='';render();app.querySelector('.child-challenge')?.scrollIntoView({block:'nearest',behavior:'smooth'});app.querySelector('[data-choice]')?.focus();});
 on('confirm-child',()=>{if(role==='oma'&&solved&&!confirmed){confirmed=true;feedback='';render();app.querySelector('.reading-card')?.scrollIntoView({block:'start',behavior:'smooth'});}});
 on('begin',()=>navigate(role,1));on('back-home',()=>navigate(null));on('return',()=>navigate(null));on('again',()=>navigate(role,1));
 on('prev',()=>navigate(role,step-1));on('next',()=>{if(chapterDone())navigate(role,step+1)});
 on('help',()=>{
   hint=Math.min(3,hint+1);
   feedback=role==='kind'&&!heard?'Schaut gemeinsam auf das Bild und hört der Geschichte zu.':hint===1?(role==='oma'?'Bitte dein Kind, das Bild noch einmal zu beschreiben.':'Bitte Oma oder Opa, den Abschnitt noch einmal vorzulesen.'):'Schau auf die goldene Markierung. Gemeinsam schafft ihr das!';
   render();
 });
 app.querySelectorAll('[data-choice]').forEach(b=>b.addEventListener('click',()=>choose(Number(b.dataset.choice),b)));
}
function choose(index,button){
 if (solved||busy||picked.includes(index)||(role==='kind'&&!heard))return;
 const s=STATIONS[step-1], adult=role==='oma', answer=adult?[s.adultCorrect]:s.childCorrect;
 if(index===answer[picked.length]){
   picked.push(index);errors=0;hint=0;
   solved=picked.length===answer.length;
   feedback=solved?(adult?'Das Drachenbuch ist bereit.':'Wunderbar, das war richtig!'):step===6&&role==='kind'?['','Mumpf macht mit: Seine Flügel werden grün!','Sein Bauch wird grün! Mumpf lacht.'][picked.length]:'Genau! Jetzt kommt das nächste Bild.';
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
