import type { Naiv, Wert } from "./typ.ts";

const satz = (w: Record<string, Wert>, feld: string): number => Number((w["e"] as Record<string, Wert>)[feld]);

const naiv: Record<string, Naiv> = {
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
