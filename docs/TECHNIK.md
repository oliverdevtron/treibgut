# Technik

Diese Seite erklärt den Aufbau. Sie nennt ein paar Dinge aus dem Spiel, aber keine Lösungen. Der Quelltext selbst verrät natürlich alles.

## Aufbau

`tools/build.mjs` hängt die Dateien aus `src/` in Reihenfolge ihrer Nummern aneinander und setzt sie in `src/index.template.html` ein. Heraus kommt `index.html`, eine Datei ohne Netzzugriff. Die Content-Security-Policy in der Seite verbietet ihn zusätzlich.

| Datei | Aufgabe |
|:--|:--|
| `10-sprache.js` | Umlaute, Artikel, Fälle, Beugung, Tippfehlerabstand. Kennt weder Welt noch Browser. |
| `20-verben.js` | Rund 950 Verben, mit und ohne Vorsilbe, als Tabelle, dazu Richtungen und Rückfragen |
| `25-parser.js` | Satz → Handlung, Dinge, Präposition |
| `30-kern.js` | Zustand, Sichtbarkeit, Wege, Regeln, Rückgängig, `befehl(text)` |
| `35-handlungen.js` | Feste Wendungen und die Antworten, die immer passen müssen |
| `40-schriften.js` | Alles, was man im Spiel lesen kann |
| `45-orte.js`, `50-dinge.js` | Die Welt |
| `60-geschichte.js` | Wetter, Wasser, Kälte, Figuren, Enden |
| `64-hinweise.js`, `66-aufgaben.js` | Gestufte Hinweise und die freiwilligen Aufgaben |
| `70-klang.js` | Klangkulisse aus gefiltertem Rauschen, Web Audio |
| `72-karte.js` | Karte als SVG und in Worten |
| `75-vorspann.js` | Logo, Cracktro, Stille |
| `80-oberflaeche.js` | Text, Eingabe, Fenster, Speichern |

Bis Nummer 69 kommt alles ohne Browser aus. Die Tests laden genau diesen Teil in Node.

## Zustand

Der gesamte Spielstand steht in `G.s` und ist reines JSON. `stand()` schreibt ihn, `setze()` liest ihn. Eine offene Ja/Nein- oder Zahlenfrage wird als `frage` mitgeschrieben; was die Antwort auslöst, steht in `JANEIN` und `ZAHLFRAGE`. Rückgängig ist deshalb einfach: Vor jedem Zug wird eine Kopie abgelegt, höchstens 300. Zufall gibt es im Kern nicht. Dieselben Eingaben führen immer zu demselben Text.

`befehl(text)` liefert eine Liste von Blöcken `{ a, t }`:

| `a` | Bedeutung | | `a` | Bedeutung |
|:--|:--|:--|:--|:--|
| `o` | Überschrift eines Ortes | | `h` | Hinweis |
| `t` | Absatz | | `q` | Aufgabe |
| `z` | Zitat, mit Zeilenumbrüchen | | `e` | Titel eines Endes |
| `ton` | Klangereignis, kein Text | | | |

`G.meta` sagt der Oberfläche, ob sie etwas tun soll, zum Beispiel die Karte öffnen.

## Parser

Ein Satz läuft durch diese Schritte:

1. **Vereinfachen.** Kleinschreibung, ä → ae, Satzzeichen trennen. „hutte“, „huette“ und „Hütte“ sind danach gleich.
2. **Zerlegen.** Mehrere Befehle in einer Zeile werden getrennt, „nimm A und B“ bleibt zusammen.
3. **Höflichkeit entfernen.** „Ich würde gerne die Latte aufheben“ wird zu „die Latte aufheben“.
4. **Feste Wendungen** wie „was soll ich tun“ oder „mach Feuer“.
5. **Verb suchen,** vorn, hinten oder dazwischen, und die abgetrennte Vorsilbe wieder ansetzen. `heb+auf` in der Tabelle trifft „heb den Stein auf“, „Stein aufheben“ und „versuche, ihn aufzuheben“.
6. **Dinge suchen.** Artikel fallen weg, Eigenschaftswörter helfen beim Unterscheiden, Fürwörter beziehen sich auf das zuletzt genannte Ding mit passendem Geschlecht. Bei Gleichstand entscheidet, was zur Handlung passt. Hilft auch das nicht, fragt das Spiel nach.
7. **Tippfehler** werden nur mit Wörtern verglichen, die gerade in Frage kommen.

## Regeln der Welt

- `ding(id, {…})` und `S(orte, id, …)` beschreiben Gegenstände und Kulisse. `tu: { handlung: antwort }` gibt einem Ding eigene Antworten.
- `komb(a, b, fn)` gilt für zwei Dinge in beiden Richtungen.
- `regel(handlungen, ding, zweites, fn)` geht allem vor. Gibt sie `undefined` zurück, gilt sie nicht.
- `takt(fn)` läuft nach jedem Zug.
- `STANDARD[handlung]` antwortet, wenn sonst nichts passt.

Eine Antwort ist ein Text, `true` (erledigt, Zeit vergeht) oder `false` (nichts geschehen).

## Tests

`npm test` läuft ohne Abhängigkeiten:

| Prüfung | Was sie tut |
|:--|:--|
| `tests/parser.mjs` | Über 650 natürliche Eingaben aus `parser-saetze.txt`, jede mit erwarteter Deutung |
| `tests/durchspielen.mjs` | Spielt jede mögliche Kombination der Lösungswege mit jedem passenden Ende: 5436 vollständige Durchgänge |
| `tests/sackgassen.mjs` | Ein „Affe“ tippt sinnvolle und unsinnige Sätze, die Hälfte der Läufe beginnt mitten in einem Lösungsweg. Danach muss ein vorsichtiger Spieler aus genau diesem Stand noch jedes gute Ende erreichen. Nebenbei werden alle Texte auf Lücken geprüft. |
| `tests/regression.mjs` | Startet alles zusammen, prüft außerdem Rückgängig, Speichern, Kälte, Hinweise, alle Aufgaben (Mathe wird nachgerechnet), Netzfreiheit und das Logo |

Einen Durchgang ansehen: `node tools/spielen.mjs "nimm latte; n; n"`. Lesbare Protokolle aller Enden stehen in `tests/protokolle/` und verraten alles.

## Speicher im Browser

`localStorage` mit dem Präfix `treibgut.`: `auto` (laufendes Spiel), `stand1` bis `stand5`, `einstellungen`. Fehlt der Speicher, läuft das Spiel trotzdem, nur ohne Gedächtnis.
