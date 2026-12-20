// Die Logik von HausAufgabe.vue: Geräte, Sicherung und Kosten im Haus. Rein und deterministisch: gleicher Seed, gleiche
// Aufgabe. Die Zahlen einer Aufgabe stehen in der Zeichnung (Typenschilder, Betriebsdauer, Preis), nicht im Aufgabentext.
// Die Antwort ist der Platz einer Option oder eine Zahl in A oder €.
import {
  GERAETE,
  GRENZE_W,
  NETZ,
  energieKwh,
  gesamtStrom,
  kosten,
  loestAus,
  mische,
  rund,
  wahl,
  zahl,
  zufall,
} from "./Strom.ts";
import type { Geraet } from "./Strom.ts";

export type Art = "ausloesen" | "strom" | "kosten";

export interface Props {
  art: Art;
  /** Die Frage über der Zeichnung. */
  frage: string;
}

export type Answer = number;

export interface Task {
  art: Art;
  /** Die Geräte, die laufen. */
  geraete: Geraet[];
  /** Nur bei „kosten“: Stunden je Tag, Tage und Preis in € je kWh. */
  stunden: number;
  tage: number;
  preis: number;
  optionen: string[];
  richtig: number;
  toleranz: number;
  einheit: string;
  daten: Record<string, number | string>;
}

const leer = (): Pick<Task, "geraete" | "stunden" | "tage" | "preis" | "optionen" | "toleranz" | "einheit"> => ({
  geraete: [],
  stunden: 0,
  tage: 0,
  preis: 0,
  optionen: [],
  toleranz: 0,
  einheit: "",
});

// 0 richtig bei „nein“, 1 richtig bei „ja“, 2 Watt und Ampere verwechselt, 3 jedes Gerät einzeln betrachtet
const OPTIONEN = [
  "Nein, die Stromstärke bleibt unter 16 A",
  "Ja, die Stromstärke liegt über 16 A",
  "Ja, die Summe der Watt ist größer als 16",
  "Nein, jedes Gerät einzeln braucht unter 16 A",
];

/** Wählt 3 bis 5 verschiedene Geräte, deren Gesamtleistung nahe an 3680 W liegt, aber nicht zu nah. */
function geraeteNahGrenze(next: () => number): Geraet[] {
  for (let versuch = 0; versuch < 400; versuch++) {
    const n = 3 + Math.floor(next() * 3);
    const wahlen = mische(next, GERAETE).slice(0, n);
    const summe = wahlen.reduce((s, g) => s + g.watt, 0);
    if (Math.abs(summe - GRENZE_W) >= 160 && Math.abs(summe - GRENZE_W) <= 700) return wahlen;
  }
  return [GERAETE[7] as Geraet, GERAETE[9] as Geraet, GERAETE[0] as Geraet];
}

function ausloesen(seed: number): Task {
  const next = zufall(seed);
  const geraete = geraeteNahGrenze(next);
  const ja = loestAus(geraete.map((g) => g.watt));
  const reihe = mische(next, [0, 1, 2, 3]);
  const roh = ja ? 1 : 0;
  return {
    ...leer(),
    art: "ausloesen",
    geraete,
    optionen: reihe.map((r) => OPTIONEN[r] as string),
    richtig: reihe.indexOf(roh),
    einheit: "",
    daten: {
      ja: ja ? "ja" : "nein",
      watt: reihe.indexOf(2),
      einzeln: reihe.indexOf(3),
      gegenteil: reihe.indexOf(ja ? 0 : 1),
      summe: geraete.reduce((s, g) => s + g.watt, 0),
    },
  };
}

function strom(seed: number): Task {
  const next = zufall(seed);
  const n = 2 + Math.floor(next() * 3);
  const geraete = mische(next, GERAETE).slice(0, n);
  const summe = geraete.reduce((s, g) => s + g.watt, 0);
  return {
    ...leer(),
    art: "strom",
    geraete,
    richtig: rund(gesamtStrom(geraete.map((g) => g.watt)), 1),
    toleranz: 0.15,
    einheit: "A",
    daten: { summe, groesstes: Math.max(...geraete.map((g) => g.watt)) },
  };
}

const WATT = [100, 150, 200, 500, 800, 1200, 1800, 2000];

function kostenAufgabe(seed: number): Task {
  const next = zufall(seed);
  for (let versuch = 0; versuch < 200; versuch++) {
    const watt = wahl(next, WATT);
    const stunden = wahl(next, [0.5, 1, 2, 3, 4]);
    const tage = wahl(next, [7, 14, 30]);
    const preis = wahl(next, [0.25, 0.3, 0.35, 0.4]);
    const kwh = energieKwh(watt, stunden) * tage;
    const euro = kosten(kwh, preis);
    // ganze Cent, sonst rechnet man nicht sauber
    if (Math.abs(euro * 100 - Math.round(euro * 100)) > 1e-9) continue;
    const name = wahl(next, GERAETE).name;
    return {
      ...leer(),
      art: "kosten",
      geraete: [{ name, watt }],
      stunden,
      tage,
      preis,
      richtig: rund(euro, 2),
      toleranz: 0.02,
      einheit: "€",
      daten: { watt, stunden, tage, preis, kwh: rund(kwh, 3) },
    };
  }
  return kostenAufgabe(seed + 1000);
}

export function generate(seed: number, props: Props): Task {
  switch (props.art) {
    case "ausloesen":
      return ausloesen(seed);
    case "strom":
      return strom(seed);
    default:
      return kostenAufgabe(seed);
  }
}

export const check = (task: Task, answer: Answer | undefined): boolean =>
  typeof answer === "number" && Number.isFinite(answer) && Math.abs(answer - task.richtig) <= task.toleranz + 1e-9;

export const solution = (task: Task): Answer => task.richtig;

const num = (task: Task, key: string): number => Number(task.daten[key]);

/** Typische Fehler mit der Antwort, die sie geben: je Eintrag von `about.mistakes` einer. */
const FEHLER: { art: Art; text: string; antwort: (t: Task) => number }[] = [
  {
    art: "ausloesen",
    text: "Die Watt-Zahlen addiert und mit den 16 A verglichen, obwohl Watt und Ampere verschiedene Größen sind.",
    antwort: (t) => num(t, "watt"),
  },
  {
    art: "ausloesen",
    text: "Jedes Gerät einzeln betrachtet: Die Stromstärken der parallelen Geräte addieren sich in der Leitung.",
    antwort: (t) => num(t, "einzeln"),
  },
  {
    art: "strom",
    text: "Die Watt-Zahl durch 1000 geteilt und für die Stromstärke in A gehalten (Kilowatt sind keine Ampere).",
    antwort: (t) => rund(num(t, "summe") / 1000, 2),
  },
  {
    art: "strom",
    text: "Nur das stärkste Gerät gezählt: Alle laufenden Geräte ziehen Strom, die Stromstärken addieren sich.",
    antwort: (t) => rund(num(t, "groesstes") / NETZ, 2),
  },
  {
    art: "kosten",
    text: "Die Leistung in W nicht durch 1000 geteilt: Der Preis gilt je kWh, nicht je Wh.",
    antwort: (t) => rund(num(t, "watt") * num(t, "stunden") * num(t, "tage") * num(t, "preis"), 2),
  },
  {
    art: "kosten",
    text: "Nur die Energie in kWh angegeben: Gefragt sind die Kosten, also Energie mal Preis.",
    antwort: (t) => rund(num(t, "kwh"), 2),
  },
];

/**
 * Die Antwort, die ein Mensch nach einer Alltagsregel gibt, ohne die Seite: Zahlen mit Zahlen verrechnen, wie sie
 * dastehen (Watt gegen 16, Watt durch 1000 als Ampere, Watt mal Zeit mal Preis).
 */
export function naiv(task: Task): Answer {
  return (FEHLER.find((f) => f.art === task.art) as (typeof FEHLER)[number]).antwort(task);
}

/** Eine falsche Antwort: die des naiven Lösers, sonst eine Antwort daneben. */
export function wrong(task: Task): Answer {
  const n = naiv(task);
  if (!check(task, n)) return n;
  return task.art === "ausloesen" ? (task.richtig + 1) % 4 : task.richtig + 7;
}

const nahAn = (a: number, b: number): boolean => Math.abs(a - b) <= Math.max(Math.abs(b) * 0.03, 0.02);

export function reason(task: Task, answer: Answer, _props?: Props, _lang?: string): string | undefined {
  if (check(task, answer)) return undefined;
  const fehler = FEHLER.filter((f) => f.art === task.art);
  const treffer = fehler.findIndex((f) => nahAn(answer, f.antwort(task)));
  switch (task.art) {
    case "ausloesen":
      if (treffer === 0)
        return "Watt und Ampere sind verschiedene Größen, man kann sie nicht vergleichen. Rechne die Leistung jedes Geräts mit I = P : U in Ampere um und addiere die Stromstärken.";
      if (treffer === 1)
        return "Die Geräte hängen parallel an derselben Leitung. In dieser Leitung fließen alle Stromstärken zusammen. Die Sicherung sieht die Summe, nicht jedes Gerät einzeln.";
      return "Rechne mit I = P : U die Stromstärke jedes Geräts aus, addiere sie und vergleiche mit der Sicherung. Die Sicherung löst aus, wenn die Summe über ihrem Nennstrom liegt.";
    case "strom":
      if (treffer === 0)
        return "Du hast durch 1000 geteilt. Das ergibt Kilowatt, nicht Ampere. Die Stromstärke ist Leistung durch Spannung, I = P : U.";
      if (treffer === 1)
        return "Alle Geräte laufen gleichzeitig. Jedes zieht seinen Strom aus derselben Leitung, die Stromstärken addieren sich.";
      return "Die Leistung aller laufenden Geräte steht auf den Typenschildern. Die Stromstärke ist Leistung geteilt durch die Spannung der Steckdose, I = P : U.";
    default:
      if (treffer === 0)
        return "Der Preis gilt für eine Kilowattstunde. Rechne die Leistung zuerst in Kilowatt um: 1000 W sind 1 kW.";
      if (treffer === 1) return "Das ist die Energie in kWh. Gefragt sind die Kosten: Energie mal Preis je kWh.";
      return "Energie = Leistung in kW mal Zeit in h. Die Zeit ist Stunden je Tag mal Tage. Die Kosten sind die Energie mal der Preis je kWh.";
  }
}

/** Die Zahlen der Aufgabe als Text, für alle ohne die Zeichnung (und für den Tutor). */
export const angaben = (task: Task): string => {
  if (task.art === "kosten") {
    const g = task.geraete[0] as Geraet;
    return `${g.name}, ${zahl(g.watt, 0)} W, ${zahl(task.stunden, 1)} Stunden pro Tag, ${task.tage} Tage, ${zahl(task.preis, 2)} € je kWh.`;
  }
  return `Es laufen gleichzeitig: ${task.geraete.map((g) => `${g.name} (${zahl(g.watt, 0)} W)`).join(", ")}. Netz ${NETZ} V.`;
};

export const show = (answer: Answer, task?: Task, _props?: Props, _lang?: string): string =>
  task && task.art === "ausloesen" ? (task.optionen[answer] ?? "") : `${zahl(answer, 2)} ${task?.einheit ?? ""}`.trim();

export function describe(task: Task, props: Props, _lang: string): { task: string; solution: string } {
  const optionen =
    task.optionen.length > 0 ? ` Optionen: ${task.optionen.map((o, i) => `${i + 1}. ${o}`).join("; ")}.` : "";
  return { task: `${props.frage} ${angaben(task)}${optionen}`, solution: show(task.richtig, task) };
}

export const template = (props: Props, _l: string): string => `${props.frage} {angaben}`;

export function params(task: Task, _props: Props, _l: string): Record<string, string | number> {
  return { angaben: angaben(task) };
}

/** Je Eintrag von about.mistakes die Antwort, die dieser Fehler gibt: nur Einträge der Art dieser Aufgabe. */
export function mistakes(task: Task, _props?: Props): (Answer | undefined)[] {
  return FEHLER.map((f) => {
    if (f.art !== task.art) return undefined;
    const a = f.antwort(task);
    return check(task, a) ? undefined : a;
  });
}

const ABOUT: Record<Art, string> = {
  ausloesen:
    "Mehrere Geräte mit Typenschild laufen gleichzeitig an einer Leitung mit 16-A-Sicherung. Das Kind wählt, ob die Sicherung auslöst (eine von vier Aussagen). Danach schalten die Geräte der Reihe nach ein.",
  strom: "Geräte mit Typenschild laufen gleichzeitig an 230 V. Das Kind gibt die Gesamtstromstärke in A an.",
  kosten: "Ein Gerät mit Leistung, Betriebsdauer pro Tag, Tagen und Preis je kWh. Das Kind gibt die Kosten in € an.",
};

export const about = {
  task: Object.values(ABOUT).join(" Oder: "),
  answer: "Eine Zahl (Komma oder Punkt) oder die gewählte Aussage; danach „Prüfen“.",
  correct:
    "Richtig ist I = P : U für jedes Gerät und die Summe der Stromstärken (Vergleich mit 16 A), und bei den Kosten Energie in kWh mal Preis, auf Cent gerundet.",
  mistakes: FEHLER.map((f) => f.text),
};
