'use strict';
// Original static cooperative adventure. No accounts, tracking, browser storage or live sync.
const PROLOG = "Heute ist Wipfelfest! Einmal im Jahr machen es sich die Waldtiere auf den dicken Ästen der großen Festlinde gemütlich. Dort gibt es Kuchen, und wenn es dunkel wird, steigen goldene Lichter über dem Wald auf. Dann rufen alle: „Aaah!“ Woher die Lichter kommen, weiß niemand.\n\n„Als ich klein war, gab es sie noch gar nicht“, sagt Opa Borke. Er reibt sich das Knie. „Geh du ruhig zum Fest, Pinsel. So hoch klettern kann ich nicht mehr.“\n\nPinsel ist ein kleines Eichhörnchen, und ein Wipfelfest ohne Opa gefällt ihm überhaupt nicht. Er möchte es Opa wenigstens auf der Gartenbank gemütlich machen. Als er die Decke aus dem alten Rucksack holt, fällt ein zerknittertes Blatt Papier heraus, auf dem Bäume, Steine und Wege gemalt sind. Pinsel legt die Decke auf die Bank und hält Opa das Blatt hin.\n\n„Meine Schatzkarte!“, ruft Opa. „Als Kind bekam ich von meiner Oma eine goldene Schwebenuss, die sie von einer Reise aus einem fernen Wald mitgebracht hatte. Wenn du sie in der Pfote hältst und dich an einen Ort wünschst, schwebst du dorthin und landest dort. Wenn du unterwegs gähnst, sinkst du schon vorher ganz sanft zu Boden. Meine Nuss wollte immer nach oben. Darum habe ich sie vergraben, damit sie mir nicht davonfliegt.“\n\n„Warum hast du sie nie wieder ausgegraben?“, fragt Pinsel. „Meine Karte war verschwunden“, sagt Opa und schmunzelt. „Bis heute!“\n\nPinsel schaut Opas Knie an, dann die Karte und schließlich die Baumwipfel. „Opa, wir brauchen diese Nuss!“\n\nOpa lächelt, nimmt seinen Wanderstock und setzt den Rucksack auf. „Dann los, junger Schatzsucher!“";
const END_STORY = "Pinsel öffnet den Rucksack vorsichtig mit der Öffnung nach unten. Opa, Balduin, Frau Dachs und Pinsel greifen nacheinander hinein. Die fünfte Nuss bleibt sicher in der kleinen Tasche. Mit je einer Schwebenuss in der Pfote wünschen sich die vier hinauf zur großen Festlinde. Zuerst heben sich Opas Schuhe vom Boden. Er hält die Nuss in einer Pfote und seinen Wanderstock in der anderen. Dann schwebt Pinsel mit dem Rucksack in die Höhe, Balduin nimmt seinen Schwimmring mit, und Frau Dachs hält in der anderen Pfote den Kuchen ganz fest.\n\n„Mein Knie hat heute Urlaub!“, lacht Opa Borke. Er schwebt langsam neben Pinsel her.\n\nDie Tiere auf der Festlinde staunen nicht schlecht, als die vier ankommen. Balduin setzt sich auf einen breiten Ast, und Frau Dachs landet so vorsichtig, dass nicht einmal eine Kuchenkrume auf den Boden fällt. „Guten Abend“, sagt sie würdevoll. „Ist für uns noch Platz?“\n\nPinsel fängt ihre vier Schwebenüsse wieder im Rucksack auf und schließt ihn. Dann setzt er sich ganz dicht neben Opa. Die beiden teilen sich ein großes Stück Kuchen und sehen den goldenen Lichtern zu.\n\n„Woher die Lichter wohl kommen?“, fragt eine kleine Maus. Pinsel lächelt. „Von Opas Schatzbaum!“ Er erzählt ihr von ihrer Reise. Opa legt den Arm um Pinsel. „Danke, dass du mich mitgenommen hast.“\n\n„Ohne dich wäre es doch kein richtiges Wipfelfest“, flüstert Pinsel.\n\nAls das Fest zu Ende geht, nehmen alle vier ihre Nüsse wieder aus dem Rucksack. Sie wünschen sich hinunter auf die Wiese. Auf dem Weg gähnt Opa Borke und gleitet mitsamt seiner Erdbeerhose sanft auf das weiche Moos. Als auch die anderen gelandet sind, öffnen sie ihre Pfoten. Vier goldene Lichter schweben davon.\n\nZu Hause erinnert sich Pinsel an die fünfte goldene Nuss in der kleinen Tasche. Er holt sie heraus und vergräbt sie hinter dem Haus, damit sie nicht davonfliegt und eines Tages noch ein Schatzbaum wächst. Und damit er die Stelle wiederfindet, malt er eine Karte.\n\nAm nächsten Morgen sucht Opa seine schiefe Lesebrille. Pinsel sucht seine neue Schatzkarte.\n\nBeides liegt unter dem Küchentisch.";
const STATIONS = [
  {
    "name": "Die alte Schatzkarte",
    "emblem": "🗺️",
    "place": "Eine alte Bildkarte mit einer kleinen Tanne",
    "hintIcons": "🧣",
    "hint": "Ein gelber Schal hängt an der gemalten Tanne.",
    "intro": "Opa zieht seine Lesebrille hervor. Es knirscht. „Oje, da habe ich mich wohl draufgesetzt!“ Mit den schiefen Gläsern sieht er die Karte nur verschwommen. Pinsel klappt den Anfang der Karte auf einem Baumstumpf auf. Gleich am Anfang des gemalten Weges steht eine ganz kleine Tanne, und oben an ihr hängt etwas. Kannst du erkennen, was das ist?",
    "childPrompt": "Was hängt an der gemalten Tanne?",
    "adultPrompt": "Was hat das Kind auf der Karte entdeckt?",
    "adultOptions": [
      {
        "symbol": "🔴",
        "label": "Rote Kugel"
      },
      {
        "symbol": "🧣",
        "label": "Gelber Schal",
        "visual": "scarf-yellow"
      },
      {
        "symbol": "🧢",
        "label": "Blauer Hut"
      }
    ],
    "adultCorrect": 1,
    "storyHint": "„Mein gelber Schal!“, ruft Opa. „Den habe ich der kleinen Tanne umgebunden, damit ich sie wiederfinde. Sie war damals genauso groß wie ich.“\n\nPinsel schaut von der Karte in den Wald. Vor ihnen stehen drei Tannen, eine kleine, eine etwas größere und eine riesengroße. „Opa, die beiden kleinen Tannen sehen noch ganz jung aus. Deine ist doch all die Jahre gewachsen! Lass uns bei der größten Tanne nach dem Schal schauen.“",
    "childOptions": [
      {
        "symbol": "🌲",
        "label": "Kleine Tanne",
        "visual": "tree-sm"
      },
      {
        "symbol": "🍄",
        "label": "Pilz"
      },
      {
        "symbol": "🌲",
        "label": "Größte Tanne",
        "visual": "tree-lg"
      },
      {
        "symbol": "🌲",
        "label": "Mittlere Tanne",
        "visual": "tree-md"
      }
    ],
    "childCorrect": [
      2
    ],
    "wrong": "Welche Tanne ist in all den Jahren am größten geworden?",
    "success": "An der größten Tanne entdeckt Pinsel tief unten einen gelben Zipfel. Der alte Schal steckt zwischen zwei Ästen, und in seiner kleinen Hängematte schläft eine Meise. Opa kichert. „Den bekomme ich wohl nicht zurück.“\n\nHinter der Tanne folgt Pinsel dem gemalten Weg bis zu einem dünnen blauen Strich. „Ah, das Bächlein!“, sagt Opa. „Da bin ich früher mit einem einzigen Hüpfer hinübergekommen.“ Sie gehen weiter, bis es zwischen den Bäumen blau glitzert."
  },
  {
    "name": "Das Bächlein",
    "emblem": "💧",
    "place": "Balduin am Bibersee",
    "hintIcons": "🦫 🛟",
    "hint": "Der Biber trägt einen orangefarbenen Schwimmring.",
    "intro": "„Huch!“, ruft Opa. Vor ihnen liegt kein kleines Bächlein, sondern ein richtiger See. Am Ufer winkt Balduin, der Biber. „Den habt ihr mir zu verdanken!“, sagt er stolz. „Ich habe einen Damm gebaut, und da ist das Wasser hiergeblieben.“\n\nBalduin planscht vergnügt im flachen Wasser. Was trägt er denn um den Bauch?",
    "childPrompt": "Was trägt Balduin um den Bauch?",
    "adultPrompt": "Was sieht dein Mitspieler beim Biber?",
    "adultOptions": [
      {
        "symbol": "🛟",
        "label": "Schwimmring",
        "visual": "ring-orange"
      },
      {
        "symbol": "🟢",
        "label": "Grüner Gürtel",
        "visual": "belt-green"
      },
      {
        "symbol": "🟥",
        "label": "Rote Schürze",
        "visual": "apron-red"
      }
    ],
    "adultCorrect": 0,
    "storyHint": "„Mein Schwimmring ist fast so rund wie mein Bauch!“, kichert Balduin. Pinsel zeigt ihm die Karte und erzählt von der Schwebenuss. „Ah, auf die andere Seite müsst ihr? Da habe ich drei kleine Boote. Das rote Boot mit dem Fisch hat leider ein Loch. Im grünen mit dem Blatt schlafen die Entenküken. Aber mein gelbes Boot mit der Sonne, das fährt wunderbar!“",
    "childOptions": [
      {
        "symbol": "🐟",
        "label": "Rotes Boot mit Fisch",
        "visual": "boat-red"
      },
      {
        "symbol": "🍃",
        "label": "Grünes Boot mit Blatt",
        "visual": "boat-green"
      },
      {
        "symbol": "☀️",
        "label": "Gelbes Boot mit Sonne",
        "visual": "boat-yellow"
      }
    ],
    "childCorrect": [
      2
    ],
    "wrong": "Welches Boot ist heil und frei? Hör noch einmal gut zu.",
    "success": "Balduin holt für alle Schwimmwesten. Bald schaukelt das gelbe Boot über den See. Opa kennt sich mit Rudern nicht besonders gut aus, gibt aber trotzdem ganz viele Tipps. Deshalb fahren sie einmal im Kreis, bis Pinsel vor Lachen fast vom Sitz rutscht.\n\n„Auf der Festlinde war ich noch nie“, erzählt Balduin unterwegs. „Biber klettern nicht. Wenn ich einen Baum bearbeite, liegt er hinterher auf dem Boden.“ Am anderen Ufer macht er das Boot fest. „Ich komme mit. Diese Zaubernuss möchte ich sehen!“\n\nPinsel klappt den nächsten Teil der Karte auf. Aber hier passen die gemalten Bäume überhaupt nicht mehr zu den echten."
  },
  {
    "name": "Welcher Weg?",
    "emblem": "🪨",
    "place": "Ein Felsen an einer Weggabelung",
    "hintIcons": "🐇 🪨",
    "hint": "Der graue Felsen hat zwei lange Ohren wie ein Hase.",
    "intro": "Am anderen Ufer führt ein Wiesenweg in den Wald und teilt sich zwischen bunten Blumen. Opa dreht sich einmal um sich selbst. „Die Tannen sind gewachsen, und der Bach ist ein See geworden. Wie soll ich denn da noch etwas wiedererkennen?“\n\n„Steine wachsen nicht“, überlegt Pinsel. Auf der Wiese steht ein großer Felsen, der wie ein Tier aussieht. Welches Tier erkennst du darin?",
    "childPrompt": "An welches Tier erinnert der Felsen?",
    "adultPrompt": "Welches Tier erkennt das Kind im Felsen?",
    "adultOptions": [
      {
        "symbol": "🐢",
        "label": "Schildkröte"
      },
      {
        "symbol": "🐻",
        "label": "Bär"
      },
      {
        "symbol": "🐇",
        "label": "Hase"
      }
    ],
    "adultCorrect": 2,
    "storyHint": "„Der Hasenfelsen!“, ruft Opa. „Den habe ich auch auf die Karte gemalt.“ Pinsel hält das Blatt hoch, aber der gemalte Hase schaut in die falsche Richtung. Er dreht die Karte so lange, bis die beiden Hasen genau in dieselbe Richtung schauen.\n\n„Jetzt stimmt es! Auf der Karte fängt unser Weg vor der Hasennase an.“ Pinsel schaut zur Nase des großen Steinhäschens. „Da blühen rote Blumen. Wir nehmen den Weg mit den roten Blumen.“",
    "childOptions": [
      {
        "symbol": "🌼",
        "label": "Weg mit weißen Blumen",
        "visual": "flower-white"
      },
      {
        "symbol": "🌷",
        "label": "Weg mit roten Blumen",
        "visual": "flower-red"
      },
      {
        "symbol": "🪻",
        "label": "Weg mit blauen Blumen",
        "visual": "flower-blue"
      }
    ],
    "childCorrect": [
      1
    ],
    "wrong": "Welcher Blumenweg liegt vor der Hasennase?",
    "success": "Auf dem Weg mit den roten Blumen singt Balduin ein Schatzsucherlied. Es hat nur einen Reim, nämlich „Schatz“ und „Platz“, aber dafür kann er ihn sehr oft wiederholen.\n\nBald wird der Weg schmaler und führt zu einer dichten Brombeerhecke. „Die war früher winzig!“, sagt Opa. „Aber da unten ist noch mein alter Durchschlupf. Dahinter ging der Weg weiter.“ Bevor Pinsel etwas sagen kann, steckt Opa schon seine Nase durch die Öffnung."
  },
  {
    "name": "Opas Abkürzung",
    "emblem": "🌿",
    "place": "Opa Borke steckt mit dem Rucksack in der Hecke",
    "hintIcons": "🍓",
    "hint": "Auf Opas blauer Hose sind rote Erdbeeren.",
    "intro": "Erst geht es gut vorwärts, dann gar nicht mehr. „Huch! Mein Rucksack hat sich in der Hecke verfangen!“, ruft Opa. Draußen sehen Pinsel und Balduin nur noch den Rucksack, Opas Schuhe und seine lustige blaue Hose. Was ist auf Opas Hose gemalt?",
    "childPrompt": "Was ist auf der blauen Hose?",
    "adultPrompt": "Welches Muster hat Opas Hose?",
    "adultOptions": [
      {
        "symbol": "🦆",
        "label": "Enten"
      },
      {
        "symbol": "🍓",
        "label": "Erdbeeren"
      },
      {
        "symbol": "⭐",
        "label": "Sterne"
      }
    ],
    "adultCorrect": 1,
    "storyHint": "„Das ist meine Lieblingshose mit den Erdbeeren!“, brummt Opa.\n\nDirekt hinter der Hecke steht heute ein kleines Haus. Aus dem offenen Küchenfenster schaut Frau Dachs. „Nanu, wer guckt denn da aus meinen Brombeeren?“ Sie kommt um die Ecke und sieht, wo der Rucksack festhängt.\n\n„Keine Sorge! Zuerst nehmen wir dir den Rucksack ab. Dann stützt du dich auf deinen Wanderstock, und du kannst vorsichtig wieder rückwärts herauskommen.“",
    "childOptions": [
      {
        "symbol": "🦯",
        "label": "Wanderstock",
        "visual": "walking-stick"
      },
      {
        "symbol": "🍰",
        "label": "Kuchen"
      },
      {
        "symbol": "🗺️",
        "label": "Karte"
      },
      {
        "symbol": "🎒",
        "label": "Rucksack"
      }
    ],
    "childCorrect": [
      3,
      0
    ],
    "wrong": "Was hängt fest, und worauf kann Opa sich danach stützen?",
    "success": "Frau Dachs und Pinsel lösen den Rucksack von den Zweigen. Opa bekommt seinen Stock zu fassen, macht einen Schritt rückwärts und landet wohlbehalten wieder auf dem Weg. Pinsel reicht ihm seinen Rucksack zurück.\n\n„Dabei gibt es doch eine Gartentür!“, lacht Frau Dachs. „Kommt, ich zeige euch den Weg um mein Haus herum.“ Auf der anderen Seite der Hecke steigt ein herrlicher Kuchenduft aus der Küche. Pinsel erzählt von der Schatzkarte.\n\n„Ich backe jedes Jahr Kuchen für das Wipfelfest“, sagt Frau Dachs. „Aber hinaufgeklettert bin ich noch nie. Dachse haben dafür keine guten Kletterpfoten.“ Also packt sie ihren Kuchen ein und kommt mit zur Schatzsuche. Bald öffnet sich der Wald zu einer stillen Lichtung."
  },
  {
    "name": "Der bemalte Stein",
    "emblem": "🪨",
    "place": "Ein alter grauer Stein auf einer Lichtung",
    "hintIcons": "🔵 🐾",
    "hint": "Ein blauer Pfotenabdruck ist auf den Stein gemalt.",
    "intro": "Die Sonne steht schon tief. Auf der Lichtung glitzern die Gräser im Abendlicht. „Hier muss es sein“, murmelt Opa und sieht sich suchend um. Pinsel entdeckt zwischen den Grashalmen einen flachen grauen Stein.\n\n„Da habe ich damals ein Zeichen auf den Stein gemalt, damit ich die Stelle wiederfinde“, sagt Opa aufgeregt. Was siehst du darauf?",
    "childPrompt": "Was ist auf dem Stein zu sehen?",
    "adultPrompt": "Welches Zeichen erkennt das Kind?",
    "adultOptions": [
      {
        "symbol": "🐾",
        "label": "Blaue Pfote",
        "visual": "paw-blue"
      },
      {
        "symbol": "🌙",
        "label": "Gelber Mond"
      },
      {
        "symbol": "🐟",
        "label": "Roter Fisch",
        "visual": "fish-red"
      }
    ],
    "adultCorrect": 0,
    "storyHint": "Pinsel legt seine Pfote auf den blauen Pfotenabdruck. Sie passt genau darauf.\n\n„So klein war ich einmal!“, sagt Opa leise. Pinsel hält ihm die Karte hin. Nun erinnert er sich: „Von hier aus geht es zuerst zum hohlen Baumstumpf. Dann weiter zu dem weißen Stein, der aussieht wie ein Ei. Direkt dahinter habe ich die Nuss vergraben.“",
    "childOptions": [
      {
        "symbol": "🪨",
        "label": "Weißer eiförmiger Stein",
        "visual": "white-stone"
      },
      {
        "symbol": "🌿",
        "label": "Busch"
      },
      {
        "symbol": "🪵",
        "label": "Hohler Baumstumpf",
        "visual": "stump"
      },
      {
        "symbol": "💧",
        "label": "Pfütze"
      }
    ],
    "childCorrect": [
      2,
      0
    ],
    "wrong": "Welcher Ort kommt zuerst, und welcher danach?",
    "success": "Am hohlen Baumstumpf vorbei und bis zum weißen Stein: Genau dort hat Opa ein Kreuz auf die Karte gemalt. Nur steht hinter dem Stein ein dicker Baum, der auf der Karte gar nicht zu sehen ist.\n\n„Der steht genau über meinem Schatz!“, seufzt Opa. Zwischen zwei Wurzeln entdeckt Pinsel etwas Goldenes. Er schiebt ein wenig Erde zur Seite, hebt es vorsichtig auf und pustet den Sand weg.\n\nEs ist eine halbe goldene Nussschale. Und sie ist leer."
  },
  {
    "name": "Ein Blick nach oben",
    "emblem": "🌳",
    "place": "Blick von unten in die Krone des geheimnisvollen Baumes",
    "hintIcons": "🌰 ✨",
    "hint": "Viele goldene Nüsse hängen in der Baumkrone.",
    "intro": "Eine Weile sagt keiner etwas. In der Ferne hört man Trommeln: Das Wipfelfest beginnt.\n\n„Macht nichts, Pinsel“, sagt Opa. „Auch hier unten können wir ein schönes Fest feiern.“ Pinsel setzt sich neben ihn unter den Baum und lehnt sich an den Stamm. Dann blickt er durch die Blätter nach oben, und seine Augen werden ganz groß. Was ist denn zwischen den Blättern zu sehen?",
    "childPrompt": "Was hängt in der Baumkrone?",
    "adultPrompt": "Was hat dein Mitspieler im Baum entdeckt?",
    "adultOptions": [
      {
        "symbol": "🍎",
        "label": "Rote Äpfel"
      },
      {
        "symbol": "🌰",
        "label": "Goldene Nüsse",
        "visual": "nut-gold-down"
      },
      {
        "symbol": "🫐",
        "label": "Blaue Beeren"
      }
    ],
    "adultCorrect": 1,
    "storyHint": "„Opa! Deine Nuss ist gar nicht weg! Sie ist gewachsen, genau wie die Tanne!“, ruft Pinsel.\n\nOpa schaut die leere Schale an, dann den großen Baum und schließlich die goldenen Nüsse. „Ich habe also keinen Schatz versteckt. Ich habe einen Schatzbaum gepflanzt!“\n\nOpa gibt Pinsel den Rucksack. Pinsel setzt ihn auf und klettert flink in die Krone. Die meisten Nüsse hängen nach unten. „Schau, die eine zieht ihren Zweig nach oben wie ein Luftballon!“, ruft Opa. „Genau so hat meine Nuss früher an meiner Pfote gezogen. Die goldene Nuss, die nach oben schwebt, ist reif. Die brauchen wir!“",
    "childOptions": [
      {
        "symbol": "🌰",
        "label": "Goldene Nuss nach unten",
        "visual": "nut-gold-down"
      },
      {
        "symbol": "🌰",
        "label": "Grüne Nuss nach unten",
        "visual": "nut-green-down"
      },
      {
        "symbol": "🌰",
        "label": "Goldene Nuss nach oben",
        "visual": "nut-gold-up"
      }
    ],
    "childCorrect": [
      2
    ],
    "wrong": "Welche Nuss zieht ihren Zweig nach oben?",
    "success": "Pinsel pflückt die goldene Nuss, die nach oben zieht. Sie zieht kräftig an seiner Pfote. Pinsel steckt sie in die kleine Tasche im Rucksack und zieht schnell den Reißverschluss zu.\n\nKurz darauf reifen immer mehr Nüsse. Ringsum macht es plopp, plopp, plopp. Die reifen Nüsse lösen sich von ihren Zweigen und steigen wie kleine goldene Lampen in den Abendhimmel. Aus der Ferne schallt ein vertrautes „Aaah!“ herüber.\n\n„Die goldenen Lichter vom Fest!“, ruft Pinsel. „Die kamen die ganze Zeit von deinem Baum!“ Opa staunt. Pinsel hält seinen Rucksack mit der Öffnung nach unten wie eine Glocke über die aufsteigenden Nüsse. Plopp, plopp, plopp, plopp! Er fängt noch vier reife Nüsse darin auf, schließt den Rucksack und klettert zu Opa hinunter. „Jetzt können wir alle zusammen zum Wipfelfest!“"
  }
];
const ADULT_HELP = [
  "Welche Farbe hat das, was oben an der kleinen Tanne hängt?",
  "Was hat Balduin um seinen Bauch gelegt?",
  "Wie sehen die Ohren des Felsens aus?",
  "Welche Früchte oder Zeichen sind auf der Hose?",
  "Welche Farbe und Form hat das gemalte Zeichen?",
  "Welche Farbe haben die Dinge an den Zweigen?"
];
const LISTEN_HELP = [
  "Welche Tanne hatte viele Jahre Zeit zu wachsen?",
  "Welches Boot ist frei und heil?",
  "Welche Farbe haben die Blumen an unserem Weg?",
  "Was hat sich verfangen und was benutzt Opa danach zum Abstützen?",
  "Welches Zeichen auf der Karte kommt zuerst und welches danach?",
  "Welche goldene Nuss möchte nach oben schweben?"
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
   <div class="home-art"><img alt="Eine liebevoll gemalte geheimnisvolle Waldlandschaft mit einer Schatzkarte" src="assets/zauberwald-cover.webp"><div class="art-caption">Gemeinsam auf Schatzsuche.</div></div>
   <div class="home-content">
    <div class="eyebrow">Kollektion 1 · Abenteuer 01 · Testversion 0.2.1</div>
    <h1>Der Schatz im Zauberwald</h1>
    <p class="lead">Eine alte Schatzkarte führt euch durch den Zauberwald. Findet die richtigen Wege und entdeckt, was sich am Ende der Karte verbirgt!</p>
    <div class="chips"><span>2 Spieler</span><span>4–6 Jahre + Erwachsene</span><span>ca. 20–30 Min.</span></div>
    <p><strong>Wer spielt auf diesem Gerät?</strong></p>
    <div class="role-buttons">
      <a class="role-option" href="${e(url('kind',0))}" data-role="kind"><span class="role-icon">🧭</span><span><strong>Ich bin das Kind</strong><small>Entdecke den Wald und löse die Rätsel.</small></span><span class="role-arrow" aria-hidden="true">›</span></a>
      <a class="role-option adult" href="${e(url('oma',0))}" data-role="oma"><span class="role-icon">📖</span><span><strong>Ich bin Oma, Opa oder Begleitung</strong><small>Lies die Geschichte aus dem Schatzbuch vor.</small></span><span class="role-arrow" aria-hidden="true">›</span></a>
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
   <div><img src="assets/zauberwald-cover.webp" alt="Eine Schatzkarte im Zauberwald"></div>
   <div class="intro-body">
    <span class="role-pill">${adult?'📖 Schatzbuch':'🧭 Entdecker'}</span>
    <h1>${adult?'Du hast das Schatzbuch!':'Du bist Schatzsucher!'}</h1>
    ${adult?`<div class="invite"><strong>Zuerst: Ruft euch an.</strong><p>Schick diesen Link an dein Enkelkind. Er öffnet direkt die Kinderrolle. Ein Telefonanruf mit Lautsprecher reicht.</p><button class="secondary copy-link" data-copy="kind">Link fürs Kind kopieren</button></div>`:''}
    <div class="role-guide"><strong>${adult?'So spielt ihr zusammen':'So findet ihr den Schatz'}</strong>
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
 if(opt.visual) return `<span class="forest-picto ${e(opt.visual)}${small?' mini':''}" aria-hidden="true"><span class="p-shape"></span><span class="p-detail"></span><span class="p-extra"></span></span>`;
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
 const art=adult?`<div class="scene-adult"><div class="book-page"><div class="book-symbol" aria-hidden="true">📖 ${s.emblem}</div><strong>Euer Schatzbuch</strong><small>Kapitel ${step} · Nur für dich</small></div></div>`:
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
 return `<div class="role-status"><span class="role-pill">${adult?'📖 Schatzbuch':'🧭 Entdecker'}</span><div class="progress-dots" aria-label="Station ${step} von 6">${progress}<span>${step}/6</span></div></div>
 <section class="stage ${adult?'adult-stage':'child-stage'}">
 <aside class="story-panel">${art}<div class="story-caption"><span>${s.emblem}</span><span>${e(adult?'Schatzbuch · '+s.name:s.place)}</span></div></aside>
 <div class="game-panel">
 <div class="stage-head"><span class="station-emblem" aria-hidden="true">${s.emblem}</span><div><div class="eyebrow">Kapitel ${step} von 6</div><h1>${e(s.name)}</h1></div></div>
 ${body}
 <div class="feedback" role="status" aria-live="polite">${e(feedback)}</div>
 <div class="tools"><button class="secondary" id="prev">${step===1?'← Zum Anfang':'← Voriges Kapitel'}</button>${!solved?`<button class="secondary" id="help">💡 Hilfe</button>` :''}</div>
 <details class="chapter-recovery"><summary>Seid ihr in verschiedenen Kapiteln?</summary><p>Vergleicht die Kapitelnummern miteinander. Wählt nur dann hier das gleiche Kapitel. Es startet auf diesem Gerät von vorn.</p><div class="chapter-jump">${STATIONS.map((st,i)=>`<button class="secondary" data-jump="${i+1}" aria-label="Kapitel ${i+1}: ${e(st.name)}"${step===i+1?' aria-current="step"':''}>${i+1}</button>`).join('')}</div></details>
 </div></section>`;
}
function endView(){
 return `<section class="end"><img src="assets/zauberwald-cover.webp" alt="Der Zauberwald"><div class="end-body"><div class="eyebrow">Alles ist wieder gut</div><h1>Der Schatz ist gefunden!</h1><div class="end-story reading-card"><span class="reading-heading">${role==='oma'?'📖 Laut vorlesen · Ende':'📖 Die Geschichte endet'}</span><p class="reading-text">${e(END_STORY)}</p></div><div class="reader-controls end-greeting"><b>Euer Schatzsucher-Zeichen</b><p>Wenn ihr Lust habt, erfindet ein eigenes Schatzsucher-Zeichen, das nur ihr beide kennt. Vielleicht legt ihr eure Hände wie eine Schatzkarte zusammen oder winkt euch auf eine besondere Art.</p></div><div class="end-btns"><button class="primary" id="again">Das Abenteuer noch mal!</button><button class="secondary" id="return">Zur Startseite</button><button class="secondary" id="last-chapter">← Zum letzten Kapitel</button></div><p class="lead" style="font-size:14px">Danke, dass ihr dieses Abenteuer testet!</p></div></section>`;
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
   feedback=solved?(adult?'Das Schatzbuch ist bereit.':'Wunderbar, das war richtig!'):'Genau! Jetzt kommt das nächste Bild.';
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
