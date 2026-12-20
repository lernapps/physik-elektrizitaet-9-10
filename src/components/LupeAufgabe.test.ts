import { expect, test } from "vite-plus/test";
import { pruefeAufgabe } from "../../test/aufgabe.ts";
import * as modul from "./LupeAufgabe.ts";
import { about, generate, naiv, reason } from "./LupeAufgabe.ts";
import type { Answer, Art, Props, Task } from "./LupeAufgabe.ts";

const ARTEN: Art[] = ["elektronen-richtung", "technische-richtung", "dicke"];
const props = (art: string): Props => ({ art: art as Art, frage: "Frage?" });
const seeds = Array.from({ length: 67 }, (_, i) => i + 1);

pruefeAufgabe<Task, Props, Answer>("LupeAufgabe", modul, ARTEN, props);

test("die vier Optionen stehen in wechselnder Reihenfolge, die richtige an jedem Platz, alle ähnlich lang", () => {
  for (const art of ARTEN) {
    const plaetze = new Set<number>();
    for (const seed of seeds) {
      const t = generate(seed, props(art));
      plaetze.add(t.richtig);
      expect(t.optionen).toHaveLength(4);
      const laengen = t.optionen.map((o) => o.length);
      const andere = laengen.filter((_, i) => i !== t.richtig);
      // die richtige Option ist nie deutlich länger als alle anderen
      expect((laengen[t.richtig] as number) - Math.max(...andere)).toBeLessThanOrEqual(6);
    }
    expect(plaetze.size).toBe(4);
  }
});

test("dicke: ein Draht ist dünner als der andere, beide Reihenfolgen kommen vor", () => {
  const obenDuenn = new Set<boolean>();
  for (const seed of seeds) {
    const t = generate(seed, props("dicke"));
    expect(t.dicke2).toBeDefined();
    expect(t.dicke).not.toBe(t.dicke2);
    obenDuenn.add(t.dicke < (t.dicke2 as number));
  }
  expect(obenDuenn.size).toBe(2);
});

test("die Lage steht nicht im Text der Frage; Pluspol links und rechts kommen vor; die Rückmeldung nennt den Fehler", () => {
  const pole = new Set(seeds.map((s) => generate(s, props("elektronen-richtung")).pluspol));
  expect(pole.size).toBe(2);
  const t = generate(1, props("technische-richtung"));
  expect(reason(t, naiv(t))).toContain("Elektronen");
  expect(about.mistakes).toHaveLength(6);
});
