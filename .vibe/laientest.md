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

## Runde 2: Kapitel Widerstand und Schaltungen, Leistung, Energie und Sicherungen (Laientest)

| Fund | Behebung |
|---|---|
| `widerstand-berechnen`: durch Kürzen der Einheiten lösbar, ρ stand in der Aufgabe | ρ steht nur in der Tabelle der Seite (`src/data/materialien.yaml`), das Material wird gezogen |
| `reihe-parallel`: immer zwei gleiche parallele Widerstände („halb“ raten) | Zwei verschiedene parallele Widerstände |
| `strom-parallel`: aus Wiederholung lösbar | Ersetzt durch `zweiter-widerstand` (Rückwärtsrechnen aus U und I, Daten in `src/data/parallelfaelle.yaml`) |
| `lampe-finden`: die gekrümmte Reihe war immer der Außenseiter | In einem von fünf Fällen sind alle drei Reihen Drähte: „Keine der drei Reihen“ |
| Zeiger deckten die Skalenzahl, Beschriftung „V“ und „in V“ lagen unter dem Zeiger | Zahlen außerhalb des Bogens, Gerätename unter dem Gerät |
| Reihen-Titel im Diagramm ragten aus dem Rahmen; Text „Strom aus“ und „Beide Drähte …“ abgeschnitten | Titel mit eigener Zeile, kürzere Texte |
| Lupe ohne Legende auf Seite 7 und 10; Text „mehr Atomrümpfe auf dem Weg“ stimmte nicht mit dem Bild überein | Legende im Text; Text sagt, dass das Bild immer dasselbe Stück zeigt |
| ρ, Konstantan, Leitwert, Effektivwert, kWh unerklärt vor der ersten Verwendung | ρ und Legierung vor der Formel, „Kehrwert“ statt „Leitwert“, Effektivwert im Einstieg der Leistungsseite, kWh im Einstieg der Energieseite |
| Leistungsseite zeigte Leitung und Sicherung (später Stoff) | Eigene Option `sicherung` des Haus-Bildes: nur auf der Sicherungsseite |
| Energieseite: „unter der Liste ändert sich etwas“, aber nur eine Summe stand da | Energie je Gerät neben jedem Regler |
| „Merke dir, welches Gerät die Sicherung auslöst“ führte in die Irre | Aufgabe „Finde eine Auswahl, die auslöst, und eine, die knapp nicht auslöst“ |
| Kosten-Aufgabe: „Computer 1800 W“ und „Computer 200 W“ | Leistung und Name kommen aus demselben Gerät (`GERAETE` in `Strom.ts`) |

## Runde 3: ganze App (Laientest über alle 14 Seiten)

| Fund | Behebung |
|---|---|
| Die richtige Option stand in allen 17 Fragen an erster Stelle (die Laufzeit mischt nicht) | Richtige Option an wechselnden Plätzen (Skript, danach Test `test/optionen.test.ts` für die Länge) |
| Tipps (`hint`) nannten die Formel; mit Tipp waren die Seiten 10, 12 und 13 ohne die Seite lösbar | Tipps verweisen auf den Abschnitt „Erklärung“ statt die Formel zu nennen |
| Seite 5: Tempo im dünnen Draht nirgends erklärt | Satz in der Erklärung (gleich viele Elektronen je Sekunde, im dünneren Draht schneller) |
| Seite 1: e und C stehen erst im Kasten am Ende | e = 1,6 · 10⁻¹⁹ C im Text vor dem Merke-Kasten |
| Seite 2: „Kern“ gegen „Atomrumpf“ der Seiten 1 und 3 | Gleichsetzung im Erklärtext |
| Verweise „Teil A“ / „lernapps/elektrizitaet“ ohne Link, drei Verweisstile; alle drei Wiederholungsseiten gleich benannt | Ein Verweisstil mit Link auf die App Elektrizität; eigene Titel je Wiederholungsseite |
| Seite 8: mA nirgends erklärt | Satz „1000 mA sind 1 A“ vor der Übung |
| Seite 10: gemischte Schaltung nicht erklärt; „Leitwert“ im Feedback; „Zuleitung“ | Satz im Merke-Kasten, „Kehrwerte“, „Leitung“ |
| Seite 14: Leitung, Zuleitung, Leiter, Draht im selben Absatz | „Leitung“ und „Drähte der Leitung“ |
| Letzte Seiten ohne Abschluss | Abschnitt „Rückblick“ am Ende jedes Kapitels |
| Ladungsbühne bei reduzierter Bewegung: Endzustand, Knopf „Noch einmal reiben“ von Anfang an | Anfang bleibt stehen, „Reiben“ zeigt den Endzustand sofort |
| Elektron ragt bei Wechselstrom über den Rand | Ort auf den Rahmen begrenzt |

Echtzeit und Bewegung (Prüfer gemessen): Pendeln der Lupe 2,08 s (Soll 2 s), Sicherung löst nach 2,02 s Überlast aus,
Reiben 1,8 s; unter `prefers-reduced-motion` steht ein Standbild mit „Weiter“ und „Eine Sekunde weiter“. Tests:
`Strom.test.ts` (Echtzeit), `Haus.test.ts` (2000 ms).

## Fachprüfung aller 14 Seiten (Lehrkraft Physik 9-10, Prüfliste des Owners)

Quellen des Prüfers: Fachwissen; geprüft über Websuche: Leitungsschutzschalter (Prüfströme 1,13 und 1,45 · In), ρ von Kupfer
und Eisen. Konstantan 0,5 Ω · mm² / m und die Elementarladung aus Fachwissen.

| Fund | Behebung |
|---|---|
| `zweiter-draht`: „aus Konstantan, 12 Ω“ widersprach R = ρ · l / A der Seite | „aus demselben Material“, kein Stoffname mehr |
| Lupe: Tempo bei fester Spannung hing vom Querschnitt ab, Text sagte das Gegenteil; Physik: gleich | Eine Zeile je 0,1 mm², Tempo ∝ I / Zeilen: bei fester Spannung gleich schnell, nur die Länge ändert es; Texte angepasst |
| Kosten-Text (Screenreader): 82,5 kWh und 28,88 € statt 79,5 kWh und 27,83 € | Zahlen korrigiert |
| Bild „schnipsel-nah“: „+“ oben, „−“ unten statt nah und fern | „−“ liegen auf der Seite vom Ballon weg, in einer Zeile |
| Papier ist ein Isolator: Influenz zu glatt | Satz zu Polarisation im Papier und zu Metall |
| Blitz: „Wandern können nur Elektronen“; kWh: „Elektronen laufen im Kreis weiter“ | Info-Texte präzisiert |
| „stoßen an“ und „Wechselwirkung“ ohne Bildhinweis | „im Bild“, „ablenken“, „ein Bild mit Grenze“ |
| Ohmsches Gesetz ohne Bedingung an der Formel; Effektivwert allgemein; Elementarladung „kleinste Ladung“ | Bedingung an der Formel; „an einem Heizdraht“; „kleinste frei vorkommende Ladung“ |
| Sicherung: 2-s-Modell, Kurzschluss, „Widerstand fast null“ | Satz zu Überlast und Kurzschluss; „sehr klein“ |
| `q = N₊ − N₋` ohne „jedes zählt 1 e“; Atomrumpf-Satz doppelt | Ergänzt und doppelten Satz gestrichen |
| Rückmeldungen verrieten das Ergebnis durch Ausschluss (Richtungen, Vorzeichen, Effektivwert) | Umgeschrieben |
| Dubletten `hoechste-leistung`, `sicherung-menschenschutz`; `parallel-gesamt` mit a = b | Ersetzt durch die Küchen-Aufgabe `kueche-leitung` (Sicherung nicht vergrößern); `a != b` |

Anteil über das Wiederholen hinaus nach dem Prüfer: 60 bis 65 % der 50 Aufgaben, davon etwa 15 % Transfer. Der Schwierigkeitsverlauf
steigt nicht gleichmäßig (Kapitel 3 am schwersten, Kapitel 4 meist Einsetzen und Anwenden).

Vorschläge des Prüfers, die bewusst nicht umgesetzt wurden (Umfang): Ersatz von `ion-abgabe`, `kern-beim-reiben`, `blitz-ablauf`,
`tempo-im-duennen-draht`, `begriffe-zuordnen`, `einschalten-ablauf`, `material-pruefen`, `ohm-immer`, `reihe-groesser`,
`leistung-berechnen`, `staerker-mehr-strom`, `kw-kwh` durch Transferaufgaben. Sie gehören zu den Bausteinen (Wiederholen und
Anwenden) und haben echte Fehlvorstellungen als Optionen; Transferaufgaben für ein Folgeversion-Update. Nicht umgesetzt auch: ein
Kurzschluss im Bild der Sicherungsseite, Hinweis „Schmelzsicherung gegen Leitungsschutzschalter“.

## Offene Funde mit Begründung (bewusst gelassen)

| Aufgaben | Grund |
|---|---|
| `zaehlung-nach-reiben`, `pulli-ladung`, `bens-fehler`, `ion-abgabe`, `ion-aufnahme`, `ion-elektronen` | Der Baustein `kern-huelle-modell` ist das Zuordnen von Kern (+) und Hülle (−) selbst, `elektrische-ladung` die Ladungserhaltung beim Reiben. Der Laie braucht „Elektron ist negativ“, und das ist der Inhalt der Seite 1. Die Aufgaben prüfen Vorzeichen bei Abgabe und Aufnahme, Rückwärtsrechnen und Erhaltung; die naiven Löser („Abgabe heißt Minus“) liegen auf allen Seeds falsch |
| `zweiter-draht`, `dicker-draht`, `material-pruefen`, `tempo-im-duennen-draht`, `parallel-kleiner`, `reihe-groesser` | Sie sind mit dem Wasserbild aus Teil A (Voraussetzung der Karte) und der Variablenkontrolle lösbar; die Seite liefert das Elektronenbild dazu. Die Optionen sind echte Fehlvorstellungen; die Rückmeldungen nennen das Kriterium, nicht den Wert |
| `widerstand-aus-diagramm`, `lampe-grenze`, `loest-aus`, `hoechste-leistung`, `restleistung`, `leistung-berechnen` | Setzen R = U : I aus der Wiederholung beziehungsweise P = U · I der Vorseite voraus; das gehört zu den Bausteinen (Anwenden). Ohne die Formel der Seite sind sie nicht lösbar (die Tipps nennen die Formel nicht mehr) |
| `wechselstrom-energie`, `lampe-sofort`, `effektivwert`, `schutz-mensch`, `kurzschluss` | Fehlvorstellungen mit Begründung; die falschen Optionen sind Alltagsvorstellungen („Strom wird verbraucht“, „Elektronen sind so schnell wie Licht“) |
| Wiederholungsseiten: Selbsttest ohne die Seite lösbar, Formel steht im Text | Eine Wiederholungsseite wiederholt Bekanntes (Regel `recap`): kein neuer Inhalt, die Selbstprüfung ist freiwillig |
| Indizes der Formel auf Seite 10 mit 9,4 px | Setzt die Laufzeit des Explainers (MathML), nicht die App |
| Elektronenkreise decken in der Lupe teilweise das „+“ ab | Gewollt: Elektronen bewegen sich zwischen den Rümpfen; die Zählung stützt sich nicht darauf |
| Ein Kurzschluss fehlt im Bild der Sicherungsseite | Nur im Text (Baustein verlangt „erklären“, nicht darstellen) |
| Schwierigkeit steigt nicht gleichmäßig (Kapitel 3 am schwersten) | Die Reihenfolge folgt `requires` der Karte |
| Seitenvielfalt (Hinweis `explainer-page-variety`) | Fünf Seiten mit gleichem Aufgabenmuster; Hinweis, kein Fehler |

