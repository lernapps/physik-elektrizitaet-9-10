// Optionen sind ähnlich lang: die richtige Option verrät sich nicht durch ihre Länge (Regel exercise-needs-the-page).
import { parse } from "yaml";
import { expect, test } from "vite-plus/test";

// @ts-expect-error -- vp check kennt import.meta.glob nicht; Vite ersetzt den Aufruf beim Testlauf
const dateien = import.meta.glob("../src/**/*.yaml", { query: "?raw", import: "default", eager: true }) as Record<
  string,
  string
>;

interface Option {
  text: string;
  correct: boolean;
}
function fragen(knoten: unknown, into: { id: string; options: Option[] }[] = []): { id: string; options: Option[] }[] {
  if (Array.isArray(knoten)) knoten.forEach((k) => fragen(k, into));
  else if (knoten !== null && typeof knoten === "object") {
    const o = knoten as Record<string, unknown>;
    if ((o.type === "single-choice" || o.type === "multiple-choice") && Array.isArray(o.options))
      into.push({ id: String(o.id), options: o.options as Option[] });
    Object.values(o).forEach((k) => fragen(k, into));
  }
  return into;
}

const alle = Object.entries(dateien).flatMap(([pfad, text]) =>
  pfad.includes("/src/data/") ? [] : fragen(parse(text)).map((f) => ({ ...f, pfad })),
);

test("es gibt Fragen mit Optionen", () => {
  expect(alle.length).toBeGreaterThan(10);
});

for (const f of alle) {
  test(`${f.id}: die richtige Option ist nicht die längste, und alle sind ähnlich lang`, () => {
    const richtig = f.options.filter((o) => o.correct).map((o) => o.text.length);
    const falsch = f.options.filter((o) => !o.correct).map((o) => o.text.length);
    expect(Math.max(...richtig) - Math.max(...falsch)).toBeLessThanOrEqual(5);
    expect(Math.max(...richtig, ...falsch) - Math.min(...richtig, ...falsch)).toBeLessThanOrEqual(45);
  });
}
