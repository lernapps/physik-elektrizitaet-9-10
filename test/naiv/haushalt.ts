import type { Naiv } from "./typ.ts";

const naiv: Record<string, Naiv> = {
  // „Ampere sind Watt“: die Stromstärke der Sicherung als Leistung nehmen
  "hoechste-leistung": (w) => Number(w["i"]),
  // „Watt und Ampere vermischen“: 16 minus die laufenden Watt
  restleistung: (w) => 16 - Number(w["p"]),
  // „Zahlen zusammenzählen“: Spannung plus Stromstärke
  "leistung-berechnen": (w) => Number(w["u"]) + Number(w["i"]),
  // „Kilo heißt durch tausend“: Watt durch 1000 als Ampere
  "strom-aus-typenschild": (w) => Math.round((Number(w["p"]) / 1000) * 10) / 10,
  // „Watt mal Minuten durch tausend“: die Minuten nicht in Stunden umgerechnet
  "energie-in-kwh": (w) => Math.round((Number(w["p"]) * Number(w["t"])) / 1000) / 100,
  // „Kilo heißt durch tausend“: Watt durch 1000 als Stunden
  "laufzeit-eine-kwh": (w) => Math.round((Number(w["p"]) / 1000) * 100) / 100,
};
export default naiv;
