import { createSSRApp } from "vue";
import { renderToString } from "vue/server-renderer";
import { expect, test } from "vite-plus/test";
import { drahtWiderstand, lampeStrom, messStrom, skalenEnde, zeigerWinkel } from "./Strom.ts";

// vp check kennt keine .vue-Dateien: die Komponente wird über einen berechneten Pfad geladen
const datei = "./Messreihe" + ".vue";
const render = async (props: Record<string, unknown>) => {
  const { default: Messreihe } = await import(/* @vite-ignore */ datei);
  return renderToString(createSSRApp(Messreihe, props));
};

test("Draht: die Stromstärke folgt U / R, die Lampe krumm", () => {
  const r = drahtWiderstand("konstantan", 2, 0.1);
  expect(messStrom("draht", 6, "konstantan", 2, 0.1)).toBeCloseTo(6 / r, 12);
  expect(messStrom("draht", 12, "konstantan", 2, 0.1)).toBeCloseTo(2 * messStrom("draht", 6, "konstantan", 2, 0.1), 12);
  expect(messStrom("lampe", 6, "konstantan", 1, 1)).toBeCloseTo(lampeStrom(6), 12);
  expect(messStrom("lampe", 12, "konstantan", 1, 1)).toBeLessThan(2 * messStrom("lampe", 6, "konstantan", 1, 1));
});

test("Skala und Zeiger: der Endwert ist glatt und fasst den Wert, der Zeiger steht von −55° bis +55°", () => {
  expect(skalenEnde(0.31)).toBe(0.5);
  expect(skalenEnde(1.2)).toBe(2);
  expect(skalenEnde(5)).toBe(5);
  expect(zeigerWinkel(0, 2)).toBe(-55);
  expect(zeigerWinkel(1, 2)).toBe(0);
  expect(zeigerWinkel(2, 2)).toBe(55);
  expect(zeigerWinkel(5, 2)).toBe(55);
});

test("die Messreihe rendert zwei Messgeräte mit Zeiger und Skala, ohne Digitalanzeige des Messwerts", async () => {
  const html = await render({ name: "Messreihe", quelle: "draht", laenge: 2, dicke: 0.2, stellbar: ["laenge"] });
  expect((html.match(/class="zeiger"/g) ?? []).length).toBe(2);
  expect(html).toContain("Messpunkt aufnehmen");
  expect(html).toContain("Länge des Drahtes");
  // Konstantan 2 m, 0,2 mm²: R = 5 Ω, bei 6 V fließen 1,2 A: kein sichtbarer Text nennt diese Zahl,
  // nur der Text für Bildschirmleser (aria-label) liest den Zeigerstand vor
  expect(html.replace(/aria-label="[^"]*"/g, "")).not.toContain("1,2 A");
  expect(html).toContain("Amperemeter: 1,2");
});

test("mit punkte zeigt sie nur das Diagramm mit den Punkten und der Einheit der Achse", async () => {
  const html = await render({
    name: "Diagramm",
    punkte: [
      { u: 2, i: 40 },
      { u: 4, i: 80 },
    ],
    einheit: "mA",
    imax: 200,
    umax: 12,
    linie: true,
  });
  expect(html).not.toContain("zeiger");
  expect(html).toContain("I in mA");
  expect((html.match(/class="punkt"/g) ?? []).length).toBe(4);
  expect(html).toContain("<polyline");
});
