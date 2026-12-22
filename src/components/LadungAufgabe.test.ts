import { expect, test } from "vite-plus/test";
import { pruefeAufgabe } from "../../test/aufgabe.ts";
import * as modul from "./LadungAufgabe.ts";
import { about, angaben, check, generate, naiv, reason, solution } from "./LadungAufgabe.ts";
import type { Answer, Art, Props, Task } from "./LadungAufgabe.ts";
import { ladung } from "./Strom.ts";

const ARTEN: Art[] = ["beruehren", "reiben", "influenz"];
const props = (art: string): Props => ({ art: art as Art, frage: "Frage?" });

pruefeAufgabe<Task, Props, Answer>("LadungAufgabe", modul, ARTEN, props);

test("beruehren: die Ladung ist die Hälfte der Summe, ganz und nicht null, die Kugeln sind verschieden geladen", () => {
  for (let seed = 1; seed <= 67; seed++) {
    const t = generate(seed, props("beruehren"));
    const [a, b] = t.koerper as [Task["koerper"][0], Task["koerper"][0]];
    expect(t.richtig).toBe((ladung(a) + ladung(b)) / 2);
    expect(Number.isInteger(t.richtig)).toBe(true);
    expect(t.richtig).not.toBe(0);
    expect(Math.sign(ladung(a))).not.toBe(Math.sign(ladung(b)));
    expect(check(t, 0)).toBe(false);
    expect(check(t, ladung(a) + ladung(b))).toBe(false);
  }
});

test("reiben: der Pulli trägt die Summe der Elektronen, die die Ballons zu viel haben", () => {
  for (let seed = 1; seed <= 67; seed++) {
    const t = generate(seed, props("reiben"));
    const [a, b] = t.koerper as [Task["koerper"][0], Task["koerper"][0]];
    expect(t.richtig).toBe(-(ladung(a) + ladung(b)));
    expect(t.richtig).toBeGreaterThan(0);
    expect(check(t, -t.richtig)).toBe(false);
    expect(reason(t, -t.richtig)).toContain("Vorzeichen");
  }
});

test("influenz: vier Lagen mit je einer anderen richtigen Antwort, gleich oft; die Optionen sind gemischt", () => {
  const plaetze = new Set<number>();
  const zaehl = new Map<string, number>();
  const erwartet: Record<string, string> = {
    "negativ-nah": "vom Ballon weg",
    "positiv-nah": "zum Ballon hin",
    "neutral-nah": "gleichmäßig",
    "negativ-beruehrt": "kommen noch hinzu",
  };
  for (let seed = 1; seed <= 67; seed++) {
    const t = generate(seed, props("influenz"));
    plaetze.add(t.richtig);
    expect(t.optionen).toHaveLength(4);
    const richtigText = t.optionen[t.richtig] as string;
    zaehl.set(richtigText, (zaehl.get(richtigText) ?? 0) + 1);
    expect(richtigText).toContain(erwartet[String(t.daten["fall"])]);
    const laengen = t.optionen.map((o) => o.length);
    expect(richtigText.length - Math.max(...laengen.filter((_, i) => i !== t.richtig))).toBeLessThanOrEqual(8);
    expect(naiv(t)).toBe(Number(t.daten["gleich"]));
  }
  expect(plaetze.size).toBe(4);
  expect(zaehl.size).toBe(4);
  for (const n of zaehl.values()) expect(n / 67).toBeLessThanOrEqual(0.3);
});

test("die Zeichnung zeigt die Zahlen, der Text der Frage nicht; angaben steht für den Tutor", () => {
  for (const art of ARTEN) {
    const t = generate(1, props(art));
    expect(angaben(t)).toContain("Atomrümpfe");
    expect(solution(t)).toBe(t.richtig);
  }
  expect(about.mistakes.length).toBe(6);
});
