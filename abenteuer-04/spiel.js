'use strict';
// Original cooperative adventure – no accounts, tracking or live sync.
const PROLOG = "In dem Haus mit der krummen Treppe wohnt auf jedem Stockwerk jemand anderes. Heute Abend feiern alle zusammen im Hof. Bruno Bär hat dafür einen großen Blaubeerkuchen gebacken, mit himmelblauem Zuckerguss, und ihn gestern Abend unter seine Glasglocke gestellt.\n\nAls Bruno am Nachmittag den Kuchen für das Fest holen will, brüllt er so laut, dass sogar oben unterm Dach die Teetassen klirren. „Mein Kuchen ist weg!“\n\nZum Glück wohnt im zweiten Stock ein Detektiv. Nepomuk ist ein Siebenschläfer, ein kleines Tier mit weichem graubraunem Fell und einem buschigen Schwanz. Als Bruno gerufen hat, ist Nepomuk eilig aus dem Bett gesprungen. Jetzt ist sein Nacken steif, und sein Detektivhut sitzt ein bisschen schief.\n\n„Wir finden den Kuchen noch vor dem Fest!“, verspricht er. Neben ihm steht die sechsjährige Maus Tilli, seine beste Assistentin. Sie hat eine Lupe dabei, weil Nepomuk seine immer verlegt. Und sie sieht Dinge, die Nepomuk manchmal übersieht.";
const END_STORY = "Im Hof leuchten schon die Lampions. Bruno staunt, als er seinen ganzen Blaubeerkuchen wieder vor sich sieht.\n\n„Wer hat ihn denn nun genommen?“, fragt er.\n\nNepomuk räuspert sich. „Ich. Im Schlaf. Es tut mir leid, Bruno.“\n\nBruno schaut erst auf Nepomuk und dann auf Ilse. Schließlich lächelt er. „Zum Glück ist der Kuchen wieder da. Und unsere neue Nachbarin ist auch da! Herzlich willkommen. Setzen Sie sich doch zu uns.“\n\nTilli rückt einen Stuhl heran. Paul holt sein großes Bild und malt der Igelfrau darauf eine Tasse in die Pfote. Jetzt weiß er schon etwas über sie. Und endlich feiern alle Nachbarn zusammen.\n\n„Na, Herr Detektiv, wie hast du den Fall gelöst?“, möchte Bruno wissen.\n\nNepomuk grinst. „Mit meiner allerbesten Assistentin.“ Tilli strahlt.\n\nAm nächsten Nachmittag ertönt aus der Küche wieder Brunos Stimme: „Wo ist meine Marmelade?“\n\nNepomuk kommt mit Tilli angerannt, blickt einmal über den Tisch und zeigt direkt neben Brunos Ellenbogen.\n\n„Fall gelöst“, sagt Nepomuk. „Ganz ohne Lupe!“\n\nAm Abend steigt Nepomuk noch einmal die kleine Holztreppe zur Dachwohnung hinauf und klopft an Ilses Tür. Drinnen stehen schon zwei Tassen auf dem Tisch.\n\nDiesmal hat Nepomuk die Augen offen.";
const STATIONS = [
  {
    "name": "Brunos Küche",
    "emblem": "🔎",
    "place": "Brunos gemütliche Küche",
    "hintIcons": "🛏️",
    "hint": "Ein helles Kopfkissen unter der Glasglocke.",
    "intro": "In Brunos Küche ist nichts umgeworfen und nichts zerbrochen. Sogar die Glasglocke steht ordentlich an ihrem Platz.\n\n„Ein sehr höflicher Kuchendieb“, stellt Nepomuk fest. Dabei beugt er sich über den Tisch und stößt fast mit der Nase gegen das Glas. Tilli hält die Lupe darüber. Unter der Glocke, wo gestern noch der Kuchen stand, liegt jetzt etwas ganz anderes. Was siehst du?",
    "childPrompt": "Was liegt unter der Glasglocke?",
    "adultPrompt": "Was liegt unter der Glasglocke?",
    "adultOptions": [
      {
        "symbol": "⏰",
        "label": "Wecker"
      },
      {
        "symbol": "",
        "label": "Kopfkissen",
        "visual": "pillow"
      },
      {
        "symbol": "🧶",
        "label": "Wollknäuel"
      }
    ],
    "adultCorrect": 1,
    "storyHint": "„Ein Kopfkissen!“, ruft Bruno. „Was soll ich denn damit anfangen? Das kann man doch nicht essen!“\n\nBruno hebt die Glasglocke an, und Nepomuk drückt vorsichtig auf das Kissen. „Sehr weich. So eins mag ich auch.“\n\nTilli überlegt. Wer einen großen Kuchen tragen will, braucht beide Pfoten. Vielleicht hatte jemand das Kissen dabei, hat es abgelegt und stattdessen den Kuchen mitgenommen. Doch wohin?\n\nDie Gartentür ist abgeschlossen. Vor der Kellertür steht Brunos Fahrrad. Nur auf der untersten Stufe der Treppe entdeckt Tilli einen himmelblauen Klecks. „Da hat jemand Zuckerguss verloren. Die Spur führt die Treppe hinauf!“",
    "childOptions": [
      {
        "symbol": "🚪",
        "label": "Gartentür"
      },
      {
        "symbol": "🚲",
        "label": "Kellertür mit Fahrrad"
      },
      {
        "symbol": "",
        "label": "Treppe mit blauem Klecks",
        "visual": "stairs"
      }
    ],
    "childCorrect": [
      2
    ],
    "wrong": "Wo hat Tilli den blauen Klecks entdeckt?",
    "success": "Zwei Stufen weiter klebt der nächste blaue Klecks und dann noch einer. Tilli und Nepomuk steigen die krumme Treppe hinauf. Im ersten Stock hört die Spur gleich vor einer Wohnungstür auf. Tilli klopft."
  },
  {
    "name": "Im ersten Stock",
    "emblem": "🚪",
    "place": "Eine Wohnungstür im ersten Stock",
    "hintIcons": "🔵",
    "hint": "Pauls Schnabel ist blau angemalt.",
    "intro": "Hier wohnt Familie Ente. Paul macht auf, aber nur einen Spalt. Als er den Detektivhut sieht, schaut er ein bisschen verlegen.\n\nTilli hat schon etwas entdeckt. Pauls Schnabel sieht heute ganz anders aus als sonst. Welche Farbe hat er?",
    "childPrompt": "Welche Farbe hat Pauls Schnabel?",
    "adultPrompt": "Welche Farbe hat Pauls Schnabel?",
    "adultOptions": [
      {
        "symbol": "",
        "label": "Blauer Schnabel",
        "visual": "beak-blue"
      },
      {
        "symbol": "",
        "label": "Oranger Schnabel",
        "visual": "beak-orange"
      },
      {
        "symbol": "",
        "label": "Grüner Schnabel",
        "visual": "beak-green"
      }
    ],
    "adultCorrect": 0,
    "storyHint": "„Blau!“, ruft Nepomuk. „Genau wie der Zuckerguss!“\n\n„Das ist Farbe“, protestiert Paul. Er zeigt auf seinen Pinsel mit der blauen Farbe. „Ich habe beim Malen gekleckert.“ Hinter ihm steht ein großes Bild, auf dem schon einige Nachbarn zu sehen sind. Auch die neue Igelfrau hat er angefangen zu malen. „Ich habe sie bisher nur kurz am Fenster gesehen. Sie ist vor drei Tagen eingezogen. Ich weiß noch gar nicht, was sie gern macht.“\n\n„Aber heute Nacht habe ich jemanden gehört“, erzählt Paul. „Als ich die Tür einen Spalt öffnete, ging jemand mit einem Kuchen die Treppe hoch. Und dabei hat er geschnarcht! Ich konnte sein Gesicht nicht sehen. Nur die Schlafmütze mit dem dicken roten Bommel.“",
    "childOptions": [
      {
        "symbol": "🎩",
        "label": "Zylinder"
      },
      {
        "symbol": "",
        "label": "Kochmütze",
        "visual": "chef"
      },
      {
        "symbol": "",
        "label": "Schlafmütze mit rotem Bommel",
        "visual": "sleep-cap"
      }
    ],
    "childCorrect": [
      2
    ],
    "wrong": "Welche Mütze hat Paul in der Nacht gesehen?",
    "success": "Nepomuk schreibt alles in sein Notizbuch. „Ein schnarchender Kuchenträger. Ein roter Bommel. Sehr interessant!“\n\nTilli bedankt sich bei Paul. Wenn der Kuchen weiter hinaufgetragen wurde, müssen sie dort weitersuchen. Sie gehen zur nächsten Treppe."
  },
  {
    "name": "Das Treppengeländer",
    "emblem": "🔍",
    "place": "Ein altes Treppengeländer",
    "hintIcons": "🧶",
    "hint": "Ein roter Wollfaden hängt am Nagel.",
    "intro": "Weiter oben sind keine blauen Kleckse mehr zu entdecken. Vielleicht war der Zuckerguss inzwischen fest geworden. Tilli schaut sich gründlich um. Plötzlich bleibt sie an einem alten Geländer stehen.\n\nAus dem Holz ragt ein krummer Nagel heraus. Daran ist etwas hängengeblieben, das dort überhaupt nicht hingehört. Kannst du erkennen, was es ist?",
    "childPrompt": "Was ist am Nagel hängengeblieben?",
    "adultPrompt": "Was ist am Nagel hängengeblieben?",
    "adultOptions": [
      {
        "symbol": "🪶",
        "label": "Weiße Feder"
      },
      {
        "symbol": "🎀",
        "label": "Schleife"
      },
      {
        "symbol": "",
        "label": "Roter Wollfaden",
        "visual": "wool"
      }
    ],
    "adultCorrect": 2,
    "storyHint": "„Ein roter Wollfaden!“, sagt Tilli. „Vielleicht ist der dicke Bommel daran hängengeblieben.“ Sie löst den kurzen Faden vorsichtig vom Nagel.\n\n„Ein roter Faden“, murmelt Nepomuk zufrieden. „Den braucht jeder gute Detektiv.“\n\nTilli steckt den Faden ein und sucht den Flur ab. Am alten Schrank vorbei kommt sie zu einer schmalen Holztreppe. Auf der untersten Stufe entdeckt sie noch ein kleines Büschel roter Wolle. Die Treppe führt bis hinauf zur Dachwohnung. „Hier muss der Kuchenträger weitergegangen sein!“",
    "childOptions": [
      {
        "symbol": "🪟",
        "label": "Fenster"
      },
      {
        "symbol": "",
        "label": "Holztreppe",
        "visual": "attic-stairs"
      },
      {
        "symbol": "🗄️",
        "label": "Schrank"
      }
    ],
    "childCorrect": [
      1
    ],
    "wrong": "Wo hat Tilli noch ein Stück Wolle gefunden?",
    "success": "Auf einmal wird Nepomuk langsam. „Da oben wohnt die neue Nachbarin. Ich wollte ihr längst Guten Tag sagen.“\n\n„Und warum hast du das noch nicht gemacht?“, fragt Tilli.\n\nNepomuk zupft an seinem Hut. „Ich sollte ihr die Einladung zum Fest bringen. Die steckt noch immer in meiner Tasche. Einmal war ich schon auf der dritten Stufe. Aber dann wusste ich nicht, was ich sagen sollte.“\n\nTilli nimmt ihn an der Pfote, und gemeinsam gehen sie die Treppe hinauf."
  },
  {
    "name": "Vor der Dachwohnung",
    "emblem": "📜",
    "place": "Eine Zeichnung an einer Wohnungstür",
    "hintIcons": "😌",
    "hint": "Die gemalte Gestalt hat die Augen geschlossen.",
    "intro": "Unterm Dach ist es still. An der Wohnungstür hängt eine Zeichnung. Jemand hat eine Gestalt mit einer Schlafmütze gemalt, die einen blauen Kuchen in den Händen hält.\n\n„Der Kuchendieb!“, flüstert Nepomuk. Tilli hält ihre Lupe vor das gemalte Gesicht. Schau einmal ganz genau hin: Was ist mit seinen Augen?",
    "childPrompt": "Wie sehen die Augen auf der Zeichnung aus?",
    "adultPrompt": "Wie sehen die Augen auf der Zeichnung aus?",
    "adultOptions": [
      {
        "symbol": "😌",
        "label": "Augen geschlossen"
      },
      {
        "symbol": "😎",
        "label": "Sonnenbrille"
      },
      {
        "symbol": "👀",
        "label": "Augen weit offen"
      }
    ],
    "adultCorrect": 0,
    "storyHint": "„Die Augen sind zu“, sagt Tilli. „Warum spaziert jemand mit einem Kuchen herum, wenn er die Augen zuhat?“\n\nSie denkt an Brunos Küche, an das weiche Kopfkissen und an Pauls Geschichte von der Schlafmütze. Der Kuchenträger hat sogar geschnarcht!\n\n„Nepomuk!“, ruft sie. „Ich glaube, er hat geschlafen. Er ist im Schlaf mit dem Kuchen durch das Haus gelaufen, ohne zu wissen, was er tut!“",
    "childOptions": [
      {
        "symbol": "🏃",
        "label": "Jemand rennt"
      },
      {
        "symbol": "🙈",
        "label": "Jemand versteckt sich"
      },
      {
        "symbol": "😴",
        "label": "Jemand schläft"
      }
    ],
    "childCorrect": [
      2
    ],
    "wrong": "Was glaubt Tilli: Was hat der Kuchenträger dabei gemacht?",
    "success": "„Ein Schlafwandler!“, ruft Nepomuk. „Dann weiß er womöglich gar nicht, dass er den Kuchen mitgenommen hat.“\n\nTilli schaut noch einmal auf die gemalte Schlafmütze, dann auf das ausgefranste Stück Wolle, das sie vom Nagel mitgenommen hat. Als sie den Kopf hebt, fällt ihr der schief sitzende Detektivhut ihres Freundes auf. Sie muss zweimal blinzeln. Irgendetwas daran kommt ihr plötzlich sehr bekannt vor."
  },
  {
    "name": "Ein letzter Verdacht",
    "emblem": "❔",
    "place": "Nepomuk und Tilli vor der Dachwohnung",
    "hintIcons": "🔴",
    "hint": "Ein ausgefranster roter Bommel schaut unter Nepomuks Hut hervor.",
    "intro": "Nepomuk beugt sich zu Tilli herunter. „Was guckst du denn so?“\n\nTilli sieht etwas unter seinem Detektivhut hervorschauen. Es ist ausgefranst, als wären ein paar Fäden davon irgendwo hängengeblieben. Was kannst du unter dem Hut entdecken?",
    "childPrompt": "Was schaut unter Nepomuks Hut hervor?",
    "adultPrompt": "Was schaut unter Nepomuks Hut hervor?",
    "adultOptions": [
      {
        "symbol": "",
        "label": "Gelber Knopf",
        "visual": "button-yellow"
      },
      {
        "symbol": "",
        "label": "Roter Bommel",
        "visual": "pom-red"
      },
      {
        "symbol": "🪶",
        "label": "Feder"
      }
    ],
    "adultCorrect": 1,
    "storyHint": "„Ein roter Bommel“, sagt Tilli leise. „Paul hat eine Schlafmütze mit einem dicken roten Bommel gesehen, und am Nagel hing rote Wolle.“\n\nNepomuk fährt sich über den Kopf. „Mein Hut? Was soll denn damit sein?“\n\n„Heb doch bitte einmal deinen Detektivhut hoch“, bittet Tilli. „Ich glaube, darunter finden wir die Antwort.“",
    "childOptions": [
      {
        "symbol": "🔎",
        "label": "Lupe"
      },
      {
        "symbol": "🎩",
        "label": "Hut"
      },
      {
        "symbol": "📓",
        "label": "Notizbuch"
      }
    ],
    "childCorrect": [
      1
    ],
    "wrong": "Was soll Nepomuk hochheben?",
    "success": "Nepomuk nimmt seinen Hut ab. Darunter trägt er tatsächlich noch seine Schlafmütze! Der rote Bommel ist ganz ausgefranst.\n\nEr fasst sich an den steifen Nacken. „Ach, darum war mein Kopfkissen beim Aufstehen weg!“\n\nTilli sieht ihn an. „Vielleicht bist du in der Nacht selbst mit dem Kuchen nach oben gegangen. Aber sicher wissen wir das erst, wenn wir die Nachbarin fragen.“\n\nNepomuk senkt den Kopf. „Oje. Ausgerechnet ich?“\n\nDie Nachbarin muss sie gehört haben, denn plötzlich dreht sich der Türknauf."
  },
  {
    "name": "Hinter der Tür",
    "emblem": "🏠",
    "place": "Ein Tisch in der neuen Dachwohnung",
    "hintIcons": "☕☕",
    "hint": "Neben dem ganzen blauen Kuchen stehen zwei Tassen.",
    "intro": "Eine Igelfrau öffnet die Tür und strahlt. „Da sind Sie ja wieder!“, ruft sie. „Diese Schlafmütze kenne ich!“\n\nHinter ihr stapeln sich die Umzugskartons. Nur ein kleiner Tisch ist schon ausgepackt. Darauf steht tatsächlich Brunos blauer Blaubeerkuchen. Kein einziges Stück fehlt! Und neben dem Kuchen hat die Igelfrau etwas bereitgestellt. Was siehst du dort?",
    "childPrompt": "Was steht neben dem Kuchen auf dem Tisch?",
    "adultPrompt": "Was steht neben dem Kuchen auf dem Tisch?",
    "adultOptions": [
      {
        "symbol": "💐",
        "label": "Blumenvase"
      },
      {
        "symbol": "☕☕",
        "label": "Zwei Tassen"
      },
      {
        "symbol": "🕯️",
        "label": "Kerze"
      }
    ],
    "adultCorrect": 1,
    "storyHint": "„Zwei Tassen“, sagt Ilse Igel. „Falls mein freundlicher Besucher wiederkommt. Heute Nacht hat es geklopft. Im schummrigen Flur habe ich Ihre Schlafmütze gut gesehen. Als Sie mir den Kuchen gereicht haben, fiel das Licht meiner kleinen Flurlampe auf Ihr Gesicht. Da sah ich, dass Sie die Augen geschlossen hatten. Sie haben gesagt: Herzlich willkommen im Haus. Ehe ich mich bedanken konnte, waren Sie schon wieder auf dem Weg nach unten. Darum habe ich Ihnen das Bild an die Tür gehängt.“\n\n„Das habe ich gesagt?“, flüstert Nepomuk. „Ich habe es doch schon seit Tagen geübt!“\n\n„Warum haben Sie den Kuchen nicht angeschnitten?“, fragt Tilli.\n\n„Ich wollte lieber gemeinsam mit jemandem essen“, sagt Ilse.\n\nNepomuk atmet tief ein. Im Schlaf war das Begrüßen offenbar ganz leicht gewesen. Jetzt ist er wach und sein Herz klopft bis in die Mützenspitze. Er hält Ilse freundlich seine Pfote hin.",
    "childOptions": [
      {
        "symbol": "🎂",
        "label": "Kuchen"
      },
      {
        "symbol": "🎩",
        "label": "Hut"
      },
      {
        "symbol": "🤝",
        "label": "Pfote zur Begrüßung"
      }
    ],
    "childCorrect": [
      2
    ],
    "wrong": "Was hält Nepomuk Ilse zur Begrüßung hin?",
    "success": "„Herzlich willkommen im Haus“, sagt Nepomuk, und diesmal hat er die Augen offen. „Ich habe Brunos Kuchen versehentlich mitgenommen. Unten feiern heute alle Nachbarn. Kommen Sie mit?“ Er reicht ihr endlich die Einladung aus seiner Tasche. „Die wollte ich Ihnen schon vor Tagen geben.“\n\n„Sehr gern“, sagt Ilse. Vorsichtig schüttelt sie seine Pfote.\n\nTilli bringt die Tassen mit, und Nepomuk trägt den Kuchen vorsichtig die Treppen hinunter. Ilse folgt den beiden."
  }
];
const ADULT_HELP = [
  "Was liegt dort, wo vorher der Kuchen stand?",
  "Welche Farbe hat der Schnabel wirklich?",
  "Schau auf den krummen Nagel. Was hängt daran?",
  "Schau auf das Gesicht der gemalten Gestalt.",
  "Schau genau an den Rand seines Hutes. Welche Farbe hat das kleine Wuschelchen?",
  "Wie viele Tassen stehen auf dem Tisch?"
];
const LISTEN_HELP = [
  "Wo ist der himmelblaue Klecks?",
  "Welche Mütze trug die geheimnisvolle Gestalt?",
  "Was führt bis ganz unters Dach?",
  "Was hat Paul gehört und was glaubt Tilli deshalb?",
  "Was bittet Tilli ihren Freund hochzuheben?",
  "Wie begrüßt Nepomuk seine Nachbarin?"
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
   <div class="home-art"><img alt="Nepomuk und Tilli untersuchen eine Glasglocke in Brunos Küche" src="assets/kuchen-cover.webp"><div class="art-caption">Gemeinsam auf Spurensuche.</div></div>
   <div class="home-content">
    <div class="eyebrow">Kollektion 1 · Abenteuer 02 · Testversion 0.3</div>
    <h1>Wer hat den Kuchen geklaut?</h1>
    <p class="lead">Der Festkuchen ist verschwunden! Folgt geheimnisvollen Spuren und löst den Fall – gemeinsam.</p>
    <div class="chips"><span>2 Spieler</span><span>5–7 Jahre + Erwachsene</span><span>ca. 20–30 Min.</span></div>
    <p><strong>Wer spielt auf diesem Gerät?</strong></p>
    <div class="role-buttons">
      <a class="role-option" href="${e(url('kind',0))}" data-role="kind"><span class="role-icon">🧭</span><span><strong>Ich bin das Kind</strong><small>Entdecke Spuren und löse die Rätsel.</small></span><span class="role-arrow" aria-hidden="true">›</span></a>
      <a class="role-option adult" href="${e(url('oma',0))}" data-role="oma"><span class="role-icon">📖</span><span><strong>Ich bin Oma, Opa oder Begleitung</strong><small>Lies die Geschichte aus dem Detektivbuch vor.</small></span><span class="role-arrow" aria-hidden="true">›</span></a>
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
   <div><img src="assets/kuchen-cover.webp" alt="Nepomuk und Tilli auf der Spur des verschwundenen Kuchens"></div>
   <div class="intro-body">
    <span class="role-pill">${adult?'📖 Detektivbuch':'🧭 Entdecker'}</span>
    <h1>${adult?'Du hast das Detektivbuch!':'Du bist Detektiv!'}</h1>
    ${adult?`<div class="invite"><strong>Zuerst: Ruft euch an.</strong><p>Schick diesen Link an dein Enkelkind. Er öffnet direkt die Kinderrolle. Ein Telefonanruf mit Lautsprecher reicht.</p><button class="secondary copy-link" data-copy="kind">Link fürs Kind kopieren</button></div>`:''}
    <div class="role-guide"><strong>${adult?'So spielt ihr zusammen':'So löst ihr den Fall'}</strong>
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
 if(opt.visual) return `<span class="cake-picto ${e(opt.visual)}${small?' mini':''}" aria-hidden="true"><span class="p-shape"></span><span class="p-detail"></span><span class="p-extra"></span></span>`;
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
 const art=adult?`<div class="scene-adult"><div class="book-page"><div class="book-symbol" aria-hidden="true">📖 ${s.emblem}</div><strong>Euer Detektivbuch</strong><small>Kapitel ${step} · Nur für dich</small></div></div>`:
 `<div class="scene-art scene-${step-1}" role="img" aria-label="${e(s.place + ". " + s.hint)}"></div>`;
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
 return `<div class="role-status"><span class="role-pill">${adult?'📖 Detektivbuch':'🧭 Entdecker'}</span><div class="progress-dots" aria-label="Station ${step} von 6">${progress}<span>${step}/6</span></div></div>
 <section class="stage ${adult?'adult-stage':'child-stage'}">
 <aside class="story-panel">${art}<div class="story-caption"><span>${s.emblem}</span><span>${e(adult?'Detektivbuch · '+s.name:s.place)}</span></div></aside>
 <div class="game-panel">
 <div class="stage-head"><span class="station-emblem" aria-hidden="true">${s.emblem}</span><div><div class="eyebrow">Kapitel ${step} von 6</div><h1>${e(s.name)}</h1></div></div>
 ${body}
 <div class="feedback" role="status" aria-live="polite">${e(feedback)}</div>
 <div class="tools"><button class="secondary" id="prev">${step===1?'← Zum Anfang':'← Voriges Kapitel'}</button>${!solved?`<button class="secondary" id="help">💡 Hilfe</button>` :''}</div>
 <details class="chapter-recovery"><summary>Seid ihr in verschiedenen Kapiteln?</summary><p>Vergleicht die Kapitelnummern miteinander. Wählt nur dann hier das gleiche Kapitel. Es startet auf diesem Gerät von vorn.</p><div class="chapter-jump">${STATIONS.map((st,i)=>`<button class="secondary" data-jump="${i+1}" aria-label="Kapitel ${i+1}: ${e(st.name)}"${step===i+1?' aria-current="step"':''}>${i+1}</button>`).join('')}</div></details>
 </div></section>`;
}
function endView(){
 return `<section class="end"><img src="assets/kuchen-cover.webp" alt="Nepomuk und Tilli auf Spurensuche"><div class="end-body"><div class="eyebrow">Alles ist wieder gut</div><h1>Der Kuchenfall ist gelöst!</h1><div class="end-story reading-card"><span class="reading-heading">${role==='oma'?'📖 Laut vorlesen · Ende':'📖 Die Geschichte endet'}</span><p class="reading-text">${e(END_STORY)}</p></div><div class="reader-controls end-greeting"><b>Euer Detektiv-Zeichen</b><p>Wenn ihr Lust habt, erfindet ein eigenes Detektiv-Zeichen, das nur ihr beide kennt. Vielleicht formt ihr mit Daumen und Zeigefinger eine Lupe oder winkt euch auf eine besondere Art.</p></div><div class="end-btns"><button class="primary" id="again">Das Abenteuer noch mal!</button><button class="secondary" id="return">Zur Startseite</button><button class="secondary" id="last-chapter">← Zum letzten Kapitel</button></div><p class="lead" style="font-size:14px">Danke, dass ihr dieses Abenteuer testet!</p></div></section>`;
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
   feedback=solved?(adult?'Das Detektivbuch ist bereit.':'Wunderbar, das war richtig!'):'Genau! Jetzt kommt das nächste Bild.';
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
