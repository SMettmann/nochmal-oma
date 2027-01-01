'use strict';
// Original static cooperative adventure. No accounts, tracking, browser storage or live sync.
const STATIONS = [
  {
    name:'Die Kitzeltür', emblem:'🍄', place:'Vor der geheimnisvollen Tür',
    hintIcons:'🚪 🟡', hint:'Rundes goldenes Fenster in der blauen Tür',
    intro:'Mumpf ist weg! Du bist meine Augen, ich habe das Drachenbuch. Was siehst du mitten in der blauen Tür?',
    childPrompt:'Erzähl, was mitten in der Tür ist. Was sollst du zum Kitzeln benutzen?',
    adultPrompt:'Welches Fenster beschreibt dein Mitspieler?',
    adultOptions:[
      {symbol:'🔺',label:'Rotes Dreieck'},{symbol:'🟡',label:'Goldener Kreis'},{symbol:'🟩',label:'Grünes Quadrat'}
    ], adultCorrect:1,
    key:['🪶'], keyText:'Die Feder! Bitte dein Kind, die Feder auszuwählen. Kitzelt damit die Tür.',
    childOptions:[{symbol:'🪮',label:'Bürste'},{symbol:'🥄',label:'Löffel'},{symbol:'🪶',label:'Feder'}], childCorrect:[2],
    wrong:'Hihi! Das kitzelt nur ein bisschen.',
    success:'Haaatschi, die Tür geht auf! Erfindet zusammen ein lustiges Geräusch. Merkt es euch für später.',
    token:'👂', tokenName:'Unser Geräusch',
  },
  {
    name:'Wanda mit dem Topfhut', emblem:'🗝️', place:'Wandas verwunschener Waldweg',
    hintIcons:'🍲 🧣', hint:'Maulwurf mit rotem Topf und Ringelschal',
    intro:'Maulwurf Wanda hat Mumpf hicksen gehört. Was trägt Wanda auf dem Kopf und um den Hals?',
    childPrompt:'Beschreibe Wanda. Welchen Weg verrät dein Mitspieler?',
    adultPrompt:'Welche Sachen trägt Wanda?',
    adultOptions:[{symbol:'🍲 🧣',label:'Topf + Ringelschal'},{symbol:'🍲 ⚫',label:'Topf + Punkteschal'},{symbol:'👒 🧣',label:'Strohhut + Ringelschal'}], adultCorrect:0,
    key:['🌙'], keyText:'Der gelbe Mond! Sagt eurem Mitspieler, dass er den Mondweg wählen soll.',
    childOptions:[{symbol:'🍃',label:'Blatt'},{symbol:'🌙',label:'Mond'},{symbol:'☁️',label:'Wolke'}], childCorrect:[1],
    wrong:'Hoppla! Dieser Weg macht einen kleinen Umweg.',
    success:'Wanda winkt. „Dort im Nebel habe ich ein Hicks gehört!“ Ihr macht euch auf den Weg.',
  },
  {
    name:'Der Nebelsteg', emblem:'☂️', place:'Zwischen den Nebelsteinen',
    hintIcons:'🐸 🫖', hint:'Frosch mit einer Teekanne auf dem Kopf',
    intro:'Vor euch liegt ein Nebelsteg. Der Frosch kennt den Weg. Was hat er auf seinem Kopf?',
    childPrompt:'Beschreibe den Frosch. Tippe die zwei Steine in der Reihenfolge, die du hörst.',
    adultPrompt:'Was trägt der Frosch auf dem Kopf?',
    adultOptions:[{symbol:'🎩',label:'Zylinder'},{symbol:'👑',label:'Krone'},{symbol:'🫖',label:'Teekanne'}], adultCorrect:2,
    key:['🐚','🪶'], keyText:'Erst die Muschel, dann die Feder. Erzähle deinem Mitspieler die Reihenfolge.',
    childOptions:[{symbol:'🌰',label:'Kastanie'},{symbol:'🪶',label:'Feder'},{symbol:'🍎',label:'Apfel'},{symbol:'🐚',label:'Muschel'}], childCorrect:[3,1],
    wrong:'Der Stein wackelt ein bisschen. Keine Sorge, du stehst sicher!',
    success:'Ihr seid drüben! Erfindet gemeinsam ein richtig albernes Quatschwort. Das merken wir uns.',
    token:'💬', tokenName:'Unser Quatschwort',
  },
  {
    name:'Der verknotete Riese', emblem:'🍐', place:'In der freundlichen Riesenhöhle',
    hintIcons:'👃 👂', hint:'Der Riese hält Nase und Ohr',
    intro:'Der Steinriese hat sich beim Tanzen verknotet. Schau genau: Wo sind seine Hände? Macht seine Pose nach, wenn ihr mögt.',
    childPrompt:'Zeig oder beschreibe die Pose. Tippe danach die zwei Stellen in der richtigen Reihenfolge.',
    adultPrompt:'Wo sind die Hände des Riesen?',
    adultOptions:[{symbol:'🙆',label:'Am Kopf'},{symbol:'👃 👂',label:'Nase + Ohr'},{symbol:'🫃',label:'Am Bauch'}], adultCorrect:1,
    key:['🔵','🟨'], keyText:'Erst die Knie wackeln (blauer Kreis), dann den Bauch reiben (gelbes Quadrat). Macht es zusammen – im Sitzen geht es auch!',
    childOptions:[{symbol:'🔺',label:'Ellbogen'},{symbol:'🟨',label:'Bauch'},{symbol:'🔵',label:'Knie'}], childCorrect:[2,1],
    wrong:'Huch, jetzt kichert der Ellbogen! Probiert es noch einmal.',
    success:'Der Riese ist entknotet. Erfindet eine eigene lustige Bewegung. Merkt sie euch.',
    token:'✋', tokenName:'Unsere Bewegung',
  },
  {
    name:'Die Laternenhöhle', emblem:'🏮', place:'Bei Mumpfs altem Koffer',
    hintIcons:'🧦 🥄', hint:'Rot geringelte Socke und Holzlöffel',
    intro:'In der Laternenhöhle steht ein alter Koffer. Was liegt dort? Beschreibe die beiden auffälligen Dinge.',
    childPrompt:'Beschreibe die Fundstücke. Welchen der drei Gegenstände sucht ihr?',
    adultPrompt:'Welche beiden Dinge beschreibt dein Mitspieler?',
    adultOptions:[{symbol:'🧦 🔴',label:'Socke + Knopf'},{symbol:'🧢 🥄',label:'Mütze + Löffel'},{symbol:'🧦 🥄',label:'Socke + Löffel'}], adultCorrect:2,
    key:['🐉'], keyText:'Sucht Mumpfs grünen Drachenschwanz mit Zacken! Kein Seil und kein Schal.',
    childOptions:[{symbol:'🐉',label:'Drachenschwanz'},{symbol:'🪢',label:'Seil'},{symbol:'🧣',label:'Schal'}], childCorrect:[0],
    wrong:'„Ich bin kein Drache! Ich bin nur gemütlich.“',
    success:'Hicks! Der Drachenschwanz zuckt. Mumpf war die ganze Zeit bei uns – sein Schluckauf hat ihn unsichtbar gemacht!',
  },
  {
    name:'Mumpfs Hicks-Heilmittel', emblem:'👑', place:'In der magischen Kristallhöhle',
    hintIcons:'🌀', hint:'Eine magische Schluckauf-Spirale',
    intro:'Eine magische Wolke schwebt vor euch. Welche Form hat sie? Jetzt brauchen wir unseren ganz persönlichen Familiengruß.',
    childPrompt:'Beschreibe die Wolke. Macht den Gruß gemeinsam und tippe danach alle drei Symbole in der richtigen Reihenfolge.',
    adultPrompt:'Welche Form hat die magische Wolke?',
    adultOptions:[{symbol:'💧',label:'Tropfen'},{symbol:'🌀',label:'Spirale'},{symbol:'⚡',label:'Blitz'}], adultCorrect:1,
    key:['✋','👂','💬'], keyText:'Erst eure Bewegung, dann euer Geräusch, dann euer Quatschwort! Erfindet etwas Neues, falls ihr es vergessen habt. Bitten: Hand, Ohr, Mund.',
    childOptions:[{symbol:'👂',label:'Geräusch'},{symbol:'💬',label:'Quatschwort'},{symbol:'✋',label:'Bewegung'}], childCorrect:[2,0,1],
    wrong:'Gleich! Erst kommt etwas anderes. Kein Problem.',
    success:'Mumpf bekommt seine Flügel, seinen Bauch und seine Nase zurück. „Ich war gar nicht weg. Ich war nur sehr hicks!“',
  },
];
const app=document.querySelector('#app');
const home=document.querySelector('#home-button');
const about=document.querySelector('#about-dialog');
let role=null, step=0;
let picked=[], errors=0, hint=0, solved=false, busy=false;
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
function resetLogic(){picked=[];errors=0;hint=0;solved=false;busy=false;feedback='';}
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
    <div class="eyebrow">Abenteuer 01 · Kostenlose Testversion</div>
    <h1>Der verschwundene Drache</h1>
    <p class="lead">Mumpf hat einen magischen Schluckauf. Nur zusammen könnt ihr ihn wiederfinden!</p>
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
    <p class="lead">${adult?'Du hörst, was das Kind entdeckt. Wähle den passenden Hinweis im Buch. Dann verrät dir das Buch, wie das Kind weiterkommt.':'Du siehst die magische Welt. Erzähl Oma oder Opa, was du siehst. Dann helfen sie dir mit dem Drachenbuch.'}</p>
    <div class="invite"><strong>${adult?'Link für das Kind':'Link für Oma oder Opa'}</strong><p>Schickt diesen Link an den Mitspieler, wenn er noch nicht dabei ist. Ein Telefonanruf mit Lautsprecher reicht – Video ist nicht nötig.</p><button class="secondary copy-link" data-copy="${adult?'kind':'oma'}">Link kopieren</button></div>
    <p class="dialogue">Ihr startet auf beiden Geräten bei Station 1. Sprecht euch vor „Weiter“ ab – die Geräte synchronisieren sich nicht automatisch.</p>
    <button class="primary" id="begin">Wir sind beide bereit →</button>
    <button class="plain-button" id="back-home">Andere Rolle wählen</button>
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
      <p>${e(s.success)}</p><p>Warte, bis dein Mitspieler die Aufgabe geschafft hat. Geht dann gleichzeitig weiter.</p>
      <button class="primary" id="next">${step===6?'Gemeinsam zum Finale':'Beide bereit? Weiter →'}</button>
     </section>`;
   }else{
     complete=`<section class="success" aria-live="polite"><div class="success-title">🌟 Geschafft!</div><p>${e(s.success)}</p>${s.token?`<div class="key-symbols">${e(s.token)} <span style="font-size:15px;font-weight:750">${e(s.tokenName)}</span></div>`:''}<p>Frag deinen Mitspieler: Sind wir beide bereit?</p><button class="primary" id="next">${step===6?'Gemeinsam zum Finale':'Weiter →'}</button></section>`;
   }
 }
 const art=adult?`<div class="scene-adult"><div class="book-page"><div class="book-symbol" aria-hidden="true">📖 ${s.emblem}</div><strong>Magisches Drachenbuch</strong><small>Kapitel ${step} · Nur für dich</small></div></div>`:
 step===6&&!solved?`<div class="scene-art scene-secret" role="img" aria-label="Magischer Schluckauf in Spiralform">🌀</div>`:
 `<div class="scene-art scene-${step-1}" role="img" aria-label="${e(s.place)}"></div>`;
 return `<div class="role-status"><span class="role-pill">${adult?'📖 Drachenbuch':'🧭 Entdecker'}</span><div class="progress-dots" aria-label="Station ${step} von 6">${progress}<span>${step}/6</span></div></div>
 <section class="stage">
  <aside class="story-panel">${art}<div class="story-caption"><span>${s.emblem}</span><span>${e(adult?'Drachenbuch · '+s.name:s.place)}</span></div></aside>
  <div class="game-panel">
    <div class="stage-head"><span class="station-emblem" aria-hidden="true">${s.emblem}</span><div><div class="eyebrow">Station ${step} von 6</div><h1>${e(s.name)}</h1></div></div>
    ${adult?`<div class="dialogue"><strong>Zum Vorlesen</strong>${e(s.intro)}</div>`:`<div class="clue-card"><span class="clue-symbol" aria-hidden="true">${e(s.hintIcons)}</span><div><small>Das ist dein Hinweis</small><strong>${e(s.hint)}</strong></div></div>`}
    <div class="challenge-label">${e(adult?s.adultPrompt:s.childPrompt)}</div>
    ${sequence}
    <div class="options ${options.length===4?'four':''}">${options.map(renderOption).join('')}</div>
    <div class="feedback" role="status" aria-live="polite">${e(feedback)}</div>
    ${complete}
    <div class="tools"><button class="secondary" id="prev">← Zurück</button>${!solved?`<button class="secondary" id="help">💡 Hilfe</button>`:''}<span class="spacer"></span><button class="secondary" id="read" title="Text vorlesen">🔊 Vorlesen</button></div>
  </div>
 </section>`;
}
function endView(){
 return `<section class="end"><img src="assets/mumpf-cover.webp" alt="Mumpf ist wieder sichtbar"><div class="end-body"><div class="eyebrow">Ihr habt Mumpf gefunden!</div><h1>Hurra, ihr seid ein tolles Team!</h1><p class="lead">„Ich war gar nicht weg. Ich war nur sehr hicks!“</p><div class="family-emblems" aria-label="Bewegung, Geräusch, Quatschwort">✋ 👂 💬</div><p>Macht noch einmal euren ganz eigenen Familiengruß. Dieser Moment gehört nur euch.</p><div class="end-btns"><button class="primary" id="again">Das Abenteuer noch mal!</button><button class="secondary" id="return">Zur Startseite</button></div><p class="lead" style="font-size:14px">Danke, dass ihr unser erstes Abenteuer testet!</p></div></section>`;
}
function render(scroll=false){
 home.hidden=page==='home';
 app.innerHTML=page==='home'?homeView():page==='intro'?introView():page==='end'?endView():gameView();
 if(scroll)window.scrollTo(0,0);
 app.querySelectorAll('a[data-role]').forEach(a=>a.addEventListener('click',ev=>{ev.preventDefault();navigate(a.dataset.role,0);}));
 app.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',()=>copyLink(b,b.dataset.copy)));
 const on=(id,fn)=>{const a=document.querySelector('#'+id);if(a)a.addEventListener('click',fn)};
 on('begin',()=>navigate(role,1));on('back-home',()=>navigate(null));on('return',()=>navigate(null));on('again',()=>navigate(role,1));
 on('prev',()=>navigate(role,step-1));on('next',()=>{if(solved)navigate(role,step+1)});
 on('help',()=>{
   hint=Math.min(3,hint+1);
   feedback=hint===1?(role==='oma'?'Bitte dein Kind, den Hinweis noch einmal zu beschreiben.':'Frag deinen Mitspieler, was im Drachenbuch steht.'):'Schau auf die goldene Markierung. Gemeinsam schafft ihr das!';
   render();
 });
 on('read',()=>{
  let s=STATIONS[step-1];
  speak(role==='oma'?s.intro+'. '+(solved?s.keyText+' '+s.success:s.adultPrompt):s.hint+'. '+s.childPrompt+(solved?' '+s.success:''));
 });
 app.querySelectorAll('[data-choice]').forEach(b=>b.addEventListener('click',()=>choose(Number(b.dataset.choice),b)));
}
function choose(index,button){
 if (solved||busy||picked.includes(index))return;
 const s=STATIONS[step-1], adult=role==='oma', answer=adult?[s.adultCorrect]:s.childCorrect;
 if(index===answer[picked.length]){
   picked.push(index);errors=0;hint=0;
   solved=picked.length===answer.length;
   feedback=solved?'Wunderbar, das war richtig!':'Genau! Jetzt der nächste Hinweis.';
   render();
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
