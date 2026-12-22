import { expect, test } from "vite-plus/test";
import {
  LUPE,
  REIBEN_ABSTAND,
  REIBEN_DAUER,
  drahtWiderstand,
  elektronen,
  ganz,
  influenz,
  kraft,
  ladung,
  lampeStrom,
  ladungText,
  lupeOrt,
  lupeTempo,
  lupeZeilen,
  mische,
  nachBeruehren,
  reibenFortschritt,
  reibenZeit,
  ueberStrich,
  zahl,
  zufall,
} from "./Strom.ts";

test("der Zufall hängt nur vom Seed ab", () => {
  const a = zufall(7);
  const b = zufall(7);
  expect([a(), a(), a()]).toEqual([b(), b(), b()]);
  expect(zufall(7)()).not.toBe(zufall(8)());
});

test("ganz bleibt im Bereich und trifft die Schritte", () => {
  const next = zufall(3);
  for (let i = 0; i < 200; i++) {
    const n = ganz(next, 10, 50, 5);
    expect(n).toBeGreaterThanOrEqual(10);
    expect(n).toBeLessThanOrEqual(50);
    expect(n % 5).toBe(0);
  }
});

test("mische behält alle Einträge", () => {
  expect(mische(zufall(1), [1, 2, 3, 4]).sort((a, b) => a - b)).toEqual([1, 2, 3, 4]);
});

test("zahl schreibt mit Komma und ohne überflüssige Nullen", () => {
  expect(zahl(3.0)).toBe("3");
  expect(zahl(2.5)).toBe("2,5");
  expect(zahl(-0.04, 1)).toBe("0");
  expect(ladungText(-3)).toBe("−3 e");
  expect(ladungText(2)).toBe("+2 e");
  expect(ladungText(0)).toBe("0 e");
});

test("Ladung ist Zahl der Plus minus Zahl der Minus, und beim Berühren bleibt die Summe erhalten", () => {
  const a = { plus: 6, minus: 9 };
  const b = { plus: 6, minus: 5 };
  expect(ladung(a)).toBe(-3);
  expect(ladung(b)).toBe(1);
  expect(nachBeruehren(a, b)).toBe(-1);
});

test("Kraft: geladen und neutral ziehen sich an, gleichnamig stößt ab, beide neutral nichts", () => {
  expect(kraft(-2, 3)).toBe("an");
  expect(kraft(-2, -3)).toBe("ab");
  expect(kraft(0, 4)).toBe("an");
  expect(kraft(0, 0)).toBe("keine");
});

test("Influenz: ein negativer Körper treibt die Elektronen weg, ein positiver zieht sie heran", () => {
  expect(influenz(-2)).toBe("fern");
  expect(influenz(2)).toBe("nah");
  expect(influenz(0)).toBe("gleich");
});

test("Echtzeit: das erste Elektron startet sofort und braucht 0,8 s, das zweite startet 0,5 s später", () => {
  const f = (ms: number) => reibenFortschritt(3, ms);
  expect(f(0)).toEqual([0, 0, 0]);
  expect(f(REIBEN_DAUER * 500)[0]).toBeCloseTo(0.5, 9);
  expect(f(REIBEN_DAUER * 1000)[0]).toBe(1);
  // das zweite Elektron wartet den Abstand ab
  expect(f(REIBEN_ABSTAND * 1000 - 1)[1]).toBe(0);
  expect(f(REIBEN_ABSTAND * 1000 + REIBEN_DAUER * 500)[1]).toBeCloseTo(0.5, 9);
  // nie schneller als die Wirklichkeit: nach 100 ms ist kein Elektron weiter als 100 ms erlaubt
  expect(f(100)[0]).toBeCloseTo(100 / (REIBEN_DAUER * 1000), 9);
  expect(reibenZeit(3)).toBeCloseTo((2 * REIBEN_ABSTAND + REIBEN_DAUER) * 1000, 6);
  expect(f(reibenZeit(3))).toEqual([1, 1, 1]);
  expect(reibenZeit(0)).toBe(0);
});

test("Widerstand: R = ρ · l / A, Lampe: Kennlinie krumm", () => {
  expect(drahtWiderstand("konstantan", 2, 0.1)).toBeCloseTo(10, 9);
  expect(drahtWiderstand("konstantan", 4, 0.1)).toBeCloseTo(20, 9);
  expect(drahtWiderstand("konstantan", 2, 0.2)).toBeCloseTo(5, 9);
  // Lampe: doppelte Spannung, weniger als doppelte Stromstärke (R steigt)
  expect(lampeStrom(6)).toBeCloseTo(0.3, 9);
  expect(lampeStrom(12) / lampeStrom(6)).toBeLessThan(2);
  expect(6 / lampeStrom(6)).toBeLessThan(12 / lampeStrom(12));
});

test("Lupe Echtzeit: bei 40 Bildpunkten je Sekunde ist ein Elektron nach 1 s genau 40 weiter, nie früher", () => {
  const e = { x0: 10, zeile: 0, phase: 0 };
  expect(lupeOrt(e, 0, "gleich", 40, 1).x).toBe(10);
  expect(lupeOrt(e, 500, "gleich", 40, 1).x).toBeCloseTo(30, 9);
  expect(lupeOrt(e, 1000, "gleich", 40, 1).x).toBeCloseTo(50, 9);
  expect(lupeOrt(e, 1000, "gleich", 40, -1).x).toBeCloseTo(-30 + LUPE.breite, 9);
});

test("Lupe Wechselstrom: eine Schwingung dauert 2 s, danach sind die Elektronen wieder am Anfangsort", () => {
  const e = { x0: 100, zeile: 1, phase: 0 };
  expect(lupeOrt(e, 0, "wechsel", 40, 1).x).toBeCloseTo(100, 9);
  expect(lupeOrt(e, 500, "wechsel", 40, 1).x).toBeCloseTo(100 + LUPE.ausschlag, 9);
  expect(lupeOrt(e, 1500, "wechsel", 40, 1).x).toBeCloseTo(100 - LUPE.ausschlag, 9);
  expect(lupeOrt(e, 2000, "wechsel", 40, 1).x).toBeCloseTo(100, 9);
});

test("Lupe: gleiche Stromstärke heißt gleich viele Elektronen am Zählstrich, im dünnen Draht aber schneller", () => {
  const dick = lupeZeilen(0.4);
  const duenn = lupeZeilen(0.1);
  expect(dick).toBeGreaterThan(duenn);
  const i = 0.4;
  expect(lupeTempo(i, duenn)).toBeGreaterThan(lupeTempo(i, dick));
  const gesamt = (z: number) => ueberStrich(elektronen(z), 10000, lupeTempo(i, z), 150);
  // die Zahl am Strich folgt der Stromstärke, nicht der Dicke: Zeilen mal Tempo ist gleich
  expect(Math.abs(gesamt(dick) - gesamt(duenn))).toBeLessThanOrEqual(8);
});

test("zahlLesen: Einheit, Vorzeichen und Komma", async () => {
  const { zahlLesen } = await import("./Strom.ts");
  expect(zahlLesen("6e")).toBe(6);
  expect(zahlLesen("+6 e")).toBe(6);
  expect(zahlLesen("−2 e")).toBe(-2);
  expect(zahlLesen("7,84 €")).toBe(7.84);
  expect(zahlLesen("125 Ω")).toBe(125);
  expect(zahlLesen("13.3")).toBe(13.3);
  expect(zahlLesen("")).toBeUndefined();
  expect(zahlLesen("abc")).toBeUndefined();
  expect(zahlLesen("2-3")).toBeUndefined();
});
