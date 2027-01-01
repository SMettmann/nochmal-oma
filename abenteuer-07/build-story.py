import json
from pathlib import Path
p=Path(__file__).parent
prolog="""Früher, so erzählt man sich im Hafen, gab es zwei Piraten, die auf dem Meer miteinander um die Wette fuhren: Käpt'n Donnerbart und die Rote Welle. Wenn ihre Boote vor der kleinen Insel gegenüber dem Hafen lagen, hörte man manchmal ein gewaltiges Donnern. Was die beiden dort trieben, wusste niemand so genau.

Mats ist sieben und verbringt die Ferien am Meer bei seiner Uroma Wilma und seiner Tante Jette. Wilma sitzt am liebsten am Fenster. Auf ein Stück Papier hat sie sich ein Spielfeld gezeichnet, auf dem sie mit Muscheln gegen sich selbst spielt. An einer Schnur um ihren Hals trägt sie ein kleines rotes Holzschiff.

„Warst du auch schon einmal auf der Insel dort drüben?“, fragt Mats, wenn sie ihm von früher erzählt. Wilma lächelt dann immer ein bisschen wehmütig. „Das ist eine lange Geschichte.“

In der letzten Nacht hat ein Sturm die Wellen bis hoch an den Strand geworfen. Am nächsten Morgen ist das Meer wieder ruhig. Als Mats mit Jette am Wasser spazieren geht, entdeckt er zwischen den Muscheln eine grüne Flasche mit einem Korken. Darin steckt ein zusammengerolltes Papier.

„Eine echte Flaschenpost!“, ruft Mats. Jette hat zum Glück eine Tasche dabei, in die sie die Flasche vorsichtig stecken."""
end="""Am Nachmittag fahren sie zu dritt zurück zum Hafen. Donnerbart heißt eigentlich Emil, wie Mats inzwischen erfahren hat. Er hält das alte Spielbrett auf seinen Knien, damit kein Schiffchen verrutscht.

Wilma sitzt am Fenster, als sie hereinkommen. Erst schaut sie Mats an, dann das Brett und schließlich den Mann mit dem weißen Bart.

„Du hast dir aber Zeit gelassen“, sagt sie.

„Ich?“ Emil lacht auf. „Du warst doch dran!“

„Aber ich habe auf deine Flasche gewartet! Ich dachte, du wolltest nicht mehr spielen.“

„Und ich auf deinen Zug!“

Mats stellt die alte Flasche auf den Tisch. „Die hat sich wohl irgendwo verklemmt. Vielleicht hat der Sturm letzte Nacht sie endlich wieder freigespült.“

Wilma dreht die Flasche vorsichtig in ihren Händen und muss plötzlich lachen. „Dann hat unsere Spielrunde wirklich ganz schön lange gedauert.“

„Du bist also die Rote Welle?“, fragt Mats.

„Das war mein Piratenname, ja.“ Wilma löst die Schnur um ihren Hals und setzt ihr rotes Schiffchen auf den leeren Platz. „Ich habe damals meine Spielfigur mitgenommen, weil ich beim nächsten Zug wieder selbst bestimmen wollte, wo sie hinfährt.“

Emil beugt sich übers Brett. Wilma schiebt das Schiffchen drei Felder weiter.

„Gewonnen!“, ruft sie.

„Wie hast du DAS gemacht?“

„Ich hatte viel Zeit zum Üben.“

Mats und Jette prusten vor Lachen. Emil rückt seinen Stuhl heran. „Revanche! Aber diesmal spielen wir alle vier zusammen. Und die nächste Einladung schicken wir nicht per Flaschenpost.“

Seitdem klopfen die vier manchmal auf den Gong, wenn sie sich auf der Insel treffen. Im Hafen hört man dann das alte Donnern. Mats muss jedes Mal grinsen, denn jetzt kennt er das Geheimnis der Pirateninsel."""
def opt(symbol,label,visual=None,pattern=None):
 return {"symbol":symbol,"label":label,**({"visual":visual} if visual else {}),**({"pattern":pattern} if pattern else {})}
def st(name,emblem,place,hintIcons,hint,intro,question,ao,ac,story,co,cc,wrong,success,adulthelp,listenhelp):
 return dict(name=name,emblem=emblem,place=place,hintIcons=hintIcons,hint=hint,intro=intro,childPrompt=question,adultPrompt=question,adultOptions=ao,adultCorrect=ac,storyHint=story,childOptions=co,childCorrect=cc if isinstance(cc,list) else [cc],wrong=wrong,success=success,adultHelp=adulthelp,listenHelp=listenhelp)
s=[
st("Die Flaschenpost","✉️","Die Karte aus der Flasche","👢","Die Insel auf der Karte sieht wie ein Stiefel aus.",
"""Jette setzt sich mit Mats auf eine Bank am Strand und zieht den Korken aus der Flasche. Das Papier ist erstaunlich gut erhalten, obwohl außen an der Flasche schon kleine Muscheln festgewachsen sind.

Als Mats das Papier vorsichtig glattstreicht, sieht er eine Insel, die eine ganz merkwürdige Form hat. Das übrige Papier ist noch einmal gefaltet.

„Ich glaube, ich weiß, welche Insel das ist“, sagt Jette. „Aber beschreib mir mal ihre Form.“""",
"Welche Form hat die Insel auf der Karte?",
[opt("","Herzförmige Insel","heart-island"),opt("","Stiefelförmige Insel","boot-island"),opt("","Runde Insel","round-island")],1,
"""„Ein Stiefel!“, ruft Mats. „Die Stiefelinsel sieht von oben bestimmt genauso aus.“

Mats klappt den Rest des Papiers auf. An der Küste der Insel sind drei Zeichen eingezeichnet. Jette nimmt ihr altes Halstuch ab, das Wilma ihr vor vielen Jahren geschenkt hat. Am Rand sind genau solche kleinen Zeichen aufgestickt. Neben jedem Zeichen ist ein erklärendes Bild.

„Die Zacken stehen für Felsen im Wasser, die große Welle für unruhiges Wasser. Und der Anker bedeutet: Hier können wir sicher mit dem Boot anlegen“, erklärt Jette. „Welchen Weg auf der Karte nehmen wir also?“""",
[opt("","Boot zu den Felsen",pattern=["⛵","➜","⛰️"]),opt("","Boot zur großen Welle",pattern=["⛵","➜","🌊"]),opt("","Boot zum Anker",pattern=["⛵","➜","⚓"])],2,
"Welches Zeichen verrät, wo Jette mit dem Boot anlegen kann?",
"""„Zum Anker!“, sagt Mats.

Jette lächelt. „Du hast die Karte und ich habe den Schlüssel zu den Zeichen. Wir sind ein richtig gutes Team.“

Sie sagen Wilma Bescheid, ziehen ihre Schwimmwesten an und fahren mit Jettes Boot zur Insel. Jette legt am kleinen öffentlichen Steg an. Mats wartet, bis sie ihm die Hand reicht. Gemeinsam gehen sie an Land. Nun wollen sie herausfinden, wohin die Karte führt.""",
"Vergleicht den Umriss der Insel mit den drei Formen.","Welches Zeichen steht auf Jettes Tuch neben einem sicheren Anlegeplatz?"),
st("Das Ungeheuer am Strand","🦀","Der Strand mit dem seltsamen Ungeheuer","🪵","Das Ungeheuer besteht aus Treibholz und Kochtöpfen.",
"""Ein paar Schritte hinter dem Steg bleibt Mats stehen. Zwischen den Büschen steht ein großes Ungeheuer mit offenem Maul. Es bewegt sich allerdings überhaupt nicht.

Jette schmunzelt. „Schau mal genau hin. Das ist gar kein echtes Tier.“

Mats betrachtet seinen Kopf und die seltsamen runden Dinge auf seinem Rücken. Jetzt muss auch er lachen.""",
"Woraus ist das Ungeheuer gebaut?",
[opt("","Treibholz und Kochtöpfe","wood-monster"),opt("","Steine","stone-monster"),opt("","Stoff und Kissen","fabric-monster")],0,
"""„Aus Holz und alten Töpfen!“, ruft Mats. „Da hat sich jemand einen Scherz erlaubt.“

Das Ungeheuer ist auch auf der Karte zu sehen, zusammen mit einem Pfeil. In Pfeilrichtung wachsen Palmen. Auf der anderen Seite steht hohes Schilf. Dazwischen führt ein dritter Weg geradeaus über den Sand.

Unter dem Pfeil auf der Karte entdeckt Mats einen winzigen Krebs. Jette sucht auf ihrem Halstuch. Dort zeigt ein Krebs neben einem Pfeil in die Gegenrichtung.

„Der Krebs heißt: Gehe genau in die entgegengesetzte Richtung. Wenn der Pfeil also nach links zu den Palmen zeigt, musst du nach rechts schauen“, erklärt Jette.""",
[opt("","Links zu den Palmen",pattern=["⬅️","🌴"]),opt("","Rechts zum Schilf",pattern=["➡️","🌾"]),opt("","Geradeaus über den Sand",pattern=["⬆️","🏖️"])],1,
"Der Krebs dreht die Richtung um. Wohin führt der Weg auf der anderen Seite?",
"""Mats zeigt nach rechts. Zwischen den Schilfhalmen entdecken sie einen schmalen, gut begehbaren Pfad.

„Wer das Geheimzeichen nicht kennt, würde bei den Palmen nach einem Weg suchen“, sagt Jette.

„Dann wollten die Piraten wohl nicht, dass jeder hier vorbeikommt“, überlegt Mats.

Sie folgen dem Pfad durch das Schilf, bis das Grün der Blätter plötzlich in helles Sonnenlicht übergeht.""",
"Achtet besonders auf den Kopf und den Bauch des Ungeheuers.","Wenn der Pfeil nach links zeigt und ein Krebs dabei ist, wohin geht ihr?"),
st("Das Donnern im Wald","🔔","Die Lichtung mit dem Gong","🟤","Zwischen den Bäumen hängt eine runde Metallscheibe.",
"""Vor ihnen liegt eine Lichtung. Zwischen zwei Bäumen hängt an dicken Seilen etwas Großes, Rundes. Daneben lehnt ein kleiner Holzschlägel.

Mats hat so etwas im Hafen noch nie gesehen. Vorsichtig zeigt er darauf. „Was ist das denn, Jette?“""",
"Was hängt zwischen den Bäumen?",
[opt("","Eine Trommel","drum"),opt("","Eine Glocke","bell"),opt("","Eine runde Metallscheibe","gong")],2,
"""„Das ist ein Gong“, erklärt Jette. Sie zeigt Mats, wie man mit dem Schlägel ganz leicht dagegen klopft.

Wummmm!

Mats reißt die Augen auf. „Das hört sich bestimmt genauso an wie das Donnern aus den Geschichten vom Hafen! Vielleicht waren die Piraten gar nicht so furchteinflößend.“

Auf der Karte führt der Weg zu zwei Zeichen: einer Wellenlinie und einem Bogen darüber. Jette zeigt ihm die passenden Zeichen auf dem Halstuch. Die Welle bedeutet Wasser, der Bogen darüber, dass der Weg oben hinüberführt.

„Wasser und oben drüber“, murmelt Mats. „Was könnte damit gemeint sein?“""",
[opt("","Eine Brücke über den Bach","bridge"),opt("🛶","Ein Boot auf dem Wasser"),opt("💧","Ein Weg durch das Wasser")],0,
"Was führt über das Wasser, ohne dass ihr hineingehen müsst?",
"""Hinter den Bäumen plätschert tatsächlich ein Bach. Darüber führt eine stabile kleine Holzbrücke mit Geländer.

Jette schaut auf die frisch gestrichenen Bretter. „Obwohl die Flasche schon so alt ist, kümmert sich hier jemand um den Weg.“

„Vielleicht jemand, der das Geheimnis kennt“, flüstert Mats.

Auf der anderen Seite der Brücke steht eine kleine hölzerne Hütte mit offener Tür.""",
"Ist das Ding länglich, hohl oder eine flache runde Scheibe?","Was führt oben über einen Bach?"),
st("Die Hütte der Piraten","⚡","Die offene Hütte","🎩","Zwei Piratenhüte hängen nebeneinander.",
"""„Hallo?“, ruft Jette von draußen. Niemand antwortet. Auf der Bank liegt ein frisch gefalteter Lappen. An der Wand hängen zwei Dinge so dicht nebeneinander, als hätten sie immer jemandem gehört, der gemeinsam mit dem anderen hierherkam.

Mats staunt. Beide tragen ein Zeichen, das ihn an die Geschichten aus dem Hafen erinnert.""",
"Was hängt an der Wand in der Hütte?",
[opt("","Zwei Piratenstiefel","boots"),opt("","Zwei Piratenhüte","hats"),opt("","Zwei Papierrollen","scrolls")],1,
"""„Auf dem schwarzen Hut ist ein Blitz und auf dem roten eine Welle“, sagt Mats. „Das müssen die Hüte von Käpt'n Donnerbart und der Roten Welle sein! Aber warum hängen die hier zusammen?“

Der Weg auf der Karte endet an der Hütte. Dafür erkennt Mats am linken und rechten Papierrand je ein halbes Bild. Jette findet auf ihrem Tuch das Zeichen für Zusammenfalten: zwei Teile, die sich berühren.

Mats biegt das Papier so, dass die beiden Ränder aneinanderstoßen. Jetzt sieht er, wie die zwei Bildhälften zusammenpassen. Die eine hat einen vorgestreckten Kopf und zwei kurze Füße; die andere einen runden Panzer, zwei weitere Füße und einen kleinen Schwanz.

„Das ist bestimmt ein Tier, das seinen Panzer auf dem Rücken trägt“, sagt Mats.""",
[opt("🐌","Schnecke"),opt("🐟","Fisch"),opt("🐢","Schildkröte")],2,
"Welches Tier hat vier Füße und einen runden Panzer auf dem Rücken?",
"""„Eine Schildkröte!“ Mats hält die Karte hoch und schaut sich um.

Hinter dem Haus führt ein bequemer Weg zu einem großen grauen Felsen. Sein runder Rücken und der längliche Stein davor sehen tatsächlich aus wie eine Schildkröte.

„Deshalb musste man die Karte zusammenfalten“, sagt Mats. „Sonst wären wir nie auf die Idee gekommen, dort nachzusehen.“

Am Fuß des Felsens sehen sie ein kleines Holzhaus mit einer ganz besonderen Tür.""",
"Schaut auf die beiden Dinge, die nebeneinander an der Wand hängen.","Welches Tier passt zu Kopf, vier Füßen, Panzer und kleinem Schwanz?"),
st("Die Tür mit den Zeichen","🔐","Das Haus am Schildkrötenfelsen","🔘","An der Tür sind drei runde Drehscheiben.",
"""Das kleine Haus ist direkt neben dem Schildkrötenfelsen gebaut. Mats schaut sich die Tür genauer an. Ein Schlüsselloch kann er nicht finden. Stattdessen ist dort etwas Seltsames aus Holz angebracht. Jette zeigt auf die Dinge, die sich bewegen lassen.

„Ich glaube, die Piraten haben sich etwas ausgedacht, damit nur ihre Freunde das Haus öffnen können“, sagt Jette.""",
"Was könnt ihr an der Tür drehen?",
[opt("🗝️","Schlüssel"),opt("🔔","Glocken"),opt("","Drei runde Drehscheiben",pattern=["◉","◉","◉"])],2,
"""„Drei runde Drehscheiben!“, ruft Mats. Beim Drehen erscheinen in der Mitte immer wieder andere kleine Zeichen. Mats erkennt unter anderem Schiffe, Blitze und Wellen, aber er weiß nicht, welche zuerst kommen müssen.

Jette betrachtet den Rand ihres Tuchs. An einer Stelle ist immer wieder dieselbe Folge gestickt. Bisher hat sie gedacht, das sei nur eine hübsche Verzierung.

„Schau mal, die Zeichen wiederholen sich“, sagt sie. „Als Erstes der Blitz, danach die Welle und zum Schluss das kleine Schiff.“

Mats nickt. Der Blitz war auf Donnerbarts Hut, die Welle auf dem roten. Ob das Schloss wirklich aufgeht, wenn er die Zeichen in dieser Reihenfolge einstellt?""",
[opt("⛵","Schiff"),opt("⚡","Blitz"),opt("🌊","Welle")],[1,2,0],
"Hör noch einmal auf die Reihenfolge: Was kommt jetzt?",
"""Mats dreht die erste Scheibe zum Blitz, die zweite zur Welle und die dritte zum Schiff.

Klick!

Dann lässt sich die Tür öffnen. Jette schaut hinein. Durch ein Fenster fällt ein breiter Sonnenstreifen auf einen Tisch. Davor stehen zwei alte, weich gepolsterte Stühle.

„Das ist ja ein richtig gemütliches Versteck“, sagt Mats. „Aber wo ist der Schatz?“""",
"Welche drei runden Dinge sitzen direkt nebeneinander an der Tür?","Erst das Zeichen auf Donnerbarts Hut, dann das Zeichen auf dem roten Hut, und zum Schluss?"),
st("Das Geheimnis im Haus","⛵","Das geheime Spielzimmer","🎲","Auf dem Tisch steht ein Brettspiel mit kleinen Schiffen.",
"""Mats schaut sich in dem kleinen Haus um. Hier glänzt kein Gold. Mats ist einen Moment lang fast enttäuscht. Dann fällt ihm etwas auf, das mitten auf dem Tisch steht.

Es sieht aus, als hätten zwei Menschen gerade dort gesessen und wären nur kurz aufgestanden. Auf dem Holz ist ein Muster aus vielen Feldern zu sehen, und kleine rote und blaue Dinge stehen darauf.""",
"Was steht auf dem Tisch?",
[opt("🎲","Ein Brettspiel mit Schiffen"),opt("🎂","Eine Torte"),opt("📦","Eine Schatzkiste")],0,
"""„Ein Brettspiel!“, ruft Mats. „Mit zwei Flotten aus winzigen Holzschiffen. Die Piraten waren vielleicht gar keine Feinde. Die haben hier miteinander gespielt!“

Auf der einen Seite stehen drei blaue Schiffe. Aber auf der anderen Seite stehen nur zwei rote Schiffchen. Das dritte fehlt!

Mats erinnert sich plötzlich an das winzige rote Holzschiff, das Wilma an ihrer Schnur trägt. Jette lächelt. „Denk mal nach: Welche kleine Figur trägt Wilma immer bei sich?“""",
[opt("","Blaue Schiffskette",pattern=["🔵","⛵"]),opt("","Rote Muschelkette",pattern=["🔴","🐚"]),opt("","Rote Schiffskette",pattern=["🔴","⛵"])],2,
"Welches Schiffchen fehlt bei den roten Figuren?",
"""„Uromas rotes Schiff!“, ruft Mats.

Da hört er Schritte vor der Tür. Ein alter Mann mit weißem Bart steht dort, mit einem Pinsel und einem Farbeimer. Er lächelt freundlich, als er Jette und Mats sieht.

„Hat da jemand Wilma gesagt?“, fragt er.

Mats erzählt ihm von der Flaschenpost und dem Halstuch. Der Mann setzt sich auf einen Stuhl. „Ich bin Donnerbart“, sagt er. „Wilma und ich haben hier früher heimlich gespielt. Wir haben den Gong benutzt, damit alle dachten, wir würden draußen ein großes Seefahrerabenteuer erleben und uns in Ruhe ließen. Unsere Einladungen verschlüsselten wir auf Karten. Manchmal legten wir eine neue Rätselspur, und wenn einer seinen Zug gemacht hatte, schickte er dem anderen die Karte in einer Flasche. So hieß es: Jetzt bist du dran!“

Er schaut auf das Spielbrett. „Beim letzten Mal habe ich die Flasche geschickt, aber Wilma kam nicht mehr. Wir hatten vereinbart, immer erst auf die Einladung zu warten. Nach vielen Wochen dachte ich, sie hätte keine Lust mehr. Und ich war wohl zu stur, um nachzufragen. Trotzdem habe ich unser Spielzimmer jeden Sommer in Ordnung gehalten.“

Mats holt die alte Flasche aus Jettes Tasche. „Die ist erst heute am Strand angekommen.“

Donnerbart betrachtet sie mit großen Augen. Jette fragt: „Möchtest du mit uns zu Wilma fahren? Ich glaube, da wartet noch jemand auf seinen Spielzug.“""",
"Schaut auf das Muster aus Feldern und die kleinen Schiffe.","Welche Farbe und welche Form hat Wilmas kleine Spielfigur?")
]
adult=[x.pop('adultHelp') for x in s]
listen=[x.pop('listenHelp') for x in s]
def js(v):return json.dumps(v,ensure_ascii=False,indent=2)
tail=(p/'engine-tail.tmp').read_text()
(p/'spiel.js').write_text("'use strict';\n// Original cooperative adventure – no accounts, tracking or live sync.\n"+'const PROLOG = '+js(prolog)+';\nconst END_STORY = '+js(end)+';\nconst STATIONS = '+js(s)+';\nconst ADULT_HELP = '+js(adult)+';\nconst LISTEN_HELP = '+js(listen)+';\n'+tail)
md="# Das Geheimnis der Pirateninsel – Testfassung 0.1\n\n## Prolog\n\n"+prolog+"\n\n"
for i,x in enumerate(s,1):
 for k,label in [('intro','Der Einstieg'),('storyHint','Der Hinweis'),('success','Weiter geht’s')]:
  md+=f"### Kapitel {i}: {x['name']} · {label}\n\n{x[k]}\n\n"
md+="## Finale\n\n"+end+"\n"
(p/'geschichte-v01.md').write_text(md)
