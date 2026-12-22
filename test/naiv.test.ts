// Naiver Löser je generated-Block: rechnet nach Alltagsregeln, ohne die Seite zu kennen. Auf den meisten Aufgaben
// muss er falsch liegen, sonst ist der Bereich der Werte zu leicht (Regel exercise-needs-the-page).
// Jeder generated-Block der App braucht hier einen Eintrag; ein Block ohne Eintrag lässt den Test fehlschlagen.
import { parse } from "yaml";
import { expect, test } from "vite-plus/test";
import { generate } from "../node_modules/@lernapps/app-templates/runtime/explainer/generated/values.ts";
import { Fraction } from "../node_modules/@lernapps/app-templates/runtime/explainer/fraction.ts";

import type { Loeser, Naiv, Wert } from "./naiv/typ.ts";

// Der naive Löser je Block steht in `test/naiv/<kapitel>.ts` (Standardexport: Block-ID → Löser; Dateien mit `_` am
// Anfang zählen nicht). Die Alltagsregel, die er anwendet, steht als Kommentar daneben.
// @ts-expect-error -- vp check kennt import.meta.glob nicht; Vite ersetzt den Aufruf beim Testlauf
const dateien = import.meta.glob(["./naiv/*.ts", "!./naiv/_*.ts", "!./naiv/typ.ts"], {
  eager: true,
  import: "default",
}) as Record<string, Record<string, Loeser>>;
const NAIV: Record<string, Loeser> = Object.assign({}, ...Object.values(dateien));

const SCHWELLE = 0.7;
// Keine feste Antwort und nicht „die größte Zahl der Aufgabe“ trifft bei mehr als 30 % der Seeds.
const HOECHSTENS = 0.3;
const SEEDS = Array.from({ length: 67 }, (_, i) => i + 1);

// @ts-expect-error -- vp check kennt import.meta.glob nicht; Vite ersetzt den Aufruf beim Testlauf
const yamlDateien = import.meta.glob("../src/**/*.yaml", { query: "?raw", import: "default", eager: true }) as Record<
  string,
  string
>;

function einfach(w: unknown): Wert {
  if (w instanceof Fraction) return w.toNumber();
  if (Array.isArray(w)) return w.map(einfach);
  if (w !== null && typeof w === "object")
    return Object.fromEntries(Object.entries(w).map(([k, x]) => [k, einfach(x)]));
  return w as Wert;
}
function bloecke(knoten: unknown, into: Record<string, unknown>[] = []): Record<string, unknown>[] {
  if (Array.isArray(knoten)) knoten.forEach((k) => bloecke(k, into));
  else if (knoten !== null && typeof knoten === "object") {
    const o = knoten as Record<string, unknown>;
    if (o.type === "generated") into.push(o);
    Object.values(o).forEach((k) => bloecke(k, into));
  }
  return into;
}

const daten: Record<string, Record<string, unknown>[]> = {};
const seiten: unknown[] = [];
for (const [pfad, text] of Object.entries(yamlDateien)) {
  if (pfad.includes("/src/data/")) daten[pfad.replace(/^.*\//, "").replace(".yaml", "")] = parse(text);
  else seiten.push(parse(text));
}
const alle = bloecke(seiten);

test("jeder generated-Block hat einen naiven Löser", () => {
  expect(alle.map((b) => b.id as string).filter((id) => !(id in NAIV))).toEqual([]);
});

/** Die Zahlen, die die Aufgabe zeigt: die Platzhalter `{{x}}` und `{{e.feld}}` ihres Textes. */
function zahlen(text: string, w: Record<string, Wert>): number[] {
  return [...text.matchAll(/\{\{\s*([\w.]+)\s*\}\}/g)]
    .map((m) => m[1].split(".").reduce<Wert | undefined>((o, k) => (o as Record<string, Wert> | undefined)?.[k], w))
    .filter((x): x is number => typeof x === "number");
}
const gleich = (a: Wert, b: Wert): boolean => JSON.stringify(a) === JSON.stringify(b);

for (const block of alle) {
  const eintrag = NAIV[block.id as string];
  if (eintrag === undefined) continue;
  const aufgaben = SEEDS.map((seed) => {
    const task = generate(
      block as unknown as Parameters<typeof generate>[0],
      seed,
      daten as unknown as Parameters<typeof generate>[2],
    );
    return { richtig: einfach(task.answer), werte: einfach(task.values) as Record<string, Wert> };
  });
  const loeser: Naiv[] = Array.isArray(eintrag) ? eintrag : [eintrag];
  loeser.forEach((naiv, nr) => {
    test(`naiver Löser ${nr + 1} liegt bei ${String(block.id)} meistens falsch`, () => {
      const falsch = aufgaben.filter((a) => !gleich(naiv(a.werte), a.richtig)).length;
      expect(falsch / SEEDS.length).toBeGreaterThanOrEqual(SCHWELLE);
    });
  });
  test(`keine feste Antwort und nicht die größte Zahl trifft bei ${String(block.id)}`, () => {
    const haeufig = new Map<string, number>();
    for (const a of aufgaben) haeufig.set(JSON.stringify(a.richtig), (haeufig.get(JSON.stringify(a.richtig)) ?? 0) + 1);
    expect(Math.max(...haeufig.values()) / SEEDS.length).toBeLessThanOrEqual(HOECHSTENS);
    const groesste = aufgaben.filter((a) => {
      const z = zahlen(String((block.task as { text: string }).text), a.werte);
      return z.length > 0 && gleich(Math.max(...z), a.richtig);
    }).length;
    expect(groesste / SEEDS.length).toBeLessThanOrEqual(HOECHSTENS);
  });
}
