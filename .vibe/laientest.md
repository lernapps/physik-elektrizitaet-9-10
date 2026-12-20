# Laientest und Fachcheck

Prüfer: frische Sub-Agenten, die den Code nicht geschrieben haben. Laien kennen den Stromkreis (Wasserbild), Stromstärke,
Spannung und den Alltag, sonst nichts. Methode: zuerst nur den Abschnitt „Übung“ (Generatoren und Komponenten, Seeds 1 bis
5) aus Alltag und Titel lösen, danach die Seite lesen, jede Steuerung benutzen, richtige und falsche Antworten prüfen, bei
1280 px und 360 px. Rohberichte der Prüfer liegen außerhalb des Repos; ihre Funde stehen hier.

## Runde 1: Seite ladung/elektrische-ladung (Fachcheck) und Kapitel Ladung und Strom im Draht (Laientest)

Fachcheck (Lehrkraft Physik 9-10), Funde und Behebung:

| Fund | Behebung |
|---|---|
| Der Einstieg „hängt an der Wand“ wird nie erklärt (Wand neutral, Influenz fehlt) | Einstieg: zwei Ballons stoßen sich ab; die Wand kommt auf Seite 3 nicht mehr vor, dort erklärt ein Vorher-Nachher-Bild die Influenz am Schnipsel |
| Isolatoren: Ladungen bleiben dort sitzen, wo sie landen; das Bild verteilt sie gleichmäßig | Satz „Das Bild ist vereinfacht …“ im Text |
| „Atomrumpf“ wird nicht erklärt | Erklärung im Einstieg der Seite 1 und im Kasten „Merke“ auf Seite 2, Legende unter jedem Übungsbild |
| `pulli-ladung`: nicht eindeutig, Ballons waren nicht als neutral genannt | Frage nennt Ballons und Pulli als neutral |
| Übungen zu leicht (Wiederholen, 0 % Interpretieren) | Neu: Zählung nach dem Reiben, Fehler in Bens Rechnung finden, Elektronen-Zahl aus der Ladung in nC mit Elementarladung in C |

Laientest, Funde und Behebung:

| Fund | Behebung |
|---|---|
| Richtige Option meist die längste, Distraktoren absurd | Alle 18 Fragen neu gefasst; Test `test/optionen.test.ts` verlangt: richtige Option höchstens 5 Zeichen länger als die längste falsche |
| Zeichen „+“ und „−“ ohne Legende in den Übungsbildern | Legende unter jedem Bild der Aufgabenkomponenten `LadungAufgabe` und `LupeAufgabe` |
| Generator `ladung-nach-reiben` (Zeichen zählen) ohne Seite lösbar | Ersetzt durch `elektronen-zahl`: braucht e = 1,6 · 10⁻¹⁹ C von der Seite |
| Rückmeldungen nannten das Vorzeichen des Ergebnisses | Umgeschrieben auf Fehler und Weg (Generatoren, `LadungAufgabe`, `LupeAufgabe`) |
| `ion-abgabe` Nr. 35: „3 Kernladungen, 4 Elektronen abgeben“; „1 Elektronen“ | Bereiche k 5 bis 20, a 2 bis 4 |
| Antwort auf „Warum wandern nur Elektronen?“ stand nicht auf der Seite | Satz zu äußeren Elektronen in Seite 2 |
| Formel `q = Q_Kern − N · e` mit unpassenden Einheiten | `q = Z − N` mit Z und N als Zahlen, q in e |
| Seite 3: Bild ohne Bewegung und ohne „Vorher“; Text „Sie ziehen sich an.“ überdeckte „0 e“ | Zwei Bilder (Ballon weit weg, Ballon nah); Beschriftungen auf feste Zeilen gelegt |
| Lupe: Zählertext abgeschnitten; Tempo nicht proportional zur Spannung; „Konstantan, R, Ω“ unerklärt | Kurzer Text „Am Strich vorbei: n Elektronen“; Tempo ∝ I (bis 12 V bei 5 Ω); Werte nur auf den Seiten, die sie erklären |
| Überschrift „Zwei Körper nähern sich“ ohne Bedienelement | Umbenannt in „Zwei Paare geladener Kugeln“ |
| Ellipse zu klein, Zeichen ragten über den Rand | Körper „rund“ ist ein Rechteck mit großem Radius |

Offene Funde mit Begründung (bewusst gelassen):

| Aufgaben | Grund |
|---|---|
| `zaehlung-nach-reiben`, `ion-abgabe`, `ion-aufnahme`, `ion-elektronen` | Der Baustein `kern-huelle-modell` ist das Zuordnen von Kern (+) und Hülle (−) selbst. Der Laie braucht „Elektron ist negativ“, und das ist der Inhalt der Seite. Die Aufgaben prüfen das Vorzeichen bei Abgabe und Aufnahme, Rückwärtsrechnen und die Zählung; die naiven Löser („Abgabe heißt Minus“) liegen auf allen Seeds falsch |
| `strom-parallel`-Variante `lampe-sofort`, `wechselstrom-energie` | Vorhersage mit Begründung; die falschen Optionen sind echte Fehlvorstellungen (Elektronen so schnell wie das Licht) |

## Runde 2: Kapitel Widerstand und Schaltungen, Leistung, Energie und Sicherungen

(folgt nach dem Laientest dieser Kapitel)
