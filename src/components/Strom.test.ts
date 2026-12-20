import { expect, test } from "vite-plus/test";
import {
  REIBEN_ABSTAND,
  REIBEN_DAUER,
  ganz,
  influenz,
  kraft,
  ladung,
  ladungText,
  mische,
  nachBeruehren,
  reibenFortschritt,
  reibenZeit,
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
