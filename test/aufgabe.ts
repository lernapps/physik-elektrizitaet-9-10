// Gemeinsame Tests der Aufgabenkomponenten: dieselben Anforderungen an jede `art` jeder Komponente. Wird nur von den
// `src/components/*.test.ts` importiert, nie von einer Komponente.
import { expect, test } from "vite-plus/test";

export const SEEDS = Array.from({ length: 67 }, (_, i) => i + 1);

/** Was eine Aufgabenkomponente in ihrem Logikmodul bereitstellt. */
export interface Modul<T, P, A> {
  generate: (seed: number, props: P) => T;
  check: (task: T, answer: A | undefined) => boolean;
  solution: (task: T) => A;
  wrong: (task: T) => A;
  naiv: (task: T) => A;
  reason: (task: T, answer: A, props?: P, lang?: string) => string | undefined;
  mistakes: (task: T, props?: P) => (A | undefined)[];
  describe: (task: T, props: P, lang: string) => { task: string; solution: string };
  template: (props: P, lang: string) => string;
  params: (task: T, props: P, lang: string) => Record<string, string | number>;
  show: (answer: A, task?: T, props?: P, lang?: string) => string;
  about: { mistakes: string[] };
}

/** Prüft jede Art: feste Aufgabe je Seed, Lösung besteht, falsche Antwort fällt durch, naiver Löser liegt meist falsch. */
export function pruefeAufgabe<T extends { richtig: A }, P, A>(
  name: string,
  m: Modul<T, P, A>,
  arten: readonly string[],
  props: (art: string) => P,
  schwelle = 0.7,
): void {
  for (const art of arten) {
    const gen = (seed: number): T => m.generate(seed, props(art));
    test(`${name} ${art}: Lösung besteht, falsche Antwort fällt durch, jede Aufgabe steht fest`, () => {
      for (const seed of SEEDS) {
        const task = gen(seed);
        expect(gen(seed)).toEqual(task);
        expect(m.check(task, m.solution(task))).toBe(true);
        expect(m.check(task, m.wrong(task))).toBe(false);
        expect(m.check(task, undefined)).toBe(false);
      }
    });

    test(`${name} ${art}: der naive Löser liegt auf den meisten Aufgaben falsch`, () => {
      const falsch = SEEDS.filter((seed) => !m.check(gen(seed), m.naiv(gen(seed)))).length;
      expect(falsch / SEEDS.length).toBeGreaterThanOrEqual(schwelle);
    });

    test(`${name} ${art}: Rückmeldung nennt die Lösung nicht, Tutor-Tabelle passt zur Prüfung`, () => {
      for (const seed of SEEDS) {
        const task = gen(seed);
        expect(m.reason(task, m.solution(task), props(art))).toBeUndefined();
        const lsg = m.solution(task);
        for (const antwort of [m.wrong(task), m.naiv(task)]) {
          if (m.check(task, antwort)) continue;
          const grund = m.reason(task, antwort, props(art));
          expect(grund).toBeTruthy();
          // die Lösung steht nicht im Text, weder mit Komma noch mit Punkt (Zahlen ab zwei Stellen)
          if (typeof lsg === "number" && Math.abs(lsg) >= 10) {
            // als eigene Zahl: „1000“ enthält nicht die Lösung „10“
            for (const form of [String(lsg).replace(".", ","), String(lsg)])
              expect(grund).not.toMatch(new RegExp(`(?<![\\d,.])${form.replace(/[.]/g, "\\.")}(?![\\d])`));
          }
        }
        for (const platz of m.template(props(art), "de").match(/\{(\w+)\}/g) ?? [])
          expect(m.params(task, props(art), "de")).toHaveProperty(platz.slice(1, -1));
        const f = m.mistakes(task, props(art));
        expect(f).toHaveLength(m.about.mistakes.length);
        expect(f.some((a) => a !== undefined)).toBe(true);
        for (const answer of f) if (answer !== undefined) expect(m.check(task, answer)).toBe(false);
        const d = m.describe(task, props(art), "de");
        expect(d.task.length).toBeGreaterThan(20);
        expect(m.show(m.solution(task), task, props(art), "de").length).toBeGreaterThan(0);
      }
    });
  }
}
