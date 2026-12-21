import { createSSRApp } from "vue";
import { renderToString } from "vue/server-renderer";
import { expect, test } from "vite-plus/test";
import {
  GERAETE,
  GRENZE_W,
  START,
  UEBERLAST_MS,
  energieKwh,
  geraetStrom,
  gesamtStrom,
  hausSchritt,
  kosten,
  loestAus,
} from "./Strom.ts";

// vp check kennt keine .vue-Dateien: die Komponente wird über einen berechneten Pfad geladen
const datei = "./Haus" + ".vue";
const render = async (props: Record<string, unknown>) => {
  const { default: Haus } = await import(/* @vite-ignore */ datei);
  return renderToString(createSSRApp(Haus, props));
};
const toaster = { name: "Toaster", watt: 800, an: false, stunden: 1 };
const kocher = { name: "Wasserkocher", watt: 2000, an: false, stunden: 1 };

test("I = P : U, die Geräte sind parallel, 16 A sind 3680 W", () => {
  expect(geraetStrom(2300)).toBeCloseTo(10, 9);
  expect(gesamtStrom([2300, 1150])).toBeCloseTo(15, 9);
  expect(GRENZE_W).toBe(3680);
  expect(loestAus([2000, 1600])).toBe(false);
  expect(loestAus([2000, 1700])).toBe(true);
  expect(loestAus([3680])).toBe(false);
  expect(GERAETE.every((g) => g.watt > 0)).toBe(true);
});

test("Echtzeit: Die Sicherung löst nach genau 2 s Überlast aus, nicht früher, und kühlt ab, wenn die Überlast endet", () => {
  let z = START;
  for (let ms = 0; ms < UEBERLAST_MS - 1; ms++) z = hausSchritt(z, 20, 1);
  expect(z.ausgeloest).toBe(false);
  z = hausSchritt(z, 20, 1);
  expect(z.ausgeloest).toBe(true);
  // ausgelöst bleibt ausgelöst
  expect(hausSchritt(z, 0, 5000).ausgeloest).toBe(true);
  // eine kurze Überlast von einer Sekunde löst nicht aus, danach kühlt die Leitung ab
  let k = START;
  for (let ms = 0; ms < 1000; ms++) k = hausSchritt(k, 20, 1);
  expect(k.ausgeloest).toBe(false);
  expect(k.ueberlast).toBe(1000);
  for (let ms = 0; ms < 500; ms++) k = hausSchritt(k, 10, 1);
  expect(k.ueberlast).toBe(0);
});

test("Energie in kWh und Kosten: 2 kW eine halbe Stunde sind 1 kWh", () => {
  expect(energieKwh(2000, 0.5)).toBeCloseTo(1, 9);
  expect(kosten(10, 0.35)).toBeCloseTo(3.5, 9);
});

test("das Haus rendert Amperemeter mit Marke bei 16 A, Sicherung und Geräte mit Typenschild", async () => {
  const html = await render({
    name: "Haus",
    geraete: [toaster, kocher],
    stellbar: true,
    zeigen: ["strom", "sicherung"],
  });
  expect(html).toContain("<svg");
  expect(html).toContain("16 A");
  expect(html).toContain("Sicherung 16 A");
  expect(html).toContain("Toaster, 800 W");
  expect(html).toContain("Wasserkocher, 2000 W");
  expect(html).toContain("Strom fließt");
});

test("im Modus kosten stehen Stunden je Gerät und die Rechnung über 30 Tage", async () => {
  const html = await render({ name: "Haus", geraete: [toaster, kocher], zeigen: ["kosten"], preis: 0.4, tage: 30 });
  // (0,8 + 2) kWh am Tag · 30 Tage = 84 kWh, mal 0,40 € = 33,60 €
  expect(html).toContain("84 kWh");
  expect(html).toContain("33,6 €");
  expect(html).not.toContain("<svg");
});

test("Kurzschluss: der Knopf steht nur mit `kurzschluss` da", async () => {
  const mit = await render({
    name: "Haus",
    geraete: [toaster],
    stellbar: true,
    zeigen: ["strom", "sicherung"],
    kurzschluss: true,
  });
  expect(mit).toContain("Kurzschluss: Drähte der Leitung berühren sich");
  const ohne = await render({ name: "Haus", geraete: [toaster], stellbar: true, zeigen: ["strom", "sicherung"] });
  expect(ohne).not.toContain("Kurzschluss");
});
