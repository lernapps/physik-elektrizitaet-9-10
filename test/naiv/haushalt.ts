import type { Loeser, Wert } from "./typ.ts";

const feld = (w: Record<string, Wert>, s: string, f: string): number => Number((w[s] as Record<string, Wert>)[f]);
const r1 = (x: number): number => Math.round(x * 10) / 10;

const naiv: Record<string, Loeser> = {
  // „Ampere sind Watt“: die Stromstärke der Sicherung als Leistung nehmen
  "hoechste-leistung": (w) => Number(w["i"]),
  // „Watt und Ampere vermischen“: 16 minus die laufenden Watt
  restleistung: (w) => 16 - Number(w["p"]),
  "leistung-berechnen": [
    // „Leistung ist Spannung mal Widerstand“
    (w) => Number(w["u"]) * Number(w["r"]),
    // „Spannung durch Widerstand“: die Stromstärke als Leistung
    (w) => r1(Number(w["u"]) / Number(w["r"])),
    // „Leistung ist Spannung“
    (w) => Number(w["u"]),
  ],
  "staerker-mehr-strom": [
    // „Mehr Leistung, mehr Widerstand“: im selben Verhältnis größer
    (w) => Math.round((feld(w, "s1", "r") * feld(w, "s2", "p") * 100) / feld(w, "s1", "p")) / 100,
    // „Derselbe Föhn, derselbe Draht“
    (w) => feld(w, "s1", "r"),
  ],
  "kw-kwh": [
    // „Gleich lange“
    (w) => Number(w["t1"]),
    // „Die stärkere braucht mehr Zeit“: Verhältnis umgedreht
    (w) => r1((Number(w["p2"]) * Number(w["t1"])) / Number(w["p1"])),
    // „Watt durch Watt“, die Zeit vergessen
    (w) => r1(Number(w["p1"]) / Number(w["p2"])),
  ],
  // „Kilo heißt durch tausend“: Watt durch 1000 als Ampere
  "strom-aus-typenschild": (w) => Math.round((Number(w["p"]) / 1000) * 10) / 10,
  // „Watt mal Minuten durch tausend“: die Minuten nicht in Stunden umgerechnet
  "energie-in-kwh": (w) => Math.round((Number(w["p"]) * Number(w["t"])) / 1000) / 100,
  // „Kilo heißt durch tausend“: Watt durch 1000 als Stunden
  "laufzeit-eine-kwh": (w) => Math.round((Number(w["p"]) / 1000) * 100) / 100,
};
export default naiv;
