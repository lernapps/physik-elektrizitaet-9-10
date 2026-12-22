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


# Runde 2 (Issue #2, Epic lernapps/apps#376)

Prüfer: frische Sub-Agenten ohne Kontext. Laientest: nur Adresse, Klassenstufe und die Brief-Vorlage des Skills
`lernapps-learner-check` (zuerst „Übung“ ohne die Seite lösen, dann lesen). Fachprüfung: Brief „subject“.

## Kapitel Ladung (Musterseite: Seite 1)

Fachprüfung:

| Fund | Behebung |
|---|---|
| Rückmeldung `schnipsel-seite`: Elektronen im Papier „frei beweglich“ (falsch, Isolator) | Rückmeldung neu, ohne die Aussage; Legende „beweglich“ |
| Papier: „Influenz“ statt „Polarisation“ | Absatz „Influenz und Polarisation“: Metall Influenz, Papier Polarisation |
| Rückmeldungen verrieten den Weg oder das Ergebnis (`pulli-ladung` „Zähle beide Ballons zusammen“, `schnipsel-seite` Vorzeichen, `schnipsel-springt-weg` Option 1, `bens-fehler`, `zaehlung-nach-reiben`) | Umformuliert: was nicht passt, wo man nachsieht |
| `blitz`: Wiederholung, drei Optionen vom Merke widerlegt | Neue Frage: Blitz in den Kirchturm (Influenz an der Spitze, kurzer Weg) |
| `bens-fehler`: Distraktor ohne echte Fehlvorstellung | „Die Elektronen auf dem Ballon sind beim Reiben neu entstanden“ |
| Positive Ladung ohne Vorzeichen im Text | „(ohne Minus heißt positiv)“ |

Laientest:

| Fund | Behebung |
|---|---|
| Geschichte nannte einen zweiten Ballon, den das Bild nicht zeigt | Geschichte mit Haaren, die dem Ballon folgen; danach Bild, Zeichen, Bedienung |
| „Noch einmal reiben“ ändert nichts | Knopf heißt „Noch einmal ansehen“ |
| Atomrumpf und $e$ vor der Erklärung benutzt | Atomrumpf im Einstieg erklärt; „+“ zählt plus 1, „−“ minus 1, $e$ im nächsten Abschnitt |
| Wandernde „−“ kaum sichtbar (nur Farbe) | Farbig und unterstrichen, im Text genannt |
| Rechnung in nC stand nirgends | Beispiel −3,2 nC → 20 Milliarden Elektronen im Text |
| Abschnitt „Zwei Paare geladener Kugeln“ nur Wiederholung, keine Übung zu Anziehen/Abstoßen | Abschnitt entfernt; neue Übung `drei-kugeln-kraefte`: drei Kugeln im Bild, Ladung selbst zählen |
| Tipp verweist auf Abschnitt „Erklärung“, der anders heißt (alle Kapitel) | Tipps nennen den Titel des Abschnitts |
| „6e“, „+6 e“, „−2 e“ als leer behandelt | Gemeinsamer Leser `zahlLesen` in `Strom.ts` für alle Zahlenfelder (Ladung, Haus, Messreihe) |
| „1 Elektronen“ | Abgabe und Aufnahme ab 2 Elektronen |
| Elektronen auf dem Atomring unsichtbar; Ergebnis stand unter dem Atom | Elektronen mit Kreis; Ladung unter den Atomen ausgeblendet |
| Atomrumpf („+“ zählt 1 e) und Kern (+3) nicht verbunden; Merke wiederholt die Definition | Satz verbindet $q = N_+ - N_-$ mit $q = Z - N$; Merke: Z bleibt, N ändert sich |
| Schnipsel „gleichmäßig“: „+“ oben, „−“ unten | „+“ und „−“ abwechselnd in einer Zeile |
| „Gegenpol“ unerklärt; positiver Ballon ohne Hinweis | „zum anders geladenen Körper“; Frage sagt „Zähle seine Ladung im Bild“ |
| `schnipsel-seite`: nur zwei richtige Antworten (Regel ≥ 4) | Vier Lagen (negativ nah, positiv nah, ungeladen nah, negativ berührt), jede gleich oft |

Bewusst gelassen:

| Fund | Grund |
|---|---|
| `ion-*`, `kugeln-beruehren`, `pulli-ladung` mit Wissen von Seite 1 lösbar | Kapitelwissen, nicht Alltag: die Seite 1 lehrt „Elektron ist negativ“ und $q = N_+ - N_-$; ohne sie liegen die naiven Löser bei ≥ 70 % falsch |
| `blitz-ablauf` (Türklinke) aus der Geschichte zu ordnen | Reihenfolge braucht den Influenz-Schritt der Seite; die Laufzeit meldet nur, wie viele am Platz sind |
| Nach falscher Antwort zeigt die Laufzeit die `info` aller Optionen | Verhalten des Explainers; die `info` nennen den Grund, nicht „richtig“ |
| Kleine Schrift der Ladungsbühne bei 360 px | Mindestens 11 px wie in Runde 1; Zoom des Browsers |

## Kapitel Strom im Draht

Fachprüfung:

| Fund | Behebung |
|---|---|
| „an der Steckdose ein Fünfzigstel davon“: bei 50 Hz ist es ein Hundertstel von 2 s | „ein Hundertstel davon (0,02 s)“ |
| „Halber Querschnitt, doppeltes Tempo“ ohne Bedingung | „aus demselben Metall“ |
| „Seite 1“ ist in diesem Kapitel die Wiederholung | „Seite ‚Elektrische Ladung‘“; Link https |
| `richtung-der-elektronen`, `technische-richtung`: richtige Option immer derselbe Text, Bild spielt keine Rolle; „wie man es vereinbart hat“ verrät | Vier Lagen (Pluspol links, rechts, Wechselspannung, Schalter offen), gleiche vier Optionen „nach links / rechts / hin und her / kein Strom“, jede 25 %; Enden der Lupe zeigen „Wechselspannung“ oder „Schalter offen“ |
| Rückmeldungen nannten das Ergebnis (`lampe-sofort`, `wechselstrom-energie`, Wiederholung) | Umformuliert; Distraktor „Gleichrichter“ ersetzt durch „erst aus dem Kraftwerk“ |

Laientest:

| Fund | Behebung |
|---|---|
| Nach falscher Antwort lief die Lupe los und zeigte die Lösung (auch Ladung, Haus) | Bild zeigt den Vorgang erst nach richtiger Antwort (`check` in der Komponente) |
| Regler und Zähler ohne Auftrag; Zähler ohne Zeit; „1 Elektronen“ | Auftrag: in 10 s zählen bei 3 V und 6 V, „Eine Sekunde weiter“ benutzen; Erklärung verbindet Zähler mit $I = Q/t$; Einzahl |
| Spannungsregler bei Wechselstrom ohne Wirkung | Regler nur bei Gleichstrom |
| Lupe schneller als die Wirklichkeit, ohne Hinweis | Satz: Wanderung schneller, Pendeln verlangsamt gezeigt |
| „Gitter“ unerklärt; „im Kreis“, „Amperemeter überall gleich“ standen nicht auf der Seite | Gitter erklärt; Sätze zu geschlossenem Kreis und gleicher Stromstärke |
| Zuordnung bei 360 px abgeschnitten, durch Stichwörter lösbar | Rechte Seiten kurz |
| `tempo-im-duennen-draht`: Rückmeldung zeigte auf die Antwort | Rückmeldung fragt nach Reihenfolge der Drähte |

Bewusst gelassen:

| Fund | Grund |
|---|---|
| `tempo-im-duennen-draht` mit dem Wasserbild lösbar | Das Wasserbild ist die Voraussetzung aus Klasse 5-8 (Karte); die Aufgabe verlangt den Faktor als Zahl aus den Querschnitten im Bild; naive Löser „gleich schnell“ und „umgedreht“ liegen immer falsch |
| `lampe-sofort`, `wechselstrom-energie` mit Wasserbild und Alltag lösbar | Fehlvorstellungen der Stufe (Elektronen so schnell wie Licht, Strom wird verbraucht); die Zuordnung `begriffe-zuordnen` prüft dieselben Gedanken als Erklärung |
| Elektronen decken teils das „+“ der Rümpfe ab | Wie Runde 1: Elektronen bewegen sich zwischen den Rümpfen |
| Einheit rutscht bei 360 px unter das Feld | Layout der Laufzeit |

## Kapitel Widerstand und Schaltungen, Leistung, Energie und Sicherungen

Fachprüfung (beide Kapitel):

| Fund | Behebung |
|---|---|
| „Das ohmsche Gesetz R = U / I als Rechnung bleibt richtig“: R = U : I ist die Festlegung, das Gesetz sagt „R konstant“ | Text und Wiederholung getrennt: $R = U : I$ gilt immer, das ohmsche Gesetz heißt „R bleibt gleich“ |
| 16-A-Sicherung löst bei kleiner Überlast in Wirklichkeit erst nach bis zu einer Stunde aus (1,13 · In) | Text: bis etwa 18 A bis zu einer Stunde, bei viel Überlast Sekunden, Kurzschluss sofort; `loest-aus` fragt „überlastet“, nicht „löst aus“; Info `kueche-leitung` angepasst; Bild bleibt beim Modell 2 s (genannt) |
| `lampe-finden`: Frage nannte „eine Glühlampe“, Antwort manchmal „keine“ | „Höchstens eines davon ist eine Glühlampe“ |
| Rückmeldungen nannten die richtige Option (`kurzschluss`, `schutz-mensch`, `dicker-draht`, `lampe-einschalten`, `effektivwert`) | Umformuliert auf den Gedanken der Seite |
| `effektivwert`, `kurzschluss`: Wiederholung | Transfer: Bauteil hält 300 V aus (Höchstwert 325 V); Kurzschlussstrom aus 0,25 Ω an 230 V (920 A) |
| „wird er so heiß“, „Aus der Formel“ | „sie“, „In der Formel“ |

Laientest Widerstand:

| Fund | Behebung |
|---|---|
| Kennlinien von Draht und Lampe mit verschiedener Achse: die Lampe sah steiler aus | Feste Skala 1 A (`stromSkala`) auf der Seite zum ohmschen Gesetz; Merke: vergleichen nur bei derselben Achse |
| Lupe: Elektronen werden mit der Länge langsamer, Text sagte „nur die Werte ändern sich“ | Text erklärt: halber Strom bei doppelter Länge |
| „Querschnitt, also die Dicke“, „doppelt so dick“ | Querschnitt als Schnittfläche in mm²; „doppelter Querschnitt (nicht doppelter Durchmesser)“ |
| Doppelte Sätze (Temperatur, „stellt sich nicht anders ein“) | Gestrichen beziehungsweise klar formuliert |
| `widerstand-aus-diagramm`: Punkte zwischen den Strichen | Frage: Punkt auf einem Teilstrich wählen |
| `parallel-gesamt`: Kehrwert vergessen bekam nur den allgemeinen Text | Eigener Fehler mit Rückmeldung |

Laientest Haushalt:

| Fund | Behebung |
|---|---|
| Amperemeter bis 25 A auf der Leistungsseite: Lampe und Fernseher bewegen den Zeiger kaum | Skala 5 A (`skala`) auf dieser Seite |
| Balken „Hitze der Leitung“ leer unter 16 A, gegen „Wärmewirkung“ | Balken heißt „Überhitzung“, Text: warm immer ein wenig, zu heiß erst über 16 A |
| Kurzschluss: Zeiger schlägt nicht aus, Text „lag weit über der Skala“ | Text: schneller, als der Zeiger ausschlagen kann |
| „Das ist die Leistung von der letzten Seite“: P = E : t stand auf der Wiederholung | Verweis auf die Wiederholung; kWh als Energie von 1 kW in 1 h definiert |
| Rundung nicht genannt (`strom-der-geraete`, `kosten-berechnen`) | „auf eine Stelle nach dem Komma“, „auf den Cent genau“ |
| `router-foehn`: „dreihundertmal“ gegen „zweihundertmal“ verriet die Antwort | Gleich gebaute Begründungen ohne Zahlen |
| Kosten-Karte „Typenschild“ mit Preis und Zeitraum | „Angaben zum Gerät“ |
| `loest-aus`: Vorzeichenfehler ohne Hinweis | Rückmeldung nennt das Vorzeichen |
| „Im Bild lenken die Atomrümpfe“ auf einer Seite ohne Lupe | „In der Elektronen-Lupe“ |

Bewusst gelassen:

| Fund | Grund |
|---|---|
| Energie-Übungen mit $E = P \cdot t$ aus der Wiederholung lösbar | Die Wiederholung ist die Voraussetzung `leistung` (Karte); der Baustein ist das Rechnen in kWh mit Umrechnung, die naiven Löser (Minuten als Stunden, Watt als kW, gleiche Zeit) liegen ≥ 70 % falsch |
| `widerstand-aus-diagramm`, `lampe-grenze`, `ohm-immer` mit $R = U : I$ aus der Wiederholung lösbar | $R = U : I$ ist Voraussetzung; die Seite lehrt das Lesen des Diagramms, die Grenze des Gesetzes und den Vergleich zweier Punkte (`ohm-immer`: Gerade ohne Ursprung, Lampe) |
| `zweiter-widerstand`, `reihe-groesser` mit den Regeln der Wiederholung lösbar | Gleiche Begründung; beide sind Rückwärtsaufgaben über zwei Schritte |
| Lösungswege ohne Zwischenwerte | Schritte eines `generated` dürfen nur gezogene Werte nennen (Laufzeit) |
| Selbsttests der Wiederholungsseiten verraten die Regel | Wiederholungsseiten wiederholen Bekanntes, der Selbsttest wird nicht geprüft |
| Kleine Schrift in Diagrammen bei 360 px | Wie Runde 1, mindestens 11 px im SVG-Maß |

## Alter gespeicherter Stand

Geprüft im Browser: Die alte Fassung (`main`) gebaut, alle zehn Seiten mit Übungen bedient (Auswahl, Zahlen, Prüfen),
Speicher übernommen und die neue Fassung geladen. Der Explainer speichert nur `lernapps:…:read`, keine Antworten. Alle
Seiten laden mit allen Übungen, keine Fehler in der Konsole.
