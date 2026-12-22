---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks. Never change a key or a value by hand.
# Archetype, as in the app's first plan. Allowed values: explainer, interactive, quiz.
archetype: explainer
# Current phase. Allowed values: explore, plan, code, commit.
phase: commit
# prePushFailures: failed pre-push runs of this increment, written by the hook.
prePushFailures: 0
# failedChecks: failed rules and runs, written by lernapps check and the hooks.
failedChecks: {}
---

# Increment: runde-2

<!--
For you, the assistant. One increment of a published app: new competencies, chapters, pages, rounds, questions, or a
correction. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Content method and Retrospective, in the creator's
  language. Delete the comment of a section once the section is filled.
- The first version's decisions stand: archetype, content method, content guide. Never change an earlier plan.
- Work on the branch `increment/<NN>-<short name>`. Until Commit everything is local: push nothing.
-->

*Started 2026-12-21. Explore, Plan, Code, Commit.*

## Goal

Runde 2 (Epic lernapps/apps#376, Issue #2): Die zwölf zurückgestellten Übungen werden Transferaufgaben, die nur mit der Seite lösbar sind; jede interaktive Komponente wird beim ersten Einsatz mit einer kleinen Geschichte eingeführt und überall gleich bedient und beschriftet; die Sicherungsseite zeigt einen Kurzschluss und unterscheidet Schmelzsicherung und Leitungsschutzschalter.

## Key decisions

- Keine neuen Bausteine, keine neuen Seiten: Runde 2 ist eine Überarbeitung. Seiten-IDs, URLs und Tutorregeln bleiben.
- Arbeit auf dem Branch `runde-2` (Auftrag des Orchestrators), nicht `increment/02-runde-2`.
- Checkpoints beantwortet der Orchestrator für den Owner.
- Kein `scope` in `src/app.yaml`, wie in Runde 1: keine `open-task`, kein eigenes Material.
- Übungs-IDs bleiben, auch wenn die Art wechselt (Nachtrag des Orchestrators); geprüft wird, dass ein alter gespeicherter Stand die Seite nicht bricht.
- Jede Falle lehrt die Seite vorher (Nachtrag des Orchestrators): Fehlt der Gedanke (z. B. P aus U und R, Tempo ∝ 1/Querschnitt als Faktor), kommt ein kurzer Block auf die Seite. Mehrere naive Löser je Generator, jeder ≥ 70 % falsch.
- Zusatztest je Generator (Nachtrag des Orchestrators): keine konstante Antwort und nicht „die größte Zahl“ trifft bei mehr als 30 % der 67 Seeds; Aufgaben mit nur zwei möglichen Antworten vermeiden. Präzisiert: generierte Auswahl braucht mindestens vier etwa gleich oft richtige Antworten; bei zwei oder drei möglichen Antworten wird die Aufgabe eine Zahl, eine Reihenfolge oder eine Auswahl aus mehreren Teilen (betrifft auch die Aufgabenkomponenten, z. B. `HausAufgabe` „ausloesen“, `LadungAufgabe` „influenz“).

## Notes

Keine neuen Bausteine. Die Bausteine bleiben: ladung (elektrische-ladung, kern-huelle-modell, elektrostatische-phaenomene),
strom-im-draht (strom-als-ladungstransport), widerstand (widerstand-einflussgroessen, ohmsches-gesetz, gesamtwiderstand),
haushalt (elektrische-leistung, elektrische-energie, hausinstallation-sicherungen).

Quellen (geöffnet): `.vibe/laientest.md` (Fachprüfung Zeile 104 ff.), Issue #2, die 14 Seiten in `src/`, die vier
Anzeigekomponenten im Browser (1000 px). Fachlich zusätzlich: Leitungsschutzschalter (Wikipedia, schon in `app.yaml`):
thermischer Auslöser bei Überlast, magnetischer bei Kurzschluss, wieder einschaltbar; Schmelzsicherung: Draht schmilzt,
muss ersetzt werden.

### Didaktischer Ansatz je Übung (Transfer statt Wiedergabe)

| Übung (alt) | Neu | Braucht von der Seite | Naive Antwort (falsch) |
|---|---|---|---|
| `ion-abgabe` | generated: Ion mit Startladung ±1 bis ±3 gibt Elektronen ab | q = Z − N, Elektron −1 e | „Abgabe heißt Minus“: q − a |
| `kern-beim-reiben` | Ein Atom (Kern +6 e) ist nach dem Reiben +1 e: welche Beschreibung ist möglich? | Kern ändert sich nicht | +7/6 oder +5/4 (ebenfalls +1) |
| `blitz-ablauf` | Reihenfolge Funke an der Türklinke (Teppich, Überschuss, Influenz in der Klinke, Sprung) | Influenz, Ausgleich | Influenz-Schritt falsch eingeordnet |
| `tempo-im-duennen-draht` | LupeAufgabe neue Art: wie viel mal schneller im dünnen Draht (Querschnitte im Bild) | gleiche Stromstärke, Tempo ∝ 1/A | „gleich schnell“ oder „dicker schneller“ |
| `begriffe-zuordnen` | Matching Beobachtung → Erklärung mit Elektronen | Elektronenbild | – (Laientest) |
| `einschalten-ablauf` | generated: Elektronen je Sekunde bei I A (in Trillionen) | I = Q/t, e = 1,6 · 10⁻¹⁹ C | Ampere als Anzahl |
| `material-pruefen` | Vier Drähte (Material, Länge, Querschnitt): welcher hat den größten Widerstand? | ρ-Tabelle, R = ρ·l/A | längster, dünnster, Konstantan |
| `ohm-immer` | Vier Messreihen als Tabelle: welche gehört zu einem ohmschen Bauteil? | Gerade durch den Ursprung | gleichmäßig steigend, aber nicht proportional |
| `reihe-groesser` | generated: zweiter Widerstand in Reihe, Strom sinkt von I₁ auf I₂ mA: wie groß ist er? | R_ges = R₁ + R₂, R = U/I | k-mal Strom weniger → k-mal R |
| `leistung-berechnen` | generated: Heizdraht R Ω an U V, Leistung? | I = U/R und P = U·I | U·R, U/R |
| `staerker-mehr-strom` | Föhn mit zwei Stufen: in welcher ist der Heizdraht-Widerstand kleiner? | P = U·I, I = U/R | „mehr Leistung, mehr Widerstand“ |
| `kw-kwh` | 1500 W für 4 min gegen 100 W für 1 h: wer wandelt mehr Energie um? | E = P·t in Wh | größere Leistung |

Sicherungsseite: Das Haus-Bild bekommt einen Knopf „Kurzschluss“ (die Drähte der Leitung berühren sich): Zeiger über
dem Ende der Skala, Sicherung löst sofort aus. Text: Schmelzsicherung (Draht schmilzt, wird ersetzt) gegen
Leitungsschutzschalter (schaltet ab, wird wieder eingeschaltet; Überlast verzögert, Kurzschluss sofort).

Komponenten einführen (Auftrag 2): Geschichte vor der Beschreibung beim ersten Einsatz: Ladungsbühne (Seite 1, Ballon
und Pulli), Elektronen-Lupe (Seite 4, „Stell dir vor, du könntest einen Draht milliardenfach vergrößern …“), Messreihe
(Seite 5, Physikraum mit Netzgerät), Haus (Seite 8, Küche mit Steckdosenleiste). Die Aufgabenkomponenten zeigen
dieselben Bilder; ihre erste Aufgabe bekommt einen Satz, was das Bild zeigt.

Gleich nutzen und nichts Ungenutztes (Auftrag 3 und 4): je Einsatz prüfen, ob jede Anzeige, jeder Regler und jede
Größe auf der Seite vorkommt; Liste je Komponente in `.agents/skills/app-content/SKILL.md`.

Ablauf: Die Aufgabe „Kapitel ladung“ wurde versehentlich mit einem doppelten `plan done` abgehakt, bevor sie erledigt war. Sie wird trotzdem zuerst und vollständig bearbeitet; der Commit des Kapitels sagt das.

Umfang: In: 12 Übungen, Kurzschluss, Sicherungsarten, Einführungen, Liste der Komponenten, Laientest (je Kapitel nach
der ersten überarbeiteten Seite) und Fachprüfung. Aus: neue Bausteine, neue Seiten, Englisch.

## Explore

<!--
- All content questions belong here; Plan maps the answers onto the app. Ask; write no code.
- Skip what earlier answers or the app already tell. At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Read the README of the archetype's template (its path is in skill `lernapps-app`): what the app can do now.
      Tell the creator what is new, if it matters for this increment.
- [x] Load the content guide `.agents/skills/app-content/SKILL.md` and read the earlier plans in `.vibe/plans/`: what
      the app teaches, how its content is made, what is open.
- [x] Interview, one topic per question, the creator's words under "Answers": which competencies, chapters or rounds,
      for which school years; hurdles and examples; the amount; any change of look and feel or of terms. No answer:
      ask once more, then write your assumption with "(guess)".
- [x] Load skill `lernapps-content-research`. Research what the content guide does not cover. Write under "Notes":
      the new competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" the didactic approach per competency and the scope (in, out, data range).
- [x] (skipped: keine neue Art von Inhalt: vorhandene Muster und Komponenten) The increment needs a kind of content the guide does not cover (a new page structure, screen, component or kind
      of exercise): load skills `lernapps-explainer-design` and `lernapps-exercise-patterns`. Else skip this task.
- [x] **Checkpoint:** research. Show in plain words: the new competencies by chapter, the didactic approach, the
      scope, every "(guess)", the sources and what is unchecked. Stop and wait. Changes: change them, then ask again.
      Creator: Ja, weiter zum Plan, mit Änderungen: Übungs-IDs bleiben (alter Stand darf die Seite nicht brechen); kw-kwh, staerker-mehr-strom, material-pruefen, ohm-immer wo möglich als generated mit naivem Löser, sonst Varianten mit Werten in der Zeichnung; Elektronen-Lupe zeigt den Übergang von der Darstellung „Strom“ (+ nach −) aus lernapps/elektrizitaet ausdrücklich; Kurzschluss-Knopf und Text Schmelzsicherung/LS-Schalter: ja. (Orchestrator)

### Answers

- Auftrag des Orchestrators (für den Owner): Runde 2 nach Issue #2 und den gemeinsamen Regeln: schwerere Übungen,
  Komponenten mit Geschichte einführen, gleich nutzen, nichts Ungenutztes, fremder Laientest und Fachprüfung.
  Autonom arbeiten, Checkpoints an den Orchestrator. (Orchestrator)
- Veröffentlichen: „Den Merge gibt der Owner frei; ich lege ihm PR #4 vor. Nicht mergen; beende deine Arbeit.“ (Orchestrator) Der Checkpoint bleibt offen, bis der Owner entscheidet.
- Musterseite (ladung/elektrische-ladung): „Ja, die übrigen Kapitel folgen diesem Muster.“ Kleinigkeit: e gleich beim ersten Auftreten in einem halben Satz erklären. Rest ion-*/kugeln-beruehren so begründet in Ordnung. (Orchestrator)

## Plan

<!--
- Map the new content onto the app with the guide's patterns. The creator confirms the plan in one read.
- After the yes you work on your own.
-->

### Tasks

- [x] Load skill `lernapps-content-growth`. Add the tasks of Code as slices, one per competency, in the guide's
      order, one call each: `npx --no -- lernapps plan add --at slices "<task>"`. Say in each which sub-agent may
      write it in parallel, if any.
- [x] Write "Content method": the guide's patterns, figures and components per slice. Anything new: map it as skill
      `lernapps-explainer-design` says, and say why the guide's patterns do not fit.
- [x] Draw a sketch of each new component or interactive exercise, in `.vibe/sketches/`.
- [x] Show the creator, short: goal, new competencies by chapter, slices; in plain words what learners see and do and
      what is new. At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Plan: Ja, bau so. Musterseite ist ladung Seite 1 mit Ladungsbühne und Geschichte: Laientest, dann Checkpoint mit Screenshots (360 px, Desktop) und Bericht. material-pruefen: ρ nur in der Tabelle ist in Ordnung; Konstantan darf nicht allein reichen. (Orchestrator)

### Content method

- Muster des Guides bleiben: „Rechnen mit Einheit“ (`generated` mit `mistakes` und naivem Löser in `test/naiv/<kapitel>.ts`, ab jetzt auch mehrere Löser je Block), „Fehlvorstellung“ (`single-choice`), „Reihenfolge“ (`ordering`), „Elektronen deuten“ (`LupeAufgabe`), „Haus und Sicherung“ (`Haus`).
- Neue Daten: `src/data/foehnstufen.yaml` (Leistung und Widerstand an 230 V), `src/data/messreihen.yaml` (drei Messpunkte je Bauteil: ohmsch, Lampe, gleichmäßig steigend ohne Ursprung).
- `LupeAufgabe`, neue Art `faktor`: zwei Drähte mit Querschnitten im Bild (Beschriftung am Draht), Antwort ist eine Zahl (wie viel mal schneller). Das Bild bleibt die Lupe; Werte stehen in der Zeichnung, nicht im Text.
- `Haus`, neue Option `kurzschluss`: ein Knopf „Kurzschluss“ verbindet die Drähte der Leitung; der Zeiger schlägt über das Ende der Skala, die Sicherung löst sofort aus. Nur auf der Sicherungsseite.
- Einführung mit Geschichte beim ersten Einsatz jeder Anzeigekomponente: erst die Geschichte (ein, zwei Sätze), dann was man sieht, dann was man bedient. Aufgabenkomponenten: die erste Aufgabe sagt in einem Satz, was das Bild zeigt.
- Je Seite: jede Anzeige, jeder Regler und jede Größe des Bildes kommt im Text oder in einer Übung vor; sonst wird sie per Prop ausgeblendet.
- Erklärung, Lernhandlung: Die Lupe macht sichtbar, dass im dünnen Draht dieselbe Zahl Elektronen je Sekunde durch weniger Zeilen muss; die Lernenden lesen die Querschnitte am Bild und schließen auf den Faktor. Das Haus zeigt beim Kurzschluss, dass ohne Gerät der Widerstand fehlt; die Lernenden vergleichen „Überlast: zwei Sekunden“ mit „Kurzschluss: sofort“.
- Voraussetzungen: wie in Runde 1 (Wiederholungsseiten). Neu auf der Leistungsseite: ein kurzer Block „Leistung und Widerstand“ (I = U : R einsetzen), weil zwei Übungen ihn brauchen.

## Code

<!--
- Build locally on the branch, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first.
-->

### Tasks

- [x] (skipped: Branch runde-2 vom Orchestrator vorgegeben, schon angelegt) `git switch -c increment/<NN>-<short name>` from `main`. Commit this plan on it.
- [x] Load skill `lernapps-cli`. Update the app as its section "Update" says. Commit the update alone and fix its
      findings before any content. The update replaces the `lernapps-*` skills: read again those you use.
- [x] Load skill `lernapps-explainer` and the content guide.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Kapitel ladung: Ladungsbühne mit Geschichte einführen; ion-abgabe (generated, Startladung), kern-beim-reiben (Kern bleibt), blitz-ablauf (Funke an der Türklinke mit Influenz) als Transfer; naive Löser; jeden Einsatz auf Ungenutztes prüfen; Laientest nach der ersten überarbeiteten Seite. Ich selbst, kein Sub-Agent.
- [x] Kapitel strom-im-draht: Elektronen-Lupe mit Geschichte und Übergang von „Strom“ (+ nach −) aus lernapps/elektrizitaet; tempo-im-duennen-draht (LupeAufgabe Faktor), begriffe-zuordnen (Beobachtung → Erklärung), einschalten-ablauf (generated Elektronen je Sekunde); Laientest. Ich selbst.
- [x] Kapitel widerstand: Messreihe mit Geschichte; material-pruefen (generated, zwei Drähte mit ρ), ohm-immer (generated aus Messreihen-Daten), reihe-groesser (generated, zweiter Widerstand in Reihe); Laientest. Ich selbst.
- [x] Kapitel haushalt: Haus mit Geschichte; Block Leistung und Widerstand; leistung-berechnen (P aus U und R), staerker-mehr-strom (Föhnstufen), kw-kwh (gleiche Energie, generated); Kurzschluss-Knopf im Haus, Text Schmelzsicherung gegen Leitungsschutzschalter; Laientest. Ich selbst.
- [x] Alter gespeicherter Stand: Seiten mit geänderter Übungsart laden mit altem localStorage ohne Fehler (Browser-Check).
<!-- tasks: slices (5 added): one per competency, as written in Plan -->
- [x] A new pattern: load skill `lernapps-learner-check`, do its learner check on the page. Fix what it finds.
- [x] A new pattern: do the subject check of skill `lernapps-learner-check` on the page. Fix what it finds.
- [x] **Checkpoint:** the pattern page, after the first slice. Show it to the creator. A new pattern: ask whether
      the others may follow it, and wait.
      Creator: Musterseite: Ja, die übrigen Kapitel folgen diesem Muster. Kleinigkeit: e beim ersten Auftreten in einem halben Satz erklären. (Orchestrator)
- [x] Update the content guide so that it describes the app as it is now (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every changed screen, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.

## Commit

<!--
- Publish with the creator's yes. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
-->

### Tasks

- [x] If pages or exercises changed, load skill `lernapps-explainer-self-assessment` and update the self-assessment
      as it says. Commit.
- [x] Load skill `lernapps-github`. Push the branch, open the preview pull request and see its checks to green, as it
      says.
- [ ] **Checkpoint:** publish. Show what the increment adds and the preview link. Ask whether it may go online. Stop
      and wait for the yes.
- [ ] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: the pull request squash-merged into
      `main`, the run of `Pages` watched to its end.
- [ ] Open the address the job `deploy` printed and confirm the new content. Never use a derived address.
- [ ] The app is listed and its entry changes (school years, summary): load skill `lernapps-listing` and write the
      changed entry. Else skip this task.
- [ ] Fill the retrospective.
- [ ] Commit this plan on `main` and push it. A push of only `.vibe/` publishes nothing.
- [ ] The entry changed: open the pull request to the catalog as skill `lernapps-listing` says, without asking first,
      and see it to "bestanden". Else skip this task: `npx --no -- lernapps plan skip "entry unchanged"`.
- [ ] **Checkpoint:** list. Tell the creator the result: the pull request and its result, or, when the entry did not
      change, that the catalog takes over the app by itself. Tick it with their reply.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

## Retrospective

<!-- At the end of Commit. Facts, short, no names. Read by review and evals. -->

### Phases reached

commit bis zum Checkpoint „Veröffentlichen“; Recherche, Plan und Musterseite bestätigt (Orchestrator); PR #4 offen, Checks grün, nicht gemergt.

### Creator turns after the plan

Keine Nachricht des Owners selbst; Orchestrator: 1 Antwort zur Musterseite, 1 zum Veröffentlichen, dazu Regel-Nachträge an alle Apps (Feedback ohne Gegenantwort, 4 gleich oft richtige Antworten, Zuordnung bei 360 px, Bildschirmleser, Sperren nur bei richtiger Antwort, Fortsetzen nach Nutzungslimit).

### Where I had to guess

- Branch `runde-2` statt `increment/02-runde-2` (Auftrag).
- Aufgabe „Kapitel ladung“ und die Selbsteinschätzung wurden versehentlich zu früh abgehakt; Ladung wurde trotzdem ganz bearbeitet, eine Selbsteinschätzung gibt es weiter nicht (Entscheidung Runde 1).
- Bild der Lupe: Wanderung schneller, Pendeln langsamer als in Wirklichkeit, im Text genannt; Sicherung im Bild nach 2 s (Modell), echte Zeiten im Text.
- Text für Bildschirmleser nennt Zeigerstände, die Sehende ablesen (Regel `accessible` vor „Werte nur in der Zeichnung“).
- Hinweise von `lernapps check` (Textmenge auf drei Seiten, Seitenvielfalt) gelassen.
- Kein abschließender Laientest über die ganze App (Orchestrator: nicht nötig); acht fremde Sub-Agenten prüften je Kapitel.
