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

Nicht in dieser App geübt: widerstand, ohmsches-gesetz-rechnen, reihenschaltung-groessen, parallelschaltung-groessen
(lehrt `lernapps/elektrizitaet`, hier nur wiederholt und mit Elektronen gedeutet), Magnetwirkung und alles mit Feldlinien
(#353), Protonen, Neutronen, Isotope (#373), Energie allgemein (#364).

## Content structure

- Eine Seite hat die Abschnitte `einstieg` (eine Handlung vor der Erklärung), `erklaerung` (Text, Figur, „Merke“-Hinweis),
  bei Bedienkomponenten `ausprobieren`, und `uebung`.
- `uebung` hat mindestens vier Übungen verschiedener Art, vom Wiedererkennen über das Anwenden zu einer neuen Lage;
  mindestens ein `generated`-Block oder eine Aufgabenkomponente und mindestens eine Frage mit Optionen.
- Wiederholungsseiten: kurz, ein `self-test`, kein neuer Inhalt, keine Figur der App-Welt.
- Kein Text über 350 Wörter; Figur oder Übung unter den ersten vier Blöcken. Du-Form, kurze Sätze.

## Terminology

- Elektron (negativ), Atomrumpf (Kern mit inneren Elektronen, positiv, bleibt am Platz), Elektronengas als Bild,
  Ladung Q in C, Stromstärke I in A, Spannung U in V, Widerstand R in Ω, Leistung P in W, Energie E in J und kWh.
- Technische Stromrichtung: von + nach −. Die Elektronen wandern von − nach +. Beides steht auf jeder Seite, die eine
  Richtung zeigt, mit einem Satz verbunden.
- „Elektronen stoßen an Atomrümpfe“ ist ein Bild mit Grenze: Es erklärt, warum der Widerstand mit der Länge wächst; im
  Metall stoßen die Elektronen nicht wie Kugeln. Die Seiten sagen das.
- Das ohmsche Gesetz gilt für Metalldraht bei gleicher Temperatur, nicht für die Lampe (gekrümmte Kennlinie).
- Eine Sicherung schützt die Leitung vor Überhitzung, nicht den Menschen.
- 230 V sind ein Effektivwert der Wechselspannung.
- Gemieden: „Strom verbrauchen“ (Energie wird umgewandelt), „Strom fließt aus der Steckdose“, „Plus-Elektronen“.

## Exercise patterns

Harte Bedingung des Owners (Regel `exercise-needs-the-page` wie ein Fehler):

- Keine Übung, auch nicht die erste, ist aus Alltag, Titel oder absurden Optionen lösbar. Falsche Optionen und `mistakes`
  sind echte Fehlvorstellungen der Stufe, alle Optionen ähnlich lang.
- Werte liegen nah beieinander, sodass Schätzen nicht entscheidet.
- Zu jedem `generated`-Block gehört ein naiver Löser in `test/naiv/<kapitel>.ts` (Standardexport: Block-ID → Löser,
  Alltagsregel als Kommentar); `test/naiv.test.ts` verlangt mindestens 70 % falsche Antworten auf den Seeds 1 bis 67 und
  schlägt fehl, wenn ein Block keinen Löser hat. Aufgabenkomponenten testen ihre `naiv`-Funktion selbst.
- Hat eine Aufgabe eine Zeichnung, stehen die Werte in der Zeichnung (Skala, Zeiger, Beschriftung), nicht im Text.
- Rückmeldung nach falscher Antwort: der Fehler und der Weg, nie das Ergebnis.
- Messgeräte zeigen Zeiger und Skala, keine Digitalanzeige mit dem gesuchten Wert.

| Muster | Form | Fest | Variabel |
|---|---|---|---|
| Aufladung vorhersagen | `LadungAufgabe` | Körper aus Zeichen | Zahl der Elektronen, Vorzeichen, Art (beruehren, reiben, anziehung) |
| Elektronen deuten | `LupeAufgabe` | Draht mit Rümpfen und Elektronen | Richtung, Dicke, Wechselstrom |
| Messreihe auswerten | `MessreiheAufgabe` | Diagramm und Zeigerinstrumente | Draht, Spannung, Punkte |
| Haus und Sicherung | `HausAufgabe` | Geräte, Strommesser, Sicherung 16 A | Gerätewahl, Zeitplan |
| Rechnen mit Einheit | `generated` | Aufbau, Formel, Einheit | Werte aus nahen Bereichen, `mistakes` je Fehlvorstellung |
| Fehlvorstellung | `single-choice`, `true-false` | Frage aus der Stufe | Optionen mit `info` |

## Figures

- Alle Figuren sind Komponenten aus `src/components/` (SVG mit den Farbvariablen des Explainers, keine eigenen Farben;
  Bedeutung durch Form, Strich und Beschriftung). Ohne JavaScript stehen `nojs` und `describe`.
- Rechenkern `src/components/Strom.ts`: ohne Zufall außer dem Seed, feste Zeitschritte; Anzeige und Prüfung rechnen mit
  demselben Code.
- Echtzeit: Animationen laufen mit der Uhr (`performance.now()`), nie schneller als die Wirklichkeit; Lösungen bleiben
  stehen, bis Lernende weitergehen; bei `prefers-reduced-motion` steht ein Standbild.
- Jede Komponente bleibt unter 20 kB gzip, bei 360 px ohne überlappende Beschriftungen, Schrift mindestens 11 px.

## Sources

Karte `map/physik.yaml` (Quellen KMK, HE, BY, NW stehen dort je Baustein). Keine Fremdbilder, keine Zitate. Rechnungen
mit gerundeten Werten: Elementarladung nur als Name, Netzspannung 230 V (Effektivwert), Sicherung 16 A.

## Adding a chapter or round

1. Baustein-ID und „Ich kann“-Satz aus `https://lernapps.net/apps/map/physik.json` nehmen; ein fehlender Baustein geht
   als Vorschlag an `lernapps/apps`.
2. Ordner `src/<kapitel>/` mit `chapter.yaml` anlegen, in `src/app.yaml` unter `chapters` eintragen.
3. Seite nach dem Muster einer vorhandenen anlegen, `competencies: [<id>]`.
4. Fehlt eine Szene oder Aufgabenart, die Komponente und ihren Test erweitern.
5. Test mit naivem Löser für jeden neuen `generated`-Block, dann `npx --no -- lernapps check`, Laientest, Commit.

## Rules learned from mistakes

- Aus dem Vorbild `physik-bewegung-kraft` (Laientest): Rechenaufgaben aus Alltagsformeln löst ein Laie ohne die Seite;
  Zahlen stehen nicht im Text, wenn sie in der Zeichnung stehen; Rückmeldungen nennen nie die Lösung; Beschriftungen bei
  360 px mit Abstand prüfen; Boolean-Props mit Vorgabe `false` negativ benennen (`ohneKnopf`).
