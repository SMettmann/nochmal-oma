'use strict';
// Original static cooperative adventure. No accounts, tracking, browser storage or live sync.
const PROLOG = "Am Rand des Meeres, wo der Wind den Leuten die Mützen vom Kopf klaut, steht ein alter Leuchtturm. Darin wohnt Frau Knudsen. Jeden Abend schaltet sie oben die goldene Lampe ein. Ihr Licht reicht sogar durch das Wasser hindurch! Es zeigt ihrem Bruder Ole den Weg in den Hafen, wenn er mit seinem Segelboot nach Hause kommt.\n\nUnten in der Küche backt Frau Knudsen Pfannkuchen für Ole. Wenn Ole am Steg ankommt, klopft sie dreimal mit dem Pfannenwender auf den Topfdeckel: Bong, bong, bong! Bis oben im Turm hört man: Gleich gibt es Pfannkuchen! Aber heute sind längst alle Pfannkuchen fertig, und Ole ist noch immer nicht da. Als sie aus dem Fenster schaut, lässt sie beinahe den Pfannenwender fallen. Draußen auf dem Meer ist es finster, dafür leuchtet unten im Hafen das Wasser.\n\n„Nanu! Wer hat denn meine Lampe verstellt?“";
const END_STORY = "Inzwischen hat sich der Wind schlafen gelegt, und Oles Segel hängt schlaff herunter. „Gut, dass ich meinen Schal dabeihabe!“, ruft Ottilie. Frau Knudsen bindet mit dem Schal die Boote zusammen. Die Walmama nimmt das andere Ende ganz vorsichtig ins Maul und zieht uns durch die Nacht, das Walkind an ihrer Seite.\n\nVor den Hafenmauern hält die Walmama an. Die Einfahrt ist zu eng für sie! Deshalb musste sie draußen warten und nach ihrem Kleinen rufen. Frau Knudsen holt den Pfannenwender aus ihrer Tasche und klopft auf den Topfdeckel: Bong, bong, bong! „Alle kommen nach Hause!“, lacht Ole. Oben im Turm hört Kasimir das vertraute Klopfen, zieht den Holzkeil unter dem Rad hervor und kurbelt die Lampe wieder hoch. Hell leuchtet sie übers Meer! Die Freunde lösen den Schal und rudern das letzte Stück zum Steg.\n\nOttilie rollt den Schal am Steg zusammen. „Damit niemand mehr seinen Lichtweg verliert!“ Endlich sitzen alle am Küchentisch. Kasimir bekommt einen winzigen Pfannkuchen, Ottilie gleich acht, und Herr Petersen behauptet, er habe überhaupt keinen Hunger. Da rutscht ihm ein Pfannkuchen aus dem grünen Gummistiefel. „Nanu, wie kommt der denn da hinein?“\n\nBevor Frau Knudsen schlafen geht, steigt sie noch einmal alle hundert Stufen hinauf. Für einen Augenblick lässt sie einen kleinen goldenen Kreis auf dem Wasser leuchten. Weit draußen antwortet ihr eine vertraute Stimme, ganz tief: „Mmmmh.“ Und gleich daneben klingt es, ein wenig höher: „Mmmh!“\n\nSo sagen sie sich von nun an gute Nacht.";
const STATIONS = [
 {
 name:'Oben im Turm',emblem:'🏮',place:'Die geheimnisvolle Lampe im Leuchtturm',
 hintIcons:'🦀',hint:'Ein kleiner roter Krebs mit zwei Scheren',
 intro:"Hundert Stufen geht es hinauf, und bei jeder zehnten sagt Frau Knudsen: „Puh!“ Oben brummt die Lampe und dreht sich wie immer im Kreis, aber ihr Licht fällt nach unten, mitten in den Hafen. An der großen Kurbel sitzt jemand, den Frau Knudsen hier oben gar nicht erwartet hat. Kannst du erkennen, wer es ist?",
 childPrompt:'Wer sitzt an der Kurbel?',adultPrompt:'Welches Tier sieht dein Mitspieler?',
 adultOptions:[{symbol:'🐌',label:'Schnecke'},{symbol:'🦀',label:'Krebs'},{symbol:'🐦',label:'Vogel'}],adultCorrect:1,
 storyHint:"„Kasimir!“, ruft Frau Knudsen. „Ole ist noch draußen auf dem Meer!“ Der kleine rote Krebs lässt vor Schreck die Kurbel los. „Oh! Aber es duftet doch schon so herrlich nach Pfannkuchen. Ich dachte, Ole wäre längst zu Hause und ich hätte das Klopfen überhört. Da unten schwimmt jemand im Dunkeln und stößt immer wieder gegen die Hafenmauer. Ich wollte ihm doch nur helfen.“\n\nFrau Knudsen schaut hinunter, aber das Wasser glitzert zu sehr. „Wir müssen herausfinden, wer da schwimmt. Am Steg steht mein blauer Eimer. Sein Boden ist aus Glas, damit kann man ins Wasser schauen wie durch ein Fenster.“",
 childOptions:[{symbol:'🔭',label:'Fernrohr'},{symbol:'☂️',label:'Regenschirm'},{symbol:'🪣',label:'Blauer Eimer',visual:'bucket'}],childCorrect:[2],
 wrong:'Damit können wir nicht bis auf den Meeresgrund sehen.',
 success:"„Und Ole?“, fragt Kasimir besorgt. Frau Knudsen streicht ihm sanft über die Schere. „Ole kennt das Meer. Er wartet an einem ruhigen Platz, wenn er das Licht nicht sehen kann. Aber lange soll er nicht warten müssen. Bleib du hier bei der Lampe, ich rufe dich gleich von unten.“\n\nDiesmal läuft Frau Knudsen die hundert Stufen hinunter, ohne ein einziges Mal „Puh!“ zu sagen. Am Steg taucht sie den Eimer ein Stück ins Wasser, und wir schauen gemeinsam hindurch. Das Glitzern verschwindet, und plötzlich können wir bis auf den Meeresgrund sehen."
 },
 {
 name:'Unter dem Steg',emblem:'🐋',place:'Unter Wasser beim kleinen Wal',
 hintIcons:'🐋 ⚪',hint:'Ein kleines blaues Walkind mit einem hellen Ring ums Auge',
 intro:"Zuerst sehen wir grünes Seegras und einen alten Schuh. Dann kommt etwas viel Größeres angeschwommen und schaut durch das Glas zu uns hinauf. Ein großes, freundliches Auge, das ganz besonders aussieht! Was siehst du rund um das Auge?",
 childPrompt:'Was ist rund um das Auge?',adultPrompt:'Wie sieht die Zeichnung am Auge aus?',
 adultOptions:[{symbol:'⚪',label:'Heller Ring',visual:'eye-ring'},{symbol:'⚫',label:'Punkte',visual:'eye-dots'},{symbol:'〰️',label:'Streifen',visual:'eye-stripes'}],adultCorrect:0,
 storyHint:"„Ein kleiner Wal!“, flüstert Frau Knudsen. „Was machst du denn hier so ganz allein?“ Der kleine Wal ruft leise und mit heller Stimme: „Mmmh?“ Er wartet ein wenig, doch niemand antwortet. Immer wenn ein runder, heller Lichtfleck vorbeizieht, schwimmt er ihm hinterher. Aber weil die Lampe sich dreht, schwimmt er einmal, zweimal, dreimal im Kreis.\n\n„So findet er nie hinaus!“, sagt Frau Knudsen. Sie ruft zum Turm hinauf: „Kasimir, dreh die Lampe zum offenen Meer! Neben der Kurbel liegt der kleine Holzkeil, das Stück Holz mit drei Ecken. Wenn du es unter das Rad klemmst, bleibt die Lampe stehen.“",
 childOptions:[{symbol:'🔨',label:'Hammer'},{symbol:'🪵',label:'Holzkeil',visual:'wedge'},{symbol:'🥄',label:'Löffel'}],childCorrect:[1],
 wrong:'Suche das kleine dreieckige Stück Holz.',
 success:"Kasimir wartet, bis der Lichtstrahl zur Öffnung zwischen den beiden Hafenmauern zeigt. Dann schiebt er den Holzkeil unter das Rad. Es knirscht und ruckelt, und endlich bleibt das Licht stehen. Nun liegt es wie eine helle Straße unter den Wellen, hinaus in Richtung Meer. Der kleine Wal schwimmt sofort los. „Lass den Keil stecken, bis du dreimal das Pfannkuchen-Klopfen hörst!“, ruft Frau Knudsen hinauf.\n\n„Wir begleiten ihn“, sagt Frau Knudsen. „Draußen ist auch Ole.“ Sie zieht ihre Schwimmweste an und holt das Ruderboot. Sie nimmt die zugedeckten Pfannkuchen mit und steckt den Pfannenwender in ihre Tasche."
 },
 {
 name:'Der Schal im Hafen',emblem:'🌊',place:'Zwischen den beiden Hafenmauern',
 hintIcons:'🐙 🧶',hint:'Eine Krake, die einen langen Schal strickt',
 intro:"Platsch macht das Ruder. Pfff macht der kleine Wal und pustet einen winzigen Springbrunnen in die Luft. Doch zwischen den Hafenmauern ist plötzlich Schluss mit der hellen Straße. Etwas Dickes und Weiches hängt quer über dem Wasser und hält das Licht auf. Dahinter ist es dunkel, und der kleine Wal traut sich nicht weiter. Auch unser Boot kommt nicht daran vorbei. Daneben sitzt jemand mit acht fleißigen Armen. Was macht die Krake da?",
 childPrompt:'Was tut die Krake?',adultPrompt:'Was macht die Krake?',
 adultOptions:[{symbol:'🎨',label:'Sie malt'},{symbol:'🧺',label:'Sie wäscht'},{symbol:'🧶',label:'Sie strickt'}],adultCorrect:2,
 storyHint:"„Ottilie, warum strickst du dem ganzen Hafen einen Schal?“, fragt Frau Knudsen.\n\n„Weil es zieht! Weißt du, wie das ist mit acht kalten Armen?“ Ottilie legt ihre Stricknadeln zur Seite und entdeckt den kleinen Wal. „Ach, du bist ja vorhin hier hereingeschwommen, als ich gerade mit Stricken anfing! Jetzt ist dir mein Schal im Weg!“\n\nSie lächelt und zeigt auf ihren Schal. „Keine Sorge, er geht auf wie eine Jacke. Zuerst muss der rote Knopf auf und dann die gelbe Schleife. So können wir ihn zur Seite ziehen.“",
 childOptions:[{symbol:'🔵',label:'Blauer Bommel',visual:'pom'},{symbol:'🎀',label:'Gelbe Schleife',visual:'bow'},{symbol:'🟢',label:'Grüne Quaste',visual:'tassel'},{symbol:'🔴',label:'Roter Knopf',visual:'button'}],childCorrect:[3,1],
 wrong:'Noch nicht ganz! Was kommt als Nächstes?',
 success:"Der Knopf springt auf, die Schleife löst sich, und Ottilie zieht den Schal zur Seite. Da ist sie wieder, die goldene Straße! Als wir zwischen den Hafenmauern hindurchgleiten, hören wir von weit draußen einen langen, tiefen Ruf: „Mmmmh.“\n\nDer kleine Wal hält inne. „Mmmh?“, antwortet er. Und dann schwimmt er auf seiner goldenen Lichtstraße schneller als zuvor. Ottilie schaut ihm nach und wickelt sich den Schal um alle acht Arme. „Jetzt will ich aber wissen, wer da brummt!“ Sie schwimmt mit hinaus aufs Meer."
 },
 {
 name:'Die schaukelnde Boje',emblem:'🛟',place:'Die rote Boje im Abendmeer',
 hintIcons:'🐦 🟢',hint:'Eine Möwe mit grünen Gummistiefeln',
 intro:"Draußen schaukelt das Boot auf den Wellen. Nur Kasimirs Licht zeigt uns noch den Weg. Von irgendwoher hören wir jemanden singen, laut und furchtbar falsch. „Das muss Ole sein!“, lacht Frau Knudsen. „Aber wo ist er?“\n\nAuf einer roten Boje, einer großen schwimmenden Kugel, sitzt Herr Petersen. Er ist die älteste Möwe im Hafen, hält sich für sehr wichtig und trägt etwas Besonderes an den Füßen. Kannst du erkennen, was er trägt?",
 childPrompt:'Was trägt die Möwe an den Füßen?',adultPrompt:'Wie sehen die Füße der Möwe aus?',
 adultOptions:[{symbol:'🧦',label:'Ringelsocken'},{symbol:'🩴',label:'Badeschuhe'},{symbol:'🥾',label:'Grüne Gummistiefel',visual:'boots'}],adultCorrect:2,
 storyHint:"„Ihr Bruder singt dort drüben“, sagt Herr Petersen. „Schon den ganzen Abend. Leider!“ Aus der Ferne ruft es wieder tief: „Mmmmh.“ – „Mein Bauch!“, behauptet die Möwe und schaut auf die Pfannkuchen.\n\nFrau Knudsen überlegt. „Ole braucht Licht über dem Wasser. Aber der kleine Wal braucht es unter den Wellen. Wenn Kasimir die Lampe zu Ole dreht, wird es für den Kleinen wieder dunkel.“\n\nDa schaukelt das Boot, und auf Herrn Petersens grünem Stiefel tanzt plötzlich ein heller Fleck. Frau Knudsen entdeckt, woher er kommt: Ein bisschen Licht fällt auf den silbernen Topfdeckel und hüpft von dort weiter, genau wie ein Ball! „Der glänzende Topfdeckel ist wie ein Spiegel. Damit können wir Ole suchen, ohne dem kleinen Wal sein Licht wegzunehmen!“",
 childOptions:[{symbol:'🛶',label:'Ruder',visual:'oar'},{symbol:'🥞',label:'Pfannkuchen'},{symbol:'🥘',label:'Silberner Topfdeckel',visual:'lid'},{symbol:'🧢',label:'Mütze'}],childCorrect:[2],
 wrong:'Womit hat Frau Knudsen das Licht weiterhüpfen lassen?',
 success:"Frau Knudsen nimmt den Deckel in beide Hände und kippt ihn ein kleines bisschen. Hui! Der helle Fleck hüpft von Herrn Petersens Stiefel aufs Wasser und tanzt über die Wellen hinaus in die Dunkelheit. Das große Licht bleibt beim kleinen Wal, und wir haben nun ein kleines Licht zum Suchen.\n\nHerr Petersen hüpft zu uns ins Boot. Auf dem Teller fehlt plötzlich ein Pfannkuchen, doch die Möwe schaut in aller Ruhe in die andere Richtung. Da leuchtet etwas Gelbes auf."
 },
 {
 name:'Die seltsame Insel',emblem:'⛵',place:'Ein Segelboot neben einer geheimnisvollen Insel',
 hintIcons:'⛵ ❤️',hint:'Gelbes Segel mit einem roten Herzen',
 intro:"Der Lichtfleck hüpft über eine Welle, dann über die nächste, bis plötzlich ein gelbes Segel leuchtet. Frau Knudsen beugt sich vor. „Oles Segel hatte einmal ein Loch. Ich habe ihm einen roten Flicken daraufgenäht, damit er immer an zu Hause denkt.“ Kannst du erkennen, welche Form dieser Flicken hat?",
 childPrompt:'Welche Form hat der rote Flicken?',adultPrompt:'Was ist auf das Segel genäht?',
 adultOptions:[{symbol:'❤️',label:'Herz'},{symbol:'🐟',label:'Fisch'},{symbol:'⭐',label:'Stern'}],adultCorrect:0,
 storyHint:"„Ein Herz! Das ist Ole!“, ruft Frau Knudsen. „Geht es dir gut?“\n\n„Mir schon“, antwortet Ole. „Als das Licht verschwunden ist, habe ich neben dieser kleinen Insel gewartet. Aber mit der stimmt etwas nicht! Sie ist ganz glatt und warm und geht auf und ab, als würde sie atmen. Und alle paar Minuten macht sie PFFF und pustet mir einen riesigen Springbrunnen auf den Hut!“\n\n„Pfff!“ macht der kleine Wal neben dem Ruderboot, und ein winziger Springbrunnen steigt auf. Frau Knudsen schaut den kleinen Wal an und dann die sonderbare Insel. „Ole, das ist keine Insel. Das ist ein großer Wal!“",
 childOptions:[{symbol:'🐢',label:'Schildkröte'},{symbol:'🐙',label:'Krake'},{symbol:'⭐',label:'Seestern'},{symbol:'🐋',label:'Wal'}],childCorrect:[3],
 wrong:'Welches große Tier pustet wie unser kleiner Wal?',
 success:"„PFFF!“ macht es, und Oles Hut ist wieder nass. Er nimmt ihn ab und verbeugt sich. „Guten Abend. Entschuldigung, dass ich so dicht neben Ihnen geparkt habe.“\n\nDer große Wal bleibt ganz ruhig neben Ole, damit dessen Boot nicht zu sehr schaukelt. Er ruft so tief, dass sogar die Pfannkuchen auf dem Teller zittern. „Mmmh!“, antwortet der Kleine. Er dreht sich nach links, dann nach rechts. Woher kommt nur das Brummen? Im dunklen Wasser kann er den großen Wal nicht sehen. Da entdeckt er wieder das runde Licht vom Leuchtturm und schwimmt darauf zu – in die falsche Richtung!"
 },
 {
 name:'Das große Auge',emblem:'🌊',place:'Ein großes, vertrautes Auge',
 hintIcons:'🐋 ⚪',hint:'Ein heller Ring, genau wie beim kleinen Wal',
 intro:"Keiner rudert mehr. Keiner singt mehr. Der große Wal hebt seinen Kopf aus dem Wasser, und ganz nah beim Boot öffnet sich ein Auge, so groß wie ein Suppenteller. Es blickt sanft zu uns herüber, als würde es jemanden suchen. Irgendetwas daran kommt Frau Knudsen bekannt vor. Sie denkt an das kleine Tier unter dem Steg. Was siehst du rund um dieses große Auge?",
 childPrompt:'Welche Zeichnung erkennst du am Auge?',adultPrompt:'Was beschreibt dein Mitspieler?',
 adultOptions:[{symbol:'⚫',label:'Punkte',visual:'eye-dots'},{symbol:'⚪',label:'Heller Ring',visual:'eye-ring'},{symbol:'〰️',label:'Streifen',visual:'eye-stripes'}],adultCorrect:1,
 storyHint:"„Genau so einen hellen Ring hat auch unser kleiner Wal!“, flüstert Frau Knudsen. Sie schaut das große Auge an, dann das runde Licht vom Leuchtturm. Und auf einmal versteht sie, warum der Kleine immer hinter der Lampe hergeschwommen ist.\n\n„Ach, du kleiner Wal! Das Licht war rund und hell, genau wie der Ring um Mamas Auge. Du hast gedacht, das wäre deine Mama! Jetzt haben wir sie endlich gefunden!“\n\nFrau Knudsen hebt den silbernen Deckel. „Zuerst lassen wir das Licht vor dem kleinen Wal tanzen, damit er sich umdreht. Dann führen wir es langsam zum großen Wal, bis er seine Mama sehen kann.“",
 childOptions:[{symbol:'🐦',label:'Möwe'},{symbol:'🐋',label:'Großer Wal',visual:'whale-big'},{symbol:'⛵',label:'Segelboot'},{symbol:'🐋',label:'Kleiner Wal',visual:'whale-small'}],childCorrect:[3,1],
 wrong:'Welcher Wal kommt jetzt an die Reihe?',
 success:"Der kleine Wal folgt dem Lichtfleck, bis vor ihm der helle Ring um ein großes Auge aus der Dunkelheit auftaucht. „Mmmh?“, fragt er leise.\n\nUnd diesmal blinzelt mitten im hellen Ring ein Auge. „Mmmmh“, antwortet seine Mama.\n\nDa schwimmt der Kleine so schnell zu ihr, dass eine große Welle über Oles Boot schwappt. Er schmiegt sich an ihre Seite, und sie schubst ihn ganz sacht mit der Flosse an. Sogar Herr Petersen hat für einen Moment die Pfannkuchen vergessen. Ole dreht seinen Hut um und gießt ihn aus. Dabei lacht er und muss sich ein bisschen die Augen wischen. „Alles nur Meerwasser“, sagt er."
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
 'Welches Stück Holz hat drei Ecken?',
 'Was öffnen wir zuerst, und was danach?',
 'Was glänzt so hell und hält die Pfannkuchen warm?',
 'Welches große Tier pustet einen Springbrunnen in die Luft?',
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
    <div class="eyebrow">Abenteuer 02 · Testversion 0.3.1</div>
    <h1>Das Licht unter den Wellen</h1>
    <p class="lead">Der alte Leuchtturm leuchtet plötzlich unter die Wellen. Erkundet gemeinsam den geheimnisvollen Hafen und entdeckt, wem das Licht den Weg zeigt.</p>
    <div class="chips"><span>2 Spieler</span><span>4–7 Jahre + Erwachsene</span><span>ca. 20–30 Min.</span></div>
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
