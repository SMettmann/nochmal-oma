'use strict';
// Original static cooperative adventure. No accounts, tracking, browser storage or live sync.
const PROLOG = "Am Rand des Meeres, wo der Wind den Leuten die Mützen vom Kopf klaut, steht ein alter Leuchtturm. Darin wohnt Frau Knudsen. Jeden Abend geht sie die vielen Stufen hinauf und schaltet die goldene Lampe ein. Die hat etwas Besonderes: Ihr Licht reicht bis weit hinaus aufs Meer und findet sogar durch das Wasser einen Weg. Für ihren Bruder Ole, der mit seinem Boot unterwegs ist, backt sie anschließend Pfannkuchen.\n\nHeute steht der Teller längst auf dem Tisch, doch als Frau Knudsen aus dem Fenster schaut, lässt sie beinahe den Pfannenwender fallen. Der Turm leuchtet gar nicht wie sonst über das Meer. Sein Licht taucht mitten hinein! „Na so etwas! Wie soll Ole denn heimfinden?“ Sie nimmt uns mit hinauf in den Turm, um nachzusehen.";
const END_STORY = "Ottilie hat eine wunderbare Idee. Sie rollt ihren langen Schal aus und die Walmutter zieht damit die beiden Boote bis vor den Hafen. Das Walkind schwimmt fröhlich neben ihr. Am Steg winken wir den Walen zum Abschied, während Kasimir die Lampe wieder hochdreht. Endlich leuchtet der Turm wie jeden Abend übers Meer.\n\nSpäter sitzen alle um den Küchentisch. Kasimir bekommt den kleinsten Pfannkuchen, Ottilie gleich acht, und Ole hängt seinen nassen Hut zum Trocknen an den Ofen.\n\nBevor Frau Knudsen schlafen geht, steigt sie noch einmal zum Turm hinauf. Für einen einzigen Augenblick schickt sie ein kleines Licht ins Wasser. Weit draußen antwortet eine Fontäne: Pfff! Und gleich daneben eine zweite, winzig kleine. Pfff!\n\nSo sagen sie sich von nun an gute Nacht.";
const STATIONS = [
 {
 name:'Oben im Turm',emblem:'🏮',place:'Die geheimnisvolle Lampe im Leuchtturm',
 hintIcons:'🦀',hint:'Ein kleiner roter Krebs mit zwei Scheren',
 intro:"Hundert Stufen geht es hinauf, und bei jeder zehnten sagt Frau Knudsen: „Puh!“ Oben angekommen hört sie das vertraute Brummen der Lampe. Sie dreht sich wie immer, ist aber ganz nach unten gekippt. Jemand sitzt noch direkt an der großen Kurbel. So einen Besucher hatte Frau Knudsen hier oben noch nie erwartet. Kannst du erkennen, wer es ist?",
 childPrompt:'Wer sitzt an der Kurbel?',adultPrompt:'Welches Tier sieht dein Mitspieler?',
 adultOptions:[{symbol:'🐌',label:'Schnecke'},{symbol:'🦀',label:'Krebs'},{symbol:'🐦',label:'Vogel'}],adultCorrect:1,
 storyHint:"„Kasimir!“, ruft Frau Knudsen. „Warum hast du meine Lampe verstellt?“ Der kleine Krebs reckt eine Schere in die Höhe. „Da unten schwimmt jemand, der den Weg nach draußen nicht findet. Ich wollte ihm mit dem Licht helfen.“ Frau Knudsen schaut auf das glitzernde Wasser, aber sie kann nichts entdecken. „Ich habe unten am Steg einen besonderen blauen Eimer. Durch sein rundes Fenster im Boden kann man wunderbar ins Wasser schauen. Holt ihr ihn mit mir?“",
 childOptions:[{symbol:'🔭',label:'Fernrohr'},{symbol:'☂️',label:'Regenschirm'},{symbol:'🪣',label:'Blauer Eimer',visual:'bucket'}],childCorrect:[2],
 wrong:'Damit können wir nicht bis auf den Meeresgrund sehen.',
 success:"Kasimir bleibt bei der Lampe, während wir mit Frau Knudsen wieder die hundert Stufen hinunterlaufen. „Puh!“, sagt sie diesmal nur an jeder zwanzigsten. Am Steg hält sie den Eimer ins Wasser und lädt uns ein, mit hindurchzuschauen. Das Glitzern verschwindet, und plötzlich können wir bis zum Grund sehen."
 },
 {
 name:'Unter dem Steg',emblem:'🐋',place:'Unter Wasser beim kleinen Wal',
 hintIcons:'🐋 ⚪',hint:'Ein kleines blaues Walkind mit einem hellen Ring ums Auge',
 intro:"Zuerst sehen wir nur Seegras, ein paar silberne Fische und einen verloren gegangenen Schuh. Dann schiebt sich ein runder blauer Kopf ins Blickfeld. Ein großes, freundliches Auge schaut neugierig zu uns hinauf. Es hat eine ganz besondere Zeichnung. Was siehst du rund um das Auge?",
 childPrompt:'Was ist rund um das Auge?',adultPrompt:'Wie sieht die Zeichnung am Auge aus?',
 adultOptions:[{symbol:'⚪',label:'Heller Ring',visual:'eye-ring'},{symbol:'⚫',label:'Punkte',visual:'eye-dots'},{symbol:'〰️',label:'Streifen',visual:'eye-stripes'}],adultCorrect:0,
 storyHint:"„Ein Walkind!“, flüstert Frau Knudsen. Es folgt dem Licht der Lampe, das immerzu im Kreis wandert. Wahrscheinlich ist es den Heringen in den Hafen gefolgt und sucht nun den Weg zurück. „Wenn das Licht ständig im Kreis läuft, kommt es nie hinaus. Kasimir muss die Lampe anhalten.“ Frau Knudsen überlegt kurz. „Neben der Kurbel liegen drei Dinge. Der kleine Holzkeil passt genau unter das Rad und hält es fest.“",
 childOptions:[{symbol:'🔨',label:'Hammer'},{symbol:'🪵',label:'Holzkeil',visual:'wedge'},{symbol:'🥄',label:'Löffel'}],childCorrect:[1],
 wrong:'Damit können wir das Rad nicht festhalten.',
 success:"„Kasimir! Der Holzkeil!“, ruft Frau Knudsen nach oben. Es rumpelt und quietscht, dann liegt das goldene Licht still wie eine Straße unter den Wellen. Das Walkind schwimmt sofort los. Frau Knudsen holt das Ruderboot. Sie zieht ihre Schwimmweste an, steigt ein und nimmt die Pfannkuchen mit. „Wir begleiten das Kleine hinaus. Und wer weiß, vielleicht treffen wir unterwegs Ole.“"
 },
 {
 name:'Der Schal im Hafen',emblem:'🌊',place:'Ottilies gestrickter Hafenschal',
 hintIcons:'🐙 🧶',hint:'Eine Krake, die einen langen Schal strickt',
 intro:"Platsch macht das Ruder, pfff macht das Walkind. Doch kurz vor der Hafenausfahrt kommt es nicht weiter. Quer über das Wasser reicht ein buntes, langes und weiches Ding von einer Mauer zur anderen. Eine Krake mit vielen Armen ist so beschäftigt, dass sie uns gar nicht bemerkt. Was macht sie da?",
 childPrompt:'Was tut die Krake?',adultPrompt:'Was macht die Krake?',
 adultOptions:[{symbol:'🎨',label:'Sie malt'},{symbol:'🧺',label:'Sie wäscht'},{symbol:'🧶',label:'Sie strickt'}],adultCorrect:2,
 storyHint:"„Guten Abend, Ottilie“, sagt Frau Knudsen. „Strickst du dem ganzen Hafen einen Schal?“ – „Natürlich!“, antwortet die Krake, „hier zieht es jede Nacht, und ich habe acht kalte Arme!“ Frau Knudsen zeigt auf das Walkind. „Dürfen wir einmal hindurch?“ Ottilie lächelt. „Aber gern. Mein Schal lässt sich öffnen. Zuerst macht ihr den roten Knopf auf und dann die gelbe Schleife. So rutscht der Schal zur Seite wie ein Vorhang.“",
 childOptions:[{symbol:'🔵',label:'Blauer Bommel',visual:'pom'},{symbol:'🎀',label:'Gelbe Schleife',visual:'bow'},{symbol:'🟢',label:'Grüne Quaste',visual:'tassel'},{symbol:'🔴',label:'Roter Knopf',visual:'button'}],childCorrect:[3,1],
 wrong:'Noch nicht ganz! Wie wird der Schal zuerst geöffnet?',
 success:"Der Knopf springt auf, die Schleife löst sich, und der Schal gibt den Weg frei. Das Walkind schlüpft hindurch und schwimmt auf seiner Lichtstraße weiter. Ottilie schaut ihm nach. „Da draußen zieht es bestimmt noch viel mehr“, murmelt sie, wickelt den Schal um ihre acht Arme und begleitet uns hinaus aufs offene Meer."
 },
 {
 name:'Die schaukelnde Boje',emblem:'🛟',place:'Herr Petersen auf der roten Boje',
 hintIcons:'🐦 🟢',hint:'Eine Möwe mit grünen Gummistiefeln',
 intro:"Draußen werden die Wellen größer und der Himmel immer dunkler. Plötzlich hören wir jemanden singen, laut und furchtbar falsch. „Das muss Ole sein!“, lacht Frau Knudsen. Auf einer schaukelnden Boje sitzt Herr Petersen, die älteste Möwe im ganzen Hafen. Sie trägt etwas an den Füßen, das dort ganz ungewöhnlich aussieht. Weißt du, was?",
 childPrompt:'Was trägt die Möwe an den Füßen?',adultPrompt:'Wie sehen die Füße der Möwe aus?',
 adultOptions:[{symbol:'🧦',label:'Ringelsocken'},{symbol:'🩴',label:'Badeschuhe'},{symbol:'🥾',label:'Grüne Gummistiefel',visual:'boots'}],adultCorrect:2,
 storyHint:"„Ihr Bruder singt dort drüben“, sagt Herr Petersen. „Seit einer Stunde!“ Frau Knudsen seufzt. „Ole braucht ein Licht über dem Wasser, das Walkind eines darunter. Aber ich habe nur eine Lampe.“ Dabei entdeckt sie, dass die Möwe sich in dem glänzenden silbernen Topfdeckel spiegelt, der die Pfannkuchen warm hält. „Natürlich! Wenn man sich darin spiegeln kann, kann der Deckel auch ein bisschen Licht zurückwerfen. Reicht ihr mir den silbernen Topfdeckel?“",
 childOptions:[{symbol:'🛶',label:'Ruder',visual:'oar'},{symbol:'🥞',label:'Pfannkuchen'},{symbol:'🥘',label:'Silberner Topfdeckel',visual:'lid'},{symbol:'🧢',label:'Mütze'}],childCorrect:[2],
 wrong:'Darin kann sich Herr Petersen nicht spiegeln.',
 success:"Frau Knudsen hält den Deckel ein wenig ins Licht. Ein goldener Fleck springt von seiner blanken Fläche über die Wellen, während das meiste Licht im Wasser bleibt. Das Walkind schwimmt weiter auf seiner hellen Straße, und wir lassen den Lichtfleck über das Meer wandern. Da leuchtet etwas Gelbes auf. Herr Petersen hüpft zu uns ins Boot. Auf dem Teller fehlt plötzlich ein Pfannkuchen."
 },
 {
 name:'Die seltsame Insel',emblem:'⛵',place:'Ein Segelboot neben einer geheimnisvollen Insel',
 hintIcons:'⛵ ❤️',hint:'Gelbes Segel mit einem roten Herzen',
 intro:"Der Lichtfleck tanzt auf einem gelben Segel. „Das ist bestimmt Ole!“, ruft Frau Knudsen. „Sein Segel hatte einmal ein Loch. Ich habe ihm einen roten Flicken daraufgenäht.“ Sie beugt sich vor, doch das Boot ist noch ein Stück von uns entfernt. Kannst du erkennen, welche Form der Flicken auf dem Segel hat?",
 childPrompt:'Welche Form hat der rote Flicken?',adultPrompt:'Was ist auf das Segel genäht?',
 adultOptions:[{symbol:'❤️',label:'Herz'},{symbol:'🐟',label:'Fisch'},{symbol:'⭐',label:'Stern'}],adultCorrect:0,
 storyHint:"„Ole! Warum bist du nicht nach Hause gefahren?“ – „Ich konnte das Licht nicht finden, also habe ich neben dieser kleinen Insel gewartet“, ruft Ole. „Aber irgendetwas stimmt mit ihr nicht. Sie ist ganz glatt und warm und bewegt sich rauf und runter. Und immer wieder kommt eine Fontäne aus ihr heraus und spritzt mir auf den Hut!“ Frau Knudsen sieht zur Insel und dann zu unserem kleinen Begleiter. „Ein Tier, das im Wasser lebt, riesengroß wird und Fontänen in die Luft pustet … Das muss ein Wal sein!“",
 childOptions:[{symbol:'🐢',label:'Schildkröte'},{symbol:'🐙',label:'Krake'},{symbol:'⭐',label:'Seestern'},{symbol:'🐋',label:'Wal mit Fontäne'}],childCorrect:[3],
 wrong:'Welches große Tier pustet Wasser in die Luft?',
 success:"Ole schaut vorsichtig über den Bootsrand. Die Insel brummt so tief, dass sogar die Pfannkuchen auf dem Teller zittern. „Oh!“, sagt Ole und nimmt höflich den nassen Hut ab. „Guten Abend, Frau Wal.“ Die Insel hebt langsam ihren Kopf über das Wasser, und ein riesiges freundliches Auge kommt zum Vorschein."
 },
 {
 name:'Das große Auge',emblem:'🌊',place:'Die große Walmutter und das kleine Walkind',
 hintIcons:'🐋 ⚪',hint:'Ein heller Ring, genau wie beim kleinen Wal',
 intro:"Die Walmutter ist länger als drei Boote hintereinander. Ihr Auge ist groß wie ein Suppenteller, und sie blickt so sanft zu uns hinüber, dass Frau Knudsen sofort lächeln muss. Irgendetwas an diesem Auge kommt uns bekannt vor. Denk an den kleinen Wal am Steg. Was siehst du rund um das große Auge?",
 childPrompt:'Welche Zeichnung erkennst du am Auge?',adultPrompt:'Was beschreibt dein Mitspieler?',
 adultOptions:[{symbol:'⚫',label:'Punkte',visual:'eye-dots'},{symbol:'⚪',label:'Heller Ring',visual:'eye-ring'},{symbol:'〰️',label:'Streifen',visual:'eye-stripes'}],adultCorrect:1,
 storyHint:"„Es ist der gleiche helle Ring!“, ruft Frau Knudsen. „Sie hat auf ihr Kleines gewartet. Durch die enge Hafeneinfahrt passt sie nicht hindurch.“ Frau Knudsen wendet den silbernen Deckel. „Wir zeigen dem Walkind den Weg zu seiner Mama. Zuerst lassen wir den Lichtfleck bei dem kleinen Wal tanzen, damit er ihn bemerkt. Dann bewegen wir ihn ganz langsam hinüber zu dem großen Wal.“",
 childOptions:[{symbol:'🐦',label:'Möwe'},{symbol:'🐋',label:'Großer Wal',visual:'whale-big'},{symbol:'⛵',label:'Segelboot'},{symbol:'🐋',label:'Kleiner Wal',visual:'whale-small'}],childCorrect:[3,1],
 wrong:'Wem wollen wir zuerst den Weg zeigen?',
 success:"Das Walkind folgt dem tanzenden Licht. Als es ganz nah bei seiner Mutter ist, brummt sie tief und liebevoll. Der kleine Wal antwortet mit einem viel höheren Ton und schwimmt so fröhlich um sie herum, dass Ole schon wieder einen nassen Hut bekommt.\n\nLange sagt niemand etwas. Jetzt wissen wir, warum Kasimir das Licht nach unten gedreht hat und weshalb Ole bei der ungewöhnlichen Insel gewartet hat. Sogar Herr Petersen hat für einen Moment die Pfannkuchen vergessen. „Jetzt müssen nur noch wir nach Hause“, sagt Ole, „doch ich glaube, der Wind ist eingeschlafen.“"
 }
];
const ADULT_HELP = [
 'Welches Tier hat zwei Scheren?',
 'Ist rund um das Auge ein Kreis zu sehen?',
 'Was hält die Krake in zwei ihrer Arme?',
 'Trägt Herr Petersen Schuhe? Welche?',
 'Ist es ein Herz, ein Stern oder ein Fisch?',
 'Erinnerst du dich an das Auge vom kleinen Wal?'
];
const LISTEN_HELP = [
 'Worin ist unten ein rundes Fenster?',
 'Was passt unter das Rad der Lampe?',
 'Was öffnen wir zuerst, und was danach?',
 'In welchem Gegenstand kann man sich spiegeln?',
 'Welches große Tier macht eine Fontäne?',
 'Welcher Wal ist zuerst dran? Und welcher danach?'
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
   <div class="home-art"><img alt="Ein liebevoll gemalter Leuchtturm an der Küste im Abendlicht" src="assets/leuchtturm-cover.webp"><div class="art-caption">Gemeinsam bringen wir Licht in die Nacht.</div></div>
   <div class="home-content">
    <div class="eyebrow">Abenteuer 02 · Testversion 0.1</div>
    <h1>Das Licht unter den Wellen</h1>
    <p class="lead">Der alte Leuchtturm leuchtet plötzlich unter die Wellen. Erkundet gemeinsam den geheimnisvollen Hafen und entdeckt, wem das Licht den Weg zeigt.</p>
    <div class="chips"><span>2 Spieler</span><span>4–7 Jahre + Erwachsene</span><span>ca. 15–25 Min.</span></div>
    <p><strong>Wer spielt auf diesem Gerät?</strong></p>
    <div class="role-buttons">
      <a class="role-option" href="${e(url('kind',0))}" data-role="kind"><span class="role-icon">🧭</span><span><strong>Ich bin das Kind</strong><small>Entdecke die Küste und löse die Rätsel.</small></span><span class="role-arrow" aria-hidden="true">›</span></a>
      <a class="role-option adult" href="${e(url('oma',0))}" data-role="oma"><span class="role-icon">📖</span><span><strong>Ich bin Oma, Opa oder Begleitung</strong><small>Lies die Geschichte aus dem Küstenbuch vor.</small></span><span class="role-arrow" aria-hidden="true">›</span></a>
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
   <div><img src="assets/leuchtturm-cover.webp" alt="Ein Leuchtturm im Abendlicht"></div>
   <div class="intro-body">
    <span class="role-pill">${adult?'📖 Küstenbuch':'🧭 Entdecker'}</span>
    <h1>${adult?'Du hast das Küstenbuch!':'Du bist Küstenentdecker!'}</h1>
    ${adult?`<div class="invite"><strong>Zuerst: Ruft euch an.</strong><p>Schick diesen Link an dein Enkelkind. Er öffnet direkt die Kinderrolle. Ein Telefonanruf mit Lautsprecher reicht.</p><button class="secondary copy-link" data-copy="kind">Link fürs Kind kopieren</button></div>`:''}
    <div class="role-guide"><strong>${adult?'So spielt ihr zusammen':'So entdeckst du die Küste'}</strong>
      ${adult?`<ol><li>📖 Lies die cremefarbenen Geschichtentexte laut. Das Kind beschreibt sein Bild; du wählst das passende Bild im Buch.</li><li><img class="listen-mini" src="../assets/mumpf-lauscht.webp" alt=""> Lies den neuen Abschnitt vor. Sag danach: „Jetzt tipp auf den kleinen Drachen.“ Das Kind löst selbst.</li><li>✨ Bestätige, wenn das Kind fertig ist. Lies weiter. Erst wenn beide bereit sind, wechseln beide ins nächste Kapitel.</li></ol><p>Grüne Hinweise sind nur für dich. Die Geräte wechseln nicht automatisch.</p>`:`<div class="kid-rules"><span>👀 <b>Schau aufs Bild.</b></span><span>🗣️ <b>Erzähl, was du siehst.</b></span><span><img class="listen-mini" src="../assets/mumpf-lauscht.webp" alt=""> <b>Hör zu und tippe auf den kleinen Drachen, wenn Oma oder Opa fertig ist.</b></span></div>`}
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
 if(opt.visual) return `<span class="coast-picto ${e(opt.visual)}${small?' mini':''}" aria-hidden="true"><span class="p-shape"></span><span class="p-detail"></span><span class="p-extra"></span></span>`;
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
 const art=adult?`<div class="scene-adult"><div class="book-page"><div class="book-symbol" aria-hidden="true">📖 ${s.emblem}</div><strong>Euer Küstenbuch</strong><small>Kapitel ${step} · Nur für dich</small></div></div>`:
 `<div class="scene-art scene-${step-1}" role="img" aria-label="${e(s.place)}"></div>`;
 const choices=`<div class="options ${options.length===4?'four':''}">${options.map(renderOption).join('')}</div>`;
 const seq=!adult&&s.childCorrect.length>1?`<div class="sequence" aria-label="${picked.length} von ${s.childCorrect.length} gewählt">Reihenfolge ${s.childCorrect.map((_,i)=>`<span class="seq-slot ${picked[i]!==undefined?'filled':''}">${picked[i]!==undefined?optionVisual(options[picked[i]],true):i+1}</span>`).join('')}</div>`:'';
 let body='';
 if(done){
   body=`${pastStory(s,true)}${taleCard(s.success,'3 · Weiter geht’s',adult)}<div class="reader-controls"><span class="reader-label">${adult?'Nur für dich · Nicht vorlesen':'Gemeinsam weiter'}</span><p>${adult?'Lies den Schluss dieses Kapitels vor. Wenn ihr beide fertig seid, sag: „Tipp auf den Pfeil.“ Dann geht ihr gemeinsam weiter.':'Sag Oma oder Opa, dass du es geschafft hast! Hör erst den Schluss an. Wechselt dann zusammen.'}</p><button class="primary${adult?'':' child-next'}" id="next">${adult?(step===6?'Gemeinsam zum Finale →':'Beide bereit? Weiter →'):'<span aria-hidden="true">➡</span><span class="sr-only">Weiter, wenn beide bereit sind</span>'}</button></div>`;
 }else if(adult&&solved){
   const answer=s.childCorrect.map(i=>s.childOptions[i]);
   body=`${pastStory(s,false)}${taleCard(s.storyHint,'2 · Der Hinweis',true)}
     <aside class="private-solution"><span class="reader-label">🔒 Nur für dich · Nicht vorlesen</span><span class="solution-caption">Richtige Lösung des Kindes</span><div class="answer-chips">${answer.map((a,i)=>`<span>${answer.length>1?(i+1)+'. ':''}${e(a.label)}</span>`).join('')}</div><p class="listen-cue"><img class="listen-mini" src="../assets/mumpf-lauscht.webp" alt=""> Sag nach dem Vorlesen: „Jetzt tipp auf den kleinen Drachen.“ Lass das Kind selbst lösen. Falls es Hilfe braucht: ${e(LISTEN_HELP[step-1])} Nach zwei Fehlversuchen leuchtet das passende Bild beim Kind golden.</p></aside>
     <button class="primary" id="confirm-child">Kind hat es geschafft →</button>`;
 }else if(adult){
   body=`${taleCard(s.intro,'1 · Entdecken',true)}<div class="reader-controls"><span class="reader-label">Nur für dich · Nicht vorlesen</span><p>Warte nach dem Vorlesen auf die Antwort deines Kindes. Wähle das passende Bild. Wenn es nur zeigt oder nicht weiterweiß: ${e(ADULT_HELP[step-1])}</p><div class="challenge-label">${e(s.adultPrompt)}</div>${choices}</div>`;
 }else if(!heard){
   body=`${taleCard(s.intro,'1 · Entdecken',false)}<div class="reader-controls"><b>👀 Schau und erzähl</b><p>Schau aufs Bild: ${e(s.childPrompt)} Sag es Oma oder Opa und hör dann gut zu!</p>${hint?`<div class="clue-card"><span class="clue-symbol" aria-hidden="true">${e(s.hintIcons)}</span><div><small>Bildhilfe</small><strong>${e(s.hint)}</strong></div></div>`:''}<button class="primary heard-button" id="heard" aria-label="Lauschender Drache – Hinweis gehört"><img src="../assets/mumpf-lauscht.webp" alt="" width="384" height="384"></button></div>`;
 }else{
   body=`${pastStory(s,false)}<div class="reader-controls child-challenge"><b>Was hast du gehört?</b><p>${s.childCorrect.length>1?'Tippe auf die Bilder in der richtigen Reihenfolge.':'Tippe auf das passende Bild.'}</p>${seq}${choices}<button class="plain-button listen-again" id="listen-again">↶ Ich möchte noch zuhören</button></div>`;
 }
 return `<div class="role-status"><span class="role-pill">${adult?'📖 Küstenbuch':'🧭 Entdecker'}</span><div class="progress-dots" aria-label="Station ${step} von 6">${progress}<span>${step}/6</span></div></div>
 <section class="stage ${adult?'adult-stage':'child-stage'}">
 <aside class="story-panel">${art}<div class="story-caption"><span>${s.emblem}</span><span>${e(adult?'Küstenbuch · '+s.name:s.place)}</span></div></aside>
 <div class="game-panel">
 <div class="stage-head"><span class="station-emblem" aria-hidden="true">${s.emblem}</span><div><div class="eyebrow">Kapitel ${step} von 6</div><h1>${e(s.name)}</h1></div></div>
 ${body}
 <div class="feedback" role="status" aria-live="polite">${e(feedback)}</div>
 <div class="tools"><button class="secondary" id="prev">${step===1?'← Zum Anfang':'← Voriges Kapitel'}</button>${!solved?`<button class="secondary" id="help">💡 Hilfe</button>` :''}</div>
 <details class="chapter-recovery"><summary>Seid ihr in verschiedenen Kapiteln?</summary><p>Vergleicht die Kapitelnummern miteinander. Wählt nur dann hier das gleiche Kapitel. Es startet auf diesem Gerät von vorn.</p><div class="chapter-jump">${STATIONS.map((st,i)=>`<button class="secondary" data-jump="${i+1}" aria-label="Kapitel ${i+1}: ${e(st.name)}"${step===i+1?' aria-current="step"':''}>${i+1}</button>`).join('')}</div></details>
 </div></section>`;
}
function endView(){
 return `<section class="end"><img src="assets/leuchtturm-cover.webp" alt="Der Leuchtturm an der Küste"><div class="end-body"><div class="eyebrow">Alles ist wieder gut</div><h1>Das Licht leuchtet wieder!</h1><div class="end-story reading-card"><span class="reading-heading">${role==='oma'?'📖 Laut vorlesen · Ende':'📖 Die Geschichte endet'}</span><p class="reading-text">${e(END_STORY)}</p></div><div class="reader-controls end-greeting"><b>Euer Gute-Nacht-Zeichen</b><p>Wenn ihr Lust habt, erfindet ein eigenes Gute-Nacht-Zeichen, das nur ihr beide kennt. Vielleicht pustet ihr wie die Wale, vielleicht winkt ihr euch auf eine besondere Art.</p></div><div class="end-btns"><button class="primary" id="again">Das Abenteuer noch mal!</button><button class="secondary" id="return">Zur Startseite</button><button class="secondary" id="last-chapter">← Zum letzten Kapitel</button></div><p class="lead" style="font-size:14px">Danke, dass ihr unser zweites Abenteuer testet!</p></div></section>`;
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
   feedback=solved?(adult?'Das Küstenbuch ist bereit.':'Wunderbar, das war richtig!'):'Genau! Jetzt kommt das nächste Bild.';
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
