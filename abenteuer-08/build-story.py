import json
from pathlib import Path
p=Path(__file__).parent

prolog="""Das Schloss auf dem Hügel ist ein bisschen verzaubert. Nicht schlimm, sagt Onkel Hummel. Manchmal wandert ein Fenster von links nach rechts. Und einmal war die Treppe drei Tage lang beleidigt und ging nur nach unten.

Onkel Hummel kümmert sich schon vierzig Jahre um das Schloss. Gestern sind Ida und ihr Papa zu ihm gezogen, denn Papa ist jetzt der Schlossgärtner. Ida hat in einer Kammer neben der Eingangshalle geschlafen, zwischen lauter Umzugskisten. Ihren Koffer hat sie nicht ausgepackt. „Vielleicht bleiben wir ja gar nicht“, hat sie gesagt.

Vor dem Einschlafen hat sie an die Wand geklopft. Tock, tock-tock. Das macht Ida immer, wenn sie etwas kennenlernen will. Weil niemand sonst da war, hat sie der Wand ein bisschen von ihrem alten Zimmer erzählt. Und kurz bevor ihr die Augen zufielen, war ihr, als hätte die Wand zurückgeklopft.

Am Morgen steht Onkel Hummel in der Halle und zählt an seinen Fingern. „Eins, zwei, drei, vier, fünf, sechs, sieben … sieben Türen! Gestern waren es sechs!“

„Vielleicht hast du dich verzählt“, sagt Ida. Onkel Hummel verzählt sich nämlich dauernd. Meistens kommt acht heraus.

Aber diesmal hat er recht. Sechs Räume führen im Schloss einer zum nächsten. Und ganz am Ende, hoch oben, ist über Nacht eine neue Tür gewachsen.

Baron, der Schlosskater, miaut ungeduldig. Er findet geschlossene Türen grundsätzlich eine Frechheit."""

end="""Ida hält den Atem an. So klopft nur sie.

Sie hebt die Hand und klopft zurück. Tock, tock-tock.

Und die siebte Tür geht auf, ganz leise, als hätte sie die ganze Zeit darauf gewartet.

Dahinter ist ein Zimmer. Der blaue Teppich liegt in der Mitte. Der kleine Stuhl steht am Fenster, und er ist genau so hoch, dass Idas Füße den Boden berühren. Daneben leuchtet die Lampe. Auf dem Fensterbrett blüht die gelbe Blume. Das Fernrohr zeigt in den Himmel, und die Spieluhr spielt ihr Lied endlich zu Ende.

Und an der Wand steht ein Bett. Davor wartet Idas Koffer.

„Eine Leseecke“, flüstert Ida. „Und eine Blume neben dem Bett. Und ein Fenster mit Sternen. Das hatte ich alles in meinem alten Zimmer. Ich habe es gestern Abend der Wand erzählt.“

Onkel Hummel muss sich auf den kleinen Stuhl setzen, obwohl er dafür viel zu groß ist. „Vierzig Jahre kümmere ich mich um dieses Schloss“, sagt er. „Mir hat es noch nie ein Zimmer gebaut.“ Dann lächelt er. „Aber ich habe ihm auch noch nie etwas erzählt.“

Ida sieht ihren Koffer an. Sie kniet sich davor und macht ihn auf. Zuerst nimmt sie ihren Schlafanzug heraus. Dann ihre Bücher. Und dann den ganzen Rest.

Als Papa zum Abendessen ruft, ist der Koffer leer.

Am nächsten Morgen steht Onkel Hummel wieder in der Halle und zählt. „… fünf, sechs, sieben, acht. Acht Türen!“

„Sieben“, sagt Ida und gähnt.

„Acht“, sagt Onkel Hummel.

Ida schaut nach. Ganz unten an der Wand, gleich neben der Küche, ist über Nacht eine winzige neue Tür gewachsen. Sie ist gerade so hoch wie ein Kater.

Baron geht hindurch, ohne sich umzusehen. Es wurde auch Zeit."""

def o(symbol,label,**extra):return dict(symbol=symbol,label=label,**extra)
def st(name,emblem,place,icons,hint,intro,q,ao,ac,story,co,cc,wrong,success,ah,lh,task,clue=None):
 return dict(name=name,emblem=emblem,place=place,hintIcons=icons,hint=hint,intro=intro,childPrompt=q,adultPrompt=q,adultOptions=ao,adultCorrect=ac,storyHint=story,childOptions=co,childCorrect=cc if isinstance(cc,list) else [cc],wrong=wrong,success=success,adultHelp=ah,listenHelp=lh,childTask=task,**({'visualClue':clue} if clue else {}))
s=[
st("Die Eingangshalle","🏰","Tür 1 · Die Eingangshalle","◯","Ein heller, runder Fleck auf dem Boden.",
"""„Eine neue Tür, und mir sagt keiner Bescheid!“, brummt Onkel Hummel. „Da müssen wir hin. Aber zu ihr kommt man nur durch alle anderen Räume.“

Ida bleibt mitten in der Halle stehen. Der alte Steinboden ist dunkel und grau. Nur an einer Stelle sieht er ganz anders aus als gestern.

Sie streicht mit der Hand über den hellen Fleck. Der Staub kitzelt sie an der Nase.

„Was hat denn da gelegen?“, fragt Onkel Hummel und kramt schon in seiner Tasche nach der Brille.""",
"Welche Form hat der helle Fleck auf dem Boden?",
[o("□","Ein Quadrat",shape="square"),o("○","Ein Kreis",shape="circle"),o("★","Ein Stern",shape="star")],1,
"""„Ein heller Kreis!“, sagt Ida.

Onkel Hummel schlägt die Hände zusammen. „Da lag der runde blaue Teppich! Seit vierzig Jahren! Wo ist er hin?“

Ida klopft an den Boden, tock, tock-tock, und horcht. Der Boden sagt nichts. Aber Baron maunzt vor der Küchentür. Sie hat drei Griffe, und jeder sieht aus wie ein Tier.

„Diese Tür ist eigen“, erklärt Onkel Hummel. „Sie mag keinen, der fliegen kann. Und sie mag keinen, der im Wasser wohnt. Wer den falschen Griff nimmt, den kitzelt sie.“

Ida schaut auf die drei Griffe. Welches Tier kommt wohl infrage?""",
[o("🐦","Vogel",visual="bird"),o("🐟","Fisch",visual="fish"),o("🐈","Katze",visual="cat")],2,
"Noch mal gut zuhören: Welche Tiere mag diese Tür nicht?",
"""Ida drückt auf die Katze. Die Küchentür schwingt auf, und Baron stolziert hindurch, als hätte er das schon immer gesagt.

„Du hast nicht einmal überlegt“, staunt Onkel Hummel.

„Doch“, sagt Ida. „Aber leise.“

Hinter der Tür duftet es nach frischem Brot.""",
"Ist der Fleck eckig, rund oder hat er Spitzen?","Ein Vogel fliegt. Ein Fisch lebt im Wasser. Wer bleibt übrig?","Welchen Tiergriff nimmt Ida?"),
st("Die Küche","🔔","Tür 2 · Die Schlossküche","🪑","Die Stühle werden immer kleiner; am Ende fehlt der kleinste.",
"""In der Küche riecht es nach Zimt. An der Wand stehen die Stühle, auf denen früher die Köche saßen, ordentlich nach der Größe aufgereiht. Onkel Hummel zählt. „… sechs, sieben, acht. Alle da.“

Ida schaut die Reihe entlang bis ganz ans Ende. Auf dem Boden bleiben kleine Abdrücke zurück. „Nein“, sagt sie. „Einer fehlt.“

Onkel Hummel beugt sich zu den Abdrücken. „Welcher könnte das sein?“""",
"Welcher Stuhl fehlt in der Reihe?",
[o("🪑","Der größte",chair="large"),o("🪑","Ein mittlerer",chair="medium"),o("🪑","Der kleinste",chair="small")],2,
"""„Der kleinste! Der für den Küchenjungen!“, ruft Onkel Hummel. „Erst der Teppich und jetzt der Stuhl. Wer nimmt denn einen so kleinen Stuhl?“

Zur Bibliothek geht es durch eine Tür mit drei Glocken. Eine ist groß, eine ist mittel und eine ist klein.

„Die muss man in der richtigen Reihenfolge läuten“, sagt Onkel Hummel. „Zuerst die kleine, die weckt die Tür ganz sanft. Dann die große, damit sie auch wirklich wach ist. Und zum Schluss die mittlere, das heißt: Bitte aufmachen.“

Baron spitzt die Ohren. Ida streckt die Hand nach den Glocken aus.""",
[o("🔔","Große Glocke",visual="bell",size="large"),o("🔔","Kleine Glocke",visual="bell",size="small"),o("🔔","Mittlere Glocke",visual="bell",size="medium")],[1,0,2],
"Das war noch nicht die richtige Reihenfolge. Lasst euch den Glockenspruch noch einmal vorlesen.",
"""Klein, groß, mittel. Die Tür gähnt und geht auf.

„Komisch“, sagt Ida. „Ein Dieb hätte doch lieber den goldenen Topf genommen.“ Der steht nämlich noch da und glänzt.

Onkel Hummel kratzt sich am Kopf. Daran hatte er noch gar nicht gedacht.

„Vielleicht ist unser Schloss heute besonders vergesslich“, meint er. Ida lacht. „Dann müssen wir ihm wohl beim Erinnern helfen!“""",
"Vergleicht die Größen von links nach rechts. Wo sind die leeren Abdrücke?","Lies den Glockenspruch langsam noch einmal vor.","Läute die Glocken in der richtigen Reihenfolge."),
st("Die Bibliothek","📚","Tür 3 · Die Bibliothek","💡","An der Wand ist der Schatten einer Stehlampe.",
"""In der Bibliothek reichen die Bücher bis unter die Decke. Baron springt auf den Lesesessel, dreht sich zweimal im Kreis und schaut die Wand an. Neben dem Sessel steht nichts. Trotzdem fällt ein Schatten auf die Wand.

„Ein Schatten ganz ohne Ding“, flüstert Ida. „Geht das?“

„Hier schon“, sagt Onkel Hummel. Er versucht, den Schatten mit seiner Hand zu berühren. „Was für ein Ding könnte denn fehlen?“""",
"Wonach sieht der Schatten aus?",
[o("","Eine Stehlampe",visual="lamp"),o("🌳","Ein Baum"),o("🏺","Eine Vase")],0,
"""„Nach einer Lampe“, sagt Ida.

„Die Leselampe! Sie ist fort und hat in der Eile ihren Schatten vergessen“, seufzt Onkel Hummel.

Die Tür zum Musikzimmer ist hinter einem Regal versteckt. Man muss das richtige Buch herausziehen. Onkel Hummel schließt die Augen und murmelt: „Es ist rot. Das weiß ich genau. Und auf seinem Rücken war etwas, das sich nachts am Himmel zeigt. Die Sonne war es jedenfalls nicht.“

Ida blickt auf die drei Bücher neben dem Lesesessel. Baron versucht schon wieder, auf den höchsten Stapel zu springen.""",
[o("","Rotes Buch mit Sonne",visual="red-sun"),o("","Rotes Buch mit Mond",visual="red-moon"),o("","Blaues Buch mit Mond",visual="blue-moon")],1,
"Es muss sowohl die richtige Farbe als auch das richtige Zeichen haben.",
"""Das rote Buch mit dem Mond klickt, und das Regal rollt zur Seite.

Ida bleibt noch einen Moment stehen. Ein Teppich, ein kleiner Stuhl und eine Leselampe. Das erinnert sie an etwas. Aber sie weiß noch nicht, woran.

„Los, Baron!“ Der Kater hat es sich auf dem Lesesessel gemütlich gemacht. Erst als Onkel Hummel mit dem Schlüsselbund klimpert, springt er herunter.""",
"Welche Form hat der obere Teil des Schattens? Und wie sieht der Ständer aus?","Welche Farbe hat das Buch? Welches Himmelszeichen ist darauf?","Welches Buch öffnet die verborgene Tür?"),
st("Das Musikzimmer","🎵","Tür 4 · Das Musikzimmer","🎵","Über der leeren Stelle schweben schwarze Musiknoten.",
"""Hier ist es ganz still. Die Geigen hängen an der Wand, und niemand spielt auf dem Klavier. Nur auf dem Regal beim Fenster ist ein Platz leer. Genau darüber schwebt etwas in der Luft, lauter kleine schwarze Dinger, die sich langsam drehen.

Ida stellt sich auf die Zehenspitzen. Eine der kleinen Formen schwebt gerade an ihrer Nase vorbei.

„Sieh mal, Onkel Hummel! Was ist denn das?“""",
"Was schwebt über dem leeren Platz?",
[o("🪶","Federn"),o("🎵","Musiknoten"),o("🫧","Seifenblasen")],1,
"""„Noten!“, ruft Ida und versucht, eine zu fangen. Sie kitzelt auf der Hand.

„Da stand die Spieluhr“, sagt Onkel Hummel. „Sie ist weg, aber ihr Lied hat noch nicht ganz fertig gespielt.“

An der nächsten Tür sind drei tanzende Figuren geschnitzt. „Die Tür zum Wintergarten öffnet sich nur für ihren Lieblingstanz“, erklärt er. „Der geht so: Ein Arm hoch in die Luft. Der andere in die Seite. Und ein Bein angehoben, wie ein Storch.“

Er macht es vor und wackelt so heftig, dass er beinahe in die Harfe fällt. Ida kichert. Dann schaut sie auf die Figuren.""",
[o("","Ein Arm hoch, ein Arm zur Seite, ein Bein hoch",pose="correct"),o("","Beide Arme hoch, ein Bein hoch",pose="arms"),o("","Ein Arm hoch, ein Arm zur Seite, beide Füße unten",pose="feet")],0,
"Schaut noch einmal auf die Arme und die Füße. Wie sollte die Figur stehen?",
"""Ida tippt auf die passende Figur, und dann tanzt sie gleich mit: Arm hoch, Arm in die Seite, Bein wie ein Storch. Die Tür wackelt vergnügt und geht auf.

Sogar Baron hebt eine Pfote, aber nur, um sie zu putzen.

„Deutlich besser als ich“, sagt Onkel Hummel und streicht seine Weste glatt. Hinter der Tür leuchtet es grün.""",
"Sehen die Formen aus wie Zeichen, die zu Musik gehören?","Lies den Tanz noch einmal langsam vor. Ihr könnt ihn auch mit den Händen nachmachen.","Welche Figur macht den Lieblingstanz?"),
st("Der Wintergarten","🌻","Tür 5 · Der Wintergarten","🟡","Um den leeren Blumenteller liegen gelbe Blütenblätter.",
"""Warme Luft kommt ihnen entgegen. Überall wachsen Farne und Ranken, und an der Scheibe sitzt ein dicker Käfer und schläft. Auf der Fensterbank stehen viele Töpfe. Nur auf einem Teller steht keiner mehr. Ringsherum liegen ein paar Blütenblätter.

Ida hält eines davon gegen das Licht.

„Hast du dort nicht gestern noch eine Pflanze gegossen?“, fragt sie.

Onkel Hummel blinzelt. „Welche Farbe hatte die Blume wohl?“""",
"Welche Farbe haben die Blütenblätter?",
[o("🔴","Rot",petal="red"),o("🔵","Blau",petal="blue"),o("🟡","Gelb",petal="yellow")],2,
"""„Gelb“, sagt Ida.

„Meine Sonnenblume im Topf!“, ruft Onkel Hummel. „Die habe ich gestern erst gegossen!“

Ida hebt ein Blütenblatt auf. Gelbe Blumen hatte sie früher auch, auf dem Fensterbrett, gleich neben ihrem Bett.

Die Tür zum Turm ist zugewachsen. Drei Ranken kommen aus drei Töpfen und schlängeln sich durcheinander. Eine hält den Türgriff fest, eine andere ist bis zum Fenster geklettert, und die dritte hat sich um die Lampe gewickelt.

„Wir dürfen nur die Ranke gießen, die den Türgriff festhält“, erklärt Onkel Hummel. „Dann lässt sie los. Ich hole die Gießkanne.“

Ida fährt mit dem Finger vorsichtig an den Ranken entlang.""",
[o("","Blauer Topf",pot="blue"),o("","Roter Topf",pot="red"),o("","Grüner Topf",pot="green")],2,
"Verfolge die Ranken mit dem Finger. Welche muss gegossen werden?",
"""Ida gießt den grünen Topf. Die Ranke streckt sich, kringelt sich zufrieden zusammen und gibt den Griff frei.

Dahinter führt eine Wendeltreppe nach oben. Baron saust voraus. Onkel Hummel zählt die Stufen. Es sind vierundfünfzig. Er kommt auf acht.

Ida lacht und zählt die verschwundenen Dinge an fünf Fingern ab. Wo waren sie bloß geblieben?""",
"Schaut besonders auf die Blütenblätter neben dem leeren Teller.","Welche Ranke muss loslassen? Folge ihr vom Ziel bis zum Topf.","Welchen Topf gießt Ida?",clue="vines"),
st("Das Turmzimmer","🔭","Tür 6 · Das Turmzimmer","●","Drei kleine runde Abdrücke bilden ein Dreieck.",
"""Ganz oben im Turm ist ein rundes Zimmer mit einem großen Fenster. Nachts kann man von hier aus alle Sterne sehen. Auf den Dielen liegt feiner Staub. Ida geht in die Hocke, denn vor dem Fenster ist etwas in den Staub gedrückt.

Baron schnuppert daran, aber die Spuren sind schon da gewesen, bevor er ins Zimmer kam.

„Was hat denn dort gestanden?“, fragt Onkel Hummel.""",
"Wie sehen die Abdrücke im Staub aus?",
[o("●","Drei runde Punkte",shape="dots"),o("━","Zwei lange Striche",shape="lines"),o("🐾","Pfotenspuren")],0,
"""„Drei kleine runde Punkte“, sagt Ida.

„Die drei Beine vom Fernrohr!“, stöhnt Onkel Hummel. „Das auch noch!“

Und dann stehen sie vor ihr. Die siebte Tür ist aus hellem Holz und riecht ganz neu. Sie hat keinen Griff, kein Schlüsselloch und keine Glocke. Aber drei Bilder sind darauf gemalt, und auf jedem sieht man ein kleines Zimmer.

„Das sind ja unsere Sachen!“, ruft Ida. „Aber nicht auf jedem Bild stimmen sie.“

„Dann müssen wir uns genau erinnern“, sagt Onkel Hummel und hebt den ersten Finger. „In der Halle fehlte der Teppich. Er war blau und rund. In der Küche fehlte der kleinste Stuhl. In der Bibliothek die Lampe.“

„Im Musikzimmer die Spieluhr“, zählt Ida weiter. „Im Wintergarten die Blume, und die war gelb. Und hier das Fernrohr.“

Nur wenn alle sechs Dinge genau so aussehen wie die verschwundenen Sachen, muss das Bild stimmen.""",
[o("","Zimmer 1",room="square"),o("","Zimmer 2",room="right"),o("","Zimmer 3",room="red")],1,
"Vergleicht besonders den Teppich und die Blume mit dem, was ihr gehört habt.",
"""Ida legt die Hand auf das richtige Bild. Ein runder blauer Teppich, ein kleiner Stuhl, eine Lampe, eine Spieluhr, eine gelbe Blume und ein Fernrohr.

„Onkel Hummel“, sagt sie langsam. „Das Schloss hat gar nichts verloren. Es hat etwas eingerichtet.“

Da klopft es. Von der anderen Seite der Tür.

Tock, tock-tock.""",
"Zählt die runden Abdrücke. Haben sie Zehen wie die Pfoten von Baron?","Erinnert euch gemeinsam an die Form des Teppichs und an die Farbe der Blume.","Auf welchem Bild stimmen alle sechs Gegenstände?")
]

adult=[x.pop('adultHelp') for x in s]
listen=[x.pop('listenHelp') for x in s]
def js(v):return json.dumps(v,ensure_ascii=False,indent=2)
tail=(p/'engine-tail.tmp').read_text()
(p/'spiel.js').write_text("'use strict';\n// Original cooperative adventure – no accounts, tracking or live sync.\n"+'const PROLOG = '+js(prolog)+';\nconst END_STORY = '+js(end)+';\nconst STATIONS = '+js(s)+';\nconst ADULT_HELP = '+js(adult)+';\nconst LISTEN_HELP = '+js(listen)+';\n'+tail)
md="# Das Schloss der sieben Türen – Testfassung 0.1\n\n## Prolog\n\n"+prolog+"\n\n"
for i,x in enumerate(s,1):
 for k,label in [('intro','Der Einstieg'),('storyHint','Der Hinweis'),('success','Weiter geht’s')]:
  md+=f"### Kapitel {i}: {x['name']} · {label}\n\n{x[k]}\n\n"
md+="## Finale\n\n"+end+"\n"
(p/'geschichte-v01.md').write_text(md)
