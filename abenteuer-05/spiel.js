'use strict';
// Original cooperative adventure – no accounts, tracking or live sync.
const PROLOG = "Der Mond ist nicht aus Käse. Oma Käthe hat nachgesehen. Sie ist Kapitänin einer Mondstation, in der ihr Enkel Juri seine Ferien verbringt. Unter der großen Glaskuppel kann er viel höher hüpfen als zu Hause auf der Erde.\n\nDoch heute hat Juri keine Lust zu hüpfen. Er wartet auf seinen Freund Knut, den großen Mondroboter. Gestern hat Knut ihn noch so behutsam auf seiner großen Hand hochgehoben, dass Juri durch ein hohes Fenster die blaue Erde sehen konnte. Heute ist Knut nicht nach Hause gekommen. Normalerweise meldet er sich pünktlich, aber seit dem Mittag hört man von ihm keinen einzigen Piep. Auch sein kleiner Roboterfreund Floh fehlt an der Ladestation. Die beiden sind fast immer zusammen unterwegs.\n\n„Knut steckt bestimmt irgendwo fest“, sagt Oma Käthe. „Sein Rücken ist voller Sonnenplatten. Damit sammelt er Strom. Doch wenn er lange im Schatten bleibt, wird er müde und schläft schließlich ein. Wir sollten ihn suchen.“\n\nJuri ist sofort bereit. Seinen Helm hat er auch schon aufgesetzt. Er sitzt verkehrt herum.";
const END_STORY = "Auf dem Rückweg fährt Knut wieder aus eigener Kraft. Floh sitzt auf seiner Schulter und erzählt von dem Krater, der mit jedem Mal ein bisschen tiefer wird. Über ihnen hängt die Erde am dunklen Himmel, blau und wunderschön. Juri winkt hinauf, falls dort gerade jemand herüberschaut.\n\nIn der Mondstation muss Oma Käthe noch ihren Bericht schreiben. „Roboter Knut steckte fest“, liest sie vor. Juri räuspert sich. Da streicht sie die letzten beiden Wörter durch und schreibt stattdessen: „Roboter Knut hielt fest.“\n\n„Und wir haben zusammen beide nach Hause gebracht“, sagt Juri stolz. Oma Käthe lächelt. „Ohne deine Augen hätte ich das nicht geschafft.“\n\nSpäter ist es ganz ruhig unter der Glaskuppel. Juri schaut noch einmal bei der Ladestation vorbei. Knut und Floh stehen nebeneinander und tanken Strom. Beide sind eingeschlafen. Aber Knuts Hand ist noch geschlossen, und darin liegt ein Ende von Flohs blauem Seil.\n\nDas andere Ende hat Floh.\n\nNur zur Sicherheit.";
const STATIONS = [
  {
    "name": "Das letzte Bild",
    "emblem": "📷",
    "place": "Knuts letztes Foto",
    "hintIcons": "⛰️",
    "hint": "Ein Berg mit genau zwei Spitzen.",
    "intro": "„Wo sollen wir denn suchen?“, fragt Juri. „Der Mond ist riesig!“\n\nOma Käthe schaltet den Bildschirm ein. Bevor Knut verstummte, hatte er noch ein Foto geschickt. Eigentlich wollte er die Landschaft fotografieren, doch sein eigener Daumen ist ihm ein bisschen ins Bild geraten.\n\nHinter dem Daumen ist ein Berg zu sehen, der eine ganz besondere Form hat. Wie sieht er aus?",
    "childPrompt": "Welche Form hat der Berg auf Knuts Foto?",
    "adultPrompt": "Welche Form hat der Berg auf Knuts Foto?",
    "adultOptions": [
      {
        "symbol": "",
        "label": "Runder Berg",
        "visual": "round-mountain"
      },
      {
        "symbol": "",
        "label": "Berg mit zwei Spitzen",
        "visual": "double-mountain"
      },
      {
        "symbol": "",
        "label": "Berg mit Loch",
        "visual": "hole-mountain"
      }
    ],
    "adultCorrect": 1,
    "storyHint": "„Zwei Spitzen!“, sagt Oma Käthe. „Das ist der Doppelberg. Dort gibt es Stellen mit tiefem, weichem Mondstaub. Vielleicht steckt Knut mit seinen Rädern darin fest.“\n\nIn der Garage wartet ihr Mondkäfer, ein Fahrzeug mit dicken Rädern und einer dichten Kabine. An der Wand hängen eine große Schaufel, ein Besen und ein Rettungskran. Der Kran hat einen Greifhaken, der sich wie eine Hand öffnen und fest schließen kann. An einer großen Rolle sitzt sein Seil. Diese Rolle nennt man Winde, denn sie wickelt das Seil auf, wenn der Kran etwas hochzieht.\n\nJuri überlegt. „Knut ist schwer wie ein Klavier. Wenn ein Rad feststeckt, können wir ihn nicht einfach mit einem Besen freifegen. Mit dem Rettungskran können wir ihn aus dem Staub ziehen.“",
    "childOptions": [
      {
        "symbol": "🪏",
        "label": "Schaufel"
      },
      {
        "symbol": "🧹",
        "label": "Besen"
      },
      {
        "symbol": "",
        "label": "Rettungskran mit Greifhaken",
        "visual": "crane"
      }
    ],
    "childCorrect": [
      2
    ],
    "wrong": "Welches Werkzeug kann den großen Roboter herausziehen?",
    "success": "Klack! Schon sitzt der Kran auf dem Mondkäfer. Juri nimmt den schief sitzenden Helm wieder ab; sie bleiben ja in der dichten Kabine. Er klettert auf den Platz am großen Fenster, Oma Käthe setzt sich neben ihn ans Steuer. Sie muss den Mondkäfer, den Kran und die vielen Anzeigen im Blick behalten. Juri kann ihr helfen, den Weg und die Spuren vor ihnen besonders genau zu beobachten.\n\n„Du bist meine Augen“, sagt Oma Käthe. Langsam öffnet sich das Tor der Garage, und in ihrer dichten Kabine rollen sie hinaus in den grauen Staub."
  },
  {
    "name": "Spuren im Mondstaub",
    "emblem": "🔎",
    "place": "Zwei Spuren im Mondstaub",
    "hintIcons": "〰️",
    "hint": "Direkt neben der breiten Spur verläuft eine schmale Radspur.",
    "intro": "Am Doppelberg sieht der Mondboden aus wie ein riesiger Parkplatz. Weil es hier keinen Regen und keinen Wind wie auf der Erde gibt, können Spuren sehr lange im Staub bleiben.\n\nJuri drückt die Nase fast ans Fenster. Eine breite Radspur führt am Berg entlang. Direkt daneben ist noch etwas im Staub zu erkennen. Was siehst du?",
    "childPrompt": "Was liegt neben der breiten Radspur?",
    "adultPrompt": "Was liegt neben der breiten Radspur?",
    "adultOptions": [
      {
        "symbol": "",
        "label": "Schmale Radspur",
        "visual": "thin-track"
      },
      {
        "symbol": "👣",
        "label": "Fußabdrücke"
      },
      {
        "symbol": "🪨",
        "label": "Runder Stein"
      }
    ],
    "adultCorrect": 0,
    "storyHint": "„Eine ganz schmale Radspur“, sagt Juri. „Vielleicht ist Floh mit Knut unterwegs gewesen!“\n\n„Das kann sein“, antwortet Oma Käthe. „Doch zuerst müssen wir herausfinden, welche der breiten Spuren wirklich von Knut stammt. Unsere Mondroboter markieren ihre Wege mit kleinen Stempeln im weichen Boden, damit wir ihre Spuren wiederfinden. Knuts Zeichen besteht immer aus zwei Strichen und einem Stern: Strich, Strich, Stern. Dann fängt es von vorne an.“\n\nJuri schaut auf die drei breiten Spuren, die sich vor dem Mondkäfer trennen. Neben jeder Spur entdeckt er solche Zeichen. Nur eine davon hat Knuts Muster. Wenn sie dieser Spur folgen, finden sie heraus, wohin er gefahren ist.",
    "childOptions": [
      {
        "symbol": "",
        "label": "Strich – Stern – Stern",
        "pattern": [
          "bar",
          "star",
          "star"
        ]
      },
      {
        "symbol": "",
        "label": "Strich – Strich – Stern",
        "pattern": [
          "bar",
          "bar",
          "star"
        ]
      },
      {
        "symbol": "",
        "label": "Strich – Strich – Strich",
        "pattern": [
          "bar",
          "bar",
          "bar"
        ]
      }
    ],
    "childCorrect": [
      1
    ],
    "wrong": "Wie war Knuts Zeichen im Mondstaub? Hör noch einmal genau hin.",
    "success": "„Da drüben, Oma! Die Spur führt links um den Berg herum.“\n\nDer Mondkäfer folgt den Strichen und Sternen. Juri bemerkt etwas Seltsames: Auf dem Weg, den sie jetzt gewählt haben, verläuft ebenfalls eine schmale Spur dicht neben Knuts breiter Spur, sogar in jeder Kurve.\n\n„Ich glaube wirklich, dass Floh dabei war“, murmelt er. Hinter dem Doppelberg aber wird der Boden hart, und plötzlich sind beide Spuren verschwunden."
  },
  {
    "name": "Hinter dem Doppelberg",
    "emblem": "🔦",
    "place": "Ein dunkler Streifen auf dem Fels",
    "hintIcons": "◼️",
    "hint": "Ein schwarzer Streifen zieht sich quer über den Mondboden.",
    "intro": "Juri schaut angestrengt nach vorne. „Halt!“, ruft er plötzlich. Oma Käthe bremst so schnell, dass ihr Käsebrot vom kleinen Tischchen rutscht. Juri fängt es gerade noch auf.\n\nQuer vor dem Mondkäfer ist etwas auf dem grauen Boden zu sehen. Noch weiß Juri nicht, ob sie darüber hinwegfahren können. Was liegt vor ihnen?",
    "childPrompt": "Was siehst du quer über dem grauen Felsboden?",
    "adultPrompt": "Was siehst du quer über dem grauen Felsboden?",
    "adultOptions": [
      {
        "symbol": "",
        "label": "Weiße Mauer",
        "visual": "wall"
      },
      {
        "symbol": "",
        "label": "Blauer See",
        "visual": "lake"
      },
      {
        "symbol": "",
        "label": "Schwarzer Streifen",
        "visual": "dark-band"
      }
    ],
    "adultCorrect": 2,
    "storyHint": "„Ein schwarzer Streifen“, sagt Juri. „Ist das nur ein Schatten, oder ist dort ein tiefer Spalt?“\n\n„Gut, dass du so aufmerksam bist“, sagt Oma Käthe. „Ein Schatten auf dem Mond kann sehr dunkel aussehen. Mit der Hupe oder dem Staubwischer können wir nicht herausfinden, ob der Boden darunter fest ist. Aber die große Lampe vorne am Mondkäfer leuchtet weit. Damit kannst du dir die Stelle genauer ansehen, bevor wir weiterfahren.“\n\nJuri greift nach dem Schalter für die Lampe.",
    "childOptions": [
      {
        "symbol": "🔦",
        "label": "Lampe"
      },
      {
        "symbol": "📣",
        "label": "Hupe"
      },
      {
        "symbol": "",
        "label": "Staubwischer",
        "visual": "wiper"
      }
    ],
    "childCorrect": [
      0
    ],
    "wrong": "Was hilft Juri, den dunklen Boden genauer zu sehen?",
    "success": "Ein heller Lichtkegel wandert über den schwarzen Streifen. Links erkennt Juri plötzlich eine scharfe Felskante, hinter der es hinuntergeht. Rechts dagegen leuchtet der feste, zusammenhängende Felsboden auf.\n\n„Links geht es in die Tiefe. Rechts ist der Boden fest!“, ruft er. Oma Käthe folgt seinem Hinweis und fährt ganz langsam über die sichere Stelle am Rand.\n\nAls sie weiterrollen, entdeckt Juri in der Ferne ein kleines rotes Licht."
  },
  {
    "name": "Das rote Licht",
    "emblem": "🔴",
    "place": "Knut am Rand eines Kraters",
    "hintIcons": "🛞",
    "hint": "Alle Räder stehen frei auf festem Fels.",
    "intro": "„Knut!“, ruft Juri. Der große Roboter steht ganz allein am Rand eines gewaltigen Mondkraters. Er bewegt sich nicht, und sein rotes Licht blinkt. Oma Käthe hält mit dem Mondkäfer auf festem Untergrund in sicherem Abstand an.\n\n„Na also, tief im Staub versunken, stimmt’s?“, fragt sie, ohne von ihren Anzeigen aufzuschauen.\n\nJuri betrachtet Knuts Räder. Dann schaut er genauer hin. Wie stehen sie da?",
    "childPrompt": "Wie stehen Knuts Räder?",
    "adultPrompt": "Wie stehen Knuts Räder?",
    "adultOptions": [
      {
        "symbol": "",
        "label": "Räder im tiefen Staub",
        "visual": "wheels-buried"
      },
      {
        "symbol": "",
        "label": "Räder frei auf dem Fels",
        "visual": "wheels-free"
      },
      {
        "symbol": "",
        "label": "Ein Rad fehlt",
        "visual": "wheel-missing"
      }
    ],
    "adultCorrect": 1,
    "storyHint": "„Die stecken überhaupt nicht fest“, sagt Juri. „Alle Räder stehen ganz frei auf dem Felsen!“\n\n„Dann klemmt vielleicht etwas anderes“, vermutet Oma Käthe. Vorsichtig fährt sie den Rettungskran aus. Sein Greifhaken schließt sich am Zugring auf Knuts Rücken. Das Seil vom Kran spannt sich.\n\nDoch bevor Knut sich auch nur ein bisschen bewegt, blinkt sein rotes Licht wild, und er schüttelt den Kopf. „Warte, Oma! Er will nicht, dass wir ihn ziehen!“\n\nNeben Juris Sitz sind ein grüner Hebel, eine gelbe Kurbel und ein roter Knopf für den Notstopp. Mit dem roten Knopf kann Juri den Kran sofort anhalten.",
    "childOptions": [
      {
        "symbol": "",
        "label": "Grüner Hebel",
        "visual": "lever-green"
      },
      {
        "symbol": "",
        "label": "Gelbe Kurbel",
        "visual": "crank-yellow"
      },
      {
        "symbol": "",
        "label": "Roter Stoppknopf",
        "visual": "stop-red"
      }
    ],
    "childCorrect": [
      2
    ],
    "wrong": "Mit welcher Farbe kann Juri den Kran sofort anhalten?",
    "success": "Juri drückt den roten Knopf, und die Winde steht still. Knut hat sich noch keinen Millimeter bewegt. Auch sein Licht blinkt jetzt wieder langsamer.\n\n„Er will gar nicht weg“, sagt Juri verwundert. „Aber warum will jemand nicht gerettet werden?“\n\nOma Käthe öffnet den Greifhaken wieder und fährt den Kran ein. „Das müssen wir uns von der anderen Seite ansehen.“ Sie steuert den Mondkäfer in einem weiten Bogen um Knut herum, ohne dem Kraterrand zu nahe zu kommen."
  },
  {
    "name": "Die andere Seite",
    "emblem": "🪢",
    "place": "Knuts Hand über dem Kraterrand",
    "hintIcons": "🔵",
    "hint": "Knut hält ein straffes blaues Seil.",
    "intro": "Jetzt steht der Mondkäfer so, dass Juri Knuts anderen Arm sehen kann. Knut streckt ihn über den Kraterrand und hält etwas in seiner Roboterhand fest. Es führt hinunter in die Tiefe. Knut bewegt seinen Arm nicht, nicht einmal ein winziges Stück.\n\nWas hält er da fest?",
    "childPrompt": "Was hält Knut über dem Kraterrand fest?",
    "adultPrompt": "Was hält Knut über dem Kraterrand fest?",
    "adultOptions": [
      {
        "symbol": "",
        "label": "Blaues Seil",
        "visual": "rope-blue"
      },
      {
        "symbol": "🪜",
        "label": "Gelbe Leiter"
      },
      {
        "symbol": "🚩",
        "label": "Rote Fahne"
      }
    ],
    "adultCorrect": 0,
    "storyHint": "„Ein blaues Seil“, flüstert Juri. Er richtet die Lampe nach unten. Unten am steilen Hang glimmt ein winziges orangefarbenes Licht.\n\n„Das ist Floh! Oma, Knut steckt gar nicht fest. Er hält fest!“\n\nOma Käthe wird ganz still. „Schau, das Seil liegt auf einer scharfen Felskante. Wenn Knut Floh hochzieht, könnte das Seil reißen. Mit unserem Kran können wir es von der Kante wegheben.“\n\nJuri schaut auf Knuts feste Roboterhand. „Wenn er jetzt loslässt, rutscht Floh doch noch weiter hinunter!“\n\n„Genau“, sagt Oma Käthe. „Wie machen wir es also?“\n\nJuri zeigt auf den Kran. „Zuerst hält unser Kranhaken das blaue Seil fest. Dann öffnet Knut seine Hand, und ganz zum Schluss zieht die Winde Floh nach oben!“",
    "childOptions": [
      {
        "symbol": "",
        "label": "Floh wird hochgezogen",
        "visual": "winch"
      },
      {
        "symbol": "",
        "label": "Kranhaken hält das blaue Seil",
        "visual": "hook-rope"
      },
      {
        "symbol": "",
        "label": "Knut öffnet seine Hand",
        "visual": "open-gripper"
      }
    ],
    "childCorrect": [
      1,
      2,
      0
    ],
    "wrong": "Denk daran, in welcher Reihenfolge Juri die Rettung geplant hat.",
    "success": "„Ein kleines Stück nach links, Oma. Ja, genau da!“\n\nOma Käthe bewegt den Kran, bis der Kranhaken das blaue Seil sicher über der scharfen Kante hält. Am Haken leuchtet ein grünes Licht: Jetzt sitzt das Seil fest. Juri gibt Knut durch das Fenster ein Zeichen. Knut schaut ihn lange an und öffnet dann langsam seine Hand.\n\nFlohs Seil wird jetzt vom Kran gehalten. Die Winde zieht den kleinen Roboter sanft nach oben. Als er endlich wieder auf festem Boden steht, jubelt Juri so laut, dass Oma Käthe lachen muss.\n\nNur Knut bewegt sich nicht. Seit Stunden hat er im Schatten des Doppelbergs gestanden und Floh mit seiner letzten gespeicherten Energie festgehalten. Sein Licht wird schwächer. Nun, da Floh sicher ist, schläft Knut ein."
  },
  {
    "name": "Knut braucht Licht",
    "emblem": "☀️",
    "place": "Floh neben dem schlafenden Knut",
    "hintIcons": "📡",
    "hint": "Floh hält Knuts Antenne mit der roten Kugel hoch.",
    "intro": "Floh rollt um den schlafenden Knut herum und stupst ihn vorsichtig an. Doch Knut rührt sich nicht.\n\nDa hält Floh etwas hoch, damit Juri es durch das Fenster sehen kann. Er hat es die ganze Zeit in seinem kleinen Aufbewahrungsfach gehabt. Was hat Floh gefunden?",
    "childPrompt": "Was hält Floh hoch?",
    "adultPrompt": "Was hält Floh hoch?",
    "adultOptions": [
      {
        "symbol": "🪨",
        "label": "Mondstein"
      },
      {
        "symbol": "",
        "label": "Antenne mit roter Kugel",
        "visual": "antenna"
      },
      {
        "symbol": "⚙️",
        "label": "Zahnrad"
      }
    ],
    "adultCorrect": 1,
    "storyHint": "„Knuts Antenne!“, ruft Juri.\n\nIm Lautsprecher des Mondkäfers knistert es. Floh meldet sich. „Ich wollte Knut nur seine Antenne zurückholen. Sie ist nach dem letzten Foto abgefallen und in den Krater gerollt. Als ich hinterherfuhr, rutschte der Staub unter meinen Rädern weg!“\n\n„Und deshalb hat Knut dich am Seil festgehalten“, sagt Juri. „Ohne seine Antenne konnte er uns nicht rufen.“\n\n„Ich habe es mit meinem Funkgerät versucht“, erzählt Floh. „Aber unten im Krater kam mein Funk nicht über den Rand.“\n\n„Dann habt ihr beide versucht, einander zu helfen“, sagt Oma Käthe gerührt.\n\nJuri schaut auf Knuts Sonnenplatten. „Er braucht Licht, damit er wieder aufwacht. Hier im Schatten des Doppelbergs bekommt er kein Sonnenlicht, und auch hinter den Felsen ist es dunkel. Aber auf dem kleinen Hügel dort drüben scheint die Sonne. Da bringen wir ihn hin!“",
    "childOptions": [
      {
        "symbol": "",
        "label": "Krater im Schatten",
        "visual": "crater-shade"
      },
      {
        "symbol": "",
        "label": "Felsen im Schatten",
        "visual": "rocks-shade"
      },
      {
        "symbol": "",
        "label": "Sonniger Hügel",
        "visual": "sun-hill"
      }
    ],
    "childCorrect": [
      2
    ],
    "wrong": "Wo kann Knut seine Sonnenplatten wieder aufladen?",
    "success": "Floh steht längst sicher auf dem Fels, als Oma Käthe das blaue Seil vom Kranhaken löst. Danach greift der Kranhaken nach Knuts Zugring und hält ihn fest. Als Juri sieht, dass das grüne Licht leuchtet, gibt er Floh ein Zeichen. Erst jetzt löst Floh Knuts Bremse an dem kleinen Hebel neben den Rädern. Knut kann rollen, obwohl er noch schläft.\n\nGanz vorsichtig fährt der Mondkäfer zum sonnigen Hügel. Floh schiebt von hinten, was ungefähr so viel hilft wie eine Ameise beim Klavierumzug. Oben zieht er Knuts Bremse wieder an, und Oma Käthe löst den Kranhaken.\n\nNun fällt das Sonnenlicht auf Knuts Platten, und nach einer Weile summt es leise in seinem Bauch. Floh zieht sich an den Haltegriffen auf Knuts Schulter und steckt die Antenne wieder an ihren Platz.\n\nKnut öffnet die Augen. Im Lautsprecher knistert es. Zum ersten Mal seit dem Mittag hören sie seine tiefe Stimme. Er fragt nicht, wo er ist. Er fragt nicht, was passiert ist.\n\n„Habt ihr Floh?“\n\n„Ich sitze auf deiner Schulter“, sagt Floh. Knut dreht den Kopf, und seine Augen leuchten vor Freude."
  }
];
const ADULT_HELP = [
  "Zähle die Spitzen des Berges.",
  "Welche zweite Spur entdeckst du direkt neben der breiten?",
  "Welche Farbe hat der Streifen vor dem Mondkäfer?",
  "Siehst du alle Räder auf dem Fels?",
  "Welche Farbe hat das Seil in Knuts Hand?",
  "Schau auf den Gegenstand mit der roten Kugel."
];
const LISTEN_HELP = [
  "Was wollen sie mitnehmen, um Knut herauszuziehen?",
  "Was kommt bei Knuts Zeichen nach den beiden Strichen?",
  "Was kann den dunklen Boden beleuchten?",
  "Welche Farbe hat der Knopf, mit dem Juri den Kran anhält?",
  "Hört den Rettungsplan noch einmal an: Was macht der Kranhaken zuerst? Was macht Knut danach? Was passiert am Schluss mit Floh?",
  "Wo scheint noch die Sonne?"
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
   <div class="home-art"><img alt="Juri und Oma Käthe im Mondkäfer, ein großer Mondroboter auf der Mondoberfläche" src="assets/mond-cover.webp"><div class="art-caption">Gemeinsam durch das Mondabenteuer.</div></div>
   <div class="home-content">
    <div class="eyebrow">Kollektion 1 · Abenteuer 03 · Testversion 0.3</div>
    <h1>Rettungsmission auf dem Mond</h1>
    <p class="lead">Knut meldet sich nicht mehr! Findet gemeinsam heraus, was auf dem Mond passiert ist, und helft ihm sicher nach Hause.</p>
    <div class="chips"><span>2 Spieler</span><span>6–7 Jahre + Erwachsene</span><span>ca. 20–35 Min.</span></div>
    <p><strong>Wer spielt auf diesem Gerät?</strong></p>
    <div class="role-buttons">
      <a class="role-option" href="${e(url('kind',0))}" data-role="kind"><span class="role-icon">🧭</span><span><strong>Ich bin das Kind</strong><small>Entdecke die Mondbilder und hilf bei der Rettung.</small></span><span class="role-arrow" aria-hidden="true">›</span></a>
      <a class="role-option adult" href="${e(url('oma',0))}" data-role="oma"><span class="role-icon">📖</span><span><strong>Ich bin Oma, Opa oder Begleitung</strong><small>Lies die Geschichte aus dem Rettungshandbuch vor.</small></span><span class="role-arrow" aria-hidden="true">›</span></a>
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
   <div><img src="assets/mond-cover.webp" alt="Juri und Oma Käthe im Mondkäfer auf dem Mond"></div>
   <div class="intro-body">
    <span class="role-pill">${adult?'📖 Rettungshandbuch':'🧭 Mond-Entdecker'}</span>
    <h1>${adult?'Du hast das Rettungshandbuch!':'Du bist Mond-Entdecker!'}</h1>
    ${adult?`<div class="invite"><strong>Zuerst: Ruft euch an.</strong><p>Schick diesen Link an dein Enkelkind. Er öffnet direkt die Kinderrolle. Ein Telefonanruf mit Lautsprecher reicht.</p><button class="secondary copy-link" data-copy="kind">Link fürs Kind kopieren</button></div>`:''}
    <div class="role-guide"><strong>${adult?'So spielt ihr zusammen':'So helft ihr bei der Rettung'}</strong>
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
 if(opt.pattern){const line=opt.pattern.map(v=>`<span class="pattern-mark ${v==='star'?'star':'bar'}">${v==='star'?'★':'−'}</span>`).join('');return `<span class="moon-pattern" aria-hidden="true"><span>${line}</span><span>${line}</span></span>`;}
 if(opt.visual) return `<span class="moon-picto ${e(opt.visual)}${small?' mini':''}" aria-hidden="true"><span class="p-shape"></span><span class="p-detail"></span><span class="p-extra"></span></span>`;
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
 const art=adult?`<div class="scene-adult"><div class="book-page"><div class="book-symbol" aria-hidden="true">📖 ${s.emblem}</div><strong>Euer Rettungshandbuch</strong><small>Kapitel ${step} · Nur für dich</small></div></div>`:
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
 return `<div class="role-status"><span class="role-pill">${adult?'📖 Rettungshandbuch':'🧭 Mond-Entdecker'}</span><div class="progress-dots" aria-label="Station ${step} von 6">${progress}<span>${step}/6</span></div></div>
 <section class="stage ${adult?'adult-stage':'child-stage'}">
 <aside class="story-panel">${art}<div class="story-caption"><span>${s.emblem}</span><span>${e(adult?'Rettungshandbuch · '+s.name:s.place)}</span></div></aside>
 <div class="game-panel">
 <div class="stage-head"><span class="station-emblem" aria-hidden="true">${s.emblem}</span><div><div class="eyebrow">Kapitel ${step} von 6</div><h1>${e(s.name)}</h1></div></div>
 ${body}
 <div class="feedback" role="status" aria-live="polite">${e(feedback)}</div>
 <div class="tools"><button class="secondary" id="prev">${step===1?'← Zum Anfang':'← Voriges Kapitel'}</button>${!solved?`<button class="secondary" id="help">💡 Hilfe</button>` :''}</div>
 <details class="chapter-recovery"><summary>Seid ihr in verschiedenen Kapiteln?</summary><p>Vergleicht die Kapitelnummern miteinander. Wählt nur dann hier das gleiche Kapitel. Es startet auf diesem Gerät von vorn.</p><div class="chapter-jump">${STATIONS.map((st,i)=>`<button class="secondary" data-jump="${i+1}" aria-label="Kapitel ${i+1}: ${e(st.name)}"${step===i+1?' aria-current="step"':''}>${i+1}</button>`).join('')}</div></details>
 </div></section>`;
}
function endView(){
 return `<section class="end"><img src="assets/mond-cover.webp" alt="Der Mondkäfer und der große Mondroboter Knut"><div class="end-body"><div class="eyebrow">Alles ist wieder gut</div><h1>Die Rettungsmission ist gelungen!</h1><div class="end-story reading-card"><span class="reading-heading">${role==='oma'?'📖 Laut vorlesen · Ende':'📖 Die Geschichte endet'}</span><p class="reading-text">${e(END_STORY)}</p></div><div class="reader-controls end-greeting"><b>Euer Mond-Gruß</b><p>Wenn ihr Lust habt, winkt euch wie zwei Mondroboter zu. Vielleicht wird das euer ganz eigener Mond-Gruß für den nächsten Anruf.</p></div><div class="end-btns"><button class="primary" id="again">Das Abenteuer noch mal!</button><button class="secondary" id="return">Zur Startseite</button><button class="secondary" id="last-chapter">← Zum letzten Kapitel</button></div><p class="lead" style="font-size:14px">Danke, dass ihr dieses Abenteuer testet!</p></div></section>`;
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
   feedback=solved?(adult?'Das Rettungshandbuch ist bereit.':'Wunderbar, das war richtig!'):'Genau! Jetzt kommt das nächste Bild.';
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
