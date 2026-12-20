import { createSSRApp } from "vue";
import { renderToString } from "vue/server-renderer";
import { expect, test } from "vite-plus/test";
import { drahtWiderstand } from "./Strom.ts";

// vp check kennt keine .vue-Dateien: die Komponente wird über einen berechneten Pfad geladen
const datei = "./Elektronenlupe" + ".vue";
const render = async (props: Record<string, unknown>) => {
  const { default: Lupe } = await import(/* @vite-ignore */ datei);
  return renderToString(createSSRApp(Lupe, props));
};

test("die Lupe rendert Atomrümpfe, Elektronen, Pole und beide Richtungen", async () => {
  const html = await render({ name: "Draht", dicke: 0.2, zeigen: ["pfeile"] });
  expect(html).toContain("<svg");
  expect(html).toContain("Pluspol");
  expect(html).toContain("Minuspol");
  expect(html).toContain("Elektronen: von − nach +");
  expect(html).toContain("technische Stromrichtung: von + nach −");
  // 3 Zeilen mit je 8 Atomrümpfen und 8 Elektronen
  expect((html.match(/class="rumpf"/g) ?? []).length).toBe(24);
  expect((html.match(/class="elektron"/g) ?? []).length).toBe(24);
});

test("bei Pluspol links zeigt der Pfeil der Elektronen nach links", async () => {
  const html = await render({ name: "Draht", pluspol: "links", zeigen: ["pfeile"] });
  expect(html).toContain("← Elektronen");
  expect(html).toContain("→ technische Stromrichtung");
});

test("Wechselstrom: die Elektronen pendeln, der Pfeil ist doppelt", async () => {
  const html = await render({ name: "Draht", modus: "wechsel", zeigen: ["pfeile"] });
  expect(html).toContain("↔ Elektronen: hin und her");
});

test("zwei Drähte im selben Stromkreis haben verschieden viele Zeilen", async () => {
  const html = await render({ name: "Zwei Drähte", dicke: 0.1, dicke2: 0.4, ruhend: true, ohneKnopf: true });
  // 2 Zeilen + 5 Zeilen, je 8 Atomrümpfe
  expect((html.match(/class="rumpf"/g) ?? []).length).toBe(56);
  expect(html).toContain("Draht 2");
});

test("die Werte nennen Widerstand und Stromstärke aus derselben Rechnung wie die Aufgaben", async () => {
  const r = drahtWiderstand("konstantan", 2, 0.2);
  expect(r).toBeCloseTo(5, 9);
  const html = await render({ name: "Draht", spannung: 3, laenge: 2, dicke: 0.2, zeigen: ["werte"] });
  expect(html).toContain("R = 5 Ω");
  expect(html).toContain("I = 0,6 A");
});
