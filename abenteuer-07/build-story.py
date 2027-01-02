import json
from pathlib import Path
p=Path(__file__).parent

prolog="""Draußen vor dem Hafen liegt eine kleine Insel, um die sich die Leute seit vielen Jahren Geschichten erzählen. Zwei Piraten sollen dort früher ihre Verstecke gehabt haben: Käpt'n Donnerbart und die Rote Welle. Niemand weiß genau, was sie dort trieben. Immer wenn ihre beiden Boote vor der Insel lagen, ertönte ein gewaltiges Donnern. Manche erzählten von einem Kampf um einen Schatz. Aber gesehen hatte diesen Schatz noch nie jemand. Seit sieben Sommern ist es still.

Mats ist sieben und macht mit seiner Tante Jette Ferien bei Uroma Wilma. Seit Langem ist Wilma zum ersten Mal wieder in ihrem alten Sommerhaus am Meer. Am liebsten sitzt sie am Fenster und spielt auf einem selbst gezeichneten Spielfeld mit Muscheln. An einer Schnur um ihren Hals trägt sie ein kleines rotes Holzschiff. Früher ist sie oft zum Angeln hinausgefahren, aber Jette kann sich nicht erinnern, dass sie jemals einen Fisch mitgebracht hat.

„Meinst du, auf der Pirateninsel liegt noch ein Schatz?“, fragt Mats eines Morgens.

Wilma lächelt und dreht das Schiffchen zwischen ihren Fingern. „Wenn du einen Schatz finden möchtest, musst du zuerst seine Geschichte verstehen.“

In der Nacht hat ein Sturm die Wellen bis hoch an den Strand geworfen. Jetzt ist der Wind abgeflaut und die Sonne scheint wieder. Als Mats mit Jette am Wasser spazieren geht, entdeckt er zwischen den Muscheln eine grüne Flasche mit einem Korken. Auf dem Glas kleben Algen, Sand und ein paar festgewachsene Muschelschalen. Darin steckt ein zusammengerolltes Papier.

„Eine echte Flaschenpost!“, ruft Mats. „Vielleicht ist das der Anfang der Schatzgeschichte!“"""

end="""Am Nachmittag fahren sie zu dritt zurück zum Hafen. Emil hält das Brettspiel fest, damit die kleinen Schiffe nicht durcheinanderrutschen.

Wilma steht am Fenster, als sie hereinkommen. „Ich habe vorhin den Gong gehört“, sagt sie leise. Dann sieht sie den Mann mit dem weißen Bart.

„Du hast dir aber Zeit gelassen“, sagt sie.

„Ich?“ Emil lacht auf. „Du warst doch dran!“

„Aber ich habe bis zu meiner Abreise auf deine Flasche gewartet! Als keine kam, dachte ich, du wolltest nicht mehr spielen.“

„Und ich habe geglaubt, dass du nicht mehr kommen willst.“

Mats stellt die alte Flasche auf den Tisch. „Vielleicht war sie zwischen den Felsen eingeklemmt, und der Sturm letzte Nacht hat sie wieder freigespült.“

Wilma betrachtet die Muschelschalen am Glas. „Sieben Sommer lang haben wir uns beide geirrt.“ Emil nickt. „Und dabei waren wir uns gar nicht böse.“

„Du bist also wirklich die Rote Welle?“, fragt Mats.

„Schon als kleines Mädchen. Emil und ich haben uns die Piratennamen ausgedacht.“

Wilma löst die Schnur um ihren Hals und setzt ihr rotes Schiffchen auf das Feld rechts neben dem goldenen Anker. „Das habe ich immer mitgenommen, damit Emil nicht heimlich für mich zieht.“

„Ich doch nicht!“, protestiert er.

„Uroma, du musst nur ein Feld nach links!“, ruft Mats. Wilma schaut auf das Brett und schiebt ihr Schiff genau ein Feld weiter, auf den goldenen Anker. „Gewonnen!“

Emil starrt auf das Brett. „Du hättest schon vor sieben Jahren gewonnen!“

Alle vier müssen lachen. Emil rückt seinen Stuhl heran. „Revanche! Diesmal spielen wir alle vier mit. Und verabreden können wir uns auch am Telefon.“

Mats hat kein Gold gefunden. Aber ohne ihn hätten zwei alte Freunde noch länger aufeinander gewartet. Jetzt hat er auch die Schatzgeschichte verstanden. Auf dieser Insel war die Freundschaft der Schatz.

Seitdem hört man manchmal wieder ein lautes Wummmm von der Insel. „Jetzt streiten sie wieder“, sagen die Leute im Hafen. Mats grinst, denn er weiß genau, was das Donnern bedeutet: Das Spiel hat begonnen."""

def opt(symbol,label,visual=None,pattern=None,**extra):
 return {"symbol":symbol,"label":label,**({"visual":visual} if visual else {}),**({"pattern":pattern} if pattern else {}),**extra}

def st(name,emblem,place,hintIcons,hint,intro,question,ao,ac,story,co,cc,wrong,success,adulthelp,listenhelp,visualClue=None,childTask=None):
 return dict(name=name,emblem=emblem,place=place,hintIcons=hintIcons,hint=hint,intro=intro,childPrompt=question,adultPrompt=question,adultOptions=ao,adultCorrect=ac,storyHint=story,childOptions=co,childCorrect=cc if isinstance(cc,list) else [cc],wrong=wrong,success=success,adultHelp=adulthelp,listenHelp=listenhelp,**({"visualClue":visualClue} if visualClue else {}),**({"childTask":childTask} if childTask else {}))

s=[
st("Die Flaschenpost","✉️","Die Karte aus der Flasche","👢","Die Insel auf der Karte sieht wie ein Stiefel aus.",
"""Jette setzt sich mit Mats auf eine Bank am Strand und öffnet vorsichtig die Flasche. Das Papier ist trocken geblieben, obwohl man dem Glas ansieht, dass es schon lange im Meer war.

Mats rollt das Papier auf. Eine Insel ist darauf gezeichnet, und sie hat einen ganz besonderen Umriss. Seine Tante beugt sich zu ihm hinunter.

„Das ist eine Insel hier in unserer Bucht. Welche Form erkennst du?“""",
"Welche Form hat die Insel auf der Karte?",
[opt("","Herzförmige Insel","heart-island"),opt("","Stiefelförmige Insel","boot-island"),opt("","Runde Insel","round-island")],1,
"""„Wie ein Stiefel!“, ruft Mats.

„Genau deshalb heißt sie Stiefelinsel“, sagt Jette. „Das ist die Insel aus den Piratengeschichten.“

Mats klappt den restlichen Teil der Karte auf. Drei Wege zur Küste sind darauf eingezeichnet, aber jeder führt zu einem anderen Zeichen.

Jette entdeckt die gleichen Zeichen auf ihrem Halstuch. „Das hat Wilma mir vor sieben Sommern geschenkt, als sie ihr Sommerhaus zum letzten Mal verlassen hat. Sie sagte, ich solle gut darauf aufpassen.“ Neben den Zeichen sind kleine Bilder gestickt. „Hier, die spitzen Felsen bedeuten, dass dort Steine aus dem Wasser ragen. Die große Welle warnt vor unruhigem Wasser. Und ein Anker gehört zu einem Platz, an dem Boote sicher anlegen können.“

Mats folgt mit dem Finger den drei Wegen auf seiner Karte. „Dann müssen wir nur den richtigen Weg finden!“""",
[opt("","Weg zu den Felsen",route="reef"),opt("","Weg zur großen Welle",route="wave"),opt("","Weg zum Anker",route="anchor")],2,
"Welches Zeichen verrät, wo Jette mit dem Boot sicher anlegen kann?",
"""„Zum Anker!“, freut sich Mats.

Jette faltet das Halstuch zusammen. „Du hast die Karte, ich kann die Zeichen erklären. Da können wir uns gegenseitig helfen.“

Weil Jette erfahren im Bootfahren ist und das Meer inzwischen ruhig ist, beschließen sie, einen Ausflug zur Insel zu machen. Zu Hause erzählen sie Wilma, wohin sie fahren möchten. Die Flaschenpost möchte Mats ihr erst zeigen, wenn er weiß, was sie bedeutet. „Vielleicht bringen wir dir einen Piratenschatz mit!“

Wilma blickt lange zur Insel hinüber. „Wenn ihr am kleinen Steg anlegt, grüßt mir die Insel“, sagt sie leise. Mats wundert sich. Warum klingt Uroma auf einmal so traurig?

Jette steckt die Karte und die Flasche in ihre Tasche. Mit Schwimmwesten fahren sie zum kleinen Steg an der Ankerbucht. Dort macht Jette das Boot fest. Als sie gemeinsam an Land gehen, fragt sich Mats, was die Piraten wohl versteckt haben.""",
"Vergleicht den Umriss der Insel mit den drei Formen.","Wo ist das Zeichen für den sicheren Anlegeplatz?",visualClue="landing",childTask="Welcher Weg führt zum sicheren Anlegeplatz?"),
st("Das Ungeheuer am Strand","🦀","Der Strand mit dem seltsamen Ungeheuer","🪵","Das Ungeheuer besteht aus Treibholz und Kochtöpfen.",
"""Hinter dem Steg laufen Mats und Jette über den Sand, bis sie vor einem großen Ungeheuer stehen. Es hat ein gewaltiges Maul, das weit offen steht, und doch bewegt es sich keinen Millimeter.

„Schau dir mal den Kopf und den Rücken an“, sagt Jette und lächelt.

Mats betrachtet die seltsamen runden Dinge, die dort befestigt sind, und muss plötzlich lachen.""",
"Woraus ist das Ungeheuer gebaut?",
[opt("","Treibholz und Kochtöpfe","wood-monster"),opt("","Steine","stone-monster"),opt("","Stoff und Kissen","fabric-monster")],0,
"""„Aus Holz und alten Töpfen!“, ruft Mats. „Da hat sich jemand einen Scherz erlaubt.“

Das Ungeheuer ist auch auf der Karte eingezeichnet. Von dort führen drei Wege weiter: einer zu den Palmen, einer zwischen hohen Schilfhalmen hindurch und einer geradeaus über den Sand. Ein Pfeil zeigt zu einem der Wege.

„Warte mal“, sagt Jette, als Mats den Pfeil entdeckt. Direkt darunter sitzt auf der Karte ein winziger Krebs. Auf dem Halstuch finden die beiden das gleiche Zeichen.

Neben dem gestickten Krebs zeigen zwei Pfeile in entgegengesetzte Richtungen. Jette liest daraus die Regel ab. „Wenn unter einem Pfeil ein Krebs sitzt, gilt genau das Gegenteil: Du musst den Weg auf der anderen Seite nehmen.“

Mats schaut wieder auf den Pfeil. Welchen Weg meint die Karte wohl wirklich?""",
[opt("","Zu den Palmen",visual="map-palms"),opt("","Über den Sand",visual="map-sand"),opt("","Zum Schilf",visual="map-reeds")],2,
"Schau, wohin der Pfeil zeigt. Beim Krebs gilt die andere Seite.",
"""Mats zeigt zu den Schilfhalmen. Zwischen ihnen entdecken sie tatsächlich einen schmalen Pfad, der vorher kaum zu erkennen war.

„Ohne das Halstuch wären wir zu den Palmen gegangen“, sagt Jette.

„Ein Ungeheuer zum Erschrecken und ein Krebs, der den Weg verdreht!“, lacht Mats. Er schaut noch einmal zurück. „Aber warum haben angeblich zwei verfeindete Piraten dieselben Geheimzeichen benutzt?“

Sie folgen dem Pfad durch das Schilf, bis sich die Pflanzen lichten und die Sonne wieder auf den Boden scheint.""",
"Achtet besonders auf den Kopf und den Rücken des Ungeheuers.","Der Krebs kehrt den Pfeil um. Was liegt ihm gegenüber?",visualClue="reverse",childTask="Schau dir Pfeil und Krebs an. Welcher Weg ist gemeint?"),
st("Das Donnern im Wald","🔔","Die Lichtung mit dem Gong","🟤","Zwischen den Bäumen hängt eine runde Metallscheibe.",
"""Vor ihnen liegt eine Lichtung. Zwischen zwei Bäumen hängt an dicken Seilen etwas Großes, Rundes. Daneben lehnt ein kleiner Holzschlägel.

Mats zeigt auf das seltsame Ding. „Was ist das denn, Jette?“""",
"Was hängt zwischen den Bäumen?",
[opt("","Eine Trommel","drum"),opt("","Eine Glocke","bell"),opt("","Eine runde Metallscheibe","gong")],2,
"""„Das ist ein Gong“, erklärt Jette. Sie hebt den Schlägel auf und klopft einmal vorsichtig dagegen.

Wummmm!

Mats reißt die Augen auf. „Glaubst du, dass die Leute im Hafen dieses Donnern gehört haben?“

Jette lauscht, bis der letzte Ton verklungen ist. „Den kann man bestimmt sogar im Hafen hören. Aber wozu haben zwei angebliche Streithähne einen Gong gebraucht?“

Auf der Karte führt der Weg weiter zu einem neuen Zeichen. Es besteht aus einer kleinen Wellenlinie mit einem Bogen darüber. Jette findet beide Formen auch auf dem Halstuch.

„Die große Welle am Meer hat vor hohen Wellen gewarnt. Diese kleine Linie hier bedeutet einfach Wasser. Und der Bogen verrät, dass unser Weg oben darüber führt.“

Mats betrachtet das Zeichen und überlegt, wie es wohl draußen im Wald aussehen könnte.""",
[opt("","Eine Brücke über den Bach","bridge"),opt("🛶","Ein Boot auf dem Wasser"),opt("💧","Ein Weg durch das Wasser")],0,
"Was führt über das Wasser, ohne dass ihr hineingehen müsst?",
"""Hinter den Bäumen plätschert tatsächlich ein Bach. Darüber führt eine stabile kleine Holzbrücke mit Geländer.

Jette schaut auf die frisch gestrichenen Bretter. „Obwohl die Flasche schon so alt ist, kümmert sich hier jemand um den Weg.“

„Vielleicht jemand, der das Geheimnis kennt“, flüstert Mats.

Auf der anderen Seite steht eine kleine hölzerne Hütte mit offener Tür. Jette bleibt am Eingang stehen. Mats schaut neugierig hinein.""",
"Ist das Ding länglich, hohl oder eine flache runde Scheibe?","Was führt oben über einen Bach?",visualClue="water",childTask="Welcher Weg passt zu dem Zeichen?"),
st("Die Hütte der Piraten","⚡","Die offene Hütte","🎩","Zwei Piratenhüte hängen nebeneinander.",
"""„Hallo?“, ruft Jette von draußen. Niemand antwortet. Auf der Bank liegt ein sauber gefalteter Lappen. An einem Haken hängen zwei Dinge ordentlich nebeneinander, als hätten ihre Besitzer sie gemeinsam dort aufgehängt.

Mats entdeckt darauf zwei auffällige Zeichen, die ihn an die Piratengeschichten erinnern.""",
"Was hängt an der Wand in der Hütte?",
[opt("","Zwei Piratenstiefel","boots"),opt("","Zwei Piratenhüte","hats"),opt("","Zwei Papierrollen","scrolls")],1,
"""„Ein schwarzer Hut mit einem Blitz und ein roter mit einer Welle!“, sagt Mats. „Donnerbart und die Rote Welle. Ihre Hüte hängen zusammen. Vielleicht haben die beiden gar nicht um einen Schatz gekämpft.“

Jette lächelt. „Vielleicht wissen die Leute im Hafen weniger, als sie denken.“

An der Hütte endet der gezeichnete Weg. Mats entdeckt am linken Papierrand die vordere Hälfte eines Tieres. Am anderen Rand befinden sich drei kleine Bildstücke.

Auf Wilmas Tuch sieht Jette zwei Papierhälften, deren Ränder sich berühren. „Das heißt, dass du die Karte falten und die passenden Hälften zusammenlegen sollst.“

„Die Linien am Rand müssen zueinanderpassen“, erklärt Jette. „Ein halbes Bild allein verrät uns den nächsten Ort noch nicht.“ Mats sucht das passende Gegenstück.""",
[opt("","Hinterteil mit Spiralhaus",half="snail"),opt("","Hinterteil mit Fischschwanz",half="fish"),opt("","Hinterteil mit rundem Panzer und kurzem Schwanz",half="turtle")],2,
"Schau auf die Linien am Rand. Welche der drei Hälften ergibt mit dem ersten Stück ein ganzes Tier?",
"""Mats hält die passende Hälfte an das Bild. „Eine Schildkröte!“

Er und Jette gehen wieder vor die Hütte und sehen sich um. Ein gut begehbarer Weg führt zu einem großen grauen Felsen. Sein runder Rücken und der längliche Stein davor sehen tatsächlich aus wie eine Schildkröte.

„Die Karte verrät uns also nicht nur die Wege, sondern auch, welche Dinge wir finden sollen“, sagt Mats.

Als sie den Felsen erreichen, entdecken sie an seinem Fuß ein kleines Holzhaus mit einer besonderen Tür.""",
"Schaut auf die beiden Dinge, die nebeneinander an der Wand hängen.","Achte auf den runden Panzer: Welche Hälfte ergänzt ihn?",visualClue="fold",childTask="Welche Hälfte passt an das Bildstück?"),
st("Die Tür mit den Zeichen","🔐","Das Haus am Schildkrötenfelsen","🔘","An der Tür sind drei runde Drehscheiben.",
"""Das kleine Haus ist direkt neben dem Schildkrötenfelsen gebaut. Mats schaut sich die Tür genauer an. Ein Schlüsselloch kann er nicht finden. Stattdessen ist dort etwas Seltsames aus Holz angebracht. Jette zeigt auf die Dinge, die sich bewegen lassen.

„Ich glaube, die Piraten haben sich etwas ausgedacht, damit nur ihre Freunde das Haus öffnen können“, sagt sie.""",
"Was könnt ihr an der Tür drehen?",
[opt("🗝️","Schlüssel"),opt("🔔","Glocken"),opt("","Drei runde Drehscheiben",pattern=["◉","◉","◉"])],2,
"""„Drei runde Drehscheiben!“, ruft Mats. Beim Drehen erscheinen in der Mitte immer wieder andere kleine Zeichen. Mats erkennt Schiffe, Blitze und Wellen, aber er weiß nicht, in welcher Reihenfolge er sie einstellen soll.

Jette entdeckt am Rand des Halstuchs zwei kleine Hinweise. „Bei diesem Zeichen steht der Blitz vor der Welle. Und hier fährt ein Schiff direkt hinter der Welle.“

„Den Blitz und die Welle kennen wir von den Piratenhüten“, sagt Mats. „Wenn jedes der drei Zeichen nur einmal vorkommen darf, müssen wir die richtige Reihenfolge finden.“

„Erst wenn auf allen drei Scheiben das richtige Zeichen steht, öffnet sich die Tür“, sagt Jette. Mats hat schon eine Idee. Hat er beide Regeln richtig verstanden?""",
[opt("⛵","Schiff"),opt("⚡","Blitz"),opt("🌊","Welle")],[1,2,0],
"Hör noch einmal auf die beiden Hinweise. Was muss vor der Welle stehen? Was folgt direkt dahinter?",
"""Mats dreht die erste Scheibe zum Blitz, die zweite zur Welle und die dritte zum Schiff.

Klick!

Jette drückt die Tür vorsichtig auf. Durch ein Fenster fällt ein breiter Sonnenstreifen auf einen Tisch. Davor stehen zwei alte, weich gepolsterte Stühle.

„Das ist ja ein richtig gemütliches Versteck“, sagt Mats. „Ob wir hier herausfinden, was die Piraten miteinander zu tun hatten?“""",
"Welche drei runden Dinge sitzen direkt nebeneinander an der Tür?","Was kommt vor der Welle? Und was muss direkt hinter ihr stehen?",childTask="Stelle alle drei Zeichen ein. Prüfe danach, ob der Code stimmt."),
st("Das Geheimnis im Haus","⛵","Das geheime Spielzimmer","🎲","Auf dem Spielbrett stehen auf einer Seite drei blaue Schiffe, auf der anderen zwei rote.",
"""Mats schaut sich in dem kleinen Haus um. Hier glänzt kein Gold. Stattdessen steht mitten auf dem Tisch ein Brettspiel mit kleinen Holzschiffen.

„Jette, ein Spielbrett! Aber wem gehören all die Schiffe?“ Mats schaut auf die leeren Stühle. Plötzlich erinnert er sich an die beiden Hüte.

Jette betrachtet das Spielfeld. „Eigentlich sollten auf beiden Seiten gleich viele Schiffe stehen. Aber schau mal ganz genau hin.“""",
"Auf welcher Seite des Spielbretts fehlt ein Schiff?",
[opt("","Bei den blauen Schiffen",fleet="blue-short"),opt("","Bei den roten Schiffen",fleet="red-short"),opt("","Es sind gleich viele Schiffe",fleet="equal")],1,
"""„Bei den roten fehlt eins“, sagt Mats.

Er betrachtet die verbliebenen Schiffe. In der Mitte des Spielbretts leuchtet ein goldenes Ankerfeld. Rechts neben dem goldenen Feld ist noch ein Platz frei.

„Ob das jemand zum nächsten Zug mit nach Hause genommen hat?“, überlegt Jette.

Mats zählt noch einmal nach. Drei blaue Schiffe, aber nur zwei rote. Dann denkt er an das Sommerhaus und an Wilmas Spielfeld mit Muscheln. Er hat bei ihr etwas gesehen, das genau in die Lücke passen könnte. Was war das noch?""",
[opt("","Ein blaues Schiff an einer Schnur",pendant="blue-boat"),opt("","Eine rote Muschel an einer Schnur",pendant="red-shell"),opt("","Ein rotes Schiff an einer Schnur",pendant="red-boat")],2,
"Denk an Uroma Wilma. Welche Figur würde zu den beiden roten Schiffen passen?",
"""„Uromas rotes Schiff!“, ruft Mats.

Da hört er Schritte vor der Tür. Ein alter Mann mit weißem Bart steht dort, den Farbeimer in der Hand. „Ich habe den Gong gehört!“, ruft er. „Wilma?“

Er bleibt überrascht stehen, als er Mats und Jette sieht. „Ach, ihr wart das! Wenn der Gong ertönt, heißt das bei uns eigentlich: Die nächste Runde beginnt.“

„Dann bist du Donnerbart!“, sagt Mats.

Der Mann staunt. „Woher kennst du den Namen?“

Mats zählt an seinen Fingern ab. „Die Hüte, der Gong, die Geheimkarte und Wilmas rotes Schiff. Ihr wart gar keine Feinde! Ihr habt hier zusammen gespielt.“

„Genau“, lacht der Mann. „Ich heiße Emil. Seit wir Kinder waren, trafen wir uns jeden Sommer auf dieser Insel. Wilma war die Rote Welle. Unser Piratenspiel sollte unser Geheimnis bleiben.“

Er zeigt auf das goldene Ankerfeld. „Wer als Erster eines seiner Schiffe auf das goldene Ankerfeld zieht, gewinnt. Bei jedem Zug geht es genau ein Feld weiter, nach oben, unten, links oder rechts. Wilmas drittes Schiff stand zuletzt rechts neben dem Anker.“

„Warum hat sie aufgehört?“, fragt Mats.

Emil seufzt. „Vor sieben Sommern schickte ich ihr nach meinem Zug eine Einladung: eine Karte in einer Flasche. Ich wohnte auf der anderen Seite der Bucht. Die Strömung brachte die Flaschen sonst immer zu Wilmas Strand. Bald musste sie nach den Ferien heimfahren. Ich wollte noch ein letztes Mal mit ihr spielen. Aber Wilma ist nie gekommen.“

Mats holt die grüne Flasche aus Jettes Tasche. „Die hier?“

Emil betrachtet sie eine Weile und setzt sich dann auf einen der Stühle. „Das gibt's doch nicht! Meine letzte Flaschenpost.“

„Wir haben sie erst heute gefunden“, sagt Mats.

Emil wird ganz still. „Dann hat sie meine Einladung nie bekommen! Als ich nach den Ferien am Sommerhaus vorbeikam, war es schon geschlossen. Die nächsten Sommer war es immer leer. Ich hatte weder ihre Adresse noch ihre Telefonnummer.“

„Sie ist gerade erst wieder hier!“, ruft Mats. „Sie hat bestimmt geglaubt, dass du nicht mehr spielen willst.“

Jette fragt: „Möchtest du mit uns zu Wilma fahren? Ich glaube, da ist noch ein Spielzug offen.“""",
"Zählt die Schiffe auf der blauen und der roten Seite.","Was trug Wilma um ihren Hals? Welche Form und Farbe fehlen auf dem Brett?")
]

adult=[x.pop('adultHelp') for x in s]
listen=[x.pop('listenHelp') for x in s]
def js(v):return json.dumps(v,ensure_ascii=False,indent=2)
tail=(p/'engine-tail.tmp').read_text()
(p/'spiel.js').write_text("'use strict';\n// Original cooperative adventure – no accounts, tracking or live sync.\n"+'const PROLOG = '+js(prolog)+';\nconst END_STORY = '+js(end)+';\nconst STATIONS = '+js(s)+';\nconst ADULT_HELP = '+js(adult)+';\nconst LISTEN_HELP = '+js(listen)+';\n'+tail)
md="# Das Geheimnis der Pirateninsel – Testfassung 0.3\n\n## Prolog\n\n"+prolog+"\n\n"
for i,x in enumerate(s,1):
 for k,label in [('intro','Der Einstieg'),('storyHint','Der Hinweis'),('success','Weiter geht’s')]:
  md+=f"### Kapitel {i}: {x['name']} · {label}\n\n{x[k]}\n\n"
md+="## Finale\n\n"+end+"\n"
(p/'geschichte-v03.md').write_text(md)
