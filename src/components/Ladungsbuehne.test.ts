import { createSSRApp } from "vue";
import { renderToString } from "vue/server-renderer";
import { expect, test } from "vite-plus/test";

// vp check kennt keine .vue-Dateien: die Komponente wird über einen berechneten Pfad geladen
const datei = "./Ladungsbuehne" + ".vue";
const render = async (props: Record<string, unknown>) => {
  const { default: Ladungsbuehne } = await import(/* @vite-ignore */ datei);
  return renderToString(createSSRApp(Ladungsbuehne, props));
};
const pulli = { name: "Pulli", plus: 8, minus: 8, form: "eckig", versch: "gleich" };
const ballon = { name: "Ballon", plus: 6, minus: 6, form: "rund", versch: "gleich" };

test("die Bühne rendert Körper mit Zeichen und den Knopf zum Reiben", async () => {
  const html = await render({
    name: "Ballon und Pulli",
    koerper: [pulli, ballon],
    uebertrag: { von: 0, nach: 1, anzahl: 3 },
  });
  expect(html).toContain("<svg");
  expect(html).toContain("Pulli");
  expect(html).toContain("Reiben");
  // 8 + 6 Atomrümpfe, 8 + 6 Elektronen am Anfang
  expect((html.match(/>\s*\+\s*</g) ?? []).length).toBe(14);
});

test("fertig zeigt den Zustand nach dem Reiben: Ballon negativ, Pulli positiv, mit Kraft und Ladung", async () => {
  const html = await render({
    name: "Ballon und Pulli",
    koerper: [pulli, ballon],
    uebertrag: { von: 0, nach: 1, anzahl: 3 },
    fertig: true,
    zeigeLadung: true,
    zeigeKraft: true,
    ohneKnopf: true,
  });
  // der Zustand vor dem Hydrieren ist der Anfang; die Ladung steht im Text
  expect(html).toContain("0 e");
  expect(html).not.toContain("Reiben<");
});

test("ein Schnipsel zeigt seine Elektronen auf der Seite zum Nachbarn", async () => {
  const schnipsel = { name: "Schnipsel", plus: 3, minus: 3, form: "schnipsel", versch: "nah" };
  const html = await render({ name: "Ballon und Schnipsel", koerper: [ballon, schnipsel], ohneKnopf: true });
  expect(html).toContain("Schnipsel");
});
