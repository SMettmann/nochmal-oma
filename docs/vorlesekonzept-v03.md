# Abenteuer 01 – Vorlesen und Zuhören (V0.3)

Feedback von Sven nach V0.2: Die Lösung soll Teil der fortlaufenden Geschichte sein. Der Erwachsene erzählt, das Kind beobachtet, hört zu und findet selbst heraus, welches Bild zur Handlung passt. Bedienungsanweisungen dürfen nicht wie Vorlesetext wirken.

## Ablauf jedes Kapitels

1. Beide sehen denselben Einstieg mit einer Frage, die sich anhand des Kinderbildes beantworten lässt. Oma/Opa liest nur den cremefarbenen Geschichtentext laut vor. Das Kind beschreibt, was es sieht; Oma/Opa wählt es im Drachenbuch.
2. Jetzt erscheint im Drachenbuch der nächste Vorleseabsatz mit einem natürlich in die Handlung eingebauten Hinweis. Darunter, getrennt als „Nur für dich · Nicht vorlesen“, steht die Lösung. Das Kind öffnet seine Auswahl nach dem Vorlesen und löst selbst; bei Bedarf wird der Absatz wiederholt.
3. Nachdem das Kind richtig gelöst hat, bestätigt Oma/Opa dies manuell. Beide sehen den gemeinsamen Schlussabsatz. Das Kind kann nun auch den vollständigen bisherigen Kapiteltext nachlesen. Erst nachdem Oma/Opa die Lösung bestätigt hat, kann auf dem Erwachsenen-Gerät weitergeblättert werden.

Die sechs Lösungen bleiben Feder, Mond, Muschel vor Feder, Knie vor Bauch, Drachenschwanz und Bewegung vor Geräusch vor Quatschwort. Die Handlung und die ursprünglichen Illustrationen bleiben erhalten. Die Vorleseabsätze wurden mit Claude überarbeitet und in der Sprache für junge Kinder vereinfacht.

Keine automatische Geräte-Synchronisierung: Beide müssen sich vor dem Weitergehen absprechen. Die private Lösung ist im normalen Kinder-Interface nicht sichtbar, nicht etwa technisch gegen Zugriff auf öffentlich verfügbaren Quellcode geschützt. Die Hinweisgeschichte wird beim Kind erst nach der richtigen Lösung nachlesbar, damit es zunächst zuhört.

## Prüfung

`node tests/logic.cjs` prüft alle sechs Kapitel in beiden Rollen, denselben Einstieg, Hint-Vertraulichkeit im Interface vor der Lösung, falsche Eingaben und Hilfe, mehrteilige Reihenfolgen, manuelle Bestätigung, Weiter-Sperre und Finale.

Reale Tests zu zweit (inkl. Verständlichkeit, Geräte-/Browserunterschiede und Vorlesen) bleiben offen.

## V0.3.1 – Persönliches Vorlesen

Nach Svens Test der V0.3 entfällt die automatische Sprachausgabe vollständig. In beiden Rollen und allen Kapiteln, einschließlich Prolog und Finale, werden nur die menschlich vorgelesenen Texte angezeigt. Kein Vorleseknopf, keine Sprachsynthese. Die persönliche Stimme ist Teil des gemeinsamen Erlebnisses. Der Logiktest prüft zusätzlich, dass die Sprachausgabe in keiner Ansicht angeboten wird.
