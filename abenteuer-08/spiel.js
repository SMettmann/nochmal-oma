'use strict';
// Original cooperative adventure – no accounts, tracking or live sync.
const PROLOG = "Das Schloss auf dem Hügel ist ein bisschen verzaubert. Nicht schlimm, sagt Onkel Hummel. Manchmal wandert ein Fenster von links nach rechts. Und einmal war die Treppe drei Tage lang beleidigt und ging nur nach unten.\n\nOnkel Hummel kümmert sich schon vierzig Jahre um das Schloss. Gestern sind Ida und ihr Papa zu ihm gezogen, denn Papa ist jetzt der Schlossgärtner. Ida hat in einer Kammer neben der Eingangshalle geschlafen, zwischen lauter Umzugskisten. Ihren Koffer hat sie nicht ausgepackt. „Vielleicht bleiben wir ja gar nicht“, hat sie gesagt.\n\nVor dem Einschlafen hat sie an die Wand geklopft. Tock, tock-tock. Das macht Ida immer, wenn sie etwas kennenlernen will. Weil niemand sonst da war, hat sie der Wand ein bisschen von ihrem alten Zimmer erzählt. Und kurz bevor ihr die Augen zufielen, war ihr, als hätte die Wand zurückgeklopft.\n\nAm Morgen steht Onkel Hummel in der Halle und zählt an seinen Fingern. „Eins, zwei, drei, vier, fünf, sechs, sieben … sieben Türen! Gestern waren es sechs!“\n\n„Vielleicht hast du dich verzählt“, sagt Ida. Onkel Hummel verzählt sich nämlich dauernd. Meistens kommt acht heraus.\n\nAber diesmal hat er recht. Sechs Räume führen im Schloss einer zum nächsten. Und ganz am Ende, hoch oben, ist über Nacht eine neue Tür gewachsen.\n\nBaron, der Schlosskater, miaut ungeduldig. Er findet geschlossene Türen grundsätzlich eine Frechheit.";
const END_STORY = "Ida hält den Atem an. So klopft nur sie.\n\nSie hebt die Hand und klopft zurück. Tock, tock-tock.\n\nUnd die siebte Tür geht auf, ganz leise, als hätte sie die ganze Zeit darauf gewartet.\n\nDahinter ist ein Zimmer. Der blaue Teppich liegt in der Mitte. Der kleine Stuhl steht am Fenster, und er ist genau so hoch, dass Idas Füße den Boden berühren. Daneben leuchtet die Lampe. Auf dem Fensterbrett blüht die gelbe Blume. Das Fernrohr zeigt in den Himmel, und die Spieluhr spielt ihr Lied endlich zu Ende.\n\nUnd an der Wand steht ein Bett. Davor wartet Idas Koffer.\n\n„Eine Leseecke“, flüstert Ida. „Und eine Blume neben dem Bett. Und ein Fenster mit Sternen. Das hatte ich alles in meinem alten Zimmer. Ich habe es gestern Abend der Wand erzählt.“\n\nOnkel Hummel muss sich auf den kleinen Stuhl setzen, obwohl er dafür viel zu groß ist. „Vierzig Jahre kümmere ich mich um dieses Schloss“, sagt er. „Mir hat es noch nie ein Zimmer gebaut.“ Dann lächelt er. „Aber ich habe ihm auch noch nie etwas erzählt.“\n\nIda sieht ihren Koffer an. Sie kniet sich davor und macht ihn auf. Zuerst nimmt sie ihren Schlafanzug heraus. Dann ihre Bücher. Und dann den ganzen Rest.\n\nAls Papa zum Abendessen ruft, ist der Koffer leer.\n\nAm nächsten Morgen steht Onkel Hummel wieder in der Halle und zählt. „… fünf, sechs, sieben, acht. Acht Türen!“\n\n„Sieben“, sagt Ida und gähnt.\n\n„Acht“, sagt Onkel Hummel.\n\nIda schaut nach. Ganz unten an der Wand, gleich neben der Küche, ist über Nacht eine winzige neue Tür gewachsen. Sie ist gerade so hoch wie ein Kater.\n\nBaron geht hindurch, ohne sich umzusehen. Es wurde auch Zeit.";
const STATIONS = [
  {
    "name": "Die Eingangshalle",
    "emblem": "🏰",
    "place": "Tür 1 · Die Eingangshalle",
    "hintIcons": "◯",
    "hint": "Ein heller, runder Fleck auf dem Boden.",
    "intro": "„Eine neue Tür, und mir sagt keiner Bescheid!“, brummt Onkel Hummel. „Da müssen wir hin. Aber zu ihr kommt man nur durch alle anderen Räume.“\n\nIda bleibt mitten in der Halle stehen. Der alte Steinboden ist dunkel und grau. Nur an einer Stelle sieht er ganz anders aus als gestern.\n\nSie streicht mit der Hand über den hellen Fleck. Der Staub kitzelt sie an der Nase.\n\n„Was hat denn da gelegen?“, fragt Onkel Hummel und kramt schon in seiner Tasche nach der Brille.",
    "childPrompt": "Welche Form hat der helle Fleck auf dem Boden?",
    "adultPrompt": "Welche Form hat der helle Fleck auf dem Boden?",
    "adultOptions": [
      {
        "symbol": "□",
        "label": "Ein Quadrat",
        "shape": "square"
      },
      {
        "symbol": "○",
        "label": "Ein Kreis",
        "shape": "circle"
      },
      {
        "symbol": "★",
        "label": "Ein Stern",
        "shape": "star"
      }
    ],
    "adultCorrect": 1,
    "storyHint": "„Ein heller Kreis!“, sagt Ida.\n\nOnkel Hummel schlägt die Hände zusammen. „Da lag der runde blaue Teppich! Seit vierzig Jahren! Wo ist er hin?“\n\nIda klopft an den Boden, tock, tock-tock, und horcht. Der Boden sagt nichts. Aber Baron maunzt vor der Küchentür. Sie hat drei Griffe, und jeder sieht aus wie ein Tier.\n\n„Diese Tür ist eigen“, erklärt Onkel Hummel. „Sie mag keinen, der fliegen kann. Und sie mag keinen, der im Wasser wohnt. Wer den falschen Griff nimmt, den kitzelt sie.“\n\nIda schaut auf die drei Griffe. Welches Tier kommt wohl infrage?",
    "childOptions": [
      {
        "symbol": "🐦",
        "label": "Vogel",
        "visual": "bird"
      },
      {
        "symbol": "🐟",
        "label": "Fisch",
        "visual": "fish"
      },
      {
        "symbol": "🐈",
        "label": "Katze",
        "visual": "cat"
      }
    ],
    "childCorrect": [
      2
    ],
    "wrong": "Noch mal gut zuhören: Welche Tiere mag diese Tür nicht?",
    "success": "Ida drückt auf die Katze. Die Küchentür schwingt auf, und Baron stolziert hindurch, als hätte er das schon immer gesagt.\n\n„Du hast nicht einmal überlegt“, staunt Onkel Hummel.\n\n„Doch“, sagt Ida. „Aber leise.“\n\nHinter der Tür duftet es nach frischem Brot.",
    "childTask": "Welchen Tiergriff nimmt Ida?"
  },
  {
    "name": "Die Küche",
    "emblem": "🔔",
    "place": "Tür 2 · Die Schlossküche",
    "hintIcons": "🪑",
    "hint": "Die Stühle werden immer kleiner; am Ende fehlt der kleinste.",
    "intro": "In der Küche riecht es nach Zimt. An der Wand stehen die Stühle, auf denen früher die Köche saßen, ordentlich nach der Größe aufgereiht. Onkel Hummel zählt. „… sechs, sieben, acht. Alle da.“\n\nIda schaut die Reihe entlang bis ganz ans Ende. Auf dem Boden bleiben kleine Abdrücke zurück. „Nein“, sagt sie. „Einer fehlt.“\n\nOnkel Hummel beugt sich zu den Abdrücken. „Welcher könnte das sein?“",
    "childPrompt": "Welcher Stuhl fehlt in der Reihe?",
    "adultPrompt": "Welcher Stuhl fehlt in der Reihe?",
    "adultOptions": [
      {
        "symbol": "🪑",
        "label": "Der größte",
        "chair": "large"
      },
      {
        "symbol": "🪑",
        "label": "Ein mittlerer",
        "chair": "medium"
      },
      {
        "symbol": "🪑",
        "label": "Der kleinste",
        "chair": "small"
      }
    ],
    "adultCorrect": 2,
    "storyHint": "„Der kleinste! Der für den Küchenjungen!“, ruft Onkel Hummel. „Erst der Teppich und jetzt der Stuhl. Wer nimmt denn einen so kleinen Stuhl?“\n\nZur Bibliothek geht es durch eine Tür mit drei Glocken. Eine ist groß, eine ist mittel und eine ist klein.\n\n„Die muss man in der richtigen Reihenfolge läuten“, sagt Onkel Hummel. „Zuerst die kleine, die weckt die Tür ganz sanft. Dann die große, damit sie auch wirklich wach ist. Und zum Schluss die mittlere, das heißt: Bitte aufmachen.“\n\nBaron spitzt die Ohren. Ida streckt die Hand nach den Glocken aus.",
    "childOptions": [
      {
        "symbol": "🔔",
        "label": "Große Glocke",
        "visual": "bell",
        "size": "large"
      },
      {
        "symbol": "🔔",
        "label": "Kleine Glocke",
        "visual": "bell",
        "size": "small"
      },
      {
        "symbol": "🔔",
        "label": "Mittlere Glocke",
        "visual": "bell",
        "size": "medium"
      }
    ],
    "childCorrect": [
      1,
      0,
      2
    ],
    "wrong": "Das war noch nicht die richtige Reihenfolge. Lasst euch den Glockenspruch noch einmal vorlesen.",
    "success": "Klein, groß, mittel. Die Tür gähnt und geht auf.\n\n„Komisch“, sagt Ida. „Ein Dieb hätte doch lieber den goldenen Topf genommen.“ Der steht nämlich noch da und glänzt.\n\nOnkel Hummel kratzt sich am Kopf. Daran hatte er noch gar nicht gedacht.\n\n„Vielleicht ist unser Schloss heute besonders vergesslich“, meint er. Ida lacht. „Dann müssen wir ihm wohl beim Erinnern helfen!“",
    "childTask": "Läute die Glocken in der richtigen Reihenfolge."
  },
  {
    "name": "Die Bibliothek",
    "emblem": "📚",
    "place": "Tür 3 · Die Bibliothek",
    "hintIcons": "💡",
    "hint": "An der Wand ist der Schatten einer Stehlampe.",
    "intro": "In der Bibliothek reichen die Bücher bis unter die Decke. Baron springt auf den Lesesessel, dreht sich zweimal im Kreis und schaut die Wand an. Neben dem Sessel steht nichts. Trotzdem fällt ein Schatten auf die Wand.\n\n„Ein Schatten ganz ohne Ding“, flüstert Ida. „Geht das?“\n\n„Hier schon“, sagt Onkel Hummel. Er versucht, den Schatten mit seiner Hand zu berühren. „Was für ein Ding könnte denn fehlen?“",
    "childPrompt": "Wonach sieht der Schatten aus?",
    "adultPrompt": "Wonach sieht der Schatten aus?",
    "adultOptions": [
      {
        "symbol": "",
        "label": "Eine Stehlampe",
        "visual": "lamp"
      },
      {
        "symbol": "🌳",
        "label": "Ein Baum"
      },
      {
        "symbol": "🏺",
        "label": "Eine Vase"
      }
    ],
    "adultCorrect": 0,
    "storyHint": "„Nach einer Lampe“, sagt Ida.\n\n„Die Leselampe! Sie ist fort und hat in der Eile ihren Schatten vergessen“, seufzt Onkel Hummel.\n\nDie Tür zum Musikzimmer ist hinter einem Regal versteckt. Man muss das richtige Buch herausziehen. Onkel Hummel schließt die Augen und murmelt: „Es ist rot. Das weiß ich genau. Und auf seinem Rücken war etwas, das sich nachts am Himmel zeigt. Die Sonne war es jedenfalls nicht.“\n\nIda blickt auf die drei Bücher neben dem Lesesessel. Baron versucht schon wieder, auf den höchsten Stapel zu springen.",
    "childOptions": [
      {
        "symbol": "",
        "label": "Rotes Buch mit Sonne",
        "visual": "red-sun"
      },
      {
        "symbol": "",
        "label": "Rotes Buch mit Mond",
        "visual": "red-moon"
      },
      {
        "symbol": "",
        "label": "Blaues Buch mit Mond",
        "visual": "blue-moon"
      }
    ],
    "childCorrect": [
      1
    ],
    "wrong": "Es muss sowohl die richtige Farbe als auch das richtige Zeichen haben.",
    "success": "Das rote Buch mit dem Mond klickt, und das Regal rollt zur Seite.\n\nIda bleibt noch einen Moment stehen. Ein Teppich, ein kleiner Stuhl und eine Leselampe. Das erinnert sie an etwas. Aber sie weiß noch nicht, woran.\n\n„Los, Baron!“ Der Kater hat es sich auf dem Lesesessel gemütlich gemacht. Erst als Onkel Hummel mit dem Schlüsselbund klimpert, springt er herunter.",
    "childTask": "Welches Buch öffnet die verborgene Tür?"
  },
  {
    "name": "Das Musikzimmer",
    "emblem": "🎵",
    "place": "Tür 4 · Das Musikzimmer",
    "hintIcons": "🎵",
    "hint": "Über der leeren Stelle schweben schwarze Musiknoten.",
    "intro": "Hier ist es ganz still. Die Geigen hängen an der Wand, und niemand spielt auf dem Klavier. Nur auf dem Regal beim Fenster ist ein Platz leer. Genau darüber schwebt etwas in der Luft, lauter kleine schwarze Dinger, die sich langsam drehen.\n\nIda stellt sich auf die Zehenspitzen. Eine der kleinen Formen schwebt gerade an ihrer Nase vorbei.\n\n„Sieh mal, Onkel Hummel! Was ist denn das?“",
    "childPrompt": "Was schwebt über dem leeren Platz?",
    "adultPrompt": "Was schwebt über dem leeren Platz?",
    "adultOptions": [
      {
        "symbol": "🪶",
        "label": "Federn"
      },
      {
        "symbol": "🎵",
        "label": "Musiknoten"
      },
      {
        "symbol": "🫧",
        "label": "Seifenblasen"
      }
    ],
    "adultCorrect": 1,
    "storyHint": "„Noten!“, ruft Ida und versucht, eine zu fangen. Sie kitzelt auf der Hand.\n\n„Da stand die Spieluhr“, sagt Onkel Hummel. „Sie ist weg, aber ihr Lied hat noch nicht ganz fertig gespielt.“\n\nAn der nächsten Tür sind drei tanzende Figuren geschnitzt. „Die Tür zum Wintergarten öffnet sich nur für ihren Lieblingstanz“, erklärt er. „Der geht so: Ein Arm hoch in die Luft. Der andere in die Seite. Und ein Bein angehoben, wie ein Storch.“\n\nEr macht es vor und wackelt so heftig, dass er beinahe in die Harfe fällt. Ida kichert. Dann schaut sie auf die Figuren.",
    "childOptions": [
      {
        "symbol": "",
        "label": "Ein Arm hoch, ein Arm zur Seite, ein Bein hoch",
        "pose": "correct"
      },
      {
        "symbol": "",
        "label": "Beide Arme hoch, ein Bein hoch",
        "pose": "arms"
      },
      {
        "symbol": "",
        "label": "Ein Arm hoch, ein Arm zur Seite, beide Füße unten",
        "pose": "feet"
      }
    ],
    "childCorrect": [
      0
    ],
    "wrong": "Schaut noch einmal auf die Arme und die Füße. Wie sollte die Figur stehen?",
    "success": "Ida tippt auf die passende Figur, und dann tanzt sie gleich mit: Arm hoch, Arm in die Seite, Bein wie ein Storch. Die Tür wackelt vergnügt und geht auf.\n\nSogar Baron hebt eine Pfote, aber nur, um sie zu putzen.\n\n„Deutlich besser als ich“, sagt Onkel Hummel und streicht seine Weste glatt. Hinter der Tür leuchtet es grün.",
    "childTask": "Welche Figur macht den Lieblingstanz?"
  },
  {
    "name": "Der Wintergarten",
    "emblem": "🌻",
    "place": "Tür 5 · Der Wintergarten",
    "hintIcons": "🟡",
    "hint": "Um den leeren Blumenteller liegen gelbe Blütenblätter.",
    "intro": "Warme Luft kommt ihnen entgegen. Überall wachsen Farne und Ranken, und an der Scheibe sitzt ein dicker Käfer und schläft. Auf der Fensterbank stehen viele Töpfe. Nur auf einem Teller steht keiner mehr. Ringsherum liegen ein paar Blütenblätter.\n\nIda hält eines davon gegen das Licht.\n\n„Hast du dort nicht gestern noch eine Pflanze gegossen?“, fragt sie.\n\nOnkel Hummel blinzelt. „Welche Farbe hatte die Blume wohl?“",
    "childPrompt": "Welche Farbe haben die Blütenblätter?",
    "adultPrompt": "Welche Farbe haben die Blütenblätter?",
    "adultOptions": [
      {
        "symbol": "🔴",
        "label": "Rot",
        "petal": "red"
      },
      {
        "symbol": "🔵",
        "label": "Blau",
        "petal": "blue"
      },
      {
        "symbol": "🟡",
        "label": "Gelb",
        "petal": "yellow"
      }
    ],
    "adultCorrect": 2,
    "storyHint": "„Gelb“, sagt Ida.\n\n„Meine Sonnenblume im Topf!“, ruft Onkel Hummel. „Die habe ich gestern erst gegossen!“\n\nIda hebt ein Blütenblatt auf. Gelbe Blumen hatte sie früher auch, auf dem Fensterbrett, gleich neben ihrem Bett.\n\nDie Tür zum Turm ist zugewachsen. Drei Ranken kommen aus drei Töpfen und schlängeln sich durcheinander. Eine hält den Türgriff fest, eine andere ist bis zum Fenster geklettert, und die dritte hat sich um die Lampe gewickelt.\n\n„Wir dürfen nur die Ranke gießen, die den Türgriff festhält“, erklärt Onkel Hummel. „Dann lässt sie los. Ich hole die Gießkanne.“\n\nIda fährt mit dem Finger vorsichtig an den Ranken entlang.",
    "childOptions": [
      {
        "symbol": "",
        "label": "Blauer Topf",
        "pot": "blue"
      },
      {
        "symbol": "",
        "label": "Roter Topf",
        "pot": "red"
      },
      {
        "symbol": "",
        "label": "Grüner Topf",
        "pot": "green"
      }
    ],
    "childCorrect": [
      2
    ],
    "wrong": "Verfolge die Ranken mit dem Finger. Welche muss gegossen werden?",
    "success": "Ida gießt den grünen Topf. Die Ranke streckt sich, kringelt sich zufrieden zusammen und gibt den Griff frei.\n\nDahinter führt eine Wendeltreppe nach oben. Baron saust voraus. Onkel Hummel zählt die Stufen. Es sind vierundfünfzig. Er kommt auf acht.\n\nIda lacht und zählt die verschwundenen Dinge an fünf Fingern ab. Wo waren sie bloß geblieben?",
    "childTask": "Welchen Topf gießt Ida?",
    "visualClue": "vines"
  },
  {
    "name": "Das Turmzimmer",
    "emblem": "🔭",
    "place": "Tür 6 · Das Turmzimmer",
    "hintIcons": "●",
    "hint": "Drei kleine runde Abdrücke bilden ein Dreieck.",
    "intro": "Ganz oben im Turm ist ein rundes Zimmer mit einem großen Fenster. Nachts kann man von hier aus alle Sterne sehen. Auf den Dielen liegt feiner Staub. Ida geht in die Hocke, denn vor dem Fenster ist etwas in den Staub gedrückt.\n\nBaron schnuppert daran, aber die Spuren sind schon da gewesen, bevor er ins Zimmer kam.\n\n„Was hat denn dort gestanden?“, fragt Onkel Hummel.",
    "childPrompt": "Wie sehen die Abdrücke im Staub aus?",
    "adultPrompt": "Wie sehen die Abdrücke im Staub aus?",
    "adultOptions": [
      {
        "symbol": "●",
        "label": "Drei runde Punkte",
        "shape": "dots"
      },
      {
        "symbol": "━",
        "label": "Zwei lange Striche",
        "shape": "lines"
      },
      {
        "symbol": "🐾",
        "label": "Pfotenspuren"
      }
    ],
    "adultCorrect": 0,
    "storyHint": "„Drei kleine runde Punkte“, sagt Ida.\n\n„Die drei Beine vom Fernrohr!“, stöhnt Onkel Hummel. „Das auch noch!“\n\nUnd dann stehen sie vor ihr. Die siebte Tür ist aus hellem Holz und riecht ganz neu. Sie hat keinen Griff, kein Schlüsselloch und keine Glocke. Aber drei Bilder sind darauf gemalt, und auf jedem sieht man ein kleines Zimmer.\n\n„Das sind ja unsere Sachen!“, ruft Ida. „Aber nicht auf jedem Bild stimmen sie.“\n\n„Dann müssen wir uns genau erinnern“, sagt Onkel Hummel und hebt den ersten Finger. „In der Halle fehlte der Teppich. Er war blau und rund. In der Küche fehlte der kleinste Stuhl. In der Bibliothek die Lampe.“\n\n„Im Musikzimmer die Spieluhr“, zählt Ida weiter. „Im Wintergarten die Blume, und die war gelb. Und hier das Fernrohr.“\n\nNur wenn alle sechs Dinge genau so aussehen wie die verschwundenen Sachen, muss das Bild stimmen.",
    "childOptions": [
      {
        "symbol": "",
        "label": "Zimmer 1",
        "room": "square"
      },
      {
        "symbol": "",
        "label": "Zimmer 2",
        "room": "right"
      },
      {
        "symbol": "",
        "label": "Zimmer 3",
        "room": "red"
      }
    ],
    "childCorrect": [
      1
    ],
    "wrong": "Vergleicht besonders den Teppich und die Blume mit dem, was ihr gehört habt.",
    "success": "Ida legt die Hand auf das richtige Bild. Ein runder blauer Teppich, ein kleiner Stuhl, eine Lampe, eine Spieluhr, eine gelbe Blume und ein Fernrohr.\n\n„Onkel Hummel“, sagt sie langsam. „Das Schloss hat gar nichts verloren. Es hat etwas eingerichtet.“\n\nDa klopft es. Von der anderen Seite der Tür.\n\nTock, tock-tock.",
    "childTask": "Auf welchem Bild stimmen alle sechs Gegenstände?"
  }
];
const ADULT_HELP = [
  "Ist der Fleck eckig, rund oder hat er Spitzen?",
  "Vergleicht die Größen von links nach rechts. Wo sind die leeren Abdrücke?",
  "Welche Form hat der obere Teil des Schattens? Und wie sieht der Ständer aus?",
  "Sehen die Formen aus wie Zeichen, die zu Musik gehören?",
  "Schaut besonders auf die Blütenblätter neben dem leeren Teller.",
  "Zählt die runden Abdrücke. Haben sie Zehen wie die Pfoten von Baron?"
];
const LISTEN_HELP = [
  "Ein Vogel fliegt. Ein Fisch lebt im Wasser. Wer bleibt übrig?",
  "Lies den Glockenspruch langsam noch einmal vor.",
  "Welche Farbe hat das Buch? Welches Himmelszeichen ist darauf?",
  "Lies den Tanz noch einmal langsam vor. Ihr könnt ihn auch mit den Händen nachmachen.",
  "Welche Ranke muss loslassen? Folge ihr vom Ziel bis zum Topf.",
  "Erinnert euch gemeinsam an die Form des Teppichs und an die Farbe der Blume."
];
const app=document.querySelector('#app');
const home=document.querySelector('#home-button');
const about=document.querySelector('#about-dialog');
let role=null, step=0;
let picked=[], errors=0, hint=0, solved=false, busy=false, heard=false, confirmed=false;
let feedback='';
let page='home';
let copyReset=0, revision=0;
// Do not display individual choices before every required picture is decoded.
// Cache successes for the entire visit; a failed picture may be retried.
const choiceImageCache=new Map();
const choiceAtlas='assets/schloss-symbole.webp';
function choiceImagePaths(options){
 return options.some(o=>o.visual||o.room||o.chair||o.pose||o.pot)?[choiceAtlas]:[];
}
function currentOptions(){
 if(page!=='game'||step<1||step>STATIONS.length)return [];
 const s=STATIONS[step-1];
 return role==='oma'?s.adultOptions:s.childOptions;
}
function choiceImageState(options){
 const entries=choiceImagePaths(options).map(path=>choiceImageCache.get(path)?.state);
 if(entries.includes('error'))return 'error';
 return entries.every(state=>state==='ready')?'ready':'loading';
}
function refreshChoicesWhenVisible(path){
 // A load from a previous scene must not reset or navigate the current screen.
 if(page!=='game'||solved||(!heard&&role==='kind')||!choiceImagePaths(currentOptions()).includes(path))return;
 render();
}
function loadChoiceImage(path,retry=false){
 const previous=choiceImageCache.get(path);
 if(previous&&!(retry&&previous.state==='error'))return;
 const img=new Image();
 const entry={state:'loading',img,timer:null};
 choiceImageCache.set(path,entry);
 function finish(state){
  if(choiceImageCache.get(path)!==entry||entry.state!=='loading')return;
  clearTimeout(entry.timer);
  entry.state=state;
  Promise.resolve().then(()=>refreshChoicesWhenVisible(path));
 }
 img.onload=()=>{
  // decode() ensures the complete picture is available, not only downloaded.
  if(typeof img.decode==='function'){
   try{Promise.resolve(img.decode()).then(()=>finish('ready'),()=>finish('error'));}
   catch{finish('error');}
  }else finish('ready');
 };
 img.onerror=()=>finish('error');
 entry.timer=setTimeout(()=>finish('error'),20000);
 img.src=path;
}
function preloadChoiceImages(options,retry=false){
 for(const path of choiceImagePaths(options))loadChoiceImage(path,retry);
}
function choiceSetMarkup(options,extraClass=''){
 const state=choiceImageState(options);
 if(state==='loading')return '<div class="choice-status" role="status" aria-live="polite"><span class="choice-spinner" aria-hidden="true"></span><span>Bilder werden geladen …</span></div>';
 if(state==='error')return '<div class="choice-status" role="status"><span>Die Bilder konnten nicht vollständig geladen werden.</span><button class="secondary" id="retry-images"><span aria-hidden="true">↻</span> Bilder erneut laden</button></div>';
 return `<div class="options ${extraClass}">${options.map(renderOption).join('')}</div>`;
}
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
 u.searchParams.set('v','010');
 return u.href;
}
function resetLogic(){revision++;picked=[];errors=0;hint=0;solved=false;busy=false;heard=false;confirmed=false;feedback='';}
function returnToListening(){revision++;heard=false;busy=false;picked=[];hint=0;errors=0;feedback='';}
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
   <div class="home-art"><img alt="Ida, Onkel Hummel und Baron vor einem verwunschenen Schloss" src="assets/schloss-cover.webp"><div class="art-caption">Ein Schloss, sieben Türen und ein rätselhaftes Geheimnis.</div></div>
   <div class="home-content">
    <div class="eyebrow">Kollektion 1 · Abenteuer 06 · Testversion 0.1</div>
    <h1>Das Schloss der sieben Türen</h1>
    <p class="lead">Über Nacht ist in Idas neuem Zuhause eine geheimnisvolle siebte Tür gewachsen. Und überall im Schloss fehlen Dinge! Helft Ida und Onkel Hummel, die Rätsel der Türen zu lösen.</p>
    <div class="chips"><span>2 Spieler</span><span>6–7 Jahre + Erwachsene</span><span>ca. 25–35 Min.</span></div>
    <p><strong>Wer spielt auf diesem Gerät?</strong></p>
    <div class="role-buttons">
      <a class="role-option" href="${e(url('kind',0))}" data-role="kind"><span class="role-icon">🧭</span><span><strong>Ich bin das Kind</strong><small>Entdecke die Schlossräume und öffne gemeinsam mit deiner Begleitung die geheimnisvollen Türen.</small></span><span class="role-arrow" aria-hidden="true">›</span></a>
      <a class="role-option adult" href="${e(url('oma',0))}" data-role="oma"><span class="role-icon">📖</span><span><strong>Ich bin Oma, Opa oder Begleitung</strong><small>Lies die Geschichte aus dem Schlossbuch vor.</small></span><span class="role-arrow" aria-hidden="true">›</span></a>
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
   <div><img src="assets/schloss-cover.webp" alt="Das geheimnisvolle Schloss auf dem Hügel"></div>
   <div class="intro-body">
    <span class="role-pill">${adult?'📖 Schlossbuch':'🧭 Schloss-Entdecker'}</span>
    <h1>${adult?'Du hast das Schlossbuch!':'Du bist Schloss-Entdecker!'}</h1>
    ${adult?`<div class="invite"><strong>Zuerst: Ruft euch an.</strong><p>Schick diesen Link an dein Enkelkind. Damit öffnet sich direkt die Kinderrolle. Ein Telefonanruf mit Lautsprecher reicht.</p><button class="secondary copy-link" data-copy="kind">Link fürs Kind kopieren</button></div>`:''}
    <div class="role-guide"><strong>${adult?'So spielt ihr zusammen':'So entdeckt ihr das Schloss'}</strong>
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
function iconArt(name,small=false){
 return `<span class="schloss-picto picto-${e(name)}${small?' mini':''}" aria-hidden="true"></span>`;
}
function potArt(color){
 return `<span class="flowerpot pot-${e(color)}" aria-hidden="true"><i></i><b></b></span>`;
}
function poseArt(pose){
 return `<span class="dance-pose pose-${e(pose)}" aria-hidden="true"><i class="d-head"></i><i class="d-torso"></i><i class="d-arm d-left"></i><i class="d-arm d-right"></i><i class="d-leg d-left-leg"></i><i class="d-leg d-right-leg"></i><i class="d-foot"></i></span>`;
}
function roomArt(room){
 return `<span class="room-view" aria-hidden="true"><span class="rug ${room==='square'?'rug-square':'rug-round'}"></span>${iconArt('chair')}${iconArt('lamp')}${iconArt('music')}${room==='red'?'<span class="red-flower">'+iconArt('flower')+'</span>':iconArt('flower')}${iconArt('telescope')}</span>`;
}
function childClue(s){
 if(s.visualClue!=='vines')return '';
 // The same colored lines run continuously between their pots and their endpoints.
 const vines=[
  {color:'blue',points:[[17,84],[17,70],[36,54],[70,48],[83,22]]},
  {color:'red',points:[[50,84],[50,68],[68,57],[50,38],[50,22]]},
  {color:'green',points:[[83,84],[83,70],[62,50],[29,43],[17,22]]}
 ];
 const path=v=>v.points.slice(1).map((p,i)=>{
   const q=v.points[i],dx=p[0]-q[0],dy=p[1]-q[1];
   // Equal percent units on both axes because the board is square.
   return `<i class="vine-line vine-${v.color}" style="left:${q[0]}%;top:${q[1]}%;width:${Math.hypot(dx,dy)}%;transform:rotate(${Math.atan2(dy,dx)*180/Math.PI}deg)"></i>`;
 }).join('')+v.points.map(p=>`<i class="vine-joint vine-${v.color}" style="left:${p[0]}%;top:${p[1]}%"></i>`).join('');
 return `<div class="visual-clue vine-board" role="img" aria-label="Drei verschiedenfarbige Ranken: links oben ein Türgriff, in der Mitte eine Lampe und rechts ein Fenster. Verfolge jeweils die Ranke bis zu ihrem Topf."><span class="vine-target target-left">${iconArt('cat')}</span><span class="vine-target target-center">${iconArt('lamp')}</span><span class="vine-target target-right">🪟</span>${vines.map(path).join('')}<span class="vine-pot pot-left">${potArt('blue')}</span><span class="vine-pot pot-center">${potArt('red')}</span><span class="vine-pot pot-right">${potArt('green')}</span></div>`;
}
function optionVisual(opt,small=false){
 if(opt.room)return roomArt(opt.room);
 if(opt.pose)return iconArt('pose-'+opt.pose);
 if(opt.pot)return potArt(opt.pot);
 if(opt.petal)return `<span class="petal-art petal-${e(opt.petal)}" aria-hidden="true"></span>`;
 if(opt.chair)return `<span class="chair-size size-${e(opt.chair)}">${iconArt('chair',small)}</span>`;
 if(opt.shape)return `<span class="shape-art shape-${e(opt.shape)}" aria-hidden="true">${opt.shape==='dots'?'<i></i><i></i><i></i>':opt.shape==='lines'?'<i></i><i></i>':opt.shape==='watering'?'🪴':''}</span>`;
 if(opt.size)return `<span class="bell-size size-${e(opt.size)}">${iconArt('bell',small)}</span>`;
 if(opt.visual)return iconArt(opt.visual,small);
 return `<span class="symbol" aria-hidden="true">${e(opt.symbol)}</span>`;
}
function isCodePuzzle(){return page==='game'&&role==='kind'&&STATIONS[step-1].childCorrect.length>1;}
function renderOption(opt,i){
 const isPicked=picked.includes(i);
 const target=role==='oma'?STATIONS[step-1].adultCorrect:STATIONS[step-1].childCorrect[picked.length];
 const code=isCodePuzzle();
 const highlight=!solved&&!isPicked&&hint>=2&&target===i&&(!code||picked.every((v,k)=>v===STATIONS[step-1].childCorrect[k]));
 return `<button class="option${isPicked?(code&&!solved?' code-selected':' picked'):''}${highlight?' hint':''}" data-choice="${i}" ${solved||isPicked?'disabled':''} aria-label="${e(opt.label)}">${optionVisual(opt)}<span class="opt-text">${e(opt.room||opt.pose?opt.room?opt.label:"Figur "+(i+1):opt.label)}</span></button>`;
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
 const art=adult?`<div class="scene-adult"><div class="book-page"><div class="book-symbol" aria-hidden="true">📖 ${s.emblem}</div><strong>Euer Schlossbuch</strong><small>Kapitel ${step} · Nur für dich</small></div></div>`:
 `<div class="scene-art scene-${step-1}" role="img" aria-label="${e(s.place)}"></div>`;
 const choices=choiceSetMarkup(options,!adult&&s.childOptions.some(o=>o.room)?'room-options':!adult&&s.childCorrect.length>1?'sequence-options':'');
 const seq=isCodePuzzle()?`<div class="code-machine"><div class="code-dials" role="group" aria-label="Glockenfolge: ${picked.length} von 3 eingestellt">${s.childCorrect.map((_,i)=>`<div class="dial-position"><span class="code-dial ${picked[i]!==undefined?'filled':''}">${picked[i]!==undefined?optionVisual(options[picked[i]],true):'?'}</span><small>${i+1}</small></div>`).join('')}</div><div class="code-actions"><button class="secondary" id="undo-code" ${picked.length?'':'disabled'}>↶ Zurück</button><button class="primary" id="check-code" ${picked.length===s.childCorrect.length?'':'disabled'}>🔔 Läuten</button></div></div>`:'';
 let body='';
 if(done){
   body=`${pastStory(s,true)}${taleCard(s.success,'3 · Weiter geht’s',adult)}<div class="reader-controls"><span class="reader-label">${adult?'Nur für dich · Nicht vorlesen':'Gemeinsam weiter'}</span><p>${adult?'Lies den Schluss dieses Kapitels vor. Wenn ihr beide fertig seid, sag: „Tipp auf den Pfeil.“ Dann geht ihr gemeinsam weiter.':'Sag Oma oder Opa, dass du es geschafft hast! Hör erst den Schluss an. Wechselt dann zusammen.'}</p><button class="primary${adult?'':' child-next'}" id="next">${adult?(step===6?'Gemeinsam zum Finale →':'Beide bereit? Weiter →'):'<span aria-hidden="true">➡</span><span class="sr-only">Weiter, wenn beide bereit sind</span>'}</button></div>`;
 }else if(adult&&solved){
   const answer=s.childCorrect.map(i=>s.childOptions[i]);
   body=`${pastStory(s,false)}${taleCard(s.storyHint,'2 · Der Hinweis',true)}
     <aside class="private-solution"><span class="reader-label">🔒 Nur für dich · Nicht vorlesen</span><span class="solution-caption">Richtige Lösung des Kindes</span><div class="answer-chips">${answer.map((a,i)=>`<span>${answer.length>1?(i+1)+'. ':''}${e(a.label)}</span>`).join('')}</div><p class="listen-cue"><img class="listen-mini" src="../assets/mumpf-lauscht.webp" alt=""> Sag nach dem Vorlesen: „Jetzt tipp auf den kleinen Drachen.“ Lass das Kind selbst lösen. Falls es Hilfe braucht: ${e(LISTEN_HELP[step-1])} ${s.childCorrect.length>1?'Nach zwei falschen Glockenfolgen leuchtet die nächste passende Glocke golden.':'Nach zwei Fehlversuchen leuchtet das passende Bild beim Kind golden.'}</p></aside>
     <button class="primary" id="confirm-child">Kind hat es geschafft →</button>`;
 }else if(adult){
   body=`${taleCard(s.intro,'1 · Entdecken',true)}<div class="reader-controls"><span class="reader-label">Nur für dich · Nicht vorlesen</span><p>Warte nach dem Vorlesen auf die Antwort deines Kindes. Wähle das passende Bild. Wenn es nur zeigt oder nicht weiterweiß: ${e(ADULT_HELP[step-1])}</p><div class="challenge-label">${e(s.adultPrompt)}</div>${choices}</div>`;
 }else if(!heard){
   body=`${taleCard(s.intro,'1 · Entdecken',false)}<div class="reader-controls"><b>👀 Schau und erzähl</b><p>Schau aufs Bild: ${e(s.childPrompt)} Sag es Oma oder Opa und hör dann gut zu!</p>${hint?`<div class="clue-card"><span class="clue-symbol" aria-hidden="true">${e(s.hintIcons)}</span><div><small>Bildhilfe</small><strong>${e(s.hint)}</strong></div></div>`:''}<button class="primary heard-button" id="heard" aria-label="Lauschender Drache – Hinweis gehört"><img src="../assets/mumpf-lauscht.webp" alt="" width="384" height="384"></button></div>`;
 }else{
   body=`${pastStory(s,false)}<div class="reader-controls child-challenge"><b>Was hast du gehört?</b><p>${e(s.childTask|| (s.childCorrect.length>1?'Tippe auf die Bilder in der richtigen Reihenfolge.':'Tippe auf das passende Bild.'))}</p>${childClue(s)}${seq}${choices}<button class="plain-button listen-again" id="listen-again">↶ Ich möchte noch zuhören</button></div>`;
 }
 return `<div class="role-status"><span class="role-pill">${adult?'📖 Schlossbuch':'🧭 Schloss-Entdecker'}</span><div class="progress-dots" aria-label="Station ${step} von 6">${progress}<span>${step}/6</span></div></div>
 <section class="stage ${adult?'adult-stage':'child-stage'}">
 <aside class="story-panel">${art}<div class="story-caption"><span>${s.emblem}</span><span>${e(adult?'Schlossbuch · '+s.name:s.place)}</span></div></aside>
 <div class="game-panel">
 <div class="stage-head"><span class="station-emblem" aria-hidden="true">${s.emblem}</span><div><div class="eyebrow">Kapitel ${step} von 6</div><h1>${e(s.name)}</h1></div></div>
 ${body}
 <div class="feedback" role="status" aria-live="polite">${e(feedback)}</div>
 <div class="tools"><button class="secondary" id="prev">${step===1?'← Zum Anfang':'← Voriges Kapitel'}</button>${!solved?`<button class="secondary" id="help">💡 Hilfe</button>` :''}</div>
 <details class="chapter-recovery"><summary>Seid ihr in verschiedenen Kapiteln?</summary><p>Vergleicht die Kapitelnummern miteinander. Wählt nur dann hier das gleiche Kapitel. Es startet auf diesem Gerät von vorn.</p><div class="chapter-jump">${STATIONS.map((st,i)=>`<button class="secondary" data-jump="${i+1}" aria-label="Kapitel ${i+1}: ${e(st.name)}"${step===i+1?' aria-current="step"':''}>${i+1}</button>`).join('')}</div></details>
 </div></section>`;
}
function endView(){
 return `<section class="end"><img src="assets/schloss-finale.webp" alt="Ida hat ein eigenes Zimmer im Schloss gefunden."><div class="end-body"><div class="eyebrow">Gemeinsam geschafft</div><h1>Die siebte Tür ist offen!</h1><div class="end-story reading-card"><span class="reading-heading">${role==='oma'?'📖 Laut vorlesen · Ende':'📖 Die Geschichte endet'}</span><p class="reading-text">${e(END_STORY)}</p></div><div class="reader-controls end-greeting"><b>Euer Klopfzeichen</b><p>Ida hat ihr eigenes Klopfzeichen: Tock, tock-tock. Erfindet ihr auch eines? Vielleicht wird es euer Zeichen für den nächsten Anruf.</p></div><div class="end-btns"><button class="primary" id="again">Das Abenteuer noch mal!</button><button class="secondary" id="return">Zur Startseite</button><button class="secondary" id="last-chapter">← Zum letzten Kapitel</button></div><p class="lead" style="font-size:14px">Danke, dass ihr dieses Abenteuer testet!</p></div></section>`;
}
function render(scroll=false){
 // Start loading during the prologue or initial spoken section, before choices appear.
 if(page==='intro')preloadChoiceImages(STATIONS.flatMap(s=>role==='oma'?s.adultOptions:s.childOptions));
 if(page==='game')preloadChoiceImages(currentOptions());
 home.hidden=page==='home';
 app.innerHTML=page==='home'?homeView():page==='intro'?introView():page==='end'?endView():gameView();
 if(scroll)window.scrollTo(0,0);
 app.querySelectorAll('a[data-role]').forEach(a=>a.addEventListener('click',ev=>{ev.preventDefault();navigate(a.dataset.role,0);}));
 app.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',()=>copyLink(b,b.dataset.copy)));
 const on=(id,fn)=>{const a=document.querySelector('#'+id);if(a)a.addEventListener('click',fn)};
 on('heard',()=>{heard=true;hint=0;feedback='';render();app.querySelector('.child-challenge')?.scrollIntoView({block:'nearest',behavior:'auto'});app.querySelector('[data-choice]')?.focus();});
 on('retry-images',()=>{preloadChoiceImages(currentOptions(),true);render();});
 on('undo-code',()=>{if(isCodePuzzle()&&!solved&&heard&&picked.length){picked.pop();feedback='';render();}});
 on('check-code',checkCode);
 on('listen-again',()=>{returnToListening();render();app.querySelector('.reading-card')?.scrollIntoView({block:'start',behavior:'auto'});});
 app.querySelectorAll('[data-jump]').forEach(b=>b.addEventListener('click',()=>navigate(role,Number(b.dataset.jump))));
 on('confirm-child',()=>{if(role==='oma'&&solved&&!confirmed){confirmed=true;feedback='';render();app.querySelector('.reading-card')?.scrollIntoView({block:'start',behavior:'auto'});}});
 on('begin',()=>navigate(role,1));on('back-home',()=>navigate(null));on('return',()=>navigate(null));on('again',()=>navigate(role,0));on('last-chapter',()=>navigate(role,6));
 on('prev',()=>navigate(role,step-1));on('next',()=>{if(chapterDone())navigate(role,step+1)});
 on('help',()=>{
   if(solved)return;
   if((role==='oma'||heard)&&choiceImageState(currentOptions())!=='ready'){
     feedback='Sobald die Bilder da sind, könnt ihr euch einen Tipp holen.';render();return;
   }
   hint=Math.min(3,hint+1);
   if(role==='kind'&&!heard){feedback='Schaut gemeinsam auf das Bild und hört der Geschichte zu.';}
   else if(hint===1){feedback=role==='oma'?ADULT_HELP[step-1]:'Bitte Oma oder Opa, den Abschnitt noch einmal vorzulesen.';}
   else if(isCodePuzzle()){
     // Explicit help preserves the correct prefix; only the uncertain suffix is cleared.
     // A fully correct selection still has to be checked by the child.
     const answer=STATIONS[step-1].childCorrect;
     let n=0;while(n<picked.length&&picked[n]===answer[n])n++;
     if(n===answer.length)feedback='Alle drei Glocken sind gewählt. Tipp auf Läuten.';
     else if(n<picked.length){
       picked=picked.slice(0,n);
       feedback='Ein Teil der Glockenfolge war vertauscht. Die goldene Glocke hilft dir beim nächsten Platz.';
     }else feedback='Die goldene Glocke hilft dir beim nächsten Platz.';
   }else{feedback='Schau auf die goldene Markierung. Gemeinsam schafft ihr das!';}
   render();
 });
 app.querySelectorAll('[data-choice]').forEach(b=>b.addEventListener('click',()=>choose(Number(b.dataset.choice),b)));
}
function checkCode(){
 if(!isCodePuzzle()||solved||!heard)return;
 const s=STATIONS[step-1];
 if(picked.length!==s.childCorrect.length)return;
 if(picked.every((v,i)=>v===s.childCorrect[i])){
   solved=true;errors=0;hint=0;feedback='Kling, klang, kling! Die Glockenfolge stimmt. Die Tür geht auf!';render();
   app.querySelector('.reading-card')?.scrollIntoView({block:'start',behavior:'auto'});
 }else{
   errors++;hint=errors>=2?2:0;picked=[];
   feedback=errors>=2?'Schaut gemeinsam auf die goldene Markierung.':s.wrong;
   render();
 }
}
function choose(index,button){
 if (page!=='game'||solved||busy||picked.includes(index)||(role==='kind'&&!heard)||choiceImageState(currentOptions())!=='ready')return;
 const s=STATIONS[step-1], adult=role==='oma', answer=adult?[s.adultCorrect]:s.childCorrect;
 if(isCodePuzzle()){
   if(picked.length>=answer.length)return;
   picked.push(index);feedback='';render();return;
 }
 if(index===answer[picked.length]){
   picked.push(index);errors=0;hint=0;
   solved=picked.length===answer.length;
   feedback=solved?(adult?'Das Schlossbuch ist bereit.':'Wunderbar, das war richtig!'):'Genau! Jetzt kommt das nächste Bild.';
   render();
   if(solved) app.querySelector('.reading-card')?.scrollIntoView({block:'start',behavior:'auto'});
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
