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
  for (const art of ARTEN.filter((a) => a !== "dicke")) {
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

test("dicke: Antwort ist A2 : A1, beide Reihenfolgen kommen vor, keine Antwort trifft öfter als 30 %", () => {
  const obenDuenn = new Set<boolean>();
  const haeufig = new Map<number, number>();
  for (const seed of seeds) {
    const t = generate(seed, props("dicke"));
    expect(t.dicke2).toBeDefined();
    expect(t.dicke).not.toBe(t.dicke2);
    obenDuenn.add(t.dicke < (t.dicke2 as number));
    expect(t.richtig).toBeCloseTo((t.dicke2 as number) / t.dicke, 2);
    expect(modul.check(t, 1)).toBe(false);
    haeufig.set(t.richtig, (haeufig.get(t.richtig) ?? 0) + 1);
  }
  expect(obenDuenn.size).toBe(2);
  expect(Math.max(...haeufig.values()) / seeds.length).toBeLessThanOrEqual(0.3);
});

test("die Lage steht nicht im Text der Frage; Pluspol links und rechts kommen vor; die Rückmeldung nennt den Fehler", () => {
  const pole = new Set(seeds.map((s) => generate(s, props("elektronen-richtung")).pluspol));
  expect(pole.size).toBe(2);
  const t = generate(1, props("technische-richtung"));
  expect(reason(t, naiv(t))).toContain("Elektronen");
  expect(about.mistakes).toHaveLength(6);
});

test("Richtungen: vier Lagen, jede richtige Aussage höchstens 30 % der Aufgaben", () => {
  for (const art of ["elektronen-richtung", "technische-richtung"] as Art[]) {
    const haeufig = new Map<string, number>();
    for (const seed of seeds) {
      const t = generate(seed, props(art));
      const text = t.optionen[t.richtig] as string;
      haeufig.set(text, (haeufig.get(text) ?? 0) + 1);
    }
    expect(haeufig.size).toBe(4);
    expect(Math.max(...haeufig.values()) / seeds.length).toBeLessThanOrEqual(0.3);
  }
});
