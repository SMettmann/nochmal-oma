# Nochmal, Oma! 🎈

> Gemeinsame Abenteuer mit Oma, Opa und Enkelkind – egal, wie weit sie voneinander entfernt sind.

**Status:** öffentliches Entwicklungsprojekt · spielbare Testfassung V0.6.2 · 01.01.2027 · Arbeitsname, Namensrechte und Domain noch ungeprüft.

## Ziel

Eine digitale Marke für kooperative Familienabenteuer. Erwachsene und Kinder spielen gemeinsam über Entfernung. Das Erlebnis steht vor Technik, Lernzwang oder Kaufdruck. Die erste Version muss ohne Installation und ohne Kinderkonten funktionieren.

## MVP: Abenteuer 01 – Der verschwundene Drache (Arbeitstitel)

- Zielgruppe zunächst 4–7 Jahre mit erwachsener Begleitung; Altersangabe ist eine Testhypothese.
- 15–25 Minuten Spielzeit, 5–7 kleine, abwechslungsreiche Stationen.
- Zwei unterschiedliche Ansichten: Kind und Großelternteil. Beide sehen Hinweise, die der jeweils andere braucht.
- Zusammenhängende, schön lesbare Vorlesegeschichte, spielerische Entscheidungen, klare visuelle Hinweise, freundliche Hilfe bei einem Fehler. Keine Zeitlimits, keine Sackgassen, kein Frust.
- Einem bestehenden Telefon-/Videoanruf folgt ein Link pro Rolle; zunächst manuelles gemeinsames Weitergehen, kein Live-Sync und keine eigene Videotelefonie.
- Originale Geschichte und Figuren; eine konsistente, hochwertige Illustrationssprache. Keine bestehenden geschützten Figuren.
- Responsive Bedienung mit großen Schaltflächen, gut lesbarer Schrift, klaren Hinweisen und ohne automatisierte Sprachausgabe. Keine Werbung im Spielerlebnis.
- Keine persönlichen Kinderdaten, Mails oder Fotos, keine Speicherung von Audio/Video, keine offenen Chats.

## Arbeitsweise

1. Story und Spielmechanik gemeinsam mit Claude entwerfen und kritisch gegenprüfen.
2. Szenen/Illustrationen sowie klare Bedienoberfläche erstellen.
3. Einen einfachen Browser-Prototyp (HTML, CSS, JS) mit zwei Rollen und Rollenlinks entwickeln.
4. Jede Station vollständig auf Lösbarkeit, Verständlichkeit und korrekte Rollenhinweise prüfen; auf Handy, Tablet und Desktop testen.
5. Eine kostenlose öffentliche Testfassung über GitHub Pages bereitstellen. Die öffentliche Entwicklungsfassung wurde von Sven freigegeben; ein offizieller Verkaufsstart ist noch nicht beschlossen.
6. Sven testet selbst, danach 5–10 Familien mit erwachsener Begleitung. Feedback auswerten, verbessern, erneut testen.
7. Erst bei erfolgreichem Test über weitere Folgen, Preis, Shop, Zahlungsabwicklung, Domain und Marketing entscheiden.

## Erfolgskriterien für den ersten Test

- Beide Rollen gelangen ohne zusätzliche Erklärung ins Spiel.
- Ein Erwachsener und ein Kind können das Abenteuer ohne technische Hilfe beenden.
- Das Kind und der Erwachsene tragen beide aktiv zur Lösung bei; keine Rolle ist nur Zuschauer.
- Mindestens ein Großteil der Testfamilien möchte ein weiteres Abenteuer spielen; konkrete Rückmeldungen statt nur Lob.
- Geräte-/Browserprobleme und konkrete Stolperstellen dokumentiert.

## Kosten-, Sicherheits- und Qualitätsgrenzen

Keine bezahlten Dienste, keine Werbung und keine endgültige Veröffentlichung ohne Svens Zustimmung. Start mit kostenlosen bzw. bereits verfügbaren Entwicklungswerkzeugen. Kein Sammeln von Kinderdaten; beim Test Feedback ausschließlich von Erwachsenen und nach Möglichkeit ohne personenbezogene Details. Bisher sind Marktpotenzial, Preise und Name Hypothesen.

## Geplante Produktentwicklung nach erfolgreichem Test

Weitere eigenständige Abenteuer (Weltraum, Schatzinsel, Dinosaurierpark usw.), verschiedene Schwierigkeitsstufen, Geschenkpakete. Erst bei validierter Nachfrage skalieren.

## Stand der Spielversion V0.6.2

Sechs vollständige Kapitel mit getrennten Rollenansichten. Svens Feedback führte in V0.3 zu einer neuen Vorlesemechanik in allen Kapiteln: gemeinsamer Einstieg, eigenständige Bildbeschreibung, natürlicher Hinweis im Vorlesetext, separate private Lösung für Oma/Opa und gemeinsamer Schluss nach manueller Bestätigung. Nach dem Lösen ist auch der Hinweistext für das Kind nachlesbar. Automatisches Vorlesen wurde nach Svens Feedback in V0.3.1 vollständig entfernt; die Stimme der Begleitperson steht im Mittelpunkt. V0.5 entwickelt mit Claude eine durchgehende Vorlesegeschichte: Mumpfs Farb-Hicks verschluckt das Wort „nicht“, sodass er seine Freunde missversteht. Die Begegnungen bereiten den gemeinsamen Lachzauber im Finale vor. Der Familiengruß ist erst nach der Auflösung optional; die Sammelmechanik wurde entfernt. Die Bilder und die visuellen Rätsel bleiben erhalten. V0.6 übernimmt die 20 Vorleseabschnitte unverändert. Mit Claude wurden die Rollenhinweise, das Zuhörsignal, bildhafte Auswahloptionen, Hilfe für Erwachsene und die manuelle Rückkehr zur richtigen Station verbessert. V0.6.2 ersetzt nach Svens Feedback das Ohr-Emoji durch eine eigens gestaltete Bilderbuchillustration des lauschenden Mumpf; der große Pfeil zum nächsten Kapitel bleibt. Die Begleitperson gibt das mündliche Signal „Tipp auf den kleinen Drachen“. Die 12 Rollen-Kapitel-Kombinationen bestehen den automatisierten Logiktest. Das echte Telefonat und die Familientests auf unterschiedlichen physischen Geräten stehen noch aus. Der freiwillige Testbogen ist in `docs/familientest-v06.md` dokumentiert. Spielstände werden nicht gespeichert; nach Neuladen beginnt die aktuelle Station erneut. Keine Konten, keine Echtzeit-Synchronisierung, kein Tracking. Alle Illustrationen sind neu für dieses Projekt entstanden.

Lokal: `python -m http.server 8000` im Repository starten, dann `http://localhost:8000` öffnen. Logiktest: `node tests/logic.cjs`. Browser-Smoke-Test (Playwright und installiertes Chromium erforderlich): `TEST_URL=http://localhost:8000 node tests/smoke.cjs`. Historische Entwürfe stehen in `docs/abenteuer-01-entwurf.md` und `docs/abenteuer-01-geschichte-v02.md`. Das neue Vorlesekonzept steht in `docs/vorlesekonzept-v03.md`. Die Handlungskette steht in `docs/abenteuer-01-geschichte-v04.md`. Die vollständige neue Vorlesegeschichte steht in `docs/abenteuer-01-geschichte-v05.md`. Die aktuelle Fassung ist in `spiel.js` umgesetzt.
