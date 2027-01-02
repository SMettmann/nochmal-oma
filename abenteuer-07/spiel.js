'use strict';
// Original cooperative adventure – no accounts, tracking or live sync.
const PROLOG = "Draußen vor dem Hafen liegt eine kleine Insel, um die sich die Leute seit vielen Jahren Geschichten erzählen. Zwei Piraten sollen dort früher ihre Verstecke gehabt haben: Käpt'n Donnerbart und die Rote Welle. Niemand weiß genau, was sie dort trieben. Immer wenn ihre beiden Boote vor der Insel lagen, ertönte ein gewaltiges Donnern. Manche erzählten von einem Kampf um einen Schatz. Aber gesehen hatte diesen Schatz noch nie jemand. Seit sieben Sommern ist es still.\n\nMats ist sieben und macht mit seiner Tante Jette Ferien bei Uroma Wilma. Seit Langem ist Wilma zum ersten Mal wieder in ihrem alten Sommerhaus am Meer. Am liebsten sitzt sie am Fenster und spielt auf einem selbst gezeichneten Spielfeld mit Muscheln. An einer Schnur um ihren Hals trägt sie ein kleines rotes Holzschiff. Früher ist sie oft zum Angeln hinausgefahren, aber Jette kann sich nicht erinnern, dass sie jemals einen Fisch mitgebracht hat.\n\n„Meinst du, auf der Pirateninsel liegt noch ein Schatz?“, fragt Mats eines Morgens.\n\nWilma lächelt und dreht das Schiffchen zwischen ihren Fingern. „Wenn du einen Schatz finden möchtest, musst du zuerst seine Geschichte verstehen.“\n\nIn der Nacht hat ein Sturm die Wellen bis hoch an den Strand geworfen. Jetzt ist der Wind abgeflaut und die Sonne scheint wieder. Als Mats mit Jette am Wasser spazieren geht, entdeckt er zwischen den Muscheln eine grüne Flasche mit einem Korken. Auf dem Glas kleben Algen, Sand und ein paar festgewachsene Muschelschalen. Darin steckt ein zusammengerolltes Papier.\n\n„Eine echte Flaschenpost!“, ruft Mats. „Vielleicht ist das der Anfang der Schatzgeschichte!“";
const END_STORY = "Am Nachmittag fahren sie zu dritt zurück zum Hafen. Emil hält das Brettspiel fest, damit die kleinen Schiffe nicht durcheinanderrutschen.\n\nWilma steht am Fenster, als sie hereinkommen. „Ich habe vorhin den Gong gehört“, sagt sie leise. Dann sieht sie den Mann mit dem weißen Bart.\n\n„Du hast dir aber Zeit gelassen“, sagt sie.\n\n„Ich?“ Emil lacht auf. „Du warst doch dran!“\n\n„Aber ich habe bis zu meiner Abreise auf deine Flasche gewartet! Als keine kam, dachte ich, du wolltest nicht mehr spielen.“\n\n„Und ich habe geglaubt, dass du nicht mehr kommen willst.“\n\nMats stellt die alte Flasche auf den Tisch. „Vielleicht war sie zwischen den Felsen eingeklemmt, und der Sturm letzte Nacht hat sie wieder freigespült.“\n\nWilma betrachtet die Muschelschalen am Glas. „Sieben Sommer lang haben wir uns beide geirrt.“ Emil nickt. „Und dabei waren wir uns gar nicht böse.“\n\n„Du bist also wirklich die Rote Welle?“, fragt Mats.\n\n„Schon als kleines Mädchen. Emil und ich haben uns die Piratennamen ausgedacht.“\n\nWilma löst die Schnur um ihren Hals und setzt ihr rotes Schiffchen auf das Feld rechts neben dem goldenen Anker. „Das habe ich immer mitgenommen, damit Emil nicht heimlich für mich zieht.“\n\n„Ich doch nicht!“, protestiert er.\n\n„Uroma, du musst nur ein Feld nach links!“, ruft Mats. Wilma schaut auf das Brett und schiebt ihr Schiff genau ein Feld weiter, auf den goldenen Anker. „Gewonnen!“\n\nEmil starrt auf das Brett. „Du hättest schon vor sieben Jahren gewonnen!“\n\nAlle vier müssen lachen. Emil rückt seinen Stuhl heran. „Revanche! Diesmal spielen wir alle vier mit. Und verabreden können wir uns auch am Telefon.“\n\nMats hat kein Gold gefunden. Aber ohne ihn hätten zwei alte Freunde noch länger aufeinander gewartet. Jetzt hat er auch die Schatzgeschichte verstanden. Auf dieser Insel war die Freundschaft der Schatz.\n\nSeitdem hört man manchmal wieder ein lautes Wummmm von der Insel. „Jetzt streiten sie wieder“, sagen die Leute im Hafen. Mats grinst, denn er weiß genau, was das Donnern bedeutet: Das Spiel hat begonnen.";
const STATIONS = [
  {
    "name": "Die Flaschenpost",
    "emblem": "✉️",
    "place": "Die Karte aus der Flasche",
    "hintIcons": "👢",
    "hint": "Die Insel auf der Karte sieht wie ein Stiefel aus.",
    "intro": "Jette setzt sich mit Mats auf eine Bank am Strand und öffnet vorsichtig die Flasche. Das Papier ist trocken geblieben, obwohl man dem Glas ansieht, dass es schon lange im Meer war.\n\nMats rollt das Papier auf. Eine Insel ist darauf gezeichnet, und sie hat einen ganz besonderen Umriss. Seine Tante beugt sich zu ihm hinunter.\n\n„Das ist eine Insel hier in unserer Bucht. Welche Form erkennst du?“",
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
    "storyHint": "„Wie ein Stiefel!“, ruft Mats.\n\n„Genau deshalb heißt sie Stiefelinsel“, sagt Jette. „Das ist die Insel aus den Piratengeschichten.“\n\nMats klappt den restlichen Teil der Karte auf. Drei Wege zur Küste sind darauf eingezeichnet, aber jeder führt zu einem anderen Zeichen.\n\nJette entdeckt die gleichen Zeichen auf ihrem Halstuch. „Das hat Wilma mir vor sieben Sommern geschenkt, als sie ihr Sommerhaus zum letzten Mal verlassen hat. Sie sagte, ich solle gut darauf aufpassen.“ Neben den Zeichen sind kleine Bilder gestickt. „Hier, die spitzen Felsen bedeuten, dass dort Steine aus dem Wasser ragen. Die große Welle warnt vor unruhigem Wasser. Und ein Anker gehört zu einem Platz, an dem Boote sicher anlegen können.“\n\nMats folgt mit dem Finger den drei Wegen auf seiner Karte. „Dann müssen wir nur den richtigen Weg finden!“",
    "childOptions": [
      {
        "symbol": "",
        "label": "Weg zu den Felsen",
        "route": "reef"
      },
      {
        "symbol": "",
        "label": "Weg zur großen Welle",
        "route": "wave"
      },
      {
        "symbol": "",
        "label": "Weg zum Anker",
        "route": "anchor"
      }
    ],
    "childCorrect": [
      2
    ],
    "wrong": "Welches Zeichen verrät, wo Jette mit dem Boot sicher anlegen kann?",
    "success": "„Zum Anker!“, freut sich Mats.\n\nJette faltet das Halstuch zusammen. „Du hast die Karte, ich kann die Zeichen erklären. Da können wir uns gegenseitig helfen.“\n\nWeil Jette erfahren im Bootfahren ist und das Meer inzwischen ruhig ist, beschließen sie, einen Ausflug zur Insel zu machen. Zu Hause erzählen sie Wilma, wohin sie fahren möchten. Die Flaschenpost möchte Mats ihr erst zeigen, wenn er weiß, was sie bedeutet. „Vielleicht bringen wir dir einen Piratenschatz mit!“\n\nWilma blickt lange zur Insel hinüber. „Wenn ihr am kleinen Steg anlegt, grüßt mir die Insel“, sagt sie leise. Mats wundert sich. Warum klingt Uroma auf einmal so traurig?\n\nJette steckt die Karte und die Flasche in ihre Tasche. Mit Schwimmwesten fahren sie zum kleinen Steg an der Ankerbucht. Dort macht Jette das Boot fest. Als sie gemeinsam an Land gehen, fragt sich Mats, was die Piraten wohl versteckt haben.",
    "visualClue": "landing",
    "childTask": "Welcher Weg führt zum sicheren Anlegeplatz?"
  },
  {
    "name": "Das Ungeheuer am Strand",
    "emblem": "🦀",
    "place": "Der Strand mit dem seltsamen Ungeheuer",
    "hintIcons": "🪵",
    "hint": "Das Ungeheuer besteht aus Treibholz und Kochtöpfen.",
    "intro": "Hinter dem Steg laufen Mats und Jette über den Sand, bis sie vor einem großen Ungeheuer stehen. Es hat ein gewaltiges Maul, das weit offen steht, und doch bewegt es sich keinen Millimeter.\n\n„Schau dir mal den Kopf und den Rücken an“, sagt Jette und lächelt.\n\nMats betrachtet die seltsamen runden Dinge, die dort befestigt sind, und muss plötzlich lachen.",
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
    "storyHint": "„Aus Holz und alten Töpfen!“, ruft Mats. „Da hat sich jemand einen Scherz erlaubt.“\n\nDas Ungeheuer ist auch auf der Karte eingezeichnet. Von dort führen drei Wege weiter: einer zu den Palmen, einer zwischen hohen Schilfhalmen hindurch und einer geradeaus über den Sand. Ein Pfeil zeigt zu einem der Wege.\n\n„Warte mal“, sagt Jette, als Mats den Pfeil entdeckt. Direkt darunter sitzt auf der Karte ein winziger Krebs. Auf dem Halstuch finden die beiden das gleiche Zeichen.\n\nNeben dem gestickten Krebs zeigen zwei Pfeile in entgegengesetzte Richtungen. Jette liest daraus die Regel ab. „Wenn unter einem Pfeil ein Krebs sitzt, gilt genau das Gegenteil: Du musst den Weg auf der anderen Seite nehmen.“\n\nMats schaut wieder auf den Pfeil. Welchen Weg meint die Karte wohl wirklich?",
    "childOptions": [
      {
        "symbol": "",
        "label": "Zu den Palmen",
        "visual": "map-palms"
      },
      {
        "symbol": "",
        "label": "Über den Sand",
        "visual": "map-sand"
      },
      {
        "symbol": "",
        "label": "Zum Schilf",
        "visual": "map-reeds"
      }
    ],
    "childCorrect": [
      2
    ],
    "wrong": "Schau, wohin der Pfeil zeigt. Beim Krebs gilt die andere Seite.",
    "success": "Mats zeigt zu den Schilfhalmen. Zwischen ihnen entdecken sie tatsächlich einen schmalen Pfad, der vorher kaum zu erkennen war.\n\n„Ohne das Halstuch wären wir zu den Palmen gegangen“, sagt Jette.\n\n„Ein Ungeheuer zum Erschrecken und ein Krebs, der den Weg verdreht!“, lacht Mats. Er schaut noch einmal zurück. „Aber warum haben angeblich zwei verfeindete Piraten dieselben Geheimzeichen benutzt?“\n\nSie folgen dem Pfad durch das Schilf, bis sich die Pflanzen lichten und die Sonne wieder auf den Boden scheint.",
    "visualClue": "reverse",
    "childTask": "Schau dir Pfeil und Krebs an. Welcher Weg ist gemeint?"
  },
  {
    "name": "Das Donnern im Wald",
    "emblem": "🔔",
    "place": "Die Lichtung mit dem Gong",
    "hintIcons": "🟤",
    "hint": "Zwischen den Bäumen hängt eine runde Metallscheibe.",
    "intro": "Vor ihnen liegt eine Lichtung. Zwischen zwei Bäumen hängt an dicken Seilen etwas Großes, Rundes. Daneben lehnt ein kleiner Holzschlägel.\n\nMats zeigt auf das seltsame Ding. „Was ist das denn, Jette?“",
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
    "storyHint": "„Das ist ein Gong“, erklärt Jette. Sie hebt den Schlägel auf und klopft einmal vorsichtig dagegen.\n\nWummmm!\n\nMats reißt die Augen auf. „Glaubst du, dass die Leute im Hafen dieses Donnern gehört haben?“\n\nJette lauscht, bis der letzte Ton verklungen ist. „Den kann man bestimmt sogar im Hafen hören. Aber wozu haben zwei angebliche Streithähne einen Gong gebraucht?“\n\nAuf der Karte führt der Weg weiter zu einem neuen Zeichen. Es besteht aus einer kleinen Wellenlinie mit einem Bogen darüber. Jette findet beide Formen auch auf dem Halstuch.\n\n„Die große Welle am Meer hat vor hohen Wellen gewarnt. Diese kleine Linie hier bedeutet einfach Wasser. Und der Bogen verrät, dass unser Weg oben darüber führt.“\n\nMats betrachtet das Zeichen und überlegt, wie es wohl draußen im Wald aussehen könnte.",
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
    "success": "Hinter den Bäumen plätschert tatsächlich ein Bach. Darüber führt eine stabile kleine Holzbrücke mit Geländer.\n\nJette schaut auf die frisch gestrichenen Bretter. „Obwohl die Flasche schon so alt ist, kümmert sich hier jemand um den Weg.“\n\n„Vielleicht jemand, der das Geheimnis kennt“, flüstert Mats.\n\nAuf der anderen Seite steht eine kleine hölzerne Hütte mit offener Tür. Jette bleibt am Eingang stehen. Mats schaut neugierig hinein.",
    "visualClue": "water",
    "childTask": "Welcher Weg passt zu dem Zeichen?"
  },
  {
    "name": "Die Hütte der Piraten",
    "emblem": "⚡",
    "place": "Die offene Hütte",
    "hintIcons": "🎩",
    "hint": "Zwei Piratenhüte hängen nebeneinander.",
    "intro": "„Hallo?“, ruft Jette von draußen. Niemand antwortet. Auf der Bank liegt ein sauber gefalteter Lappen. An einem Haken hängen zwei Dinge ordentlich nebeneinander, als hätten ihre Besitzer sie gemeinsam dort aufgehängt.\n\nMats entdeckt darauf zwei auffällige Zeichen, die ihn an die Piratengeschichten erinnern.",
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
    "storyHint": "„Ein schwarzer Hut mit einem Blitz und ein roter mit einer Welle!“, sagt Mats. „Donnerbart und die Rote Welle. Ihre Hüte hängen zusammen. Vielleicht haben die beiden gar nicht um einen Schatz gekämpft.“\n\nJette lächelt. „Vielleicht wissen die Leute im Hafen weniger, als sie denken.“\n\nAn der Hütte endet der gezeichnete Weg. Mats entdeckt am linken Papierrand die vordere Hälfte eines Tieres. Am anderen Rand befinden sich drei kleine Bildstücke.\n\nAuf Wilmas Tuch sieht Jette zwei Papierhälften, deren Ränder sich berühren. „Das heißt, dass du die Karte falten und die passenden Hälften zusammenlegen sollst.“\n\n„Die Linien am Rand müssen zueinanderpassen“, erklärt Jette. „Ein halbes Bild allein verrät uns den nächsten Ort noch nicht.“ Mats sucht das passende Gegenstück.",
    "childOptions": [
      {
        "symbol": "",
        "label": "Hinterteil mit Spiralhaus",
        "half": "snail"
      },
      {
        "symbol": "",
        "label": "Hinterteil mit Fischschwanz",
        "half": "fish"
      },
      {
        "symbol": "",
        "label": "Hinterteil mit rundem Panzer und kurzem Schwanz",
        "half": "turtle"
      }
    ],
    "childCorrect": [
      2
    ],
    "wrong": "Schau auf die Linien am Rand. Welche der drei Hälften ergibt mit dem ersten Stück ein ganzes Tier?",
    "success": "Mats hält die passende Hälfte an das Bild. „Eine Schildkröte!“\n\nEr und Jette gehen wieder vor die Hütte und sehen sich um. Ein gut begehbarer Weg führt zu einem großen grauen Felsen. Sein runder Rücken und der längliche Stein davor sehen tatsächlich aus wie eine Schildkröte.\n\n„Die Karte verrät uns also nicht nur die Wege, sondern auch, welche Dinge wir finden sollen“, sagt Mats.\n\nAls sie den Felsen erreichen, entdecken sie an seinem Fuß ein kleines Holzhaus mit einer besonderen Tür.",
    "visualClue": "fold",
    "childTask": "Welche Hälfte passt an das Bildstück?"
  },
  {
    "name": "Die Tür mit den Zeichen",
    "emblem": "🔐",
    "place": "Das Haus am Schildkrötenfelsen",
    "hintIcons": "🔘",
    "hint": "An der Tür sind drei runde Drehscheiben.",
    "intro": "Das kleine Haus ist direkt neben dem Schildkrötenfelsen gebaut. Mats schaut sich die Tür genauer an. Ein Schlüsselloch kann er nicht finden. Stattdessen ist dort etwas Seltsames aus Holz angebracht. Jette zeigt auf die Dinge, die sich bewegen lassen.\n\n„Ich glaube, die Piraten haben sich etwas ausgedacht, damit nur ihre Freunde das Haus öffnen können“, sagt sie.",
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
    "storyHint": "„Drei runde Drehscheiben!“, ruft Mats. Beim Drehen erscheinen in der Mitte immer wieder andere kleine Zeichen. Mats erkennt Schiffe, Blitze und Wellen, aber er weiß nicht, in welcher Reihenfolge er sie einstellen soll.\n\nJette entdeckt am Rand des Halstuchs zwei kleine Hinweise. „Bei diesem Zeichen steht der Blitz vor der Welle. Und hier fährt ein Schiff direkt hinter der Welle.“\n\n„Den Blitz und die Welle kennen wir von den Piratenhüten“, sagt Mats. „Wenn jedes der drei Zeichen nur einmal vorkommen darf, müssen wir die richtige Reihenfolge finden.“\n\n„Erst wenn auf allen drei Scheiben das richtige Zeichen steht, öffnet sich die Tür“, sagt Jette. Mats hat schon eine Idee. Hat er beide Regeln richtig verstanden?",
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
    "wrong": "Hör noch einmal auf die beiden Hinweise. Was muss vor der Welle stehen? Was folgt direkt dahinter?",
    "success": "Mats dreht die erste Scheibe zum Blitz, die zweite zur Welle und die dritte zum Schiff.\n\nKlick!\n\nJette drückt die Tür vorsichtig auf. Durch ein Fenster fällt ein breiter Sonnenstreifen auf einen Tisch. Davor stehen zwei alte, weich gepolsterte Stühle.\n\n„Das ist ja ein richtig gemütliches Versteck“, sagt Mats. „Ob wir hier herausfinden, was die Piraten miteinander zu tun hatten?“",
    "childTask": "Stelle alle drei Zeichen ein. Prüfe danach, ob der Code stimmt."
  },
  {
    "name": "Das Geheimnis im Haus",
    "emblem": "⛵",
    "place": "Das geheime Spielzimmer",
    "hintIcons": "🎲",
    "hint": "Auf dem Spielbrett stehen auf einer Seite drei blaue Schiffe, auf der anderen zwei rote.",
    "intro": "Mats schaut sich in dem kleinen Haus um. Hier glänzt kein Gold. Stattdessen steht mitten auf dem Tisch ein Brettspiel mit kleinen Holzschiffen.\n\n„Jette, ein Spielbrett! Aber wem gehören all die Schiffe?“ Mats schaut auf die leeren Stühle. Plötzlich erinnert er sich an die beiden Hüte.\n\nJette betrachtet das Spielfeld. „Eigentlich sollten auf beiden Seiten gleich viele Schiffe stehen. Aber schau mal ganz genau hin.“",
    "childPrompt": "Auf welcher Seite des Spielbretts fehlt ein Schiff?",
    "adultPrompt": "Auf welcher Seite des Spielbretts fehlt ein Schiff?",
    "adultOptions": [
      {
        "symbol": "",
        "label": "Bei den blauen Schiffen",
        "fleet": "blue-short"
      },
      {
        "symbol": "",
        "label": "Bei den roten Schiffen",
        "fleet": "red-short"
      },
      {
        "symbol": "",
        "label": "Es sind gleich viele Schiffe",
        "fleet": "equal"
      }
    ],
    "adultCorrect": 1,
    "storyHint": "„Bei den roten fehlt eins“, sagt Mats.\n\nEr betrachtet die verbliebenen Schiffe. In der Mitte des Spielbretts leuchtet ein goldenes Ankerfeld. Rechts neben dem goldenen Feld ist noch ein Platz frei.\n\n„Ob das jemand zum nächsten Zug mit nach Hause genommen hat?“, überlegt Jette.\n\nMats zählt noch einmal nach. Drei blaue Schiffe, aber nur zwei rote. Dann denkt er an das Sommerhaus und an Wilmas Spielfeld mit Muscheln. Er hat bei ihr etwas gesehen, das genau in die Lücke passen könnte. Was war das noch?",
    "childOptions": [
      {
        "symbol": "",
        "label": "Ein blaues Schiff an einer Schnur",
        "pendant": "blue-boat"
      },
      {
        "symbol": "",
        "label": "Eine rote Muschel an einer Schnur",
        "pendant": "red-shell"
      },
      {
        "symbol": "",
        "label": "Ein rotes Schiff an einer Schnur",
        "pendant": "red-boat"
      }
    ],
    "childCorrect": [
      2
    ],
    "wrong": "Denk an Uroma Wilma. Welche Figur würde zu den beiden roten Schiffen passen?",
    "success": "„Uromas rotes Schiff!“, ruft Mats.\n\nDa hört er Schritte vor der Tür. Ein alter Mann mit weißem Bart steht dort, den Farbeimer in der Hand. „Ich habe den Gong gehört!“, ruft er. „Wilma?“\n\nEr bleibt überrascht stehen, als er Mats und Jette sieht. „Ach, ihr wart das! Wenn der Gong ertönt, heißt das bei uns eigentlich: Die nächste Runde beginnt.“\n\n„Dann bist du Donnerbart!“, sagt Mats.\n\nDer Mann staunt. „Woher kennst du den Namen?“\n\nMats zählt an seinen Fingern ab. „Die Hüte, der Gong, die Geheimkarte und Wilmas rotes Schiff. Ihr wart gar keine Feinde! Ihr habt hier zusammen gespielt.“\n\n„Genau“, lacht der Mann. „Ich heiße Emil. Seit wir Kinder waren, trafen wir uns jeden Sommer auf dieser Insel. Wilma war die Rote Welle. Unser Piratenspiel sollte unser Geheimnis bleiben.“\n\nEr zeigt auf das goldene Ankerfeld. „Wer als Erster eines seiner Schiffe auf das goldene Ankerfeld zieht, gewinnt. Bei jedem Zug geht es genau ein Feld weiter, nach oben, unten, links oder rechts. Wilmas drittes Schiff stand zuletzt rechts neben dem Anker.“\n\n„Warum hat sie aufgehört?“, fragt Mats.\n\nEmil seufzt. „Vor sieben Sommern schickte ich ihr nach meinem Zug eine Einladung: eine Karte in einer Flasche. Ich wohnte auf der anderen Seite der Bucht. Die Strömung brachte die Flaschen sonst immer zu Wilmas Strand. Bald musste sie nach den Ferien heimfahren. Ich wollte noch ein letztes Mal mit ihr spielen. Aber Wilma ist nie gekommen.“\n\nMats holt die grüne Flasche aus Jettes Tasche. „Die hier?“\n\nEmil betrachtet sie eine Weile und setzt sich dann auf einen der Stühle. „Das gibt's doch nicht! Meine letzte Flaschenpost.“\n\n„Wir haben sie erst heute gefunden“, sagt Mats.\n\nEmil wird ganz still. „Dann hat sie meine Einladung nie bekommen! Als ich nach den Ferien am Sommerhaus vorbeikam, war es schon geschlossen. Die nächsten Sommer war es immer leer. Ich hatte weder ihre Adresse noch ihre Telefonnummer.“\n\n„Sie ist gerade erst wieder hier!“, ruft Mats. „Sie hat bestimmt geglaubt, dass du nicht mehr spielen willst.“\n\nJette fragt: „Möchtest du mit uns zu Wilma fahren? Ich glaube, da ist noch ein Spielzug offen.“"
  }
];
const ADULT_HELP = [
  "Vergleicht den Umriss der Insel mit den drei Formen.",
  "Achtet besonders auf den Kopf und den Rücken des Ungeheuers.",
  "Ist das Ding länglich, hohl oder eine flache runde Scheibe?",
  "Schaut auf die beiden Dinge, die nebeneinander an der Wand hängen.",
  "Welche drei runden Dinge sitzen direkt nebeneinander an der Tür?",
  "Zählt die Schiffe auf der blauen und der roten Seite."
];
const LISTEN_HELP = [
  "Wo ist das Zeichen für den sicheren Anlegeplatz?",
  "Der Krebs kehrt den Pfeil um. Was liegt ihm gegenüber?",
  "Was führt oben über einen Bach?",
  "Achte auf den runden Panzer: Welche Hälfte ergänzt ihn?",
  "Was kommt vor der Welle? Und was muss direkt hinter ihr stehen?",
  "Was trug Wilma um ihren Hals? Welche Form und Farbe fehlen auf dem Brett?"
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
const mapAtlas='assets/piraten-kartenzeichen.webp';
const pendantAtlas='assets/piraten-anhaenger.webp';
function choiceImagePaths(options){
 return [...new Set(options.flatMap(o=>{
  if(o.route)return [choiceAtlas,mapAtlas];
  if(o.half||o.visual?.startsWith('map-'))return [mapAtlas];
  if(o.pendant)return [pendantAtlas];
  return o.visual?[choiceAtlas]:[];
 }))];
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
   <div class="home-art"><img alt="Flaschenpost am Strand einer geheimnisvollen Pirateninsel" src="assets/piraten-cover.webp"><div class="art-caption">Eine Flaschenpost, eine Insel und ein großes Geheimnis.</div></div>
   <div class="home-content">
    <div class="eyebrow">Kollektion 1 · Abenteuer 05 · Testversion 0.3</div>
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
function mapIcon(name,extra=''){
 return `<span class="map-icon map-${e(name)} ${e(extra)}" aria-hidden="true"></span>`;
}
function halfIcon(name,side){
 return `<span class="puzzle-half ${e(side)}" aria-hidden="true">${mapIcon(name)}</span>`;
}
function fleetVisual(kind){
 const counts=kind==='blue-short'?[2,3]:kind==='red-short'?[3,2]:[3,3];
 return `<span class="fleet-diagram" aria-hidden="true">${counts.map((n,i)=>`<span class="fleet-row ${i?'red':'blue'}">${Array.from({length:n},()=>'<span class="fleet-boat"><i></i></span>').join('')}</span>`).join('')}</span>`;
}
function childClue(s){
 // Show the map/pieces only when every required picture has been decoded.
 if(choiceImageState(s.childOptions)!=='ready')return '';
 if(s.visualClue==='landing')return `<div class="visual-clue landing-map" role="img" aria-label="Karte der Insel mit drei möglichen Wegen: links zu Felsen, oben zur großen Welle, rechts zum Anker.">
 <span class="piraten-picto boot-island landing-island" aria-hidden="true"></span>
 <span class="landing-path path-reef" aria-hidden="true"></span><span class="landing-path path-wave" aria-hidden="true"></span><span class="landing-path path-anchor" aria-hidden="true"></span>
 ${mapIcon('reef','mark-reef')}${mapIcon('wave','mark-wave')}${mapIcon('anchor','mark-anchor')}${mapIcon('boat','mark-boat')}
 </div>`;
 if(s.visualClue==='reverse')return `<div class="visual-clue reverse-map" role="img" aria-label="Drei Wege: links Palmen, in der Mitte Sand, rechts Schilf. Der eingezeichnete Pfeil zeigt nach links zu den Palmen. Darunter ist ein Krebs.">
 <div class="path-landmarks">${mapIcon('palms')}${mapIcon('sand')}${mapIcon('reeds')}</div>
 <div class="direction-track"><span class="drawn-arrow" aria-hidden="true">←</span><span class="trail-neutral" aria-hidden="true"></span></div>
 ${mapIcon('crab','crab-mark')}
 </div>`;
 if(s.visualClue==='water')return '<div class="visual-clue water-code" role="img" aria-label="Ein Bogen über einer kleinen Wellenlinie"><span class="water-arch" aria-hidden="true"></span><span class="water-line" aria-hidden="true">∿∿</span></div>';
 if(s.visualClue==='fold')return `<div class="visual-clue fold-clue" role="img" aria-label="Vordere Hälfte eines Tieres mit Kopf und dem Anfang eines runden Panzers. Die rechte Hälfte fehlt.">${halfIcon('turtle','left')}<span class="missing-half" aria-hidden="true">?</span></div>`;
 return '';
}
function optionVisual(opt,small=false){
 if(opt.route)return `<span class="route-option" aria-hidden="true">${mapIcon('boat')}<span class="route-arrow">→</span>${mapIcon(opt.route)}</span>`;
 if(opt.half)return halfIcon(opt.half,'right');
 if(opt.fleet)return fleetVisual(opt.fleet);
 if(opt.pendant)return `<span class="pendant-picto pendant-${e(opt.pendant)}" aria-hidden="true"></span>`;
 if(opt.visual?.startsWith('map-'))return mapIcon(opt.visual.slice(4),'option-map-icon');
 if(opt.pattern)return `<span class="piraten-code" aria-hidden="true">${opt.pattern.map(v=>`<span>${e(v)}</span>`).join('')}</span>`;
 if(opt.visual) return `<span class="piraten-picto ${e(opt.visual)}${small?' mini':''}" aria-hidden="true"><span class="p-shape"></span><span class="p-detail"></span><span class="p-extra"></span></span>`;
 return `<span class="symbol" aria-hidden="true">${e(opt.symbol)}</span>`;
}
function isCodePuzzle(){return page==='game'&&role==='kind'&&STATIONS[step-1].childCorrect.length>1;}
function renderOption(opt,i){
 const isPicked=picked.includes(i);
 const target=role==='oma'?STATIONS[step-1].adultCorrect:STATIONS[step-1].childCorrect[picked.length];
 const code=isCodePuzzle();
 const highlight=!solved&&!isPicked&&hint>=2&&target===i&&(!code||picked.every((v,k)=>v===STATIONS[step-1].childCorrect[k]));
 return `<button class="option${isPicked?(code&&!solved?' code-selected':' picked'):''}${highlight?' hint':''}" data-choice="${i}" ${solved||isPicked?'disabled':''} aria-label="${e(opt.label)}">${optionVisual(opt)}<span class="opt-text">${e(opt.label)}</span></button>`;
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
 const seq=isCodePuzzle()?`<div class="code-machine"><div class="code-dials" role="group" aria-label="Drehscheiben: ${picked.length} von 3 eingestellt">${s.childCorrect.map((_,i)=>`<div class="dial-position"><span class="code-dial ${picked[i]!==undefined?'filled':''}">${picked[i]!==undefined?optionVisual(options[picked[i]],true):'?'}</span><small>${i+1}</small></div>`).join('')}</div><div class="code-actions"><button class="secondary" id="undo-code" ${picked.length?'':'disabled'}>↶ Zurück</button><button class="primary" id="check-code" ${picked.length===s.childCorrect.length?'':'disabled'}>🔑 Code prüfen</button></div></div>`:'';
 let body='';
 if(done){
   body=`${pastStory(s,true)}${!adult&&s.visualClue==='fold'?'<div class="visual-clue completed-fold" role="img" aria-label="Die beiden Hälften ergeben eine Schildkröte">'+mapIcon('turtle')+'</div>':''}${taleCard(s.success,'3 · Weiter geht’s',adult)}<div class="reader-controls"><span class="reader-label">${adult?'Nur für dich · Nicht vorlesen':'Gemeinsam weiter'}</span><p>${adult?'Lies den Schluss dieses Kapitels vor. Wenn ihr beide fertig seid, sag: „Tipp auf den Pfeil.“ Dann geht ihr gemeinsam weiter.':'Sag Oma oder Opa, dass du es geschafft hast! Hör erst den Schluss an. Wechselt dann zusammen.'}</p><button class="primary${adult?'':' child-next'}" id="next">${adult?(step===6?'Gemeinsam zum Finale →':'Beide bereit? Weiter →'):'<span aria-hidden="true">➡</span><span class="sr-only">Weiter, wenn beide bereit sind</span>'}</button></div>`;
 }else if(adult&&solved){
   const answer=s.childCorrect.map(i=>s.childOptions[i]);
   body=`${pastStory(s,false)}${taleCard(s.storyHint,'2 · Der Hinweis',true)}
     <aside class="private-solution"><span class="reader-label">🔒 Nur für dich · Nicht vorlesen</span><span class="solution-caption">Richtige Lösung des Kindes</span><div class="answer-chips">${answer.map((a,i)=>`<span>${answer.length>1?(i+1)+'. ':''}${e(a.label)}</span>`).join('')}</div><p class="listen-cue"><img class="listen-mini" src="../assets/mumpf-lauscht.webp" alt=""> Sag nach dem Vorlesen: „Jetzt tipp auf den kleinen Drachen.“ Lass das Kind selbst lösen. Falls es Hilfe braucht: ${e(LISTEN_HELP[step-1])} ${s.childCorrect.length>1?'Nach zwei geprüften falschen Codes leuchtet das nächste passende Zeichen golden.':'Nach zwei Fehlversuchen leuchtet das passende Bild beim Kind golden.'}</p></aside>
     <button class="primary" id="confirm-child">Kind hat es geschafft →</button>`;
 }else if(adult){
   body=`${taleCard(s.intro,'1 · Entdecken',true)}<div class="reader-controls"><span class="reader-label">Nur für dich · Nicht vorlesen</span><p>Warte nach dem Vorlesen auf die Antwort deines Kindes. Wähle das passende Bild. Wenn es nur zeigt oder nicht weiterweiß: ${e(ADULT_HELP[step-1])}</p><div class="challenge-label">${e(s.adultPrompt)}</div>${choices}</div>`;
 }else if(!heard){
   body=`${taleCard(s.intro,'1 · Entdecken',false)}<div class="reader-controls"><b>👀 Schau und erzähl</b><p>Schau aufs Bild: ${e(s.childPrompt)} Sag es Oma oder Opa und hör dann gut zu!</p>${hint?`<div class="clue-card"><span class="clue-symbol" aria-hidden="true">${e(s.hintIcons)}</span><div><small>Bildhilfe</small><strong>${e(s.hint)}</strong></div></div>`:''}<button class="primary heard-button" id="heard" aria-label="Lauschender Drache – Hinweis gehört"><img src="../assets/mumpf-lauscht.webp" alt="" width="384" height="384"></button></div>`;
 }else{
   body=`${pastStory(s,false)}<div class="reader-controls child-challenge"><b>Was hast du gehört?</b><p>${e(s.childTask|| (s.childCorrect.length>1?'Tippe auf die Bilder in der richtigen Reihenfolge.':'Tippe auf das passende Bild.'))}</p>${childClue(s)}${seq}${choices}<button class="plain-button listen-again" id="listen-again">↶ Ich möchte noch zuhören</button></div>`;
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
 return `<section class="end"><img src="assets/piraten-finale-v02.webp" alt="Das Geheimnis der Pirateninsel ist gelüftet."><div class="end-body"><div class="eyebrow">Gemeinsam geschafft</div><h1>Das Geheimnis ist gelüftet!</h1><div class="end-story reading-card"><span class="reading-heading">${role==='oma'?'📖 Laut vorlesen · Ende':'📖 Die Geschichte endet'}</span><p class="reading-text">${e(END_STORY)}</p></div><div class="reader-controls end-greeting"><b>Euer Piratengruß</b><p>Wenn ihr Lust habt, formt mit eurer Hand ein Fernrohr, schaut euch an und winkt. Vielleicht wird das euer eigener Piratengruß für den nächsten Anruf.</p></div><div class="end-btns"><button class="primary" id="again">Das Abenteuer noch mal!</button><button class="secondary" id="return">Zur Startseite</button><button class="secondary" id="last-chapter">← Zum letzten Kapitel</button></div><p class="lead" style="font-size:14px">Danke, dass ihr dieses Abenteuer testet!</p></div></section>`;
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
 on('undo-code',()=>{if(isCodePuzzle()&&!solved&&heard&&picked.length){picked.pop();feedback='';render();}});
 on('check-code',checkCode);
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
function checkCode(){
 if(!isCodePuzzle()||solved||!heard)return;
 const s=STATIONS[step-1];
 if(picked.length!==s.childCorrect.length)return;
 if(picked.every((v,i)=>v===s.childCorrect[i])){
   solved=true;errors=0;hint=0;feedback='Klick! Der Code stimmt. Die Tür geht auf!';render();
   app.querySelector('.reading-card')?.scrollIntoView({block:'start',behavior:'smooth'});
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
