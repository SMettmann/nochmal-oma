import json
from pathlib import Path
p=Path(__file__).parent

prolog="""Das Schloss auf dem Hügel ist ein bisschen verzaubert. Nicht schlimm, sagt Onkel Hummel. Manchmal wandert ein Fenster von links nach rechts. Und einmal war die Treppe drei Tage lang beleidigt und ging nur nach unten.

Onkel Hummel kümmert sich schon vierzig Jahre um das Schloss. Gestern sind Ida und ihr Papa zu ihm gezogen, denn Papa ist jetzt der Schlossgärtner. Beim Abendessen baumelten Idas Füße in der Luft, weil alle Stühle zu hoch waren. Dann schlief sie in einer Kammer zwischen lauter Umzugskisten. Der Steinboden war kalt, und es war so still, dass sie ihr eigenes Herz hörte. Ihren Koffer ließ sie zu.

Bevor ihr die Augen zufielen, klopfte sie an die Wand. Tock, tock-tock. Das macht Ida immer, wenn sie etwas kennenlernen will. Und weil sonst niemand da war, erzählte sie der Wand, was ihr hier fehlte. Ganz zum Schluss war ihr, als hätte die Wand zurückgeklopft.

Am Morgen steht Onkel Hummel in der Halle vor dem alten Schlossplan. Der ist auf die Wand gemalt und malt sich selbst weiter, wenn sich im Schloss etwas ändert. Onkel Hummel zählt die Türen darauf an den Fingern ab. „Sechs, sieben, acht. Acht? Gestern waren es sechs!“

Onkel Hummel verzählt sich nämlich gern. Ida zählt nach. „Sieben“, sagt sie. „Aber eine davon ist neu. Die Farbe glänzt noch.“

Ganz oben, hinter dem Turmzimmer, leuchtet auf dem Plan eine kleine helle Tür. Was dahinter liegt, hat der Plan nicht gemalt."""

end="""Ida hält den Atem an. So klopft nur sie.

Sie hebt die Hand und klopft zurück. Tock, tock-tock.

Und die siebte Tür geht auf, ganz leise.

Der runde blaue Teppich liegt schon da, und er ist warm unter den Füßen. Der kleine Stuhl steht am Fenster. Ida setzt sich, und ihre Füße baumeln kein bisschen. Neben ihr leuchtet die Lampe und hat ihren Schatten wieder. Die Sonnenblume steht auf der Fensterbank, das Fernrohr zeigt in den Himmel, und die Spieluhr spielt ihr Lied endlich zu Ende.

An der Wand steht ein Bett. Und davor wartet Idas Koffer.

„Das habe ich alles erzählt“, flüstert Ida. „Gestern Abend. Der Wand. Dass ich zum Lesen nicht nur das Bett haben möchte. Und dass ich so gern abends die Sterne anschaue.“

„Und sie hat zugehört“, sagt Onkel Hummel. Dann schlägt er sich an die Stirn. „Darum die vielen Rätsel! Wir waren zu schnell. Das Zimmer war noch nicht fertig!“

Ida muss lachen. „Bist du traurig, weil deine Sachen weg sind?“

Onkel Hummel streicht über die Lehne des kleinen Stuhls. „Weg? Der hier hat zwanzig Jahre darauf gewartet, dass jemand kommt, der klein genug ist. Und ich finde es schön, dass die anderen Dinge endlich wieder gebraucht werden.“ Er probiert den Stuhl selbst aus und bleibt beinahe stecken.

Ida kniet sich vor ihren Koffer. Die Schlösser machen klick, klack. Zuerst nimmt sie ihren Schlafanzug heraus. Dann ihre Bücher. Und dann den ganzen Rest.

Als Papa zum Abendessen ruft, ist der Koffer leer.

Am nächsten Morgen steht Onkel Hummel wieder vor dem Schlossplan. „… sechs, sieben, acht. Acht Türen!“

„Sieben“, sagt Ida und gähnt.

„Acht“, sagt Onkel Hummel.

Ida schaut nach. Ganz unten auf dem Plan, gleich neben der Küche, glänzt frische Farbe. Und in der Wand ist über Nacht eine winzige neue Tür gewachsen, gerade so hoch wie ein Kater.

„Onkel Hummel“, sagt Ida. „Du hast richtig gezählt.“

Baron geht hindurch, ohne sich umzusehen. Es wurde auch Zeit."""

def o(symbol,label,**extra):return dict(symbol=symbol,label=label,**extra)
def st(name,emblem,place,icons,hint,intro,q,ao,ac,story,co,cc,wrong,success,ah,lh,task,clue=None):
 return dict(name=name,emblem=emblem,place=place,hintIcons=icons,hint=hint,intro=intro,childPrompt=q,adultPrompt=q,adultOptions=ao,adultCorrect=ac,storyHint=story,childOptions=co,childCorrect=cc if isinstance(cc,list) else [cc],wrong=wrong,success=success,adultHelp=ah,listenHelp=lh,childTask=task,**({'visualClue':clue} if clue else {}))
s=[
st("Die Eingangshalle","🏰","Tür 1 · Die Eingangshalle","◯","Ein heller, runder Fleck auf dem Boden.",
"""„Eine neue Tür, und mir sagt keiner Bescheid“, murmelt Onkel Hummel. Er sieht ein wenig besorgt aus. „Wir müssen nachsehen. Aber dorthin kommt man nur durch alle anderen Räume.“

Ida will schon los, da bleibt sie mitten in der Halle stehen. Der alte Steinboden ist dunkel und grau. Nur an einer Stelle sieht er ganz anders aus als gestern.

Sie streicht mit der Hand über den hellen Fleck. Der Staub kitzelt sie an der Nase.""",
"Welche Form hat der helle Fleck auf dem Boden?",
[o("□","Ein Quadrat",shape="square"),o("○","Ein Kreis",shape="circle"),o("★","Ein Stern",shape="star")],1,
"""„Da ist ein heller Kreis!“, sagt Ida.

Onkel Hummel schaut hin und erschrickt. „Der runde blaue Teppich! Da lag er vierzig Jahre lang. Ich wäre glatt vorbeigelaufen.“

„Du kennst alles schon zu gut“, sagt Ida. „Ich gucke für dich mit.“

Vor der Küchentür sitzt Baron, der Schlosskater. Er findet geschlossene Türen eine Frechheit. An dieser sind über Nacht drei Griffe gewachsen, und jeder sieht aus wie ein Tier. Darüber steht etwas in alter, krakeliger Schrift, die Onkel Hummel lesen kann:

„Ich mag keinen, der fliegen kann. Und ich mag keinen, der im Wasser wohnt. Wer den falschen Griff nimmt, den kitzle ich.“""",
[o("🐦","Vogel",visual="bird"),o("🐟","Fisch",visual="fish"),o("🐈","Katze",visual="cat")],2,
"Noch mal gut zuhören: Welche Tiere mag diese Tür nicht?",
"""Ida drückt auf die Katze. Die Tür schwingt auf, und Baron stolziert hindurch, als hätte er das von Anfang an gesagt.

„Gestern hatte diese Tür noch eine ganz gewöhnliche Klinke“, sagt Onkel Hummel.

Ida klopft an den Türrahmen. Tock, tock-tock. Sie legt das Ohr daran und horcht. Irgendwo weit weg rumpelt es.""",
"Ist der Fleck eckig, rund oder hat er Spitzen?","Ein Vogel fliegt. Ein Fisch lebt im Wasser. Wer bleibt übrig?","Welchen Tiergriff soll Ida nehmen?"),
st("Die Küche","🔔","Tür 2 · Die Schlossküche","🪑","Die Stühle werden immer kleiner; am Ende fehlt der kleinste.",
"""In der Küche riecht es nach Zimt. An der Wand stehen die alten Stühle, der Größe nach aufgereiht. Der größte ist so hoch, dass Ida hinaufklettern müsste.

„… sechs, sieben, acht. Alle da“, zählt Onkel Hummel erleichtert.

Ida geht an der Reihe entlang bis ganz ans Ende. Auf dem Boden entdeckt sie vier kleine Abdrücke. „Nein“, sagt sie. „Da war noch einer.“""",
"Welcher Stuhl fehlt in der Reihe?",
[o("🪑","Der größte",chair="large"),o("🪑","Ein mittlerer",chair="medium"),o("🪑","Der kleinste",chair="small")],2,
"""„Der allerkleinste!“, sagt Onkel Hummel. „Der vom Küchenjungen. Ach du liebe Zeit, wir haben einen Dieb im Schloss!“

Ida überlegt. Auf dem Herd steht ein goldener Topf und blitzt. „Ein Dieb hätte doch den Topf genommen“, sagt sie. „Wer klaut denn einen Stuhl, auf den kein Großer passt?“

Darauf weiß Onkel Hummel keine Antwort. Er sieht jetzt nicht mehr besorgt aus, sondern neugierig.

An der nächsten Tür hängen drei Glocken, eine große, eine mittlere und eine kleine. Onkel Hummel liest vor: „Weck mich zuerst mit der kleinsten Glocke. Dann ruf mich mit der lautesten, der großen. Und zum Schluss sag bitte, mit der mittleren.“""",
[o("🔔","Große Glocke",visual="bell",size="large"),o("🔔","Kleine Glocke",visual="bell",size="small"),o("🔔","Mittlere Glocke",visual="bell",size="medium")],[1,0,2],
"Das war noch nicht die richtige Reihenfolge. Lasst euch den Glockenspruch noch einmal vorlesen.",
"""Klein, groß, mittel. Die Tür gähnt und geht langsam auf.

Da rumpelt es wieder, diesmal viel näher. Es kommt aus der Bibliothek.

„Da ist jemand!“, flüstert Onkel Hummel.

Ida rennt los.""",
"Vergleicht die Größen von links nach rechts. Wo sind die leeren Abdrücke?","Lies den Glockenspruch langsam noch einmal vor.","In welcher Reihenfolge soll Ida die Glocken läuten?"),
st("Die Bibliothek","📚","Tür 3 · Die Bibliothek","💡","An der Wand ist der Schatten einer Stehlampe.",
"""Aber in der Bibliothek ist niemand. Nur Bücher, bis unter die Decke, und ein gemütlicher Lesesessel. Neben dem Sessel steht nichts. Trotzdem fällt dort ein Schatten auf die Wand, und er wackelt sogar noch ein bisschen.

„Ein Schatten ganz ohne Ding“, staunt Ida. „Geht das?“

„Hier schon“, sagt Onkel Hummel.""",
"Wonach sieht der Schatten aus?",
[o("","Eine Stehlampe",visual="lamp"),o("🌳","Ein Baum"),o("🏺","Eine Vase")],0,
"""„Nach einer Stehlampe“, sagt Ida. „Und sie war gerade eben noch hier! Sie hatte es so eilig, dass sie ihren Schatten vergessen hat.“

„Dann sind wir dicht dran!“, ruft Onkel Hummel. Seine Ohren sind vor Aufregung ganz rot.

Doch die Tür zum Musikzimmer ist hinter einem Regal verschwunden. Auf einem schmalen Brett stehen drei Bücher mit dem Umschlag nach vorn. Darunter steht: „Zieh an mir, dann rollt das Regal beiseite. Ich bin rot. Vorn auf mir ist etwas, das sich nachts am Himmel zeigt.“

„Die Sonne kann es also nicht sein“, sagt Onkel Hummel.""",
[o("","Rotes Buch mit Sonne",visual="red-sun"),o("","Rotes Buch mit Mond",visual="red-moon"),o("","Blaues Buch mit Mond",visual="blue-moon")],1,
"Es muss sowohl die richtige Farbe als auch das richtige Zeichen haben.",
"""Ida zieht am roten Buch mit dem Mond. Es klickt, und das Regal rollt zur Seite.

„Erst ein Teppich, dann ein Stuhl und jetzt eine Lampe“, sagt Ida. „Die Sachen gehören irgendwie zusammen.“

„Wozu denn?“, fragt Onkel Hummel.

Ida weiß es noch nicht. Aber es kribbelt in ihrem Bauch, so wie kurz vor einer guten Idee.""",
"Welche Form hat der obere Teil des Schattens? Und wie sieht der Ständer aus?","Welche Farbe hat das Buch? Welches Himmelszeichen ist vorn darauf?","An welchem Buch soll Ida ziehen?"),
st("Das Musikzimmer","🎵","Tür 4 · Das Musikzimmer","🎵","Über der leeren Stelle schweben schwarze Musiknoten.",
"""Ganz leise, wie von weit weg, hören sie eine Melodie. Dann bricht sie ab. Die Geigen hängen still an der Wand, und niemand sitzt am Klavier. Nur auf dem Regal beim Fenster ist ein Platz leer. Und genau darüber schwebt etwas in der Luft und dreht sich langsam.

Ida stellt sich auf die Zehenspitzen. Eine der kleinen Formen schwebt gerade an ihrer Nase vorbei.""",
"Was schwebt über dem leeren Platz?",
[o("🪶","Federn"),o("🎵","Musiknoten"),o("🫧","Seifenblasen")],1,
"""„Noten!“, ruft Ida. Sie fängt eine, und die kitzelt in ihrer Hand.

„Von der Spieluhr“, sagt Onkel Hummel. „Die hat seit Jahren niemand mehr aufgezogen. Es war ja keiner da, der abends ein Lied gebraucht hätte.“

Ida wird für einen Moment ganz still. Sie denkt an gestern Abend.

Auf der nächsten Tür sind drei tanzende Figuren geschnitzt. „Ich öffne mich nur für meinen Lieblingstanz“, liest Onkel Hummel. „Einen Arm gerade nach oben. Den anderen gerade zur Seite. Und ein Bein angehoben.“ Er probiert es gleich aus und fällt beinahe in die Harfe.""",
[o("","Ein Arm hoch, ein Arm zur Seite, ein Bein hoch",pose="correct"),o("","Beide Arme hoch, ein Bein hoch",pose="arms"),o("","Ein Arm hoch, ein Arm zur Seite, beide Füße unten",pose="feet")],0,
"Schaut noch einmal auf die Arme und die Füße. Wie sollte die Figur stehen?",
"""Ida tippt auf die passende Figur und tanzt gleich mit. Ein Arm hoch, ein Arm zur Seite, ein Bein in die Luft! Die Tür wackelt vergnügt und springt auf. Baron hebt auch eine Pfote, aber nur, um sie zu putzen.

„Onkel Hummel“, sagt Ida ein bisschen außer Atem, „ich glaube, das Schloss spielt mit uns.“""",
"Sehen die Formen aus wie Zeichen, die zu Musik gehören?","Lies den Tanz noch einmal langsam vor. Ihr könnt ihn auch mit den Armen nachmachen.","Welche Figur macht den Lieblingstanz?"),
st("Der Wintergarten","🌻","Tür 5 · Der Wintergarten","🟡","Um den leeren Blumenteller liegen gelbe Blütenblätter.",
"""Warme Luft kommt ihnen entgegen. Überall wachsen Farne, und an der Scheibe schläft ein dicker Käfer. Auf der Fensterbank stehen viele Töpfe dicht an dicht. Nur auf einem Teller steht keiner mehr. Ringsherum liegen Blütenblätter, und eines segelt gerade erst herunter.

Ida fängt es mit der Hand auf.""",
"Welche Farbe haben die Blütenblätter?",
[o("🔴","Rot",petal="red"),o("🔵","Blau",petal="blue"),o("🟡","Gelb",petal="yellow")],2,
"""„Gelb“, sagt Ida.

„Meine kleine Sonnenblume!“, ruft Onkel Hummel. Aber er schimpft gar nicht. Er schaut nur gespannt zur nächsten Tür.

Ida hebt das Blütenblatt gegen das Licht. So eine Blume stand früher auf ihrer Fensterbank. Das hat sie hier noch niemandem gesagt. Oder doch?

Die Tür zum Turm ist zugewachsen. Aus einem blauen, einem roten und einem grünen Topf schlängeln sich drei Ranken durcheinander. Onkel Hummel schiebt ein Blatt zur Seite und liest: „Gieß die Ranke, die meinen Türgriff festhält. Dann wird sie weich und lässt los.“

Ida holt die kleine Gießkanne und betrachtet die Ranken.""",
[o("","Blauer Topf",pot="blue"),o("","Roter Topf",pot="red"),o("","Grüner Topf",pot="green")],2,
"Verfolge die Ranken mit dem Finger. Welche muss gegossen werden?",
"""Ida gießt den grünen Topf. Die Ranke kringelt sich zufrieden zusammen und gibt den Griff frei.

Dahinter führt eine Wendeltreppe nach oben. Onkel Hummel zählt die Stufen und kommt auf acht, obwohl es mindestens fünfzig sind.

„Warum ist dein Koffer eigentlich noch zu?“, fragt er, als er wieder Luft bekommt.

Ida zuckt mit den Schultern. „Weil ich nicht weiß, wohin mit den Sachen“, sagt sie leise. „In der Kammer ist doch gar kein Platz für mich.“

Da hört das Rumpeln über ihnen auf.""",
"Schaut besonders auf die Blütenblätter neben dem leeren Teller.","Welche Ranke muss loslassen? Folge ihr vom Ziel bis zum Topf.","Welchen Topf soll Ida gießen?",clue="vines"),
st("Das Turmzimmer","🔭","Tür 6 · Das Turmzimmer","●","Drei kleine runde Abdrücke bilden ein Dreieck.",
"""Ganz oben im Turm ist ein rundes Zimmer mit einem großen Fenster. Nachts kann man von hier aus alle Sterne sehen. Auf den Dielen liegt feiner Staub, und vor dem Fenster ist etwas hineingedrückt. Ida geht in die Hocke.

Baron schnuppert daran, aber die Spuren waren schon da, bevor er ins Zimmer kam.""",
"Wie sehen die Abdrücke im Staub aus?",
[o("●","Drei runde Punkte",shape="dots"),o("━","Zwei lange Striche",shape="lines"),o("🐾","Pfotenspuren")],0,
"""„Drei kleine runde Abdrücke“, sagt Ida.

„Die drei Beine vom Fernrohr“, sagt Onkel Hummel. „Nun ist das auch unterwegs.“

Und dann stehen sie vor ihr. Die siebte Tür ist aus hellem Holz und riecht ganz neu. Sie hat keinen Griff und kein Schlüsselloch. Aber drei Reihen mit kleinen Bildern sind darauf gemalt, und in jeder Reihe sind dieselben sechs Dinge.

Onkel Hummel beugt sich zu der krakeligen Schrift hinunter. „Ihr seid durch meine Räume gegangen, durch einen nach dem anderen. Nur eine Reihe erzählt euren Weg.“

„Ich habe schon wieder alles durcheinandergebracht“, seufzt er.

„Dann gehen wir noch einmal zurück“, sagt Ida. „Nur im Kopf.“ Sie macht die Augen zu, und in Gedanken steht sie wieder unten in der Halle.""",
[o("","Reihe 1",room=["rug","lamp","chair","flower","music","telescope"]),o("","Reihe 2",room=["rug","chair","lamp","music","flower","telescope"]),o("","Reihe 3",room=["rug","music","flower","chair","lamp","telescope"])],1,
"Geht eure Reise in Gedanken noch einmal gemeinsam durch. Welches Ding habt ihr direkt nach dem Teppich entdeckt?",
"""Ida legt die Hand auf die richtige Reihe, und die Bilder fangen an zu leuchten, eines nach dem anderen.

„Ein weicher Teppich“, sagt sie langsam. „Ein Stuhl, der nicht zu groß ist. Eine Lampe zum Lesen und ein Lied zum Einschlafen …“ Sie schaut Onkel Hummel an. „Das sind gar keine verschwundenen Sachen. Das ist ein Zimmer!“

Da klopft es. Von der anderen Seite der Tür.

Tock, tock-tock.""",
"Zählt die runden Abdrücke. Haben sie Zehen wie die Pfoten von Baron?","Durch welchen Raum ging es nach der Halle? Dort roch es nach Zimt. Wo war der Schatten ohne Ding? Was kam zuerst, die Noten oder die Blütenblätter?","Welche Bildreihe zeigt die Dinge in der Reihenfolge eurer Reise?")
]

adult=[x.pop('adultHelp') for x in s]
listen=[x.pop('listenHelp') for x in s]
def js(v):return json.dumps(v,ensure_ascii=False,indent=2)
tail=(p/'engine-tail.tmp').read_text()
(p/'spiel.js').write_text("'use strict';\n// Original cooperative adventure – no accounts, tracking or live sync.\n"+'const PROLOG = '+js(prolog)+';\nconst END_STORY = '+js(end)+';\nconst STATIONS = '+js(s)+';\nconst ADULT_HELP = '+js(adult)+';\nconst LISTEN_HELP = '+js(listen)+';\n'+tail)
md="# Das Schloss der sieben Türen – Testfassung 0.2\n\n## Prolog\n\n"+prolog+"\n\n"
for i,x in enumerate(s,1):
 for k,label in [('intro','Der Einstieg'),('storyHint','Der Hinweis'),('success','Weiter geht’s')]:
  md+=f"### Kapitel {i}: {x['name']} · {label}\n\n{x[k]}\n\n"
  if k=='intro':md+="**Bildfrage:** "+x['adultPrompt']+"\n\n"
  if k=='storyHint':md+="**Aufgabe:** "+x['childTask']+"\n\n"
md+="## Finale\n\n"+end+"\n"
(p/'geschichte-v02.md').write_text(md)
