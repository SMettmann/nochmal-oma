'use strict';
// Original cooperative adventure – no accounts, tracking or live sync.
const PROLOG = "Früher, so erzählt man sich im Hafen, gab es zwei Piraten, die auf dem Meer miteinander um die Wette fuhren: Käpt'n Donnerbart und die Rote Welle. Wenn ihre Boote vor der kleinen Insel gegenüber dem Hafen lagen, hörte man manchmal ein gewaltiges Donnern. Was die beiden dort trieben, wusste niemand so genau.\n\nMats ist sieben und verbringt die Ferien am Meer bei seiner Uroma Wilma und seiner Tante Jette. Wilma sitzt am liebsten am Fenster. Auf ein Stück Papier hat sie sich ein Spielfeld gezeichnet, auf dem sie mit Muscheln gegen sich selbst spielt. An einer Schnur um ihren Hals trägt sie ein kleines rotes Holzschiff.\n\n„Warst du auch schon einmal auf der Insel dort drüben?“, fragt Mats, wenn sie ihm von früher erzählt. Wilma lächelt dann immer ein bisschen wehmütig. „Das ist eine lange Geschichte.“\n\nIn der letzten Nacht hat ein Sturm die Wellen bis hoch an den Strand geworfen. Am nächsten Morgen ist das Meer wieder ruhig. Als Mats mit Jette am Wasser spazieren geht, entdeckt er zwischen den Muscheln eine grüne Flasche mit einem Korken. Darin steckt ein zusammengerolltes Papier.\n\n„Eine echte Flaschenpost!“, ruft Mats. Jette hat zum Glück eine Tasche dabei, in die sie die Flasche vorsichtig stecken.";
const END_STORY = "Am Nachmittag fahren sie zu dritt zurück zum Hafen. Donnerbart heißt eigentlich Emil, wie Mats inzwischen erfahren hat. Er hält das alte Spielbrett auf seinen Knien, damit kein Schiffchen verrutscht.\n\nWilma sitzt am Fenster, als sie hereinkommen. Erst schaut sie Mats an, dann das Brett und schließlich den Mann mit dem weißen Bart.\n\n„Du hast dir aber Zeit gelassen“, sagt sie.\n\n„Ich?“ Emil lacht auf. „Du warst doch dran!“\n\n„Aber ich habe auf deine Flasche gewartet! Ich dachte, du wolltest nicht mehr spielen.“\n\n„Und ich auf deinen Zug!“\n\nMats stellt die alte Flasche auf den Tisch. „Die hat sich wohl irgendwo verklemmt. Vielleicht hat der Sturm letzte Nacht sie endlich wieder freigespült.“\n\nWilma dreht die Flasche vorsichtig in ihren Händen und muss plötzlich lachen. „Dann hat unsere Spielrunde wirklich ganz schön lange gedauert.“\n\n„Du bist also die Rote Welle?“, fragt Mats.\n\n„Das war mein Piratenname, ja.“ Wilma löst die Schnur um ihren Hals und setzt ihr rotes Schiffchen auf den leeren Platz. „Ich habe damals meine Spielfigur mitgenommen, weil ich beim nächsten Zug wieder selbst bestimmen wollte, wo sie hinfährt.“\n\nEmil beugt sich übers Brett. Wilma schiebt das Schiffchen drei Felder weiter.\n\n„Gewonnen!“, ruft sie.\n\n„Wie hast du DAS gemacht?“\n\n„Ich hatte viel Zeit zum Üben.“\n\nMats und Jette prusten vor Lachen. Emil rückt seinen Stuhl heran. „Revanche! Aber diesmal spielen wir alle vier zusammen. Und die nächste Einladung schicken wir nicht per Flaschenpost.“\n\nSeitdem klopfen die vier manchmal auf den Gong, wenn sie sich auf der Insel treffen. Im Hafen hört man dann das alte Donnern. Mats muss jedes Mal grinsen, denn jetzt kennt er das Geheimnis der Pirateninsel.";
const STATIONS = [
  {
    "name": "Die Flaschenpost",
    "emblem": "✉️",
    "place": "Die Karte aus der Flasche",
    "hintIcons": "👢",
    "hint": "Die Insel auf der Karte sieht wie ein Stiefel aus.",
    "intro": "Jette setzt sich mit Mats auf eine Bank am Strand und zieht den Korken aus der Flasche. Das Papier ist erstaunlich gut erhalten, obwohl außen an der Flasche schon kleine Muscheln festgewachsen sind.\n\nAls Mats das Papier vorsichtig glattstreicht, sieht er eine Insel, die eine ganz merkwürdige Form hat. Das übrige Papier ist noch einmal gefaltet.\n\n„Ich glaube, ich weiß, welche Insel das ist“, sagt Jette. „Aber beschreib mir mal ihre Form.“",
    "childPrompt": "Welche Form hat die Insel auf der Karte?",
    "adultPrompt": "Welche Form hat die Insel auf der Karte?",
    "adultOptions": [
      {
        "symbol": "",
        "label": "Herzförmige Insel",
        "visual": "heart-island"
      },
      {
        "symbol": "",
        "label": "Stiefelförmige Insel",
        "visual": "boot-island"
      },
      {
        "symbol": "",
        "label": "Runde Insel",
        "visual": "round-island"
      }
    ],
    "adultCorrect": 1,
    "storyHint": "„Ein Stiefel!“, ruft Mats. „Die Stiefelinsel sieht von oben bestimmt genauso aus.“\n\nMats klappt den Rest des Papiers auf. An der Küste der Insel sind drei Zeichen eingezeichnet. Jette nimmt ihr altes Halstuch ab, das Wilma ihr vor vielen Jahren geschenkt hat. Am Rand sind genau solche kleinen Zeichen aufgestickt. Neben jedem Zeichen ist ein erklärendes Bild.\n\n„Die Zacken stehen für Felsen im Wasser, die große Welle für unruhiges Wasser. Und der Anker bedeutet: Hier können wir sicher mit dem Boot anlegen“, erklärt Jette. „Welchen Weg auf der Karte nehmen wir also?“",
    "childOptions": [
      {
        "symbol": "",
        "label": "Boot zu den Felsen",
        "pattern": [
          "⛵",
          "➜",
          "⛰️"
        ]
      },
      {
        "symbol": "",
        "label": "Boot zur großen Welle",
        "pattern": [
          "⛵",
          "➜",
          "🌊"
        ]
      },
      {
        "symbol": "",
        "label": "Boot zum Anker",
        "pattern": [
          "⛵",
          "➜",
          "⚓"
        ]
      }
    ],
    "childCorrect": [
      2
    ],
    "wrong": "Welches Zeichen verrät, wo Jette mit dem Boot anlegen kann?",
    "success": "„Zum Anker!“, sagt Mats.\n\nJette lächelt. „Du hast die Karte und ich habe den Schlüssel zu den Zeichen. Wir sind ein richtig gutes Team.“\n\nSie sagen Wilma Bescheid, ziehen ihre Schwimmwesten an und fahren mit Jettes Boot zur Insel. Jette legt am kleinen öffentlichen Steg an. Mats wartet, bis sie ihm die Hand reicht. Gemeinsam gehen sie an Land. Nun wollen sie herausfinden, wohin die Karte führt."
  },
  {
    "name": "Das Ungeheuer am Strand",
    "emblem": "🦀",
    "place": "Der Strand mit dem seltsamen Ungeheuer",
    "hintIcons": "🪵",
    "hint": "Das Ungeheuer besteht aus Treibholz und Kochtöpfen.",
    "intro": "Ein paar Schritte hinter dem Steg bleibt Mats stehen. Zwischen den Büschen steht ein großes Ungeheuer mit offenem Maul. Es bewegt sich allerdings überhaupt nicht.\n\nJette schmunzelt. „Schau mal genau hin. Das ist gar kein echtes Tier.“\n\nMats betrachtet seinen Kopf und die seltsamen runden Dinge auf seinem Rücken. Jetzt muss auch er lachen.",
    "childPrompt": "Woraus ist das Ungeheuer gebaut?",
    "adultPrompt": "Woraus ist das Ungeheuer gebaut?",
    "adultOptions": [
      {
        "symbol": "",
        "label": "Treibholz und Kochtöpfe",
        "visual": "wood-monster"
      },
      {
        "symbol": "",
        "label": "Steine",
        "visual": "stone-monster"
      },
      {
        "symbol": "",
        "label": "Stoff und Kissen",
        "visual": "fabric-monster"
      }
    ],
    "adultCorrect": 0,
    "storyHint": "„Aus Holz und alten Töpfen!“, ruft Mats. „Da hat sich jemand einen Scherz erlaubt.“\n\nDas Ungeheuer ist auch auf der Karte zu sehen, zusammen mit einem Pfeil. In Pfeilrichtung wachsen Palmen. Auf der anderen Seite steht hohes Schilf. Dazwischen führt ein dritter Weg geradeaus über den Sand.\n\nUnter dem Pfeil auf der Karte entdeckt Mats einen winzigen Krebs. Jette sucht auf ihrem Halstuch. Dort zeigt ein Krebs neben einem Pfeil in die Gegenrichtung.\n\n„Der Krebs heißt: Gehe genau in die entgegengesetzte Richtung. Wenn der Pfeil also nach links zu den Palmen zeigt, musst du nach rechts schauen“, erklärt Jette.",
    "childOptions": [
      {
        "symbol": "",
        "label": "Links zu den Palmen",
        "pattern": [
          "⬅️",
          "🌴"
        ]
      },
      {
        "symbol": "",
        "label": "Rechts zum Schilf",
        "pattern": [
          "➡️",
          "🌾"
        ]
      },
      {
        "symbol": "",
        "label": "Geradeaus über den Sand",
        "pattern": [
          "⬆️",
          "🏖️"
        ]
      }
    ],
    "childCorrect": [
      1
    ],
    "wrong": "Der Krebs dreht die Richtung um. Wohin führt der Weg auf der anderen Seite?",
    "success": "Mats zeigt nach rechts. Zwischen den Schilfhalmen entdecken sie einen schmalen, gut begehbaren Pfad.\n\n„Wer das Geheimzeichen nicht kennt, würde bei den Palmen nach einem Weg suchen“, sagt Jette.\n\n„Dann wollten die Piraten wohl nicht, dass jeder hier vorbeikommt“, überlegt Mats.\n\nSie folgen dem Pfad durch das Schilf, bis das Grün der Blätter plötzlich in helles Sonnenlicht übergeht."
  },
  {
    "name": "Das Donnern im Wald",
    "emblem": "🔔",
    "place": "Die Lichtung mit dem Gong",
    "hintIcons": "🟤",
    "hint": "Zwischen den Bäumen hängt eine runde Metallscheibe.",
    "intro": "Vor ihnen liegt eine Lichtung. Zwischen zwei Bäumen hängt an dicken Seilen etwas Großes, Rundes. Daneben lehnt ein kleiner Holzschlägel.\n\nMats hat so etwas im Hafen noch nie gesehen. Vorsichtig zeigt er darauf. „Was ist das denn, Jette?“",
    "childPrompt": "Was hängt zwischen den Bäumen?",
    "adultPrompt": "Was hängt zwischen den Bäumen?",
    "adultOptions": [
      {
        "symbol": "",
        "label": "Eine Trommel",
        "visual": "drum"
      },
      {
        "symbol": "",
        "label": "Eine Glocke",
        "visual": "bell"
      },
      {
        "symbol": "",
        "label": "Eine runde Metallscheibe",
        "visual": "gong"
      }
    ],
    "adultCorrect": 2,
    "storyHint": "„Das ist ein Gong“, erklärt Jette. Sie zeigt Mats, wie man mit dem Schlägel ganz leicht dagegen klopft.\n\nWummmm!\n\nMats reißt die Augen auf. „Das hört sich bestimmt genauso an wie das Donnern aus den Geschichten vom Hafen! Vielleicht waren die Piraten gar nicht so furchteinflößend.“\n\nAuf der Karte führt der Weg zu zwei Zeichen: einer Wellenlinie und einem Bogen darüber. Jette zeigt ihm die passenden Zeichen auf dem Halstuch. Die Welle bedeutet Wasser, der Bogen darüber, dass der Weg oben hinüberführt.\n\n„Wasser und oben drüber“, murmelt Mats. „Was könnte damit gemeint sein?“",
    "childOptions": [
      {
        "symbol": "",
        "label": "Eine Brücke über den Bach",
        "visual": "bridge"
      },
      {
        "symbol": "🛶",
        "label": "Ein Boot auf dem Wasser"
      },
      {
        "symbol": "💧",
        "label": "Ein Weg durch das Wasser"
      }
    ],
    "childCorrect": [
      0
    ],
    "wrong": "Was führt über das Wasser, ohne dass ihr hineingehen müsst?",
    "success": "Hinter den Bäumen plätschert tatsächlich ein Bach. Darüber führt eine stabile kleine Holzbrücke mit Geländer.\n\nJette schaut auf die frisch gestrichenen Bretter. „Obwohl die Flasche schon so alt ist, kümmert sich hier jemand um den Weg.“\n\n„Vielleicht jemand, der das Geheimnis kennt“, flüstert Mats.\n\nAuf der anderen Seite der Brücke steht eine kleine hölzerne Hütte mit offener Tür."
  },
  {
    "name": "Die Hütte der Piraten",
    "emblem": "⚡",
    "place": "Die offene Hütte",
    "hintIcons": "🎩",
    "hint": "Zwei Piratenhüte hängen nebeneinander.",
    "intro": "„Hallo?“, ruft Jette von draußen. Niemand antwortet. Auf der Bank liegt ein frisch gefalteter Lappen. An der Wand hängen zwei Dinge so dicht nebeneinander, als hätten sie immer jemandem gehört, der gemeinsam mit dem anderen hierherkam.\n\nMats staunt. Beide tragen ein Zeichen, das ihn an die Geschichten aus dem Hafen erinnert.",
    "childPrompt": "Was hängt an der Wand in der Hütte?",
    "adultPrompt": "Was hängt an der Wand in der Hütte?",
    "adultOptions": [
      {
        "symbol": "",
        "label": "Zwei Piratenstiefel",
        "visual": "boots"
      },
      {
        "symbol": "",
        "label": "Zwei Piratenhüte",
        "visual": "hats"
      },
      {
        "symbol": "",
        "label": "Zwei Papierrollen",
        "visual": "scrolls"
      }
    ],
    "adultCorrect": 1,
    "storyHint": "„Auf dem schwarzen Hut ist ein Blitz und auf dem roten eine Welle“, sagt Mats. „Das müssen die Hüte von Käpt'n Donnerbart und der Roten Welle sein! Aber warum hängen die hier zusammen?“\n\nDer Weg auf der Karte endet an der Hütte. Dafür erkennt Mats am linken und rechten Papierrand je ein halbes Bild. Jette findet auf ihrem Tuch das Zeichen für Zusammenfalten: zwei Teile, die sich berühren.\n\nMats biegt das Papier so, dass die beiden Ränder aneinanderstoßen. Jetzt sieht er, wie die zwei Bildhälften zusammenpassen. Die eine hat einen vorgestreckten Kopf und zwei kurze Füße; die andere einen runden Panzer, zwei weitere Füße und einen kleinen Schwanz.\n\n„Das ist bestimmt ein Tier, das seinen Panzer auf dem Rücken trägt“, sagt Mats.",
    "childOptions": [
      {
        "symbol": "🐌",
        "label": "Schnecke"
      },
      {
        "symbol": "🐟",
        "label": "Fisch"
      },
      {
        "symbol": "🐢",
        "label": "Schildkröte"
      }
    ],
    "childCorrect": [
      2
    ],
    "wrong": "Welches Tier hat vier Füße und einen runden Panzer auf dem Rücken?",
    "success": "„Eine Schildkröte!“ Mats hält die Karte hoch und schaut sich um.\n\nHinter dem Haus führt ein bequemer Weg zu einem großen grauen Felsen. Sein runder Rücken und der längliche Stein davor sehen tatsächlich aus wie eine Schildkröte.\n\n„Deshalb musste man die Karte zusammenfalten“, sagt Mats. „Sonst wären wir nie auf die Idee gekommen, dort nachzusehen.“\n\nAm Fuß des Felsens sehen sie ein kleines Holzhaus mit einer ganz besonderen Tür."
  },
  {
    "name": "Die Tür mit den Zeichen",
    "emblem": "🔐",
    "place": "Das Haus am Schildkrötenfelsen",
    "hintIcons": "🔘",
    "hint": "An der Tür sind drei runde Drehscheiben.",
    "intro": "Das kleine Haus ist direkt neben dem Schildkrötenfelsen gebaut. Mats schaut sich die Tür genauer an. Ein Schlüsselloch kann er nicht finden. Stattdessen ist dort etwas Seltsames aus Holz angebracht. Jette zeigt auf die Dinge, die sich bewegen lassen.\n\n„Ich glaube, die Piraten haben sich etwas ausgedacht, damit nur ihre Freunde das Haus öffnen können“, sagt Jette.",
    "childPrompt": "Was könnt ihr an der Tür drehen?",
    "adultPrompt": "Was könnt ihr an der Tür drehen?",
    "adultOptions": [
      {
        "symbol": "🗝️",
        "label": "Schlüssel"
      },
      {
        "symbol": "🔔",
        "label": "Glocken"
      },
      {
        "symbol": "",
        "label": "Drei runde Drehscheiben",
        "pattern": [
          "◉",
          "◉",
          "◉"
        ]
      }
    ],
    "adultCorrect": 2,
    "storyHint": "„Drei runde Drehscheiben!“, ruft Mats. Beim Drehen erscheinen in der Mitte immer wieder andere kleine Zeichen. Mats erkennt unter anderem Schiffe, Blitze und Wellen, aber er weiß nicht, welche zuerst kommen müssen.\n\nJette betrachtet den Rand ihres Tuchs. An einer Stelle ist immer wieder dieselbe Folge gestickt. Bisher hat sie gedacht, das sei nur eine hübsche Verzierung.\n\n„Schau mal, die Zeichen wiederholen sich“, sagt sie. „Als Erstes der Blitz, danach die Welle und zum Schluss das kleine Schiff.“\n\nMats nickt. Der Blitz war auf Donnerbarts Hut, die Welle auf dem roten. Ob das Schloss wirklich aufgeht, wenn er die Zeichen in dieser Reihenfolge einstellt?",
    "childOptions": [
      {
        "symbol": "⛵",
        "label": "Schiff"
      },
      {
        "symbol": "⚡",
        "label": "Blitz"
      },
      {
        "symbol": "🌊",
        "label": "Welle"
      }
    ],
    "childCorrect": [
      1,
      2,
      0
    ],
    "wrong": "Hör noch einmal auf die Reihenfolge: Was kommt jetzt?",
    "success": "Mats dreht die erste Scheibe zum Blitz, die zweite zur Welle und die dritte zum Schiff.\n\nKlick!\n\nDann lässt sich die Tür öffnen. Jette schaut hinein. Durch ein Fenster fällt ein breiter Sonnenstreifen auf einen Tisch. Davor stehen zwei alte, weich gepolsterte Stühle.\n\n„Das ist ja ein richtig gemütliches Versteck“, sagt Mats. „Aber wo ist der Schatz?“"
  },
  {
    "name": "Das Geheimnis im Haus",
    "emblem": "⛵",
    "place": "Das geheime Spielzimmer",
    "hintIcons": "🎲",
    "hint": "Auf dem Tisch steht ein Brettspiel mit kleinen Schiffen.",
    "intro": "Mats schaut sich in dem kleinen Haus um. Hier glänzt kein Gold. Mats ist einen Moment lang fast enttäuscht. Dann fällt ihm etwas auf, das mitten auf dem Tisch steht.\n\nEs sieht aus, als hätten zwei Menschen gerade dort gesessen und wären nur kurz aufgestanden. Auf dem Holz ist ein Muster aus vielen Feldern zu sehen, und kleine rote und blaue Dinge stehen darauf.",
    "childPrompt": "Was steht auf dem Tisch?",
    "adultPrompt": "Was steht auf dem Tisch?",
    "adultOptions": [
      {
        "symbol": "🎲",
        "label": "Ein Brettspiel mit Schiffen"
      },
      {
        "symbol": "🎂",
        "label": "Eine Torte"
      },
      {
        "symbol": "📦",
        "label": "Eine Schatzkiste"
      }
    ],
    "adultCorrect": 0,
    "storyHint": "„Ein Brettspiel!“, ruft Mats. „Mit zwei Flotten aus winzigen Holzschiffen. Die Piraten waren vielleicht gar keine Feinde. Die haben hier miteinander gespielt!“\n\nAuf der einen Seite stehen drei blaue Schiffe. Aber auf der anderen Seite stehen nur zwei rote Schiffchen. Das dritte fehlt!\n\nMats erinnert sich plötzlich an das winzige rote Holzschiff, das Wilma an ihrer Schnur trägt. Jette lächelt. „Denk mal nach: Welche kleine Figur trägt Wilma immer bei sich?“",
    "childOptions": [
      {
        "symbol": "",
        "label": "Blaue Schiffskette",
        "pattern": [
          "🔵",
          "⛵"
        ]
      },
      {
        "symbol": "",
        "label": "Rote Muschelkette",
        "pattern": [
          "🔴",
          "🐚"
        ]
      },
      {
        "symbol": "",
        "label": "Rote Schiffskette",
        "pattern": [
          "🔴",
          "⛵"
        ]
      }
    ],
    "childCorrect": [
      2
    ],
    "wrong": "Welches Schiffchen fehlt bei den roten Figuren?",
    "success": "„Uromas rotes Schiff!“, ruft Mats.\n\nDa hört er Schritte vor der Tür. Ein alter Mann mit weißem Bart steht dort, mit einem Pinsel und einem Farbeimer. Er lächelt freundlich, als er Jette und Mats sieht.\n\n„Hat da jemand Wilma gesagt?“, fragt er.\n\nMats erzählt ihm von der Flaschenpost und dem Halstuch. Der Mann setzt sich auf einen Stuhl. „Ich bin Donnerbart“, sagt er. „Wilma und ich haben hier früher heimlich gespielt. Wir haben den Gong benutzt, damit alle dachten, wir würden draußen ein großes Seefahrerabenteuer erleben und uns in Ruhe ließen. Unsere Einladungen verschlüsselten wir auf Karten. Manchmal legten wir eine neue Rätselspur, und wenn einer seinen Zug gemacht hatte, schickte er dem anderen die Karte in einer Flasche. So hieß es: Jetzt bist du dran!“\n\nEr schaut auf das Spielbrett. „Beim letzten Mal habe ich die Flasche geschickt, aber Wilma kam nicht mehr. Wir hatten vereinbart, immer erst auf die Einladung zu warten. Nach vielen Wochen dachte ich, sie hätte keine Lust mehr. Und ich war wohl zu stur, um nachzufragen. Trotzdem habe ich unser Spielzimmer jeden Sommer in Ordnung gehalten.“\n\nMats holt die alte Flasche aus Jettes Tasche. „Die ist erst heute am Strand angekommen.“\n\nDonnerbart betrachtet sie mit großen Augen. Jette fragt: „Möchtest du mit uns zu Wilma fahren? Ich glaube, da wartet noch jemand auf seinen Spielzug.“"
  }
];
const ADULT_HELP = [
  "Vergleicht den Umriss der Insel mit den drei Formen.",
  "Achtet besonders auf den Kopf und den Bauch des Ungeheuers.",
  "Ist das Ding länglich, hohl oder eine flache runde Scheibe?",
  "Schaut auf die beiden Dinge, die nebeneinander an der Wand hängen.",
  "Welche drei runden Dinge sitzen direkt nebeneinander an der Tür?",
  "Schaut auf das Muster aus Feldern und die kleinen Schiffe."
];
const LISTEN_HELP = [
  "Welches Zeichen steht auf Jettes Tuch neben einem sicheren Anlegeplatz?",
  "Wenn der Pfeil nach links zeigt und ein Krebs dabei ist, wohin geht ihr?",
  "Was führt oben über einen Bach?",
  "Welches Tier passt zu Kopf, vier Füßen, Panzer und kleinem Schwanz?",
  "Erst das Zeichen auf Donnerbarts Hut, dann das Zeichen auf dem roten Hut, und zum Schluss?",
  "Welche Farbe und welche Form hat Wilmas kleine Spielfigur?"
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
const choiceAtlas='assets/piraten-symbole.webp';
function choiceImagePaths(options){
 return [...new Set(options.filter(o=>o.visual).map(o=>choiceAtlas))];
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
   <div class="home-art"><img alt="Flaschenpost am Strand einer geheimnisvollen Pirateninsel" src="assets/piraten-cover.webp"><div class="art-caption">Eine Flaschenpost, eine Insel und ein großes Geheimnis.</div></div>
   <div class="home-content">
    <div class="eyebrow">Kollektion 1 · Abenteuer 05 · Testversion 0.1</div>
    <h1>Das Geheimnis der Pirateninsel</h1>
    <p class="lead">Eine Flaschenpost führt euch auf eine geheimnisvolle Insel. Entschlüsselt Zeichen und folgt der Karte – nur gemeinsam entdeckt ihr, was die Piraten dort verborgen haben.</p>
    <div class="chips"><span>2 Spieler</span><span>6–7 Jahre + Erwachsene</span><span>ca. 20–30 Min.</span></div>
    <p><strong>Wer spielt auf diesem Gerät?</strong></p>
    <div class="role-buttons">
      <a class="role-option" href="${e(url('kind',0))}" data-role="kind"><span class="role-icon">🧭</span><span><strong>Ich bin das Kind</strong><small>Entdecke die Insel und knacke gemeinsam mit deiner Begleitung die Geheimcodes.</small></span><span class="role-arrow" aria-hidden="true">›</span></a>
      <a class="role-option adult" href="${e(url('oma',0))}" data-role="oma"><span class="role-icon">📖</span><span><strong>Ich bin Oma, Opa oder Begleitung</strong><small>Lies die Geschichte aus dem Piratenbuch vor.</small></span><span class="role-arrow" aria-hidden="true">›</span></a>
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
   <div><img src="assets/piraten-cover.webp" alt="Flaschenpost an der Pirateninsel"></div>
   <div class="intro-body">
    <span class="role-pill">${adult?'📖 Piratenbuch':'🧭 Insel-Entdecker'}</span>
    <h1>${adult?'Du hast das Piratenbuch!':'Du bist Insel-Entdecker!'}</h1>
    ${adult?`<div class="invite"><strong>Zuerst: Ruft euch an.</strong><p>Schick diesen Link an dein Enkelkind. Damit öffnet sich direkt die Kinderrolle. Ein Telefonanruf mit Lautsprecher reicht.</p><button class="secondary copy-link" data-copy="kind">Link fürs Kind kopieren</button></div>`:''}
    <div class="role-guide"><strong>${adult?'So spielt ihr zusammen':'So entdeckt ihr die Insel'}</strong>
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
 if(opt.pattern)return `<span class="piraten-code" aria-hidden="true">${opt.pattern.map(v=>`<span>${e(v)}</span>`).join('')}</span>`;
 if(opt.visual) return `<span class="piraten-picto ${e(opt.visual)}${small?' mini':''}" aria-hidden="true"><span class="p-shape"></span><span class="p-detail"></span><span class="p-extra"></span></span>`;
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
 const art=adult?`<div class="scene-adult"><div class="book-page"><div class="book-symbol" aria-hidden="true">📖 ${s.emblem}</div><strong>Euer Piratenbuch</strong><small>Kapitel ${step} · Nur für dich</small></div></div>`:
 `<div class="scene-art scene-${step-1}" role="img" aria-label="${e(s.place + ". " + s.hint)}"></div>`;
 const choices=choiceSetMarkup(options,options.length===4?'four':!adult&&s.childCorrect.length>1?'sequence-options':'');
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
 return `<div class="role-status"><span class="role-pill">${adult?'📖 Piratenbuch':'🧭 Insel-Entdecker'}</span><div class="progress-dots" aria-label="Station ${step} von 6">${progress}<span>${step}/6</span></div></div>
 <section class="stage ${adult?'adult-stage':'child-stage'}">
 <aside class="story-panel">${art}<div class="story-caption"><span>${s.emblem}</span><span>${e(adult?'Piratenbuch · '+s.name:s.place)}</span></div></aside>
 <div class="game-panel">
 <div class="stage-head"><span class="station-emblem" aria-hidden="true">${s.emblem}</span><div><div class="eyebrow">Kapitel ${step} von 6</div><h1>${e(s.name)}</h1></div></div>
 ${body}
 <div class="feedback" role="status" aria-live="polite">${e(feedback)}</div>
 <div class="tools"><button class="secondary" id="prev">${step===1?'← Zum Anfang':'← Voriges Kapitel'}</button>${!solved?`<button class="secondary" id="help">💡 Hilfe</button>` :''}</div>
 <details class="chapter-recovery"><summary>Seid ihr in verschiedenen Kapiteln?</summary><p>Vergleicht die Kapitelnummern miteinander. Wählt nur dann hier das gleiche Kapitel. Es startet auf diesem Gerät von vorn.</p><div class="chapter-jump">${STATIONS.map((st,i)=>`<button class="secondary" data-jump="${i+1}" aria-label="Kapitel ${i+1}: ${e(st.name)}"${step===i+1?' aria-current="step"':''}>${i+1}</button>`).join('')}</div></details>
 </div></section>`;
}
function endView(){
 return `<section class="end"><img src="assets/piraten-finale.webp" alt="Das Geheimnis der Pirateninsel ist gelüftet."><div class="end-body"><div class="eyebrow">Gemeinsam geschafft</div><h1>Das Geheimnis ist gelüftet!</h1><div class="end-story reading-card"><span class="reading-heading">${role==='oma'?'📖 Laut vorlesen · Ende':'📖 Die Geschichte endet'}</span><p class="reading-text">${e(END_STORY)}</p></div><div class="reader-controls end-greeting"><b>Euer Piratengruß</b><p>Wenn ihr Lust habt, formt mit eurer Hand ein Fernrohr, schaut euch an und winkt. Vielleicht wird das euer eigener Piratengruß für den nächsten Anruf.</p></div><div class="end-btns"><button class="primary" id="again">Das Abenteuer noch mal!</button><button class="secondary" id="return">Zur Startseite</button><button class="secondary" id="last-chapter">← Zum letzten Kapitel</button></div><p class="lead" style="font-size:14px">Danke, dass ihr dieses Abenteuer testet!</p></div></section>`;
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
 on('heard',()=>{heard=true;hint=0;feedback='';render();app.querySelector('.child-challenge')?.scrollIntoView({block:'nearest',behavior:'smooth'});app.querySelector('[data-choice]')?.focus();});
 on('retry-images',()=>{preloadChoiceImages(currentOptions(),true);render();});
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
 if (page!=='game'||solved||busy||picked.includes(index)||(role==='kind'&&!heard)||choiceImageState(currentOptions())!=='ready')return;
 const s=STATIONS[step-1], adult=role==='oma', answer=adult?[s.adultCorrect]:s.childCorrect;
 if(index===answer[picked.length]){
   picked.push(index);errors=0;hint=0;
   solved=picked.length===answer.length;
   feedback=solved?(adult?'Das Piratenbuch ist bereit.':'Wunderbar, das war richtig!'):'Genau! Jetzt kommt das nächste Bild.';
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
