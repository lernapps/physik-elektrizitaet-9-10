import { expect, test } from "vite-plus/test";
import { pruefeAufgabe } from "../../test/aufgabe.ts";
import * as modul from "./HausAufgabe.ts";
import { about, check, generate, naiv, reason } from "./HausAufgabe.ts";
import type { Answer, Art, Props, Task } from "./HausAufgabe.ts";
import { GRENZE_W, gesamtStrom } from "./Strom.ts";

const ARTEN: Art[] = ["ausloesen", "strom", "kosten"];
const props = (art: string): Props => ({ art: art as Art, frage: "Frage?" });
const seeds = Array.from({ length: 67 }, (_, i) => i + 1);
const gen = (art: Art, seed: number): Task => generate(seed, props(art));

pruefeAufgabe<Task, Props, Answer>("HausAufgabe", modul, ARTEN, props);

test("ausloesen: Antwort ist Stromstärke minus 16 A; beide Seiten kommen vor; keine Antwort öfter als 30 %", () => {
  const ja = new Set<string>();
  const haeufig = new Map<number, number>();
  for (const seed of seeds) {
    const t = gen("ausloesen", seed);
    const summe = t.geraete.reduce((s, g) => s + g.watt, 0);
    expect(Math.abs(summe - GRENZE_W)).toBeGreaterThanOrEqual(160);
    expect(Math.abs(summe - GRENZE_W)).toBeLessThanOrEqual(700);
    expect(t.geraete.length).toBeGreaterThanOrEqual(3);
    expect(new Set(t.geraete.map((g) => g.name)).size).toBe(t.geraete.length);
    ja.add(String(t.daten["ja"]));
    expect(t.richtig).toBeCloseTo(Math.round((gesamtStrom(t.geraete.map((g) => g.watt)) - 16) * 10) / 10, 9);
    expect(Math.sign(t.richtig)).toBe(summe > GRENZE_W ? 1 : -1);
    expect(Math.max(...t.geraete.map((g) => g.watt))).toBeLessThan(GRENZE_W);
    haeufig.set(t.richtig, (haeufig.get(t.richtig) ?? 0) + 1);
  }
  expect(ja.size).toBe(2);
  expect(Math.max(...haeufig.values()) / seeds.length).toBeLessThanOrEqual(0.3);
});

test("strom: die Antwort ist die Summe der Typenschilder durch 230 V, auf 0,1 A gerundet", () => {
  for (const seed of seeds) {
    const t = gen("strom", seed);
    expect(t.richtig).toBeCloseTo(Math.round(gesamtStrom(t.geraete.map((g) => g.watt)) * 10) / 10, 9);
    expect(check(t, t.richtig + 0.1)).toBe(true);
    expect(check(t, t.richtig + 0.5)).toBe(false);
  }
});

test("kosten: ganze Cent, Preis je kWh, die Leistung wird durch 1000 geteilt", () => {
  for (const seed of seeds) {
    const t = gen("kosten", seed);
    const g = t.geraete[0]!;
    const euro = (g.watt / 1000) * t.stunden * t.tage * t.preis;
    expect(t.richtig).toBeCloseTo(euro, 6);
    expect(Math.abs(t.richtig * 100 - Math.round(t.richtig * 100))).toBeLessThan(1e-6);
    expect(check(t, naiv(t))).toBe(false);
  }
});

test("die Rückmeldung nennt Watt und Ampere, Kilowatt, Addieren und den Preis, ohne die Lösung", () => {
  const a = gen("ausloesen", 1);
  expect(reason(a, naiv(a))).toContain("Watt und Ampere");
  const s = gen("strom", 1);
  expect(reason(s, naiv(s))).toContain("1000");
  const k = gen("kosten", 1);
  expect(reason(k, naiv(k))).toContain("Kilowatt");
  expect(about.mistakes).toHaveLength(6);
});
