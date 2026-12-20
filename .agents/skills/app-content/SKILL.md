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
- Zu jedem `generated`-Block gehört ein naiver Löser in `test/naiv/<kapitel>.ts` (Standardexport: Block-ID → Löser,
  Alltagsregel als Kommentar); `test/naiv.test.ts` verlangt mindestens 70 % falsche Antworten auf den Seeds 1 bis 67 und
  schlägt fehl, wenn ein Block keinen Löser hat. Aufgabenkomponenten testen ihre `naiv`-Funktion in `test/aufgabe.ts`.
- Hat eine Aufgabe eine Zeichnung, stehen die Werte in der Zeichnung (Skala, Zeiger, Typenschild), nicht im Text.
- Rückmeldung nach falscher Antwort: der Fehler und der Weg, nie das Ergebnis.
- Messgeräte zeigen Zeiger und Skala, keine Digitalanzeige mit dem gesuchten Wert.

| Muster | Form | Fest | Variabel |
|---|---|---|---|
| Aufladen vorhersagen | `LadungAufgabe`: `beruehren`, `reiben`, `influenz` | Körper aus „+“ und „−“, Legende unter dem Bild | Zahl der Elektronen, Art der Körper, Lage |
| Elektronen deuten | `LupeAufgabe`: `elektronen-richtung`, `technische-richtung`, `dicke` | Draht mit Rümpfen und Elektronen, Pole | Pluspol links oder rechts, Dicke der Drähte |
| Messreihe auswerten | `MessreiheAufgabe`: `widerstand`, `draht`, `kennlinie` | U-I-Diagramm, Skizze der Drähte | Widerstand, Punkte, Faktoren von Länge und Querschnitt |
| Haus und Sicherung | `HausAufgabe`: `ausloesen`, `strom`, `kosten` | Typenschilder, 230 V, 16 A | Geräte aus `GERAETE` (Strom.ts), Dauer, Preis |
| Rechnen mit Einheit | `generated` | Aufbau, Formel, Einheit | Werte aus nahen Bereichen, `mistakes` je Fehlvorstellung |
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
  - `Haus`: Geräte parallel an 230 V, Amperemeter bis 25 A mit Marke bei 16 A, Hitze der Leitung, Sicherung löst nach
    2 s Überlast aus; Modus `kosten` rechnet kWh und Euro.
- Aufgabenkomponenten senden `answer` (Zahl oder Platz der gewählten Option); jede `art` hat einen naiven Löser (`naiv`).
- Echtzeit: Animationen laufen mit der Uhr (`jetzt()` in `Strom.ts`), nie schneller als die Wirklichkeit; Lösungen
  bleiben stehen. Bei `prefers-reduced-motion` steht ein Standbild, die Lupe hat „Eine Sekunde weiter“. Test:
  `Strom.test.ts` (Echtzeit, Pendeln, Sicherung nach 2000 ms in `Haus.test.ts`).
- Jede Komponente bleibt unter 20 kB gzip, bei 360 px ohne überlappende Beschriftungen, Schrift mindestens 11 px.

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
- Laientest dieser App: Die richtige Option war oft die längste (jetzt `test/optionen.test.ts`); Zählen von „+“ und „−“
  löst jeder (jetzt Elementarladung in C); Zeichen im Übungsbild brauchen eine Legende; ein Bild, das einen Vorgang
  erklärt, zeigt Vorher und Nachher (zwei Bilder), nicht nur das Ergebnis; Gerätebeschriftungen nicht über den Zeiger legen.
