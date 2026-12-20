import { expect, test } from "vite-plus/test";
import { pruefeAufgabe } from "../../test/aufgabe.ts";
import * as modul from "./MessreiheAufgabe.ts";
import { about, check, generate, naiv, reason } from "./MessreiheAufgabe.ts";
import type { Answer, Art, Props, Task } from "./MessreiheAufgabe.ts";

const ARTEN: Art[] = ["widerstand", "draht", "kennlinie"];
const props = (art: string): Props => ({ art: art as Art, frage: "Frage?" });
const seeds = Array.from({ length: 67 }, (_, i) => i + 1);
const gen = (art: Art, seed: number): Task => generate(seed, props(art));

pruefeAufgabe<Task, Props, Answer>("MessreiheAufgabe", modul, ARTEN, props);

test("widerstand: die Punkte liegen auf einer Geraden durch den Ursprung, R = U : I mit I in A, die Achse fasst alle Punkte", () => {
  for (const seed of seeds) {
    const t = gen("widerstand", seed);
    const punkte = t.reihen[0]!.punkte;
    expect(punkte).toHaveLength(5);
    for (const p of punkte) {
      expect(p.u / (p.i / 1000)).toBeCloseTo(t.richtig, 1);
      expect(p.i).toBeLessThanOrEqual(t.imax);
    }
    expect(check(t, t.richtig * 1.2)).toBe(false);
    expect(check(t, t.richtig * 1.01)).toBe(true);
    // der Fehler „keine Umrechnung von mA“ trifft nie
    expect(check(t, naiv(t))).toBe(false);
  }
});

test("draht: R wächst mit der Länge und sinkt mit dem Querschnitt, ganze Ohm, auch die Aufgabe ohne Änderung kommt vor", () => {
  const faktoren = new Set<number>();
  for (const seed of seeds) {
    const t = gen("draht", seed);
    const d = t.draehte!;
    expect(t.richtig).toBeCloseTo((d.r1 * (d.l2 / d.l1)) / (d.a2 / d.a1), 9);
    expect(Number.isInteger(t.richtig)).toBe(true);
    faktoren.add(t.richtig / d.r1);
  }
  expect(faktoren.has(1)).toBe(true);
  expect(faktoren.size).toBeGreaterThanOrEqual(5);
});

test("kennlinie: höchstens eine Reihe ist die Lampe, die anderen sind Geraden durch den Ursprung, jede Lage und der Fall ohne Lampe kommen vor", () => {
  const lagen = new Set<number>();
  for (const seed of seeds) {
    const t = gen("kennlinie", seed);
    lagen.add(t.richtig);
    t.reihen.forEach((r, i) => {
      const steigungen = r.punkte.map((p) => p.i / p.u);
      const gerade = Math.max(...steigungen) - Math.min(...steigungen) < 0.5;
      expect(gerade).toBe(i !== (t.richtig === 3 ? -1 : t.richtig));
    });
    expect(t.optionen).toHaveLength(4);
    expect(naiv(t)).toBe(3);
    expect(t.optionen[3]).toBe("Keine der drei Reihen");
  }
  expect(lagen.size).toBe(4);
});

test("die Rückmeldung sagt, was nicht stimmt, ohne den Wert: mA, Kehrwert, Länge, Querschnitt, Form", () => {
  const w = gen("widerstand", 1);
  expect(reason(w, naiv(w))).toContain("Milliampere");
  const d = gen("draht", 1);
  expect(reason(d, 12345)).toContain("Querschnitt");
  const k = gen("kennlinie", 1);
  expect(reason(k, 3)).toContain("Lampe");
  expect(about.mistakes).toHaveLength(6);
});
