'use strict';
// Original cooperative adventure – no accounts, tracking or live sync.
const PROLOG = "Knolle ist ein kleines Dinomädchen mit einem langen Hals, vier runden Füßen und immer großem Hunger. Nachts schläft sie in einer weichen Mulde, ganz dicht neben ihrer Mama. Neben ihrem Schlafplatz wächst ein Minzbusch, an dem sich Mama so gern reibt. Deshalb ist Minze für Knolle der schönste Geruch der Welt.\n\nJeden Morgen geht Mama zu den hohen Bäumen, um Blätter zu fressen. Solange sie unterwegs ist, passt Frau Moos auf Knolle auf. Frau Moos ist eine alte Schildkröte, auf deren Panzer sogar ein bisschen Moos wächst. Sie kennt das ganze Tal. Nur besonders schnell ist sie nicht.\n\nHeute steht die Sonne schon über den Farnen, aber Mama ist noch immer nicht zurück. „Bestimmt hat sie heute etwas mehr zu tun“, sagt Frau Moos und rückt ein Stück näher an Knolle heran.";
const END_STORY = "Mama kuschelt sich mit ihrem langen Hals an Knolle, und Frau Moos bekommt gleich eine Umarmung mit ab.\n\n„Als du nicht da warst, bin ich deinen kleinen Fußspuren gefolgt“, sagt Mama. „Und ich deine großen!“, ruft Knolle. Sie erzählt vom Felsspalt, den hohen Bäumen und dem langen Weg über die Wiese.\n\n„Ich habe Frau Moos getragen“, sagt Knolle stolz. „Und ich habe sie begleitet“, sagt Frau Moos. Mama lächelt. „Wie gut, dass ihr zusammengeblieben seid.“\n\nEndlich gibt es Frühstück, obwohl es längst später geworden ist. Knolle findet, die Blätter haben noch nie so gut geschmeckt. Mama zeigt auf den flachen Felsen. „Wenn unsere Mulde wieder nass ist, warten wir hier aufeinander. Abgemacht?“ Knolle nickt.\n\nAm Abend schlafen die beiden auf dem trockenen Felsen. Vorher reiben sie sich gemeinsam am Minzbusch. Frau Moos hat es sich neben ihnen gemütlich gemacht.\n\nEs riecht ganz herrlich nach Zuhause.";
const STATIONS = [
  {
    "name": "Die nasse Schlafmulde",
    "emblem": "💧",
    "place": "Knolles Schlafplatz",
    "hintIcons": "💧",
    "hint": "In der Mulde hat sich Regenwasser gesammelt.",
    "intro": "In der Nacht hat es so heftig geregnet, dass der Bach über sein Ufer getreten ist. Knolle möchte sich noch ein bisschen hinlegen, bis Mama kommt. Doch kaum hat sie einen Fuß in die Schlafmulde gesetzt, hüpft sie auch schon wieder heraus.\n\n„Igitt, was ist denn über Nacht in meiner Mulde gelandet?“",
    "childPrompt": "Was ist in Knolles Schlafmulde?",
    "adultPrompt": "Was ist in Knolles Schlafmulde?",
    "adultOptions": [
      {
        "symbol": "❄️",
        "label": "Schnee"
      },
      {
        "symbol": "💧",
        "label": "Wasser"
      },
      {
        "symbol": "🌼",
        "label": "Blumen"
      }
    ],
    "adultCorrect": 1,
    "storyHint": "„Lauter Wasser!“, ruft Knolle. „Jetzt habe ich eine Badewanne statt eines Bettes.“\n\nFrau Moos schüttelt den Kopf und lächelt. „Wir können deiner Mama auf ihrem gewohnten Weg zu den Bäumen entgegengehen. Ich kenne ihn gut und bleibe bei dir.“\n\nAuf der feuchten Erde sind allerlei Fußabdrücke zu sehen. Ein kleiner Vogel ist vorbeigetrippelt, und ein anderer Dino kam zum Bach. „Die Füße meiner Mama sind riesengroß und rund“, erklärt Knolle. „Meine eigenen Füße sind noch ganz klein dagegen. Ich weiß genau, welche Spur ihr gehört!“",
    "childOptions": [
      {
        "symbol": "",
        "label": "Kleine Vogelspur",
        "visual": "bird-track"
      },
      {
        "symbol": "",
        "label": "Mittlere Spur mit Zehen",
        "visual": "medium-track"
      },
      {
        "symbol": "",
        "label": "Riesiger runder Fußabdruck",
        "visual": "big-track"
      }
    ],
    "childCorrect": [
      2
    ],
    "wrong": "Welche Spur passt zu Mamas großen, runden Füßen?",
    "success": "Knolle stellt ihren kleinen Fuß in den großen runden Abdruck. Ihr Fuß ist winzig darin! Das muss Mamas Spur sein.\n\nFrau Moos macht einen Schritt. Dann noch einen. Knolle wartet geduldig, bis sie endlich fragt: „Möchtest du nicht lieber auf meinem Rücken mitreiten?“\n\n„Ich dachte schon, du fragst nie“, sagt Frau Moos. Von oben hat sie eine herrliche Aussicht. So gehen die beiden gemeinsam los, auf vier Dinofüßen."
  },
  {
    "name": "Zwischen den Felsen",
    "emblem": "🪨",
    "place": "Zwei große Felsen",
    "hintIcons": "🪨",
    "hint": "Zwischen den beiden Felsen ist ein schmaler Durchgang.",
    "intro": "Mamas Fußspuren führen bis zu zwei großen Felsen. Einer hat oben eine kleine Kerbe, der andere ist ganz rund. Frau Moos kennt diese Stelle, aber Knolle war noch nie hier.\n\n„Sonst warte ich immer zu Hause auf Mama“, flüstert Knolle und schaut zwischen die Felsen. „Wie kommt sie bloß auf die andere Seite?“",
    "childPrompt": "Was siehst du zwischen den Felsen?",
    "adultPrompt": "Was siehst du zwischen den Felsen?",
    "adultOptions": [
      {
        "symbol": "",
        "label": "Schmaler Durchgang",
        "visual": "gap"
      },
      {
        "symbol": "🌉",
        "label": "Brücke"
      },
      {
        "symbol": "🌊",
        "label": "Wasserfall"
      }
    ],
    "adultCorrect": 0,
    "storyHint": "„Durch den schmalen Spalt“, erklärt Frau Moos. „Deine Mama kann da gerade so hindurchlaufen.“\n\nAuf der anderen Seite liegen nur Steine. Hier können sie keine Fußabdrücke mehr sehen. Dafür entdecken sie drei Wege: Auf einem liegen gelbe Blüten, auf dem zweiten kleine grüne Blätter, auf dem dritten rote Beeren.\n\nKnolle schnuppert in alle Richtungen. Plötzlich leuchten ihre Augen. „Die kleinen grünen Blätter riechen nach Minze! Mama hatte heute Morgen ein paar am Hals kleben. Die muss sie verloren haben!“",
    "childOptions": [
      {
        "symbol": "🌼",
        "label": "Gelbe Blüten"
      },
      {
        "symbol": "🌿",
        "label": "Grüne Blätter"
      },
      {
        "symbol": "🍒",
        "label": "Rote Beeren"
      }
    ],
    "childCorrect": [
      1
    ],
    "wrong": "Hör noch einmal hin: Was riecht nach Minze?",
    "success": "Die beiden folgen den kleinen grünen Blättern über die Steine. Frau Moos streichelt Knolles Rücken.\n\n„Ohne deine gute Nase wäre ich glatt an Mamas Spur vorbeigelaufen.“\n\n„Und ohne dich“, sagt Knolle, „säße ich noch in meiner Badewanne.“\n\nHinter den Steinen wachsen die Bäume höher und höher. Hier hat Mama bestimmt gefrühstückt."
  },
  {
    "name": "Die hohen Bäume",
    "emblem": "🌳",
    "place": "Mamas Frühstücksplatz",
    "hintIcons": "🌳",
    "hint": "Ein hoher Baum ist ganz oben kahl.",
    "intro": "Knolle reckt den Hals, bis sie fast den Himmel sieht. Die Bäume tragen ein dichtes grünes Blätterdach. Doch an einem Baum sieht es ganz anders aus als an den anderen.\n\n„Schau mal, Frau Moos! Was ist mit diesem Baum passiert?“",
    "childPrompt": "Wie sieht einer der hohen Bäume aus?",
    "adultPrompt": "Wie sieht einer der hohen Bäume aus?",
    "adultOptions": [
      {
        "symbol": "🪵",
        "label": "Baumstamm am Boden"
      },
      {
        "symbol": "🌸",
        "label": "Baum mit Blüten"
      },
      {
        "symbol": "",
        "label": "Oben kahler Baum",
        "visual": "bare-tree"
      }
    ],
    "adultCorrect": 2,
    "storyHint": "„Die Blätter dort oben sind abgefressen“, sagt Frau Moos. „Hier hat jemand mit einem besonders langen Hals gefrühstückt.“\n\nKnolle entdeckt eine Stelle, an der ein langer, belaubter Zweig abgebrochen ist. „Das sind meine Lieblingsblätter! Die wachsen so hoch, dass ich nicht einmal drankomme.“\n\n„Vielleicht bringt deine Mama dir den langen Ast zum Frühstück mit“, überlegt Frau Moos. „Wenn sie ihn im Maul trägt, schleift seine Spitze über die Erde. Dann finden wir neben ihren großen Fußabdrücken eine lange Linie.“",
    "childOptions": [
      {
        "symbol": "",
        "label": "Große Spuren mit langer Linie",
        "visual": "drag-tracks"
      },
      {
        "symbol": "",
        "label": "Große Spuren ohne Linie",
        "visual": "big-tracks"
      },
      {
        "symbol": "",
        "label": "Kleine Fußspuren",
        "visual": "little-tracks"
      }
    ],
    "childCorrect": [
      0
    ],
    "wrong": "Welche Spur hat zusätzlich eine lange Linie?",
    "success": "Und tatsächlich! Auf dem weichen Boden verläuft eine lange Linie neben den großen runden Füßen.\n\n„Mama hat an mich gedacht!“, ruft Knolle und hüpft so fröhlich, dass sich Frau Moos auf ihrem Rücken gut festhalten muss.\n\nDie Spur führt wieder in die Richtung, aus der sie gekommen sind. Knolle kann es kaum erwarten, Mama zu treffen."
  },
  {
    "name": "Die Felsen von hinten",
    "emblem": "🍃",
    "place": "Wieder am Felsspalt",
    "hintIcons": "🍃",
    "hint": "An beiden Seiten des Spalts hängen grüne Blätter.",
    "intro": "Die Spur führt zu den beiden Felsen zurück, diesmal von der anderen Seite. Knolle erkennt den runden Felsen und die Kerbe oben am anderen sofort wieder.\n\n„Da sind wir doch vorhin durchgelaufen!“\n\nDer Boden vor dem Spalt ist ganz zertrampelt. An den beiden Steinwänden ist etwas hängen geblieben. Was ist es?",
    "childPrompt": "Was hängt am Felsspalt?",
    "adultPrompt": "Was hängt am Felsspalt?",
    "adultOptions": [
      {
        "symbol": "🪶",
        "label": "Federn"
      },
      {
        "symbol": "🌿",
        "label": "Grüne Blätter"
      },
      {
        "symbol": "🕸️",
        "label": "Spinnweben"
      }
    ],
    "adultCorrect": 1,
    "storyHint": "„Blätter von meinem Ast!“, ruft Knolle.\n\nFrau Moos nickt. „Jetzt verstehe ich, warum sie so lange braucht. Deine Mama passt allein durch den Spalt, aber mit dem langen Ast quer im Maul ist sie viel zu breit. Sie musste außen herum.“\n\nNeben ihnen liegt ein steiler Berg. Auf der anderen Seite wächst ein dichter Wald. Doch der Ast würde dort zwischen den Bäumen hängen bleiben. „Über die weite Wiese hat Mama genug Platz“, sagt Frau Moos. „Dort gehen wir entlang.“",
    "childOptions": [
      {
        "symbol": "",
        "label": "Steiler Berg",
        "visual": "mountain"
      },
      {
        "symbol": "",
        "label": "Dichter Wald",
        "visual": "forest"
      },
      {
        "symbol": "",
        "label": "Weite Wiese",
        "visual": "meadow"
      }
    ],
    "childCorrect": [
      2
    ],
    "wrong": "Wo ist genug Platz für den langen Ast?",
    "success": "Am Rand der Wiese finden sie tatsächlich einen breiten Streifen im plattgedrückten Grün, daneben die lange Linie. Die beiden folgen der Spur über die Wiese.\n\n„Das ist aber ein großer Umweg“, sagt Knolle nach einer Weile.\n\n„Mama wollte dir eben deine Lieblingsblätter mitbringen“, antwortet Frau Moos. „Dafür ist sie heute einen ganz anderen Weg gegangen.“"
  },
  {
    "name": "Wieder zu Hause",
    "emblem": "🌿",
    "place": "Die Schlafmulde am Bach",
    "hintIcons": "🌿",
    "hint": "Ein langer grüner Ast liegt neben der Mulde.",
    "intro": "Am Ende der Wiese wachsen hohe Farne. Knolle schiebt sie mit dem Kopf beiseite und bleibt verblüfft stehen. Da ist ihr Bach! Da ist ihre nasse Schlafmulde! Sie sind wieder zu Hause.\n\nAber neben der Mulde liegt etwas, das am Morgen noch nicht da war. Was hat sich verändert?",
    "childPrompt": "Was liegt jetzt neben der Schlafmulde?",
    "adultPrompt": "Was liegt jetzt neben der Schlafmulde?",
    "adultOptions": [
      {
        "symbol": "",
        "label": "Langer grüner Ast",
        "visual": "branch"
      },
      {
        "symbol": "🪨",
        "label": "Runder Stein"
      },
      {
        "symbol": "🥚",
        "label": "Großes Ei"
      }
    ],
    "adultCorrect": 0,
    "storyHint": "„Mein Frühstück!“, jubelt Knolle. Der lange Ast liegt direkt vor ihr. „Dann war Mama schon hier!“\n\nFrau Moos schaut genauer hin. „Erinnerst du dich an deine kleinen Fußspuren von heute früh? Hier, wo wir losgegangen sind, sind jetzt neue große Spuren direkt daneben.“\n\nKnolle blickt auf die Erde. „Die kleinen Spuren sind von mir, und die großen sind von Mama! Beide führen zum Felsspalt.“\n\n„Das bedeutet, dass Mama jetzt nach euch sucht“, sagt Frau Moos. „Sie ist deinen kleinen Fußspuren nachgegangen.“",
    "childOptions": [
      {
        "symbol": "",
        "label": "Nur große Fußspuren",
        "visual": "big-tracks"
      },
      {
        "symbol": "",
        "label": "Kleine und große Spuren nebeneinander",
        "visual": "paired-tracks"
      },
      {
        "symbol": "",
        "label": "Nur kleine Fußspuren",
        "visual": "little-tracks"
      }
    ],
    "childCorrect": [
      1
    ],
    "wrong": "Welche Spuren liegen direkt nebeneinander?",
    "success": "„Dann schnell hinterher!“, ruft Knolle.\n\n„Warte mal“, sagt Frau Moos sanft. „Du bist Mamas Spur nachgelaufen. Nun läuft Mama deiner Spur nach. Wenn wir wieder loslaufen, suchen wir einander vielleicht den ganzen Tag.“\n\nKnolle überlegt. „Dann bleiben wir hier, bis Mama auch zurückkommt.“\n\n„Genau“, sagt Frau Moos. „Und wir suchen uns einen guten Platz, an dem sie uns gleich sehen kann.“"
  },
  {
    "name": "Ein Platz zum Warten",
    "emblem": "☀️",
    "place": "Am sonnigen Felsen",
    "hintIcons": "☀️",
    "hint": "Ein großer flacher Felsen liegt in der Sonne.",
    "intro": "Knolle kann sich nicht in die nasse Mulde setzen, und hinter den hohen Farnen sieht man sie kaum. Zum Glück fällt ein warmer Sonnenstrahl auf einen trockenen Platz direkt neben der Mulde.\n\n„Schau dort hinüber“, sagt Frau Moos. „Das ist ein prima Platz zum Warten!“ Was hat sie entdeckt?",
    "childPrompt": "Welcher Platz liegt trocken und sonnig am Bach?",
    "adultPrompt": "Welcher Platz liegt trocken und sonnig am Bach?",
    "adultOptions": [
      {
        "symbol": "",
        "label": "Dichter Wald",
        "visual": "forest"
      },
      {
        "symbol": "",
        "label": "Steiler Berg",
        "visual": "mountain"
      },
      {
        "symbol": "",
        "label": "Großer flacher Felsen",
        "visual": "flat-rock"
      }
    ],
    "adultCorrect": 2,
    "storyHint": "Knolle klettert auf den breiten, flachen Felsen, und Frau Moos rutscht von ihrem Rücken herunter. Sie machen es sich nebeneinander gemütlich.\n\n„Mama schaut bestimmt auf meine Fußspuren“, überlegt Knolle. „Wenn etwas über den Farnen wackelt, schaut sie vielleicht nach oben.“\n\nDer lange Ast mit ihren Lieblingsblättern liegt gleich neben dem Felsen. Knolle nimmt die dünne, belaubte Spitze vorsichtig ins Maul. Das andere Ende bleibt am Boden. „Den kann ich so hoch halten, dass die Blätter über den Farnen zu sehen sind!“",
    "childOptions": [
      {
        "symbol": "",
        "label": "Langer grüner Ast",
        "visual": "branch"
      },
      {
        "symbol": "",
        "label": "Kleine Blume",
        "visual": "flower"
      },
      {
        "symbol": "",
        "label": "Frau Moos",
        "visual": "turtle"
      }
    ],
    "childCorrect": [
      0
    ],
    "wrong": "Womit möchte Knolle oben über den Farnen winken?",
    "success": "Knolle reckt ihren langen Hals und hebt die Spitze des Astes so hoch sie kann. Die Blätter rascheln im Wind.\n\nEine Weile hören sie nur den Bach. Dann schnuppert Knolle. „Minze“, flüstert sie.\n\nAuf der Wiese bewegen sich die Farne. Mama kommt! Sie schaut auf die kleinen Fußspuren am Boden, bis es über ihr raschelt. Da hebt sie den Kopf, entdeckt den grünen Ast und darunter ihr kleines Dinomädchen.\n\n„Da bist du ja!“, rufen beide gleichzeitig."
  }
];
const ADULT_HELP = [
  "Schaut auf den Boden der Schlafmulde.",
  "Schau auf die Stelle zwischen den Steinen.",
  "Vergleicht die Baumkronen.",
  "Schaut an die inneren Ränder der beiden Felsen.",
  "Vergleicht den Schlafplatz mit dem Bild vom Morgen.",
  "Welcher Platz ist höher als die nasse Mulde und schön trocken?"
];
const LISTEN_HELP = [
  "Wie sind Mamas Füße geformt, und wie groß sind sie?",
  "Welche Blätter erkennt Knolle am Minzgeruch?",
  "Was hinterlässt die Spitze des Astes neben Mamas großen Spuren?",
  "Wo ist viel Platz, ohne dass der Ast zwischen Bäumen hängen bleibt?",
  "Welche zwei Größen von Fußspuren führen zum Felsspalt?",
  "Was kann Knolle so hoch halten, dass es über die Farne hinausragt?"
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
   <div class="home-art"><img alt="Knolle, ein kleiner orangefarbener Langhalsdino, mit Schildkröte Frau Moos" src="assets/dino-cover.webp"><div class="art-caption">Gemeinsam durch das Tal der Dinos.</div></div>
   <div class="home-content">
    <div class="eyebrow">Kollektion 1 · Abenteuer 04 · Testversion 0.1</div>
    <h1>Der kleine Dino sucht seine Mama</h1>
    <p class="lead">Knolle wartet auf ihre Mama. Folgt mit Frau Moos den Spuren im grünen Tal und findet gemeinsam heraus, wo Mama geblieben ist.</p>
    <div class="chips"><span>2 Spieler</span><span>4–6 Jahre + Erwachsene</span><span>ca. 15–25 Min.</span></div>
    <p><strong>Wer spielt auf diesem Gerät?</strong></p>
    <div class="role-buttons">
      <a class="role-option" href="${e(url('kind',0))}" data-role="kind"><span class="role-icon">🧭</span><span><strong>Ich bin das Kind</strong><small>Entdecke die Dino-Spuren und hilf Knolle.</small></span><span class="role-arrow" aria-hidden="true">›</span></a>
      <a class="role-option adult" href="${e(url('oma',0))}" data-role="oma"><span class="role-icon">📖</span><span><strong>Ich bin Oma, Opa oder Begleitung</strong><small>Lies die Geschichte aus dem Dino-Buch vor.</small></span><span class="role-arrow" aria-hidden="true">›</span></a>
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
   <div><img src="assets/dino-cover.webp" alt="Knolle und Frau Moos im grünen Dinotal"></div>
   <div class="intro-body">
    <span class="role-pill">${adult?'📖 Dino-Buch':'🧭 Dino-Entdecker'}</span>
    <h1>${adult?'Du hast das Dino-Buch!':'Du bist Dino-Entdecker!'}</h1>
    ${adult?`<div class="invite"><strong>Zuerst: Ruft euch an.</strong><p>Schick diesen Link an dein Enkelkind. Damit öffnet sich direkt die Kinderrolle. Ein Telefonanruf mit Lautsprecher reicht.</p><button class="secondary copy-link" data-copy="kind">Link fürs Kind kopieren</button></div>`:''}
    <div class="role-guide"><strong>${adult?'So spielt ihr zusammen':'So helft ihr Knolle'}</strong>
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
 if(opt.pattern){const line=opt.pattern.map(v=>`<span class="pattern-mark ${v==='star'?'star':'bar'}">${v==='star'?'★':'−'}</span>`).join('');return `<span class="dino-pattern" aria-hidden="true"><span>${line}</span><span>${line}</span></span>`;}
 if(opt.visual) return `<span class="dino-picto ${e(opt.visual)}${small?' mini':''}" aria-hidden="true"><span class="p-shape"></span><span class="p-detail"></span><span class="p-extra"></span></span>`;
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
 const art=adult?`<div class="scene-adult"><div class="book-page"><div class="book-symbol" aria-hidden="true">📖 ${s.emblem}</div><strong>Euer Dino-Buch</strong><small>Kapitel ${step} · Nur für dich</small></div></div>`:
 `<div class="scene-art scene-${step-1}" role="img" aria-label="${e(s.place + ". " + s.hint)}"></div>`;
 const choices=`<div class="options ${options.length===4?'four':!adult&&s.childCorrect.length>1?'sequence-options':''}">${options.map(renderOption).join('')}</div>`;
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
 return `<div class="role-status"><span class="role-pill">${adult?'📖 Dino-Buch':'🧭 Dino-Entdecker'}</span><div class="progress-dots" aria-label="Station ${step} von 6">${progress}<span>${step}/6</span></div></div>
 <section class="stage ${adult?'adult-stage':'child-stage'}">
 <aside class="story-panel">${art}<div class="story-caption"><span>${s.emblem}</span><span>${e(adult?'Dino-Buch · '+s.name:s.place)}</span></div></aside>
 <div class="game-panel">
 <div class="stage-head"><span class="station-emblem" aria-hidden="true">${s.emblem}</span><div><div class="eyebrow">Kapitel ${step} von 6</div><h1>${e(s.name)}</h1></div></div>
 ${body}
 <div class="feedback" role="status" aria-live="polite">${e(feedback)}</div>
 <div class="tools"><button class="secondary" id="prev">${step===1?'← Zum Anfang':'← Voriges Kapitel'}</button>${!solved?`<button class="secondary" id="help">💡 Hilfe</button>` :''}</div>
 <details class="chapter-recovery"><summary>Seid ihr in verschiedenen Kapiteln?</summary><p>Vergleicht die Kapitelnummern miteinander. Wählt nur dann hier das gleiche Kapitel. Es startet auf diesem Gerät von vorn.</p><div class="chapter-jump">${STATIONS.map((st,i)=>`<button class="secondary" data-jump="${i+1}" aria-label="Kapitel ${i+1}: ${e(st.name)}"${step===i+1?' aria-current="step"':''}>${i+1}</button>`).join('')}</div></details>
 </div></section>`;
}
function endView(){
 return `<section class="end"><img src="assets/dino-finale.webp" alt="Knolle kuschelt sich auf dem sonnigen Felsen an ihre Mama. Frau Moos sitzt neben ihnen."><div class="end-body"><div class="eyebrow">Alles ist wieder gut</div><h1>Knolle hat ihre Mama wieder!</h1><div class="end-story reading-card"><span class="reading-heading">${role==='oma'?'📖 Laut vorlesen · Ende':'📖 Die Geschichte endet'}</span><p class="reading-text">${e(END_STORY)}</p></div><div class="reader-controls end-greeting"><b>Euer Dino-Gruß</b><p>Wenn ihr Lust habt, macht euch ganz groß wie ein Langhalsdino und winkt euch zu. Vielleicht wird das euer eigener Dino-Gruß für den nächsten Anruf.</p></div><div class="end-btns"><button class="primary" id="again">Das Abenteuer noch mal!</button><button class="secondary" id="return">Zur Startseite</button><button class="secondary" id="last-chapter">← Zum letzten Kapitel</button></div><p class="lead" style="font-size:14px">Danke, dass ihr dieses Abenteuer testet!</p></div></section>`;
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
   feedback=solved?(adult?'Das Dino-Buch ist bereit.':'Wunderbar, das war richtig!'):'Genau! Jetzt kommt das nächste Bild.';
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
