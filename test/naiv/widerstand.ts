import type { Loeser, Wert } from "./typ.ts";

const satz = (w: Record<string, Wert>, feld: string): number => Number((w["e"] as Record<string, Wert>)[feld]);

const feld = (w: Record<string, Wert>, satzName: string, f: string): number =>
  Number((w[satzName] as Record<string, Wert>)[f]);
const r2 = (x: number): number => Math.round(x * 100) / 100;

const naiv: Record<string, Loeser> = {
  "material-pruefen": [
    // „Länge durch Querschnitt“: das Material weglassen
    (w) => r2(Number(w["l2"]) / Number(w["a2"]) - Number(w["l1"]) / Number(w["a1"])),
    // „Konstantan leitet schlecht“: nur der Unterschied der Längen
    (w) => Number(w["l2"]) - Number(w["l1"]),
    // „Dicker heißt mehr“: ρ · l · A
    (w) =>
      r2(
        feld(w, "m2", "rho") * Number(w["l2"]) * Number(w["a2"]) -
          feld(w, "m1", "rho") * Number(w["l1"]) * Number(w["a1"]),
      ),
  ],
  "ohm-immer": [
    // „Der Strom steigt gleichmäßig, also gilt das Gesetz“: immer 0
    () => 0,
    // „Mehr Spannung, mehr Widerstand“: der Unterschied der Spannungen
    (w) => feld(w, "e", "u3") - feld(w, "e", "u1"),
    // mA als A gerechnet
    (w) => Math.round(feld(w, "e", "u3") / feld(w, "e", "i3") - feld(w, "e", "u1") / feld(w, "e", "i1")),
  ],
  "reihe-groesser": [
    // „Strom auf ein k-tel, Widerstand mal k“: der Gesamtwiderstand
    (w) => (feld(w, "e", "u") * 1000) / feld(w, "e", "i2"),
    // „Zwei gleiche“: der zweite wie der erste
    (w) => feld(w, "e", "r1"),
    // eigener Strom für den zweiten: U durch den Unterschied der Ströme
    (w) => Math.round((feld(w, "e", "u") * 1000) / (feld(w, "e", "i1") - feld(w, "e", "i2"))),
  ],
  // „Zusammen heißt zusammenzählen“: Widerstände addieren, auch parallel
  "parallel-gesamt": (w) => Number(w["a"]) + Number(w["b"]),
  // „Alle drei zählen“: alle Widerstände addieren
  "reihe-parallel": (w) => Number(w["a"]) + Number(w["b"]) + Number(w["c"]),
  // „Widerstände zählen zusammen“: den ersten vom Gesamtwiderstand U : I abziehen
  "zweiter-widerstand": (w) => satz(w, "u") / satz(w, "i") - satz(w, "r1"),
  // „Länge durch Querschnitt“: das Material nicht kennen, also ohne ρ rechnen
  "widerstand-berechnen": (w) => Math.round((100 * Number(w["l"])) / Number(w["a"])) / 100,
};
export default naiv;
