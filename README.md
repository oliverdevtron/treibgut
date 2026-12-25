<p align="center"><img src="assets/anfang.png" alt="Der Anfang des Spiels: heller Text auf nachtblauem Grund, darunter die Eingabezeile" width="768"></p>

<h1 align="center">T R E I B G U T</h1>
<p align="center"><strong>Ein Textadventure. Am besten abends.</strong></p>

```
Um dein linkes Handgelenk ist ein Stück Leine geknotet.
Der Knoten ist gut. Er ist nicht von dir.

> _
```

Du wachst nachts auf einem Kiesstrand auf. Es ist kalt, es ist neblig, und dein Name ist weg. Irgendwo oben steht eine Hütte. Jemand hat hier gewohnt, und es ist noch nicht lange her.

TREIBGUT ist ein Spiel aus Text, wie es sie vor vierzig Jahren gab: Man liest, was geschieht, und schreibt, was man tun möchte. Neu ist, dass es zuhört. Man darf in ganzen deutschen Sätzen mit ihm reden, mit Umlauten, Nebensätzen und Tippfehlern.

> Diese Seite verrät nichts von der Handlung. Dateien, die etwas verraten, tragen **SPOILER** im Namen.

## Spielen

**[index.html](index.html) herunterladen und doppelklicken.** Keine Installation, keine Internetverbindung, keine Anmeldung. Das Spiel merkt sich nach jedem Zug, wo du bist.

Du brauchst einen Abend. Gerechnet ist mit zwei bis drei Stunden für das erste Mal. Danach gibt es Gründe, noch einmal zu kommen.

| Du möchtest | Du schreibst zum Beispiel |
|:--|:--|
| dich umsehen | `schau` · `was sehe ich?` |
| etwas genau ansehen | `untersuche den Knoten` · `sieh dir mal die Narbe genauer an` · `schau unter das Bett` |
| gehen | `n` · `geh nach Norden` · `klettere die Leiter hoch` · `geh zur Hütte` |
| etwas tun | `heb die Latte auf` · `nimm alles außer dem Stein` · `lege den Stein auf den Tisch` |
| reden | `frage … nach …` · `zeig ihr den Knoten` |
| wissen, was du weißt | `gedanken` |
| es dir anders überlegen | `rückgängig`, bis zum Anfang, wenn du willst |

## Was es nicht gibt

- **Keine Sackgassen.** Du kannst nichts so falsch machen, dass es nicht mehr weitergeht. Ein Programm hat es zehntausendfach versucht.
- **Keinen plötzlichen Tod.** Gefahr kündigt sich an.
- **Nicht nur eine Lösung.** Jedes größere Rätsel lässt sich auf mindestens zwei Arten lösen. Wie die Nacht ausgeht, hängt davon ab, was du tust.

## Wenn du feststeckst

`hinweis` gibt erst einen kleinen Anstoß, dann einen größeren, dann die Lösung. Wer nie fragt, merkt davon nichts.

Für Familien gibt es eine Zugabe: Auf Wunsch kostet jeder Hinweis eine kleine Aufgabe in **Mathe, Englisch oder Spanisch**, in zwei Stufen (etwa ab acht und etwa ab elf Jahren). Einstellen lässt sich das am Anfang oder im Menü, abschalten jederzeit mit `aufgaben aus`. Eine falsche Antwort kostet nichts, den Hinweis gibt es trotzdem.

## Drumherum

- Fünf Speicherplätze, Spielstände als Datei, Protokoll zum Nachlesen und Sichern
- Eine Karte, die mit den Orten wächst, an denen du warst. Wer lieber selbst zeichnet, öffnet sie nicht.
- Schriftgröße, Schriftart und Farben einstellbar, auch mit starkem Kontrast
- Für Vorleseprogramme gebaut: Neue Texte werden angesagt, die Karte gibt es auch in Worten
- Am Handy Knöpfe für Wege, Verben und Dinge. Sie zeigen nur, was im Text schon vorkam.
- Wind, Wasser und Holz als leise Klangkulisse, live erzeugt und abschaltbar

<p align="center"><img src="assets/handy.png" alt="Das Spiel auf dem Handy mit Tipphilfen unter der Eingabezeile" width="260"></p>

## Unter der Haube

Reines JavaScript, eine einzige HTML-Datei, kein Framework, kein Netzzugriff. Welt, Parser, Texte und Oberfläche sind getrennt, der Kern läuft auch ohne Browser. Mehr dazu in [docs/TECHNIK.md](docs/TECHNIK.md).

```bash
npm run build     # packt src/ zu index.html
npm test          # alle Prüfungen, etwa eine halbe Minute
```

| Datei | Inhalt |
|:--|:--|
| [docs/TECHNIK.md](docs/TECHNIK.md) | Aufbau, Parser, Tests. Verrät nur wenig. |
| [docs/LOESUNG-SPOILER.md](docs/LOESUNG-SPOILER.md) | Komplettlösung. **Verrät alles.** |
| [docs/GESCHICHTE-SPOILER.md](docs/GESCHICHTE-SPOILER.md) | Was wirklich geschehen ist. **Verrät alles.** |

## Woher es kommt

Der Anstoß war die Erinnerung an ein englisches Textadventure aus der Kindheit, dessen Titel niemand mehr weiß. TREIBGUT ist kein Nachbau. Ort, Figuren, Rätsel und Texte sind neu erfunden.

Ein Spiel von **Oliver Wissmann** und **Astra**, 2026. Lizenz: [MIT](LICENSE).
