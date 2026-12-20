import type { Naiv } from "./typ.ts";

const naiv: Record<string, Naiv> = {
  // „Zahlen mal Zahlen“: Stromstärke mal die Minuten, ohne in Sekunden umzurechnen
  "ladung-in-minuten": (w) => Number(w["I"]) * Number(w["m"]),
};
export default naiv;
