---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

Explainer „Elektrizität 9-10“ (Physik, Strang `physik/elektrizitaetslehre`), Teil B von Issue lernapps/apps#345, Epic
#376. Deutsch, nur ein Sprachbaum. Teil A (Klasse 5-8, Wasserbild) ist die App `lernapps/elektrizitaet`; diese App
setzt das Elektronenmodell an die Stelle des Wasserbilds und behält das Wasserbild als Vergleich.

## Curriculum

- Deutschland, Sekundarstufe I, Klassen 9 bis 10. Die Karte `https://lernapps.net/apps/map/physik.json` gibt Stufe und
  Reihenfolge (`map/physik.yaml` nennt KMK, HE, BY, NW je Baustein). Ein Lehrplan wird nicht gebraucht.
- Voraussetzung: Teil A (Stromkreis, Spannung, Stromstärke, Messen, Reihe und Parallel). Was davon gebraucht wird,
  steht auf Wiederholungsseiten (`recap`), kurz und ohne neue Inhalte.

## Competencies

Eine Seite je geübtem Baustein, Ordner = Kapitel, Seiten-ID = Baustein-ID. Reihenfolge in `src/app.yaml`: ladung,
strom-im-draht, widerstand, haushalt.

1. `ladung`: elektrische-ladung, kern-huelle-modell, elektrostatische-phaenomene
2. `strom-im-draht`: wiederholung (stromstaerke, spannung, gleich-wechselstrom), strom-als-ladungstransport
3. `widerstand`: wiederholung (widerstand, stromstaerke-messen, spannung-messen, ohmsches-gesetz-rechnen),
   widerstand-einflussgroessen, ohmsches-gesetz, wiederholung-schaltungen (reihenschaltung-groessen,
   parallelschaltung-groessen), gesamtwiderstand
4. `haushalt`: wiederholung (leistung), elektrische-leistung, elektrische-energie, hausinstallation-sicherungen

Geübt: 10 Bausteine. Nur wiederholt: widerstand, stromstaerke-messen, spannung-messen, ohmsches-gesetz-rechnen,
reihenschaltung-groessen, parallelschaltung-groessen, stromstaerke, spannung, gleich-wechselstrom, leistung (lehrt
`lernapps/elektrizitaet` beziehungsweise das Thema Energie). Nicht in dieser App: Magnetwirkung und alles mit Feldlinien
(#353), Protonen, Neutronen, Isotope (#373), Energie allgemein (#364).

## Content structure

- Eine Seite hat die Abschnitte `einstieg` (eine Handlung vor der Erklärung), `erklaerung` (Text, Figur, „Merke“-Hinweis),
  bei Bedienkomponenten ein Bild zum Ausprobieren im `einstieg`, und `uebung`.
- `uebung` hat vier und mehr Übungen verschiedener Art, vom Wiedererkennen über das Anwenden zu einer neuen Lage;
  mindestens ein `generated`-Block oder eine Aufgabenkomponente und mindestens eine Frage mit Optionen.
- Wiederholungsseiten (`wiederholung*.yaml`): kurz, ein `self-test`, kein neuer Inhalt, keine Figur der App-Welt.
- Kein Text über 350 Wörter; Figur oder Übung unter den ersten vier Blöcken. Du-Form, kurze Sätze. Ein Text mit „: “ oder
  einem Komma gehört in Anführungszeichen (YAML).

## Terminology

- Elektron (negativ), Atomrumpf (Atom ohne die frei beweglichen Elektronen, positiv, bleibt am Platz), Elementarladung e,
  Ladung q in e und C (1 e = 1,6 · 10⁻¹⁹ C), Stromstärke I in A, Spannung U in V, Widerstand R in Ω, Leistung P in W,
  Energie E in kWh.
- Technische Stromrichtung: von + nach −. Die Elektronen wandern von − nach +. Beides steht auf jeder Seite, die eine
  Richtung zeigt, mit einem Satz verbunden.
- „Elektronen stoßen an Atomrümpfe“ ist ein Bild mit Grenze: Es erklärt, warum der Widerstand mit der Länge wächst; im
  Metall stoßen die Elektronen nicht wie Kugeln. Die Seiten sagen das.
- Das ohmsche Gesetz gilt für Metalldraht bei gleicher Temperatur, nicht für die Lampe (gekrümmte Kennlinie).
- Eine Sicherung schützt die Leitung vor Überhitzung, nicht den Menschen.
- 230 V sind ein Effektivwert der Wechselspannung (Höchstwert etwa 325 V).
- Gemieden: „Strom verbrauchen“ (Energie wird umgewandelt), „Strom fließt aus der Steckdose“, „Plus-Elektronen“.

## Exercise patterns

Harte Bedingung des Owners (Regel `exercise-needs-the-page` wie ein Fehler):

- Keine Übung, auch nicht die erste, ist aus Alltag, Titel oder absurden Optionen lösbar. Falsche Optionen und `mistakes`
  sind echte Fehlvorstellungen der Stufe, alle Optionen ähnlich lang (Test `test/optionen.test.ts` prüft: die richtige
  Option ist höchstens 5 Zeichen länger als die längste falsche, Unterschied insgesamt höchstens 45 Zeichen).
- Werte liegen nah beieinander, sodass Schätzen nicht entscheidet (Summen nahe 3680 W, Gesamtwiderstände, Kosten).
- Zu jedem `generated`-Block gehören ein oder mehrere naive Löser in `test/naiv/<kapitel>.ts` (Standardexport: Block-ID →
  Löser oder Liste von Lösern, Alltagsregel als Kommentar); `test/naiv.test.ts` verlangt je Löser mindestens 70 % falsche
  Antworten auf den Seeds 1 bis 67, schlägt fehl, wenn ein Block keinen Löser hat, und prüft: keine feste Antwort und nicht
  die größte Zahl der Aufgabe trifft bei mehr als 30 % der Seeds. Aufgabenkomponenten testen ihre `naiv`-Funktion in
  `test/aufgabe.ts`.
- Eine Auswahl braucht mindestens vier etwa gleich oft richtige Antworten (der Inhalt, nicht nur der Platz). Hat eine Lage
  nur zwei oder drei mögliche Antworten, wird sie eine Zahl (`loest-aus`: Stromstärke über 16 A) oder bekommt vier Lagen
  (`schnipsel-seite`, Richtungen der Lupe).
- Jede Falle lehrt die Seite vorher: Braucht eine Übung einen Gedanken (Faktor im dünnen Draht, Elektronen je Sekunde,
  P aus U und R), steht er im Erklärtext, oft mit einem Beispiel.
- Rückmeldung nennt den Gedanken der Seite oder wo man nachliest, nie das Ergebnis und nie die Gegenantwort. Eine
  Aufgabenkomponente zeigt den Vorgang im Bild erst nach einer richtigen Antwort (`check` in der `.vue`).
- Zahlenfelder lesen Einheit und Vorzeichen mit (`zahlLesen` in `Strom.ts`: „6 e“, „+6“, „−2 e“, „7,84 €“).
- Tipps nennen den Titel des Abschnitts („im Abschnitt „Zwei Arten von Ladung““), nie „Erklärung“.
- Zuordnungen: rechte Seiten kurz (höchstens etwa 40 Zeichen), sonst schneidet die Auswahl bei 360 px ab.
- Hat eine Aufgabe eine Zeichnung, stehen die Werte in der Zeichnung (Skala, Zeiger, Typenschild), nicht im Text.
- Rückmeldung nach falscher Antwort: der Fehler und der Weg, nie das Ergebnis.
- Messgeräte zeigen Zeiger und Skala, keine Digitalanzeige mit dem gesuchten Wert.

| Muster | Form | Fest | Variabel |
|---|---|---|---|
| Aufladen vorhersagen | `LadungAufgabe`: `beruehren`, `reiben`, `influenz` (vier Lagen: negativ, positiv, ungeladen nah, berührt) | Körper aus „+“ und „−“, Legende unter dem Bild | Zahl der Elektronen, Art der Körper, Lage |
| Elektronen deuten | `LupeAufgabe`: `elektronen-richtung`, `technische-richtung` (vier Lagen: Pluspol links, rechts, Wechselspannung, Schalter offen), `dicke` (Zahl: v₁ : v₂ = A₂ : A₁) | Draht mit Rümpfen und Elektronen, Beschriftung an den Enden | Lage, Querschnitte |
| Messreihe auswerten | `MessreiheAufgabe`: `widerstand`, `draht`, `kennlinie` | U-I-Diagramm, Skizze der Drähte | Widerstand, Punkte, Faktoren von Länge und Querschnitt |
| Haus und Sicherung | `HausAufgabe`: `ausloesen` (Zahl: Stromstärke minus 16 A), `strom`, `kosten` | Typenschilder, 230 V, 16 A | Geräte aus `GERAETE` (Strom.ts), Dauer, Preis |
| Rechnen mit Einheit | `generated` | Aufbau, Formel, Einheit | Werte aus nahen Bereichen oder Datensätzen (`messpunkte`, `reihenfaelle`, `foehnstufen`, `parallelfaelle`, `materialien`), `mistakes` je Fehlvorstellung |
| Transfer mit zwei Größen | `generated` | Zwei Drähte (`material-pruefen`), zwei Messpunkte (`ohm-immer`), zwei Stufen (`staerker-mehr-strom`), zwei Geräte (`kw-kwh`) | Beide Fälle gezogen, Antwort ein Unterschied oder Verhältnis |
| Reihenfolge | `ordering` | Ablauf eines Vorgangs | – |
| Fehlvorstellung | `single-choice`, `true-false`, `number` | Frage aus der Stufe | Optionen mit `info` |

## Figures

- Alle Figuren sind Komponenten aus `src/components/` (SVG mit den Farbvariablen des Explainers, keine eigenen Farben;
  Bedeutung durch Form, Strich und Beschriftung). Ohne JavaScript stehen `nojs` und `describe`.
- Rechenkern `src/components/Strom.ts`: Zufall nur aus dem Seed, feste Formeln; Anzeige und Prüfung rechnen mit demselben
  Code. Vier Anzeigekomponenten mit `nojs` (Props und Beispiele im Kopfkommentar jeder `.vue`):
  - `Ladungsbuehne`: Körper aus „+“ (Atomrumpf, fest) und „−“ (Elektron); Formen rund, eckig, schnipsel, atom; Reiben
    schickt Elektronen eines nach dem anderen (0,8 s je Elektron, alle 0,5 s eines).
  - `Elektronenlupe`: Draht mit Rümpfen (Quadrate) und Elektronen (Kreise); Gleichstrom zum Pluspol, Wechselstrom mit
    2 s je Schwingung; Zählstrich, Pfeile für beide Richtungen, Werte R und I; zwei Drähte im selben Stromkreis.
  - `Messreihe`: Voltmeter und Amperemeter mit Zeiger und Skala, U-I-Diagramm; Draht (Material, Länge, Querschnitt) oder
    Glühlampe (krumme Kennlinie); mit `punkte` nur das Diagramm (Aufgaben).
  - `Haus`: Geräte parallel an 230 V, Amperemeter bis 25 A (oder 5 A, `skala`) mit Marke bei 16 A, Balken „Überhitzung“, Sicherung löst nach
    2 s Überlast aus; Modus `kosten` rechnet kWh und Euro.
- Aufgabenkomponenten senden `answer` (Zahl oder Platz der gewählten Option); jede `art` hat einen naiven Löser (`naiv`).
- Echtzeit: Animationen laufen mit der Uhr (`jetzt()` in `Strom.ts`), nie schneller als die Wirklichkeit; Lösungen
  bleiben stehen. Bei `prefers-reduced-motion` steht ein Standbild, die Lupe hat „Eine Sekunde weiter“. Test:
  `Strom.test.ts` (Echtzeit, Pendeln, Sicherung nach 2000 ms in `Haus.test.ts`).
- Jede Komponente bleibt unter 20 kB gzip, bei 360 px ohne überlappende Beschriftungen, Schrift mindestens 11 px.

### Komponenten: gleich einführen, gleich bedienen, gleich benennen

Beim ersten Einsatz führt eine kleine Geschichte die Komponente ein („Stell dir vor …“), danach sagt der Text, was man
sieht, dann, was man bedient. Später nennt der Text sie mit demselben Namen. Was eine Komponente auf einer Seite zeigt
(Legende, Regler, Größe), kommt dort im Text oder in einer Übung vor; sonst wird es per Prop ausgeblendet.

| Name im Text | Komponente | Bedienung | Begriffe und Beschriftung | Einführung |
|---|---|---|---|---|
| Ladungsbühne | `Ladungsbuehne` | Knopf „Reiben“, danach „Noch einmal ansehen“ und „Zurück zum Anfang“; ohne Knopf (`ohneKnopf`) als Standbild | „+“ Atomrumpf (fest), „−“ Elektron (beweglich), wandernde „−“ farbig und unterstrichen, Ladung unter dem Körper in $e$ (`zeigeLadung`), Kraft „Sie ziehen sich an / stoßen sich ab“ (`zeigeKraft`), Atom: Kern mit Zahl, Elektronen in Kreisen auf dem Ring | `ladung/elektrische-ladung` (Ballon am Pulli, Haare folgen) |
| Elektronen-Lupe | `Elektronenlupe` | Knöpfe „Gleichstrom“ / „Wechselstrom“, Regler „Spannung“ (nur bei Gleichstrom), „Länge des Drahtes“, „Querschnitt“; „Anhalten“, „Weiter“, „Eine Sekunde weiter“ | Quadrat mit „+“ Atomrumpf, Kreis mit „−“ Elektron, Enden „Pluspol“ / „Minuspol“, „Wechselspannung“ oder „Schalter offen“; Pfeile „Elektronen: von − nach +“ und „technische Stromrichtung: von + nach −“ (`pfeile`), „Am Strich vorbei: n Elektronen“ (`zaehler`), Material, Länge, Querschnitt, R, I (`werte`) | `strom-im-draht/strom-als-ladungstransport` (Lupe, die einen Draht milliardenfach vergrößert; Übergang vom Pfeil „Strom“ aus Klasse 5-8) |
| Messreihe | `Messreihe` | Regler „Spannung“, „Messpunkt aufnehmen“, „Punkte löschen“, „Linie durch die Punkte“; Knöpfe „Draht“ / „Glühlampe“ (`quelle`), Länge, Querschnitt, Material | Voltmeter in V, Amperemeter in A (Zeiger und Skala), U-I-Diagramm „U in V“, „I in A“, Zeile „Bauteil: …“ | `widerstand/widerstand-einflussgroessen`, Abschnitt Erklärung (Physikraum mit Netzgerät) |
| Haus | `Haus` | Geräte antippen (an/aus), Regler „h pro Tag“ (`kosten`), „Kurzschluss: Drähte der Leitung berühren sich“ (`kurzschluss`), „Sicherung einschalten, alle Geräte aus“ | Amperemeter in A bis 25 A oder 5 A (`skala`) mit Marke 16 A (`sicherung`), „Leitung“, „Überhitzung“, „Sicherung 16 A“, „Strom fließt / Strom aus“, Gerät mit Wattzahl vom Typenschild, Energie in kWh und Kosten (`kosten`) | `haushalt/elektrische-leistung` (Küche mit Leselampe, Fernseher, Toaster) |

Die Aufgabenkomponenten zeigen dieselben Bilder mit denselben Namen und einer Legende darunter (`LadungAufgabe` →
Ladungsbühne, `LupeAufgabe` → Elektronen-Lupe, `MessreiheAufgabe` → Diagramm der Messreihe, `HausAufgabe` → Haus oder
Typenschild).

## Sources

Karte `map/physik.yaml` (Quellen KMK, HE, BY, NW stehen dort je Baustein). Keine Fremdbilder, keine Zitate. Rechnungen
mit gerundeten Werten: e = 1,6 · 10⁻¹⁹ C, Netzspannung 230 V (Effektivwert), Sicherung 16 A (Vereinfachung: Auslösen nach
2 s Überlast; echte Leitungsschutzschalter reagieren bei kleiner Überlast langsamer). Spezifischer Widerstand in
Ω · mm² / m: Kupfer 0,017, Eisen 0,10, Konstantan 0,5.

## Adding a chapter or round

1. Baustein-ID und „Ich kann“-Satz aus `https://lernapps.net/apps/map/physik.json` nehmen; ein fehlender Baustein geht
   als Vorschlag an `lernapps/apps`.
2. Ordner `src/<kapitel>/` mit `chapter.yaml` anlegen, in `src/app.yaml` unter `chapters` eintragen.
3. Seite nach dem Muster einer vorhandenen anlegen (`competencies: [<id>]`); Vorbilder: `src/widerstand/gesamtwiderstand.yaml`
   (generated mit naivem Löser) und `src/haushalt/hausinstallation-sicherungen.yaml` (Komponente mit Aufgabe).
4. Fehlt eine Szene oder Aufgabenart, die Komponente, `Strom.ts` und den Test erweitern.
5. Test mit naivem Löser für jeden neuen `generated`-Block, dann `npx --no -- lernapps check`, Laientest, Commit.

## Rules learned from mistakes

- Aus dem Vorbild `physik-bewegung-kraft` (Laientest): Rechenaufgaben aus Alltagsformeln löst ein Laie ohne die Seite;
  Zahlen stehen nicht im Text, wenn sie in der Zeichnung stehen; Rückmeldungen nennen nie die Lösung; Beschriftungen bei
  360 px mit Abstand prüfen; Boolean-Props mit Vorgabe `false` negativ benennen (`ohneKnopf`).
- Runde 2 (Laientest und Fachprüfung je Kapitel, `.vibe/laientest.md`): Rückmeldungen verrieten Weg oder Ergebnis, auch
  verdeckt; Bilder liefen nach falscher Antwort los und zeigten die Lösung; Papier ist ein Isolator (Polarisation, nicht
  Influenz); Tipps verwiesen auf „Erklärung“, die Abschnitte heißen anders; „6 e“ wurde als leer gelesen; statische
  Abschnitte, die nur das Merke wiederholen, werden Übungen.
- Laientest dieser App: Die richtige Option war oft die längste (jetzt `test/optionen.test.ts`); Zählen von „+“ und „−“
  löst jeder (jetzt Elementarladung in C); Zeichen im Übungsbild brauchen eine Legende; ein Bild, das einen Vorgang
  erklärt, zeigt Vorher und Nachher (zwei Bilder), nicht nur das Ergebnis; Gerätebeschriftungen nicht über den Zeiger legen.
