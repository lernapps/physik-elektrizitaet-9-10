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

test("influenz: negativer Ballon: Elektronen auf die abgewandte Seite; positiver: auf die zugewandte; die Optionen sind gemischt", () => {
  const plaetze = new Set<number>();
  for (let seed = 1; seed <= 67; seed++) {
    const t = generate(seed, props("influenz"));
    plaetze.add(t.richtig);
    expect(t.optionen).toHaveLength(4);
    const richtigText = t.optionen[t.richtig] as string;
    expect(richtigText).toContain(Number(t.daten["q"]) < 0 ? "abgewandt" : "zugewandt");
    // alle Optionen ähnlich lang: die richtige ist nie die längste um mehr als 8 Zeichen
    const laengen = t.optionen.map((o) => o.length);
    expect(richtigText.length - Math.max(...laengen.filter((_, i) => i !== t.richtig))).toBeLessThanOrEqual(8);
    expect(naiv(t)).toBe(Number(t.daten["gleich"]));
  }
  expect(plaetze.size).toBe(4);
});

test("die Zeichnung zeigt die Zahlen, der Text der Frage nicht; angaben steht für den Tutor", () => {
  for (const art of ARTEN) {
    const t = generate(1, props(art));
    expect(angaben(t)).toContain("Atomrümpfe");
    expect(solution(t)).toBe(t.richtig);
  }
  expect(about.mistakes.length).toBe(6);
});
