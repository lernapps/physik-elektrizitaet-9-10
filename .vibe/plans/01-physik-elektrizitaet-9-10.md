---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: commit
prePushFailures: 0
failedChecks: { checks-pass: 5 }
---

# Plan: physik-elektrizitaet-9-10, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-20. Explore, Plan, Code, Commit.*

## Goal

Lernende der Klassen 9 bis 10 erklären Strom als Transport von Elektronen: Sie laden Körper auf und sagen Kräfte vorher, sehen in der Elektronen-Lupe, was im Draht passiert, messen U-I-Reihen, rechnen Gesamtwiderstand, Leistung und Energie und prüfen, wann eine Sicherung auslöst. Teil B des Explainers Stromkreise (Issue lernapps/apps#345, Epic #376); Teil A (Klasse 5-8, Wasserbild) ist die App lernapps/elektrizitaet.

## Key decisions

- Archetyp `explainer`, Format 2, `strand: physik/elektrizitaetslehre`: Erklärseiten mit Übungen; Komponenten nur für das, was kein Block kann (Elektronen im Draht, Aufladung, Messreihe, Haus mit Sicherung).
- Nur Deutsch (Auftrag des Owners).
- Zuschnitt: üben 10 Bausteine (elektrische-ladung, kern-huelle-modell, elektrostatische-phaenomene, strom-als-ladungstransport, widerstand-einflussgroessen, ohmsches-gesetz, gesamtwiderstand, elektrische-leistung, elektrische-energie, hausinstallation-sicherungen). `widerstand`, `ohmsches-gesetz-rechnen`, `reihenschaltung-groessen`, `parallelschaltung-groessen` lehrt lernapps/elektrizitaet schon: Hier kurze Wiederholungsseiten, danach die Seiten mit dem Elektronenmodell. (guess: Der Auftrag nennt 14 Bausteine mit 9-10; ein Baustein ist entweder geübt oder wiederholt.)
- Wiederholungsseiten (`recap`): Kapitel 2 (stromstaerke, spannung, gleich-wechselstrom), Kapitel 3 (widerstand, stromstaerke-messen, spannung-messen, ohmsches-gesetz-rechnen; später reihenschaltung-groessen, parallelschaltung-groessen), Kapitel 4 (leistung als eine Zeile P = E/t).
- Wasserbild bleibt als Vergleich erhalten, Elektronenmodell ist das Modell der App; „Elektronen stoßen an Atomrümpfe“ ist ein Bild mit Grenze und sagt das.
- Rechenkern `src/components/Strom.ts`, deterministisch; Anzeige und Prüfung rechnen mit demselben Code. Echtzeit: Animationen laufen mit der Uhr, Lösungen bleiben stehen; `prefers-reduced-motion` zeigt ein Standbild.
- Keine eigenen Farben: Form, Strich, Beschriftung. Kein Punktestand, kein Zeitdruck.
- Keine Selbsteinschätzung in der ersten Version (optional). (guess)
- Quellen: Karte `map/physik.yaml` und eigene Rechnung; keine Fremdtexte, keine Fremdbilder.
- Kein `scope` in `src/app.yaml`: die App hat keine `open-task` und folgt keinem eigenen Material; der Tutor braucht ihn nicht. (guess)

## Notes

Strang `physik/elektrizitaetslehre`, Karte von origin/main (nach lernapps/apps#1734). Kapitel und Bausteine:

1. Ladung (9-10): elektrische-ladung, kern-huelle-modell, elektrostatische-phaenomene
2. Strom im Draht (9-10): Wiederholung (stromstaerke, spannung, gleich-wechselstrom), strom-als-ladungstransport
3. Widerstand und Schaltungen (9-10): Wiederholung, widerstand-einflussgroessen, ohmsches-gesetz, Wiederholung, gesamtwiderstand
4. Leistung, Energie, Sicherungen (9-10): Wiederholung (leistung), elektrische-leistung, elektrische-energie, hausinstallation-sicherungen

Komponenten: Ladungsbuehne (Ballon und Pulli), Elektronenlupe, Messreihe, Haus (Sicherung 16 A); je eine Aufgabenkomponente (LadungAufgabe, LupeAufgabe, MessreiheAufgabe, HausAufgabe). Fachliche Prüfliste: technische Stromrichtung + nach −, Elektronen − nach +, beides in einem Satz verbunden; Elektronen und Atomrümpfe sind ein Bild mit Grenze; das ohmsche Gesetz gilt für Metall bei gleicher Temperatur (Lampe: gekrümmte Kennlinie); eine Sicherung schützt die Leitung, nicht den Menschen; 230 V ist ein Effektivwert.

Qualität (harte Bedingung des Owners): `exercise-needs-the-page` wie ein Fehler; Test mit naivem Löser je generated-Block und je Aufgabenkomponente (mindestens 70 % falsch auf den Seeds 1 bis 67); Laientest mit frischen Prüfern, Bericht in `.vibe/laientest.md`.

Prüfungen (Code): Laientest nach Kapitel 1-2, nach Kapitel 3-4 und über alle 14 Seiten, Fachprüfung aller Seiten; Funde, Behebungen und bewusst gelassene Funde stehen in .vibe/laientest.md.

Umfang: Deutsch, 10 Bausteine geübt, 7 wiederholt. Ausgenommen: Magnetwirkung, Elektromotor, Generator (#353).

### Seiten, Herleitung und Fehlvorstellung je Baustein

Ordner = Kapitel; eine Seite je geübtem Baustein, Seiten-ID = Baustein-ID. Wiederholungsseiten heißen `wiederholung` (Kapitel 2, 4) und `wiederholung-groessen`, `wiederholung-schaltungen` (Kapitel 3).

| Seite | Wie Lernende hinkommen | Fehlvorstellung, die das Feedback fängt |
|---|---|---|
| ladung/elektrische-ladung | Ballon am Pulli reiben, Ladungen wandern, Anziehung vorhersagen | „Reiben erzeugt Ladung“ (sie wird verschoben); „Neutrales wird nicht angezogen“; Gleichnamiges zieht an |
| ladung/kern-huelle-modell | Atom aus Kern (+) und Hülle (−) zählen; Körper ist neutral bei gleich vielen | „Der Kern gibt beim Reiben Ladung ab“; Protonen wandern |
| ladung/elektrostatische-phaenomene | Reibungsreihe, Berührung, Blitz als Ausgleich | „Positive Ladung wandert“; Funke = Wärme statt Ladungsausgleich |
| strom-im-draht/strom-als-ladungstransport | Elektronen-Lupe: Elektronen wandern, Atomrümpfe bleiben; Richtungen | Strom „verbraucht“ Elektronen; Elektronen sind so schnell wie das Licht; technische Richtung = Wanderrichtung |
| widerstand/widerstand-einflussgroessen | Lupe plus Messreihe: Länge, Dicke, Material einzeln ändern | Dicker Draht = mehr Widerstand; Länge und Dicke gemeinsam geändert |
| widerstand/ohmsches-gesetz | Messreihe: Punkte aufnehmen, Kennlinie, R aus einem Punkt; Lampe gekrümmt | „Ohmsches Gesetz gilt immer“; R = U · I; Lampe hat konstantes R |
| widerstand/gesamtwiderstand | Reihe = längerer Draht, parallel = dickerer Draht in der Lupe; rechnen | Parallel ergibt mehr Widerstand; Reihe wie Parallel addieren |
| haushalt/elektrische-leistung | Typenschild, P = U · I mit 230 V (Effektivwert) | P = U / I; Leistung = Strom allein |
| haushalt/elektrische-energie | E = P · t in kWh und Kosten | kW und kWh verwechselt; Minuten als Stunden |
| haushalt/hausinstallation-sicherungen | Haus: Geräte einschalten, bis 16 A erreicht sind | Sicherung schützt den Menschen; zwei kleine Geräte lösen nie aus |

Voraussetzungen außerhalb der App, die Wiederholungsseiten oder Links decken: stromstaerke und spannung (Kapitel 2), widerstand, stromstaerke-messen, spannung-messen (Kapitel 3), reihenschaltung-groessen und parallelschaltung-groessen vor gesamtwiderstand, leistung (Kapitel 4).

Umfang: In: 10 Bausteine geübt. Wiederholung kurz, ohne neue Inhalte: stromstaerke, spannung, gleich-wechselstrom, widerstand, stromstaerke-messen, spannung-messen, ohmsches-gesetz-rechnen, reihenschaltung-groessen, parallelschaltung-groessen, leistung. Aus: Magnetwirkung, Elektromagnet und Generator (#353), Atomaufbau mit Protonen und Neutronen (#373), Energie allgemein (#364). Datenbereich: Spannungen 1,5 V bis 230 V, Widerstände 10 Ω bis 1 kΩ, Geräte 40 W bis 2300 W. Sprache: Deutsch.

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live,
      and that you do the technical part (GitHub) at the end.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and do what it says: the map's competencies under "Notes", or its
      assignment. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says. Write it and its reason under "Key decisions".
- [x] Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Der Owner hat im Auftrag den Zuschnitt, die Komponenten und die Prüfliste vorgegeben und verlangt selbständiges Arbeiten ohne Rückfrage.

### Answers

<!-- The interview: per topic the creator's answer, in their words. Keep the topics. -->

- Goal: „Baue Teil B des Explainers aus Issue lernapps/apps#345 („Stromkreise“, Epic #376) für Klasse 9-10 als neue App im Repo `lernapps/physik-elektrizitaet-9-10` und trage sie im Katalog ein.“
- Learners: „Klasse 9-10“; Teil A (5-8, Wasserbild) kennen sie aus lernapps/elektrizitaet.
- Model and focus: Vorbild lernapps/physik-bewegung-kraft; Komponenten sind das Wichtigste: Elektronen-Lupe, Ballon und Pulli, Messreihe, Haus mit Sicherung.
- Hurdles: „technische Stromrichtung + nach −, Elektronen − nach +, beides mit einem Satz verbunden; „Elektronen stoßen an Atomrümpfe“ ist ein Bild mit Grenze; das ohmsche Gesetz gilt für Metall bei gleicher Temperatur (Lampe: gekrümmte Kennlinie); eine Sicherung schützt die Leitung vor Überhitzung, nicht den Menschen.“
- Content: aus Issue #345 und der Karte, vom Assistenten geschrieben; kein eigenes Material.
- Amount: alle Bausteine von #345, die die Karte unter 9-10 führt; Wiederholung für das, was elektrizitaet schon lehrt.
- Languages: „Sprache: nur Deutsch.“
- Look and feel: fixed by the archetype (Explainer-Vorgaben: keine eigenen Farben, kein Punktestand, kein Zeitdruck).
- Terms: Elektronen, Atomrümpfe, technische Stromrichtung, Effektivwert, Sicherung.
- Finding the app: Strom, Elektronen, Ohmsches Gesetz, Leistung, Sicherung, Klasse 9 und 10.

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Du arbeitest selbständig. (Auftrag des Owners)

### Content method

<!-- One line each: the patterns and where; the figures and how they are made; the data files; each component, what it
checks and what it cannot; how a later agent adds a chapter. It becomes the content guide in Code. -->
<!-- An explainer: per figure, model and component its learning action in two to four sentences
(`explainer-representation-explained`); per page its prerequisites the app does not practise, and which get a recap
page, which a link. -->

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Strom.ts (Kern, Zufall, Echtzeit), Ladungsbuehne, LadungAufgabe mit Test und naivem Löser, Seite ladung/elektrische-ladung
<!-- tasks: pattern (1 added): the one page or screen that is the pattern for the others -->
- [x] Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [x] Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [x] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
      Creator: Du arbeitest selbständig. (Auftrag des Owners)
- [x] Kapitel Ladung fertig: kern-huelle-modell und elektrostatische-phaenomene mit generated-Blöcken und naiven Lösern
- [x] Elektronenlupe, LupeAufgabe mit Test; Kapitel Strom im Draht: Wiederholung und strom-als-ladungstransport
- [x] Messreihe, MessreiheAufgabe mit Test; Kapitel Widerstand und Schaltungen: drei Wiederholungsseiten, widerstand-einflussgroessen, ohmsches-gesetz, gesamtwiderstand
- [x] Haus, HausAufgabe mit Test; Kapitel Leistung, Energie, Sicherungen: Wiederholung, elektrische-leistung, elektrische-energie, hausinstallation-sicherungen
- [x] Rückblicke, Intro, Quellen, Tutorregeln, Tests bei 360 px mit 5 Seeds, Echtzeit-Test, Größe der Komponenten
<!-- tasks: pages (5 added): the other pages or screens, after the pattern -->
- [x] Update the content guide so that it describes the app as built (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [x] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds; write under "Notes" what.
- [x] Do the subject check of skill `lernapps-learner-check` on all pages. Fix what it finds; write under "Notes" what.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [x] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [ ] Load skill `lernapps-github`. Set up the repository and Pages as it says.
- [ ] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [ ] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
- [ ] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says, and confirm at the address it names that
      the app shows.
- [ ] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [ ] Fill the retrospective.
- [ ] Commit this plan on `main` and push it: the listing check and the review read it there.
- [ ] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

<!-- Last phase completed, checkpoints passed. E.g. "commit; confirmed, published". -->

### Creator turns after the plan

<!-- Number of creator messages after the confirmation, topic of each. Target: at most 3. -->

### Where I had to guess

<!-- Each gap in plan, skills, messages or answers, and your choice. "None" if none. -->
