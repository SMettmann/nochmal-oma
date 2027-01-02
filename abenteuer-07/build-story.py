import json
from pathlib import Path
p=Path(__file__).parent

prolog="""Vor dem Hafen liegt eine kleine Insel. Dort sollen früher zwei Piraten einen Schatz versteckt haben: Käpt'n Donnerbart und die Rote Welle. Die beiden konnten sich überhaupt nicht leiden, erzählen die Leute im Hafen. Immer wenn ihre Boote vor der Insel lagen, hörte man ein gewaltiges Donnern. „Jetzt streiten sie schon wieder!“ Seit sieben Sommern aber ist es still. Und den Schatz hat noch nie jemand gesehen.

Mats ist sieben. Er macht mit seiner Tante Jette Ferien bei Uroma Wilma. Die beiden haben Wilma überredet, endlich wieder in ihr altes Sommerhaus am Meer zu fahren. Am liebsten sitzt Wilma am Fenster und spielt mit Muscheln auf einem selbst gezeichneten Spielfeld. Um den Hals trägt sie ein kleines rotes Holzschiff an einer Schnur. Früher ist sie oft zum Angeln hinausgefahren. Einen Fisch hat sie nie mitgebracht.

„Meinst du, auf der Pirateninsel liegt noch ein Schatz?“, fragt Mats eines Morgens.

Wilma dreht ihr Schiffchen zwischen den Fingern und lächelt. „Wer weiß?“

In der Nacht hat ein Sturm die Wellen bis hoch an den Strand geworfen. Jetzt ist das Meer wieder ruhig. Beim Spaziergang entdeckt Mats eine grüne Flasche mit Korken. Am Glas kleben Algen und festgewachsene Muschelschalen. Darin steckt ein zusammengerolltes Papier.

Mats formt mit der Hand ein Fernrohr. Das macht er immer, wenn etwas geheimnisvoll wird.

„Eine echte Flaschenpost!“, ruft er. „Vielleicht ist das eine Schatzkarte!“"""

end="""Emil fährt in seinem blauen Boot hinter Mats und Jette zurück zum Hafen. Dort trägt er das Brettspiel vorsichtig zum Sommerhaus, damit die Schiffe nicht verrutschen.

Wilma steht am Fenster. „Ich habe vorhin den Gong gehört“, sagt sie leise. Dann erblickt sie Emil.

„Du hast dir aber Zeit gelassen!“

„Ich?“, lacht Emil. „Du warst doch dran!“

„Ich habe bis zur Abreise auf deine Flasche gewartet! Ich dachte, du wolltest nicht mehr mit mir spielen. Danach wollte ich nicht mehr herkommen.“

Mats stellt die alte Flasche auf den Tisch. „Die Flasche hat bestimmt zwischen den Felsen festgesteckt, bis der Sturm kam.“

Wilma und Emil schauen einander an. Erst schüttelt Wilma den Kopf. Dann müssen die beiden lachen.

„Sieben Jahre!“, ruft Emil. „Wegen einer Flasche!“

Wilma löst die Schnur von ihrem roten Schiffchen und setzt es neben den goldenen Anker. „Das habe ich immer mitgenommen, damit du nicht schummelst.“

„Ich doch nicht!“, protestiert Emil.

Wilma schiebt ihr Schiff genau ein Feld weiter auf den Anker. „Gewonnen!“

Emil starrt auf das Brett. „Du hättest schon vor sieben Jahren gewonnen!“

Mats und Jette prusten los. „Noch mal! Aber diesmal spielen wir alle mit“, ruft Mats.

„Zwei gegen zwei!“, sagt Wilma und rückt die Stühle zurecht. „Und in Zukunft rufen wir an.“

Seitdem hört man manchmal wieder ein lautes Wummmm von der Insel. „Jetzt streiten sie wieder!“, sagen die Leute im Hafen. Mats grinst und formt mit der Hand ein Fernrohr. Er schaut zur Insel hinüber. Er weiß genau, was das Donnern bedeutet: Das Spiel hat begonnen."""

def opt(symbol,label,visual=None,pattern=None,**extra):
 return {"symbol":symbol,"label":label,**({"visual":visual} if visual else {}),**({"pattern":pattern} if pattern else {}),**extra}

def st(name,emblem,place,hintIcons,hint,intro,question,ao,ac,story,co,cc,wrong,success,adulthelp,listenhelp,visualClue=None,childTask=None):
 return dict(name=name,emblem=emblem,place=place,hintIcons=hintIcons,hint=hint,intro=intro,childPrompt=question,adultPrompt=question,adultOptions=ao,adultCorrect=ac,storyHint=story,childOptions=co,childCorrect=cc if isinstance(cc,list) else [cc],wrong=wrong,success=success,adultHelp=adulthelp,listenHelp=listenhelp,**({"visualClue":visualClue} if visualClue else {}),**({"childTask":childTask} if childTask else {}))

s=[
st("Die Flaschenpost","✉️","Die Karte aus der Flasche","👢","Die Insel auf der Karte sieht wie ein Stiefel aus.",
"""Auf einer Bank öffnet Jette vorsichtig die Flasche. Das Papier darin ist trocken geblieben.

Mats rollt das Papier auf. Eine Insel ist darauf gezeichnet, und sie hat einen ganz besonderen Umriss. Seine Tante beugt sich zu ihm hinunter.

„Das ist eine Insel hier in unserer Bucht. Welche Form erkennst du?“""",
"Welche Form hat die Insel auf der Karte?",
[opt("","Herzförmige Insel","heart-island"),opt("","Stiefelförmige Insel","boot-island"),opt("","Runde Insel","round-island")],1,
"""„Wie ein Stiefel!“, ruft Mats.

„Genau deshalb heißt sie Stiefelinsel“, sagt Jette. „Das ist die Insel aus den Piratengeschichten.“

Mats klappt den restlichen Teil der Karte auf. Drei Wege zur Küste sind darauf eingezeichnet, aber jeder führt zu einem anderen Zeichen.

Jette entdeckt die gleichen Zeichen auf ihrem Halstuch. „Das hat Wilma mir vor sieben Sommern geschenkt, als sie ihr Sommerhaus zum letzten Mal verlassen hat. Sie sagte, ich solle gut darauf aufpassen.“

„Woher kennt Uroma denn die Zeichen der Piraten?“, fragt Mats.

„Das wüsste ich auch gern“, sagt Jette. Neben den Zeichen sind kleine Bilder gestickt. „Schau, die spitzen Felsen bedeuten, dass dort Steine aus dem Wasser ragen. Die große Welle warnt vor unruhigem Wasser. Und ein Anker gehört zu einem Platz, an dem Boote sicher anlegen können.“

Mats folgt mit dem Finger den drei Wegen auf seiner Karte. „Dann müssen wir nur den richtigen Weg finden!“""",
[opt("","Weg zu den Felsen",route="reef"),opt("","Weg zur großen Welle",route="wave"),opt("","Weg zum Anker",route="anchor")],2,
"Welches Zeichen verrät, wo Jette mit dem Boot sicher anlegen kann?",
"""„Zum Anker!“, freut sich Mats.

Jette faltet das Halstuch zusammen. „Mal sehen, welche Geheimzeichen wir noch entdecken!“

Jette kennt sich mit Booten aus. Weil das Meer wieder ruhig ist, beschließen sie, zur Insel zu fahren. „Die Flaschenpost zeigen wir Uroma nachher“, flüstert Mats. „Vielleicht finden wir einen Schatz!“

Zu Hause erzählen sie Wilma von ihrem geplanten Ausflug.

Wilma blickt lange zur Insel hinüber. „Wenn ihr am kleinen Steg anlegt, grüßt mir die Insel“, sagt sie leise. Mats wundert sich. Warum klingt Uroma auf einmal so traurig?

Jette steckt die Karte und die Flasche in ihre Tasche. Mit Schwimmwesten fahren sie zum kleinen Steg an der Ankerbucht. Dort macht Jette das Boot fest. Ein kleines blaues Boot schaukelt ein Stück weiter in der Bucht. Mats schaut durch sein Hand-Fernrohr. „Mal sehen, was die Piraten versteckt haben!“""",
"Vergleicht den Umriss der Insel mit den drei Formen.","Wo ist das Zeichen für den sicheren Anlegeplatz?",visualClue="landing",childTask="Welcher Weg führt zum sicheren Anlegeplatz?"),
st("Das Ungeheuer am Strand","🦀","Der Strand mit dem seltsamen Ungeheuer","🪵","Das Ungeheuer besteht aus Treibholz und Kochtöpfen.",
"""Hinter dem Steg laufen Mats und Jette über den Sand, bis sie vor einem großen Ungeheuer stehen. Es hat ein gewaltiges Maul, das weit offen steht, und doch bewegt es sich keinen Millimeter.

„Schau dir mal den Kopf und den Rücken an“, sagt Jette und lächelt.

Mats betrachtet die seltsamen runden Dinge, die dort befestigt sind, und muss plötzlich lachen.""",
"Woraus ist das Ungeheuer gebaut?",
[opt("","Treibholz und Kochtöpfe","wood-monster"),opt("","Steine","stone-monster"),opt("","Stoff und Kissen","fabric-monster")],0,
"""„Aus Holz und alten Töpfen!“, ruft Mats. „Da hat sich jemand einen Scherz erlaubt.“

Das Ungeheuer ist auch auf der Karte eingezeichnet. Von dort führen drei Wege weiter: einer zu den Palmen, einer zwischen hohen Schilfhalmen hindurch und einer geradeaus über den Sand. Ein Pfeil zeigt zu einem der Wege.

„Warte mal“, sagt Jette, als Mats auf den Pfeil zeigt. Direkt darunter sitzt auf der Karte ein winziger Krebs. Auf dem Halstuch finden die beiden das gleiche Zeichen.

Neben dem gestickten Krebs zeigen zwei Pfeile in entgegengesetzte Richtungen. „Beim Krebs ist alles andersherum“, erklärt Jette. „Sitzt ein Krebs unter dem Pfeil, musst du auf die andere Seite.“

Mats schaut wieder auf den Pfeil. Welchen Weg meint die Karte wohl wirklich?""",
[opt("","Zu den Palmen",visual="map-palms"),opt("","Über den Sand",visual="map-sand"),opt("","Zum Schilf",visual="map-reeds")],2,
"Schau, wohin der Pfeil zeigt. Beim Krebs gilt die andere Seite.",
"""Mats zeigt zu den Schilfhalmen. Zwischen ihnen schlängelt sich ein schmaler Pfad, der vorher kaum zu sehen war.

„Ohne das Halstuch wären wir zu den Palmen gegangen“, sagt Jette.

„Ganz schön trickreich, diese Piraten!“, lacht Mats.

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

Jette lauscht, bis der letzte Ton verklungen ist. „Bestimmt. Der Ton trägt weit übers Wasser.“

Auf der Karte führt der Weg weiter zu einem neuen Zeichen. Es besteht aus einer kleinen Wellenlinie mit einem Bogen darüber. Jette findet beide Formen auch auf dem Halstuch.

„Die große Welle hieß: Vorsicht, hohe Wellen! Diese kleine Linie hier bedeutet einfach Wasser. Und der Bogen verrät, dass unser Weg oben darüber führt.“

Mats betrachtet das Zeichen und überlegt, wie es wohl draußen im Wald aussehen könnte.""",
[opt("","Eine Brücke über den Bach","bridge"),opt("🛶","Ein Boot auf dem Wasser"),opt("💧","Ein Weg durch das Wasser")],0,
"Was führt über das Wasser, ohne dass ihr hineingehen müsst?",
"""Hinter den Bäumen plätschert ein Bach. Darüber führt eine stabile kleine Holzbrücke mit Geländer.

Jette schaut auf die frisch gestrichenen Bretter. „Obwohl die Flasche schon so alt ist, kümmert sich hier jemand um den Weg.“

Mats formt wieder sein Fernrohr. „Vielleicht jemand, der das Geheimnis kennt“, flüstert er.

Auf der anderen Seite steht eine kleine hölzerne Hütte mit offener Tür. Jette bleibt am Eingang stehen. Mats schaut neugierig hinein.""",
"Ist das Ding länglich, hohl oder eine flache runde Scheibe?","Was führt oben über einen Bach?",visualClue="water",childTask="Welcher Weg passt zu dem Zeichen?"),
st("Die Hütte der Piraten","⚡","Die offene Hütte","🎩","Zwei Piratenhüte hängen nebeneinander.",
"""„Hallo?“, ruft Jette von draußen. Niemand antwortet. Auf der Bank liegt ein sauber gefalteter Lappen. An einem Haken hängen zwei Dinge ordentlich nebeneinander, als hätten ihre Besitzer sie gemeinsam dort aufgehängt.

Mats erkennt darauf zwei auffällige Zeichen, die ihn an die Piratengeschichten erinnern.""",
"Was hängt an der Wand in der Hütte?",
[opt("","Zwei Piratenstiefel","boots"),opt("","Zwei Piratenhüte","hats"),opt("","Zwei Papierrollen","scrolls")],1,
"""„Ein schwarzer Hut mit einem Blitz und ein roter mit einer Welle!“, sagt Mats. „Das sind bestimmt Donnerbart und die Rote Welle!“

Er runzelt die Stirn. „Wenn die beiden sich nicht leiden konnten, warum hängen ihre Hüte dann zusammen an einem Haken?“

Jette lächelt. „Vielleicht wissen die Leute im Hafen weniger, als sie denken.“

An der Hütte endet der gezeichnete Weg. Am linken Papierrand sieht Mats die vordere Hälfte eines Tieres. Am anderen Rand befinden sich drei kleine Bildstücke.

Auf Wilmas Tuch findet Jette das Bild von zwei Papierhälften, deren Ränder sich berühren. „Falte die Karte so, dass die beiden passenden Bildstücke zusammenkommen. Nur eines der drei Stücke passt. Schau genau auf die Linien am Rand!“ Mats sucht das Gegenstück.""",
[opt("","Hinterteil mit Spiralhaus",half="snail"),opt("","Hinterteil mit Fischschwanz",half="fish"),opt("","Hinterteil mit rundem Panzer und kurzem Schwanz",half="turtle")],2,
"Schau auf die Linien am Rand. Welche der drei Hälften ergibt mit dem ersten Stück ein ganzes Tier?",
"""Mats hält die passende Hälfte an das Bild. „Eine Schildkröte!“

Er und Jette gehen wieder vor die Hütte und sehen sich um. Ein gut begehbarer Weg führt zu einem großen grauen Felsen. Sein runder Rücken und der längliche Stein davor sehen aus wie der Panzer und der Kopf einer Schildkröte.

Am Fuß des Felsens steht ein kleines Holzhaus mit einer besonderen Tür.""",
"Schaut auf die beiden Dinge, die nebeneinander an der Wand hängen.","Achte auf den runden Panzer: Welche Hälfte ergänzt ihn?",visualClue="fold",childTask="Welche Hälfte passt an das Bildstück?"),
st("Die Tür mit den Zeichen","🔐","Das Haus am Schildkrötenfelsen","🔘","An der Tür sind drei runde Drehscheiben.",
"""Das kleine Haus ist direkt neben dem Schildkrötenfelsen gebaut. Mats schaut sich die Tür genauer an. Ein Schlüsselloch kann er nicht finden. Stattdessen ist dort etwas Seltsames aus Holz angebracht. Jette zeigt auf die Dinge, die sich bewegen lassen.

„Ich glaube, die Piraten haben sich etwas ausgedacht, damit nur ihre Freunde das Haus öffnen können“, sagt sie.""",
"Was könnt ihr an der Tür drehen?",
[opt("🗝️","Schlüssel"),opt("🔔","Glocken"),opt("","Drei runde Drehscheiben",pattern=["◉","◉","◉"])],2,
"""„Drei runde Drehscheiben!“, ruft Mats. Beim Drehen erscheinen in der Mitte immer wieder andere kleine Zeichen. Mats erkennt Schiffe, Blitze und Wellen, aber er weiß nicht, in welcher Reihenfolge er sie einstellen soll.

Jette findet am Rand des Halstuchs zwei kleine Bilder. „Auf dem einen saust der Blitz vor der Welle her. Auf dem anderen fährt das Schiff direkt hinter der Welle.“

„Blitz und Welle sind die Zeichen auf den Piratenhüten“, sagt Mats. „Und jedes der drei Zeichen darf nur einmal vorkommen.“

Jette versucht die Tür zu öffnen. „Sie geht erst auf, wenn alle drei Zeichen stimmen.“""",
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

Jette betrachtet das Spielfeld. „Auf beiden Seiten sollten gleich viele Schiffe stehen. Was stimmt hier nicht?“""",
"Auf welcher Seite des Spielbretts fehlt ein Schiff?",
[opt("","Bei den blauen Schiffen",fleet="blue-short"),opt("","Bei den roten Schiffen",fleet="red-short"),opt("","Es sind gleich viele Schiffe",fleet="equal")],1,
"""„Bei den roten fehlt eins“, sagt Mats.

Drei blaue Schiffe, aber nur zwei rote. Mitten auf dem Brett leuchtet ein goldener Anker. Das Feld direkt rechts daneben ist leer.

Mats fällt plötzlich etwas ein: Heute Morgen im Sommerhaus hat er etwas gesehen, das zu den Schiffen passt. Es hing an einer Schnur. Aber was war es noch?""",
[opt("","Ein blaues Schiff an einer Schnur",pendant="blue-boat"),opt("","Eine rote Muschel an einer Schnur",pendant="red-shell"),opt("","Ein rotes Schiff an einer Schnur",pendant="red-boat")],2,
"Denk an Uroma Wilma. Welche Figur würde zu den beiden roten Schiffen passen?",
"""„Uromas rotes Schiff!“, ruft Mats.

Da hört Mats Schritte. Ein alter Mann mit weißem Bart steht in der Tür, einen Farbeimer in der Hand. „Ich habe den Gong gehört! Wilma?“

Der Mann schaut überrascht. „Ach, ihr wart das! Den Gong schlagen wir sonst nur, wenn wir beide da sind und das Spiel beginnt.“

„Dann bist du Donnerbart!“, ruft Mats. „Und Uroma ist die Rote Welle. Ihr habt hier gar nicht gestritten, sondern gespielt!“

„Ganz genau“, lacht der Mann. „Ich heiße Emil. Schon als Kinder haben wir jeden Sommer hier gespielt. Wer dran war, bekam immer erst ein Rätsel. Das gehörte zu unserem Piratenspiel.“

Er zeigt auf den goldenen Anker. „Wer zuerst eines seiner Schiffe dorthin zieht, gewinnt. Bei jedem Zug darf ein Schiff genau ein Feld weiterfahren.“ Er tippt auf das leere Feld rechts daneben. „Hier stand Wilmas Schiff. Sie war am Zug.“

„Und warum hat sie aufgehört?“, fragt Mats.

„Vor sieben Sommern warf ich nach meinem Zug eine Flasche mit einer Karte vom Inselsteg ins Meer. Ich wohne auf der anderen Seite der Bucht. Die Strömung brachte meine Flaschen sonst immer zu Wilmas Strand. Aber Wilma kam nicht.“

Mats holt die grüne Flasche aus Jettes Tasche. „Diese hier?“

Emil starrt sie an. „Meine letzte Flaschenpost!“

„Die haben wir erst heute gefunden“, sagt Mats.

Emil seufzt. „Ich wusste nicht, wo Wilma außerhalb der Ferien wohnte. Ihr Sommerhaus war danach jedes Jahr leer. Trotzdem habe ich die Brücke gestrichen. Falls sie doch noch kommt.“

Mats strahlt. „Uroma ist wieder da!“

Emil stellt langsam seinen Farbeimer ab. „Wilma ist hier?“ Seine Augen leuchten.

„Komm, Emil!“, sagt Mats. „Sie wartet bestimmt auf dich.“""",
"Zählt die Schiffe auf der blauen und der roten Seite.","Was trug Wilma um ihren Hals? Welche Form und Farbe fehlen auf dem Brett?")
]

adult=[x.pop('adultHelp') for x in s]
listen=[x.pop('listenHelp') for x in s]
def js(v):return json.dumps(v,ensure_ascii=False,indent=2)
tail=(p/'engine-tail.tmp').read_text()
(p/'spiel.js').write_text("'use strict';\n// Original cooperative adventure – no accounts, tracking or live sync.\n"+'const PROLOG = '+js(prolog)+';\nconst END_STORY = '+js(end)+';\nconst STATIONS = '+js(s)+';\nconst ADULT_HELP = '+js(adult)+';\nconst LISTEN_HELP = '+js(listen)+';\n'+tail)
md="# Das Geheimnis der Pirateninsel – Testfassung 0.5\n\n## Prolog\n\n"+prolog+"\n\n"
for i,x in enumerate(s,1):
 for k,label in [('intro','Der Einstieg'),('storyHint','Der Hinweis'),('success','Weiter geht’s')]:
  md+=f"### Kapitel {i}: {x['name']} · {label}\n\n{x[k]}\n\n"
md+="## Finale\n\n"+end+"\n"
(p/'geschichte-v05.md').write_text(md)
