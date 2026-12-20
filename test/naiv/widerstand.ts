import type { Naiv } from "./typ.ts";

const naiv: Record<string, Naiv> = {
  // „Zusammen heißt zusammenzählen“: Widerstände addieren, auch parallel
  "parallel-gesamt": (w) => Number(w["a"]) + Number(w["b"]),
  // „Alle drei zählen“: alle Widerstände addieren
  "reihe-parallel": (w) => Number(w["a"]) + 2 * Number(w["b"]),
  // „Zusammen heißt zusammenzählen“, dann I = U : R
  "strom-parallel": (w) => Math.round((100 * Number(w["u"])) / (Number(w["a"]) + Number(w["b"]))) / 100,
  // „Zahlen mal Zahlen“: Material, Länge und Querschnitt einfach malnehmen
  "widerstand-berechnen": (w) => Math.round(0.5 * Number(w["l"]) * Number(w["a"]) * 10) / 10,
};
export default naiv;
