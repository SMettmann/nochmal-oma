'use strict';
// Original static cooperative adventure. No accounts, tracking, browser storage or live sync.
const PROLOG = "Im Zauberwald wohnt ein kleiner grüner Drache namens Mumpf. Wenn er abends in seinem Bett liegt, schnarcht er wie eine Hummel in einer Gießkanne.\n\nDoch heute ist sein Bett leer. Seine Freunde machen sich Sorgen. Plötzlich hören wir aus der Ferne ein lautes „Hicks!“ Das klingt ganz nach Mumpf.\n\nWir nehmen das alte Drachenbuch mit und machen uns auf den Weg. Vielleicht können wir ihn finden und nach Hause bringen.";
const END_STORY = "Auf dem Heimweg holen wir Mumpfs Koffer. Der Riese trägt Mumpf auf seiner moosigen Schulter und zieht Wanda den Topf vom Kopf. Plopp! Mumpf gibt ihr den Suppenlöffel zurück. Nur der Frosch behält seine Kanne auf. „Ich finde, sie steht mir“, sagt er.\n\nDie blaue Tür kichert schon, bevor jemand sie kitzelt. Endlich wieder zu Hause, zieht Mumpf seine Schlafsocke an und kuschelt sich ins Bett.\n\n„Wackelquak gehört jetzt uns allen“, murmelt er. „Aber vielleicht habt ihr zwei ja auch einen ganz eigenen Gruß?“\n\nDann fallen ihm die Augen zu. Wer ganz leise ist, kann es hören: Da schnarcht eine Hummel in einer Gießkanne. Und im Schlaf murmelt sie: „Quackelwack.“";
const STATIONS = [
  {
    name:'Die Kitzeltür', emblem:'🍄', place:'Vor der geheimnisvollen Tür',
    hintIcons:'🚪 🟡', hint:'Rundes goldenes Fenster in der blauen Tür',
    intro:"Der Waldweg beginnt hinter einer blauen Tür mitten im Felsen. Sie ist fest verschlossen und zittert noch ein bisschen, als hätte sie sich furchtbar erschreckt.\n\nIm Drachenbuch sind viele Zaubertüren gemalt, und jede hat ein anderes Fenster. Wie sieht das Fenster unserer Tür aus?",
    childPrompt:'Wie sieht ihr Fenster aus?',
    adultPrompt:'Welches Fenster beschreibt dein Mitspieler?',
    adultOptions:[
      {symbol:'🔺',label:'Rotes Dreieck'},{symbol:'🟡',label:'Goldener Kreis'},{symbol:'🟩',label:'Grünes Quadrat'}
    ], adultCorrect:1,
    key:['🪶'], storyHint:"„Ach, diese Tür!“, flüstert das Drachenbuch. „Wenn sie klemmt, hilft kein Drücken und kein Ziehen. Mumpf weiß, was sie zum Lachen bringt. Er streicht mit einer weichen Feder über das Holz. Sobald die Tür kichert, springt sie ganz von allein auf.“",
    childOptions:[{symbol:'🪮',label:'Bürste'},{symbol:'🥄',label:'Löffel'},{symbol:'🪶',label:'Feder'}], childCorrect:[2],
    wrong:'Hihi! Das kitzelt nur ein bisschen.',
    success:"„Hihi! Hahaha!“, prustet die Tür, und schwupp, geht sie auf. „Entschuldigt. Vorhin wollte Mumpf zu Wanda zum Essen. Kurz darauf hat es am Suppenfeuer so laut geknallt, dass ich vor Schreck zugeschlagen bin. Vielleicht weiß Wanda, was passiert ist.“\n\nHinter der Tür führt ein schmaler Pfad zwischen den Bäumen hindurch. Es duftet nach warmer Suppe.",
  },
  {
    name:'Wanda mit dem Topfhut', emblem:'🗝️', place:'Wandas verwunschener Waldweg',
    hintIcons:'🍲 🧣', hint:'Maulwurf mit rotem Topf und Ringelschal',
    intro:"Der Duft führt uns zu Wanda. Normalerweise steht sie am Suppenfeuer, aber heute sieht die Köchin sehr lustig aus. Was hat sie auf dem Kopf? Und was trägt sie um den Hals? Schau mal genau hin.",
    childPrompt:'Was trägt Wanda auf dem Kopf und um den Hals?',
    adultPrompt:'Welche Sachen trägt Wanda?',
    adultOptions:[{symbol:'🍲 🧣',label:'Topf + Ringelschal'},{symbol:'🍲 ⚫',label:'Topf + Punkteschal'},{symbol:'👒 🧣',label:'Strohhut + Ringelschal'}], adultCorrect:0,
    key:['🌙'], storyHint:"„Ach, Mumpf!“, seufzt Wanda und schiebt den Topf ein Stück nach oben. „Er wollte mir beim Kochen helfen und hat aus Versehen meinen Zauberpfeffer erwischt. Als er die Suppe probierte, machte es HICKS, und mir flog der Topf auf den Kopf! Bei jedem solchen Hicks verliert ein Drache ein bisschen von seiner Farbe.\n\nMumpf wollte beim Frosch Tee trinken. Er lief den Pfad entlang, auf dessen Wegweiser ein goldener Mond gemalt ist.“",
    childOptions:[{symbol:'🍃',label:'Blatt'},{symbol:'🌙',label:'Mond'},{symbol:'☁️',label:'Wolke'}], childCorrect:[1],
    wrong:'Hoppla! Dieser Weg macht einen kleinen Umweg.',
    success:"„Er war furchtbar erschrocken und sagte, er habe alles kaputt gemacht“, erzählt Wanda. „Ich habe ihm noch nachgerufen: Ist doch nicht schlimm! Aber genau da kam wieder ein Hicks. Zu hören war bloß: Ist doch … HICKS … schlimm!“\n\nWanda schaut besorgt. „Hoffentlich denkt er nicht, dass ich ihm böse bin. Ich komme lieber mit euch.“ Und so folgen wir zu dritt dem Mondweg zum Bach.",
  },
  {
    name:'Der Frosch am Bach', emblem:'☂️', place:'Zwischen den Nebelsteinen',
    hintIcons:'🐸 🫖', hint:'Frosch mit einer Teekanne auf dem Kopf',
    intro:"Am Bach hängen kleine Nebelschwaden über dem Wasser. Auf einem großen Stein sitzt der Frosch und hält sich ganz gerade. Auf seinem Kopf wackelt nämlich etwas, das er wohl besser nicht fallen lassen sollte. Was hat er dort?",
    childPrompt:'Was trägt der Frosch auf dem Kopf?',
    adultPrompt:'Was trägt der Frosch auf dem Kopf?',
    adultOptions:[{symbol:'🎩',label:'Zylinder'},{symbol:'👑',label:'Krone'},{symbol:'🫖',label:'Teekanne'}], adultCorrect:2,
    key:['🐚','🪶'], storyHint:"„Guten Abend“, quakt der Frosch. „Mumpf wollte Tee gegen seinen Schluckauf trinken, doch nach dem dritten Schluck flog mir die Teekanne auf den Kopf.“ Er zeigt auf die Steine im Wasser. „Dann hüpfte er zum anderen Ufer. Die meisten Steine wackeln, aber zwei sind fest: zuerst der mit der Muschel, dann der mit der Feder. So kommt ihr sicher hinüber!“",
    childOptions:[{symbol:'🌰',label:'Kastanie'},{symbol:'🪶',label:'Feder'},{symbol:'🍎',label:'Apfel'},{symbol:'🐚',label:'Muschel'}], childCorrect:[3,1],
    wrong:'Der Stein wackelt ein bisschen. Keine Sorge, du stehst sicher!',
    success:"Drüben erzählt der Frosch etwas Merkwürdiges. „Als Mumpf mich mit der Kanne sah, musste er kichern. Da wurde seine Schwanzspitze wieder grün! Er konnte sie hinter sich gar nicht sehen. Ich wollte ihm noch zurufen, er solle weiterlachen, aber es kam nur ein lautes QUAAAK heraus. Da lief er weiter zum Riesen.“\n\n„Mumpf muss wieder lachen“, meint Wanda. Der Frosch rückt seine Kanne zurecht. „Ich komme mit. Ich kenne den Weg zur Riesenhöhle.“",
  },
  {
    name:'Der verknotete Riese', emblem:'🍐', place:'In der freundlichen Riesenhöhle',
    hintIcons:'👃 👂', hint:'Der Riese hält Nase und Ohr',
    intro:"Hinter dem Bach führt uns der Frosch zu einer großen Höhle. Dort sitzt der freundliche Steinriese, auf dessen Kopf Moos und kleine Blumen wachsen. Sonst winkt er immer von Weitem, aber diesmal scheint er sich ganz verknotet zu haben. Wo stecken denn seine Hände?",
    childPrompt:'Wo sind die Hände des Riesen?',
    adultPrompt:'Wo sind die Hände des Riesen?',
    adultOptions:[{symbol:'🙆',label:'Am Kopf'},{symbol:'👃 👂',label:'Nase + Ohr'},{symbol:'🫃',label:'Am Bauch'}], adultCorrect:1,
    key:['🔵','🟨'], storyHint:"„Nase zu, Ohr zu, dann gibt der Schluckauf Ruh“, näselt der Riese. „Das wollte ich Mumpf zeigen. Doch dann kam der lauteste Hicks von allen, und jetzt hänge ich fest!“\n\nEr überlegt. „Meine Großmutter kannte sich mit Knoten aus. Zuerst wackelte sie mit den Knien, bis alles locker war. Danach rieb sie sich den Bauch, bis sie lachen musste. Einem Lachen hält kein Knoten stand. Helft ihr mir?“",
    childOptions:[{symbol:'💪',label:'Ellbogen',visual:'elbow'},{symbol:'🧍',label:'Bauch',visual:'belly'},{symbol:'🦵',label:'Knie',visual:'knee'}], childCorrect:[2,1],
    wrong:'Huch, jetzt kichert der Ellbogen! Probiert es noch einmal.',
    success:"„Ho! Hoho! HOHOHO!“ Der Riese lacht, und plopp, sind seine Hände wieder frei. Doch dann wird er ganz still. „Mumpf dachte wohl, er hätte mir wehgetan. Ich habe gerufen: Geh nicht weg! Aber ausgerechnet beim Wort nicht kam ein Hicks. Mumpf hörte nur: Geh … HICKS … weg! Er sagte, dann hole er seinen Koffer.“\n\nWanda schaut den Frosch an. „Jetzt verstehe ich! Er glaubt, wir wollen ihn nicht mehr dabeihaben. Schnell, bevor er wirklich fortgeht!“ Der Riese führt uns zur Laternenhöhle.",
  },
  {
    name:'Mumpfs Koffer', emblem:'🏮', place:'Bei Mumpfs altem Koffer',
    hintIcons:'🧦 🥄', hint:'Rot geringelte Socke am Koffer und Holzlöffel davor',
    intro:"In der Laternenhöhle brennt noch Licht. Auf dem Boden steht ein kleiner offener Koffer. Jemand hat offenbar so eilig gepackt, dass etwas danebengefallen ist. Was hängt über dem Rand des Koffers und was liegt davor?",
    childPrompt:'Was hängt über dem Rand des Koffers und was liegt davor?',
    adultPrompt:'Welche beiden Dinge beschreibt dein Mitspieler?',
    adultOptions:[{symbol:'🧦 🔴',label:'Socke + Knopf'},{symbol:'🧢 🥄',label:'Mütze + Löffel'},{symbol:'🧦 🥄',label:'Socke + Löffel'}], adultCorrect:2,
    key:['🐉'], storyHint:"„Mein Suppenlöffel!“, ruft Wanda. „Und das ist Mumpfs Schlafsocke“, brummt der Riese. „Ohne sie kann er gar nicht einschlafen. Das muss sein Koffer sein.“\n\nPlötzlich raschelt es hinter den Kissen. Im Laternenlicht blitzt eine grüne Spitze auf. „Das ist Mumpfs Drachenschwanz!“, flüstert der Frosch. „Seht ihr? Genau wie vorhin beim Bach!“",
    childOptions:[{symbol:'🐉',label:'Drachenschwanz',visual:'tail'},{symbol:'🪢',label:'Seil'},{symbol:'🧣',label:'Schal'}], childCorrect:[0],
    wrong:'„Ich bin kein Drache! Ich bin nur gemütlich.“',
    success:"„Hicks!“ Der Schwanz zuckt zurück. Vom übrigen Mumpf ist fast nichts zu sehen, aber seine Stimme klingt ganz traurig. „Ich wollte euch nicht ärgern. Jetzt habe ich alles kaputt gemacht. Ich gehe schon.“\n\n„Aber Mumpf …“, beginnt Wanda. Da kommt wieder ein Hicks, und die Laterne schaukelt. Vor Schreck huscht Mumpf in die Kristallhöhle nebenan. Wir lassen den Koffer stehen und gehen ihm nach.",
  },
  {
    name:'Das Drachenlachen', emblem:'👑', place:'In der magischen Kristallhöhle',
    hintIcons:'🌀', hint:'Eine Spirale',
    intro:"In der Kristallhöhle glitzert es von allen Seiten. Irgendwo zwischen den Kristallen versteckt sich ein kleiner Drache. „Wir sind nicht böse!“, ruft Wanda.\n\n„Hicks!“, macht es hinter einem Stein. „Ich weiß doch, dass ihr böse seid“, schluchzt Mumpf. Schon wieder ist das Wort „nicht“ im Hicks untergegangen. Da steigt über seinem Versteck ein seltsames Wölkchen auf. Welche Form hat es?",
    childPrompt:'Welche Form hat die Wolke?',
    adultPrompt:'Welche Form hat die magische Wolke?',
    adultOptions:[{symbol:'💧',label:'Tropfen'},{symbol:'🌀',label:'Spirale'},{symbol:'⚡',label:'Blitz'}], adultCorrect:1,
    key:['✋','👂','💬'], storyHint:"Das Drachenbuch blättert von selbst um. „Ein Drachenlachen rollt von außen nach innen, genau wie diese Spirale. Erst braucht es eine lustige Bewegung, dann ein Geräusch und zuletzt ein Quatschwort, das es noch gar nicht gibt.“\n\n„Wackeln kann ich!“, brummt der Riese und schlackert mit den Knien. „Und ich kann quaken“, meint der Frosch. Wanda muss schon kichern. „Wackeln und quaken … Wackelquak!“ Hinter dem Kristall raschelt es. Mumpf ist neugierig geworden.",
    childOptions:[{symbol:'🐸',label:'Geräusch – quaken',visual:'frog-sound'},{symbol:'💬',label:'Quatschwort – Wackelquak',visual:'wanda-word'},{symbol:'🦵',label:'Bewegung – wackeln',visual:'giant-move'}], childCorrect:[2,0,1],
    wrong:'Gleich! Erst kommt etwas anderes. Kein Problem.',
    success:"Beim Wackeln tauchen zwei grüne Flügel auf. Als alle wie der Frosch quaken, erscheint ein runder grüner Bauch. Und als wir „Wackelquak!“ sagen, will Mumpf das Wort nachsprechen. „Quackelwack!“ Er lacht so sehr, dass er auf den Po plumpst. Da sitzt er, grün von der Nase bis zur Schwanzspitze. Ein letztes Hicks zerplatzt wie eine Seifenblase.\n\n„Ihr seid wirklich nicht böse?“, fragt Mumpf. „Ist doch nicht schlimm!“, sagt Wanda noch einmal. Alle halten die Luft an. Kein Hicks. „Ach so!“, ruft Mumpf. „Da war ja noch ein Nicht drin!“\n\n„Und ich wollte, dass du weiterlachst“, sagt der Frosch. „Und dass du nicht weggehst“, brummt der Riese. Mumpf schaut die Freunde an. „Dann komme ich mit euch nach Hause!“",
  },
];
const ADULT_HELP = [
  'Was ist mitten in der Tür? Welche Form hat es?',
  'Kann man darin kochen? Und was trägt Wanda um den Hals?',
  'Was trägt der Frosch? Ist ein Ausguss zu sehen?',
  'Wo fasst sich der Riese an? Lass es dir in Worten beschreiben.',
  'Was hängt am Koffer? Was liegt noch davor?',
  'Sieht die Wolke wie ein Kringel, eine Schnecke oder ein Strudel aus?'
];
const LISTEN_HELP = [
  'Womit hat Mumpf die Tür gekitzelt?',
  'Was war auf dem Wegweiser gemalt?',
  'Welcher Stein kam zuerst? Und welcher danach?',
  'Womit hat die Großmutter des Riesen zuerst gewackelt? Was kam danach?',
  'Was hat der Frosch im Laternenlicht erkannt?',
  'Was kam beim Drachenlachen zuerst, danach und zuletzt?'
];
const app=document.querySelector('#app');
const home=document.querySelector('#home-button');
const about=document.querySelector('#about-dialog');
let role=null, step=0;
let picked=[], errors=0, hint=0, solved=false, busy=false, heard=false, confirmed=false;
let feedback='';
let page='home';
let copyReset=0, revision=0;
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
function resetLogic(){revision++;picked=[];errors=0;hint=0;solved=false;busy=false;heard=false;confirmed=false;feedback='';}
function returnToListening(){revision++;heard=false;busy=false;hint=0;errors=0;feedback='';}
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
   <div class="home-art"><img alt="Mumpf, ein freundlicher kleiner grüner Drache, in einer sonnigen Märchenhöhle" src="assets/mumpf-cover.webp"><div class="art-caption">Gemeinsam auf Mumpfs Spur.</div></div>
   <div class="home-content">
    <div class="eyebrow">Abenteuer 01 · Testversion 0.6.2</div>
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
    ${adult?`<div class="invite"><strong>Zuerst: Ruft euch an.</strong><p>Schick diesen Link an dein Enkelkind. Er öffnet direkt die Kinderrolle. Ein Telefonanruf mit Lautsprecher reicht.</p><button class="secondary copy-link" data-copy="kind">Link fürs Kind kopieren</button></div>`:''}
    <div class="role-guide"><strong>${adult?'So spielt ihr zusammen':'So hilfst du Mumpf'}</strong>
      ${adult?`<ol><li>📖 Lies die cremefarbenen Geschichtentexte laut. Das Kind beschreibt sein Bild; du wählst das passende Bild im Buch.</li><li><img class="listen-mini" src="assets/mumpf-lauscht.webp" alt=""> Lies den neuen Abschnitt vor. Sag danach: „Jetzt tipp auf den kleinen Drachen.“ Das Kind löst selbst.</li><li>✨ Bestätige, wenn das Kind fertig ist. Lies weiter. Erst wenn beide bereit sind, wechseln beide ins nächste Kapitel.</li></ol><p>Grüne Hinweise sind nur für dich. Die Geräte wechseln nicht automatisch.</p>`:`<div class="kid-rules"><span>👀 <b>Schau aufs Bild.</b></span><span>🗣️ <b>Erzähl, was du siehst.</b></span><span><img class="listen-mini" src="assets/mumpf-lauscht.webp" alt=""> <b>Hör zu und tippe auf den kleinen Drachen, wenn Oma oder Opa fertig ist.</b></span></div>`}
    </div>
    <div class="prolog reading-card"><span class="reading-heading">${adult?'📖 Laut vorlesen · Die Geschichte beginnt':'📖 Die Geschichte beginnt'}</span><p class="reading-text">${e(PROLOG)}</p></div>
    ${adult?'':`<details class="invite"><summary>Link für Oma oder Opa</summary><p>Nur falls deine Begleitung den eigenen Link noch nicht hat.</p><button class="secondary copy-link" data-copy="oma">Link für Oma oder Opa kopieren</button></details>`}
    <button class="primary" id="begin">Wir sind beide bereit →</button>
    <button class="plain-button" id="back-home">Andere Rolle wählen</button>
    <div class="feedback" role="status">${e(feedback)}</div>
   </div>
  </section>`;
}
function optionVisual(opt,small=false){
 if(['elbow','belly','knee'].includes(opt.visual)){
   return `<span class="body-picto ${e(opt.visual)}${small?' mini':''}" aria-hidden="true"><span class="body-head"></span><span class="body-torso"></span><span class="body-arm left"></span><span class="body-arm right"></span><span class="body-leg left"></span><span class="body-leg right"></span><span class="body-marker"></span></span>`;
 }
 if(opt.visual) return `<span class="scene-picto ${e(opt.visual)}${small?' mini':''}" aria-hidden="true"><span>${opt.visual==='frog-sound'?'♪':opt.visual==='wanda-word'?'💬':opt.visual==='giant-move'?'↔':' '}</span></span>`;
 return `<span class="symbol" aria-hidden="true">${e(opt.symbol)}</span>`;
}
function renderOption(opt,i){
 const isPicked=picked.includes(i);
 const target=role==='oma'?STATIONS[step-1].adultCorrect:STATIONS[step-1].childCorrect[picked.length];
 const highlight=!solved&&!isPicked&&hint>=2&&target===i;
 return `<button class="option${isPicked?' picked':''}${highlight?' hint':''}" data-choice="${i}" ${solved||isPicked?'disabled':''} aria-label="${e(opt.label)}">${optionVisual(opt)}<span class="opt-text">${e(opt.label)}</span></button>`;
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
 const art=adult?`<div class="scene-adult"><div class="book-page"><div class="book-symbol" aria-hidden="true">📖 ${s.emblem}</div><strong>Magisches Drachenbuch</strong><small>Kapitel ${step} · Nur für dich</small></div></div>`:
 step===6?`<div class="scene-art scene-secret" role="img" aria-label="${solved?'Mumpf ist wieder sichtbar':'Magische Schluckauf-Spirale; Mumpf gewinnt seine Farbe zurück'}"><img class="mumpf-reveal" src="assets/mumpf-cover.webp" alt="" style="opacity:${[0,.34,.68,1][picked.length]??0}"><span class="swirl" style="opacity:${[1,.76,.35,0][picked.length]??1}">🌀</span></div>`:
 `<div class="scene-art scene-${step-1}" role="img" aria-label="${e(s.place)}"></div>`;
 const choices=`<div class="options ${options.length===4?'four':''}">${options.map(renderOption).join('')}</div>`;
 const seq=!adult&&s.childCorrect.length>1?`<div class="sequence" aria-label="${picked.length} von ${s.childCorrect.length} gewählt">Reihenfolge ${s.childCorrect.map((_,i)=>`<span class="seq-slot ${picked[i]!==undefined?'filled':''}">${picked[i]!==undefined?optionVisual(options[picked[i]],true):i+1}</span>`).join('')}</div>`:'';
 let body='';
 if(done){
   body=`${pastStory(s,true)}${taleCard(s.success,'3 · Weiter geht’s',adult)}<div class="reader-controls"><span class="reader-label">${adult?'Nur für dich · Nicht vorlesen':'Gemeinsam weiter'}</span><p>${adult?'Lies den letzten Absatz vor. Wenn ihr beide fertig seid, sag: „Tipp auf den Pfeil.“ Dann geht ihr gemeinsam weiter.':'Sag Oma oder Opa, dass du es geschafft hast! Hör erst den Schluss an. Wechselt dann zusammen.'}</p><button class="primary${adult?'':' child-next'}" id="next">${adult?(step===6?'Gemeinsam zum Finale →':'Beide bereit? Weiter →'):'<span aria-hidden="true">➡</span><span class="sr-only">Weiter, wenn beide bereit sind</span>'}</button></div>`;
 }else if(adult&&solved){
   const answer=s.childCorrect.map(i=>s.childOptions[i]);
   body=`${pastStory(s,false)}${taleCard(s.storyHint,'2 · Die Spur',true)}
     <aside class="private-solution"><span class="reader-label">🔒 Nur für dich · Nicht vorlesen</span><span class="solution-caption">Richtige Lösung des Kindes</span><div class="answer-chips">${answer.map((a,i)=>`<span>${answer.length>1?(i+1)+'. ':''}${e(a.label)}</span>`).join('')}</div><p class="listen-cue"><img class="listen-mini" src="assets/mumpf-lauscht.webp" alt=""> Sag nach dem Vorlesen: „Jetzt tipp auf den kleinen Drachen.“ Lass das Kind selbst lösen. Falls es Hilfe braucht: ${e(LISTEN_HELP[step-1])} Nach zwei Fehlversuchen leuchtet das passende Bild beim Kind golden.${step===6?' Spielt die drei Dinge aus der Geschichte gemeinsam nach. Das Kind tippt nach jedem Teil auf das passende Bild.':''}</p></aside>
     <button class="primary" id="confirm-child">Kind hat es geschafft →</button>`;
 }else if(adult){
   body=`${taleCard(s.intro,'1 · Entdecken',true)}<div class="reader-controls"><span class="reader-label">Nur für dich · Nicht vorlesen</span><p>Warte nach dem Vorlesen auf die Antwort deines Kindes. Wähle das passende Bild. Wenn es nur zeigt oder nicht weiterweiß: ${e(ADULT_HELP[step-1])}</p><div class="challenge-label">${e(s.adultPrompt)}</div>${choices}</div>`;
 }else if(!heard){
   body=`${taleCard(s.intro,'1 · Entdecken',false)}<div class="reader-controls"><b>👀 Schau und erzähl</b><p>Schau aufs Bild: ${e(s.childPrompt)} Sag es Oma oder Opa und hör dann gut zu!</p>${hint?`<div class="clue-card"><span class="clue-symbol" aria-hidden="true">${e(s.hintIcons)}</span><div><small>Bildhilfe</small><strong>${e(s.hint)}</strong></div></div>`:''}<button class="primary heard-button" id="heard" aria-label="Lauschender Drache – Hinweis gehört"><img src="assets/mumpf-lauscht.webp" alt="" width="384" height="384"></button></div>`;
 }else{
   body=`${pastStory(s,false)}<div class="reader-controls child-challenge"><b>Was hast du gehört?</b><p>${s.childCorrect.length>1?'Tippe auf die Bilder in der richtigen Reihenfolge.':'Tippe auf das passende Bild.'}</p>${step===4||step===6?`<p class="action-note">${step===4?'Macht die Bewegungen des Riesen gemeinsam und tippe dann die passenden Bilder.':'Spielt das Drachenlachen aus der Geschichte gemeinsam nach. Tippe nach jedem Teil auf das passende Bild.'}</p>`:''}${seq}${choices}<button class="plain-button listen-again" id="listen-again">↶ Ich möchte noch zuhören</button></div>`;
 }
 return `<div class="role-status"><span class="role-pill">${adult?'📖 Drachenbuch':'🧭 Entdecker'}</span><div class="progress-dots" aria-label="Station ${step} von 6">${progress}<span>${step}/6</span></div></div>
 <section class="stage ${adult?'adult-stage':'child-stage'}">
 <aside class="story-panel">${art}<div class="story-caption"><span>${s.emblem}</span><span>${e(adult?'Drachenbuch · '+s.name:s.place)}</span></div></aside>
 <div class="game-panel">
 <div class="stage-head"><span class="station-emblem" aria-hidden="true">${s.emblem}</span><div><div class="eyebrow">Kapitel ${step} von 6</div><h1>${e(s.name)}</h1></div></div>
 ${body}
 <div class="feedback" role="status" aria-live="polite">${e(feedback)}</div>
 <div class="tools"><button class="secondary" id="prev">${step===1?'← Zum Anfang':'← Voriges Kapitel'}</button>${!solved?`<button class="secondary" id="help">💡 Hilfe</button>` :''}</div>
 <details class="chapter-recovery"><summary>Seid ihr in verschiedenen Kapiteln?</summary><p>Vergleicht die Kapitelnummern miteinander. Wählt nur dann hier das gleiche Kapitel. Es startet auf diesem Gerät von vorn.</p><div class="chapter-jump">${STATIONS.map((st,i)=>`<button class="secondary" data-jump="${i+1}" aria-label="Kapitel ${i+1}: ${e(st.name)}"${step===i+1?' aria-current="step"':''}>${i+1}</button>`).join('')}</div></details>
 </div></section>`;
}
function endView(){
 return `<section class="end"><img src="assets/mumpf-cover.webp" alt="Mumpf ist wieder sichtbar"><div class="end-body"><div class="eyebrow">Alles ist wieder gut</div><h1>Mumpf ist wieder da!</h1><div class="end-story reading-card"><span class="reading-heading">${role==='oma'?'📖 Laut vorlesen · Ende':'📖 Die Geschichte endet'}</span><p class="reading-text">${e(END_STORY)}</p></div><div class="reader-controls end-greeting"><b>Euer eigener Gruß</b><p>Wenn ihr Lust habt, denkt euch zusammen eine lustige Bewegung, ein Geräusch und ein Quatschwort aus. Bei eurem nächsten Anruf könnt ihr euch damit begrüßen.</p></div><div class="end-btns"><button class="primary" id="again">Das Abenteuer noch mal!</button><button class="secondary" id="return">Zur Startseite</button><button class="secondary" id="last-chapter">← Zum letzten Kapitel</button></div><p class="lead" style="font-size:14px">Danke, dass ihr unser erstes Abenteuer testet!</p></div></section>`;
}
function render(scroll=false){
 home.hidden=page==='home';
 app.innerHTML=page==='home'?homeView():page==='intro'?introView():page==='end'?endView():gameView();
 if(scroll)window.scrollTo(0,0);
 app.querySelectorAll('a[data-role]').forEach(a=>a.addEventListener('click',ev=>{ev.preventDefault();navigate(a.dataset.role,0);}));
 app.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',()=>copyLink(b,b.dataset.copy)));
 const on=(id,fn)=>{const a=document.querySelector('#'+id);if(a)a.addEventListener('click',fn)};
 on('heard',()=>{heard=true;hint=0;feedback='';render();app.querySelector('.child-challenge')?.scrollIntoView({block:'nearest',behavior:'smooth'});app.querySelector('[data-choice]')?.focus();});
 on('listen-again',()=>{returnToListening();render();app.querySelector('.reading-card')?.scrollIntoView({block:'start',behavior:'smooth'});});
 app.querySelectorAll('[data-jump]').forEach(b=>b.addEventListener('click',()=>navigate(role,Number(b.dataset.jump))));
 on('confirm-child',()=>{if(role==='oma'&&solved&&!confirmed){confirmed=true;feedback='';render();app.querySelector('.reading-card')?.scrollIntoView({block:'start',behavior:'smooth'});}});
 on('begin',()=>navigate(role,1));on('back-home',()=>navigate(null));on('return',()=>navigate(null));on('again',()=>navigate(role,1));on('last-chapter',()=>navigate(role,6));
 on('prev',()=>navigate(role,step-1));on('next',()=>{if(chapterDone())navigate(role,step+1)});
 on('help',()=>{
   hint=Math.min(3,hint+1);
   feedback=role==='kind'&&!heard?'Schaut gemeinsam auf das Bild und hört der Geschichte zu.':hint===1?(role==='oma'?ADULT_HELP[step-1]:'Bitte Oma oder Opa, den Abschnitt noch einmal vorzulesen.'):'Schau auf die goldene Markierung. Gemeinsam schafft ihr das!';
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
   feedback=adult?(errors>=2?'Das goldene Bild hilft dir.':'Frag dein Kind noch einmal nach dem Bild.'):(errors>=2?'Das goldene Bild hilft dir. Versuch es noch einmal.':s.wrong);button.classList.add('wrong');button.setAttribute('aria-invalid','true');
   const f=app.querySelector('.feedback');if(f)f.textContent=feedback;
   const oldStep=step,oldRole=role,oldRevision=revision;
   setTimeout(()=>{if(oldStep===step&&oldRole===role&&oldRevision===revision){busy=false;render();}},300);
 }
}
window.addEventListener('popstate',()=>{params();resetLogic();render(true);});
home.addEventListener('click',()=>navigate(null));
document.querySelector('#about-button').addEventListener('click',()=>about.showModal());
document.querySelector('.brand').addEventListener('click',ev=>{ev.preventDefault();navigate(null);});
params();render();
