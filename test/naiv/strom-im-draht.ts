import type { Loeser } from "./typ.ts";

const naiv: Record<string, Loeser> = {
  // „Zahlen mal Zahlen“: Stromstärke mal die Minuten, ohne in Sekunden umzurechnen
  "ladung-in-minuten": (w) => Number(w["I"]) * Number(w["m"]),
  "einschalten-ablauf": [
    // „Ampere zählen Elektronen“: die Stromstärke als Anzahl
    (w) => Number(w["I"]),
    // „mal die Elementarladung“: mit 1,6 malnehmen statt teilen
    (w) => Math.round(Number(w["I"]) * 1.6 * 100) / 100,
    // „durch die Elementarladung“, aber die Zehnerpotenzen nicht beachtet
    (w) => Math.round((Number(w["I"]) / 1.6) * 100) / 100,
  ],
};
export default naiv;
