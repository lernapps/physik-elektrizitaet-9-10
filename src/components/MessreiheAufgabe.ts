// Die Logik von MessreiheAufgabe.vue: Messreihen auswerten. Rein und deterministisch: gleicher Seed, gleiche Aufgabe.
// Die Zahlen einer Aufgabe stehen in der Zeichnung (Diagramm mit Achsen, Skizze der Drähte), nicht im Aufgabentext. Die
// Antwort ist eine Zahl in Ω oder der Platz einer Option.
import { lampeStrom, mische, rund, skalenEnde, wahl, zahl, zufall } from "./Strom.ts";
import type { Punkt } from "./Strom.ts";

export type Art = "widerstand" | "draht" | "kennlinie";

export interface Props {
  art: Art;
  /** Die Frage über der Zeichnung. */
  frage: string;
}

export type Answer = number;

/** Ein Diagramm der Aufgabe: Punkte mit Stromstärke in mA. */
export interface Reihe {
  titel: string;
  punkte: Punkt[];
}

export interface Task {
  art: Art;
  /** Die Diagramme (Aufgaben „widerstand“ und „kennlinie“). */
  reihen: Reihe[];
  /** Ende der Stromstärke-Achse in mA. */
  imax: number;
  /** Die Skizze der zwei Drähte (Aufgabe „draht“). */
  draehte: { l1: number; a1: number; r1: number; l2: number; a2: number } | undefined;
  optionen: string[];
  richtig: number;
  toleranz: number;
  einheit: string;
  /** Die Zahlen der Aufgabe für den Tutor und die Rückmeldung. */
  daten: Record<string, number | string>;
}

const leer = (): Pick<Task, "reihen" | "draehte" | "optionen" | "imax" | "toleranz" | "einheit"> => ({
  reihen: [],
  draehte: undefined,
  optionen: [],
  imax: 0,
  toleranz: 0,
  einheit: "",
});

/** Die Achse in mA mit glattem Ende, das `x` fasst. */
function achse(x: number): number {
  const k = 10 ** Math.floor(Math.log10(x));
  return skalenEnde(x / k) * k;
}

// ---------------------------------------------------------------------------------------------------------------
// Widerstand aus dem Diagramm: Spannung in V, Stromstärke in mA, gefragt ist R in Ω

const WIDERSTAENDE = [20, 25, 40, 50, 80, 100, 125, 160, 200, 250, 400, 500];

function widerstand(seed: number): Task {
  const next = zufall(seed);
  const r = wahl(next, WIDERSTAENDE);
  const start = 1 + Math.floor(next() * 3);
  const schritt = next() < 0.5 ? 1 : 2;
  const spannungen = [0, 1, 2, 3, 4].map((k) => start + schritt * k);
  const punkte = spannungen.map((u) => ({ u, i: rund((u * 1000) / r, 3) }));
  const imax = achse(((spannungen[4] as number) * 1000) / r);
  return {
    ...leer(),
    art: "widerstand",
    reihen: [{ titel: "Messreihe an einem Draht", punkte }],
    imax,
    richtig: r,
    toleranz: Math.max(1, r * 0.04),
    einheit: "Ω",
    daten: { r, u: spannungen[4] as number, i: punkte[4]?.i ?? 0 },
  };
}

// ---------------------------------------------------------------------------------------------------------------
// Zweiter Draht: Länge und Querschnitt ändern sich, der Widerstand des ersten steht in der Zeichnung

const FAKTOREN: readonly (readonly [number, number])[] = [
  [2, 2],
  [2, 0.5],
  [3, 2],
  [3, 0.5],
  [0.5, 2],
  [0.5, 0.5],
  [1, 2],
  [1, 0.5],
];

function draht(seed: number): Task {
  const next = zufall(seed);
  const [lf, af] = wahl(next, FAKTOREN);
  const r1 = wahl(next, [4, 8, 12, 16, 20]);
  const l1 = wahl(next, [1, 2]);
  const a1 = 0.2;
  const l2 = l1 * lf;
  const a2 = rund(a1 * af, 2);
  return {
    ...leer(),
    art: "draht",
    draehte: { l1, a1, r1, l2, a2 },
    richtig: (r1 * lf) / af,
    toleranz: 0.01,
    einheit: "Ω",
    daten: { r1, lf, af, l1, l2, a1, a2 },
  };
}

// ---------------------------------------------------------------------------------------------------------------
// Kennlinie: welche Messreihe gehört zur Glühlampe?

const OPTIONEN_KENNLINIE = ["Reihe A", "Reihe B", "Reihe C", "Keine der drei Reihen"];

function kennlinie(seed: number): Task {
  const next = zufall(seed);
  // in einem von fünf Fällen sind alle drei Reihen Drähte: dann gehört keine zur Lampe
  const ohneLampe = next() < 0.2;
  const platz = ohneLampe ? -1 : Math.floor(next() * 3);
  const draehte = mische(next, [30, 40, 50, 60, 80, 100]);
  const spannungen = [2, 4, 6, 8, 10, 12];
  const reihen: Reihe[] = [];
  let k = 0;
  for (let i = 0; i < 3; i++) {
    const titel = `Reihe ${"ABC"[i]}`;
    if (i === platz) {
      reihen.push({ titel, punkte: spannungen.map((u) => ({ u, i: rund(lampeStrom(u) * 1000, 1) })) });
    } else {
      const r = draehte[k++] as number;
      reihen.push({ titel, punkte: spannungen.map((u) => ({ u, i: rund((u * 1000) / r, 1) })) });
    }
  }
  // die steilste der geraden Reihen
  const gerade = [0, 1, 2].filter((i) => i !== platz);
  const hoch = (i: number): number => (reihen[i]?.punkte[5] as Punkt).i;
  const steil = gerade.reduce((a, b) => (hoch(b) > hoch(a) ? b : a), gerade[0] as number);
  return {
    ...leer(),
    art: "kennlinie",
    reihen,
    imax: 500,
    optionen: OPTIONEN_KENNLINIE,
    richtig: ohneLampe ? 3 : platz,
    einheit: "",
    daten: { lampe: platz, keine: 3, steil },
  };
}

export function generate(seed: number, props: Props): Task {
  switch (props.art) {
    case "widerstand":
      return widerstand(seed);
    case "draht":
      return draht(seed);
    default:
      return kennlinie(seed);
  }
}

export const check = (task: Task, answer: Answer | undefined): boolean =>
  typeof answer === "number" && Number.isFinite(answer) && Math.abs(answer - task.richtig) <= task.toleranz + 1e-9;

export const solution = (task: Task): Answer => task.richtig;

const num = (task: Task, key: string): number => Number(task.daten[key]);

/** Typische Fehler mit der Antwort, die sie geben: je Eintrag von `about.mistakes` einer. */
const FEHLER: { art: Art; text: string; antwort: (t: Task) => number }[] = [
  {
    art: "widerstand",
    text: "Spannung durch Stromstärke geteilt, aber die Milliampere nicht in Ampere umgerechnet.",
    antwort: (t) => rund(num(t, "u") / num(t, "i"), 4),
  },
  {
    art: "widerstand",
    text: "Stromstärke durch Spannung geteilt, also den Kehrwert des Widerstands.",
    antwort: (t) => rund(num(t, "i") / 1000 / num(t, "u"), 6),
  },
  {
    art: "draht",
    text: "Nur die Länge beachtet: Der Querschnitt blieb unberücksichtigt.",
    antwort: (t) => num(t, "r1") * num(t, "lf"),
  },
  {
    art: "draht",
    text: "Den dickeren Draht für den mit dem größeren Widerstand gehalten: Länge und Querschnitt beide mit multipliziert.",
    antwort: (t) => num(t, "r1") * num(t, "lf") * num(t, "af"),
  },
  {
    art: "kennlinie",
    text: "Gemeint, das ohmsche Gesetz gelte bei jedem Bauteil, also gebe es keine Lampe mit anderer Kennlinie.",
    antwort: (t) => num(t, "keine"),
  },
  {
    art: "kennlinie",
    text: "Die steilste gerade Reihe für die Lampe gehalten, weil dort die meiste Stromstärke fließt.",
    antwort: (t) => num(t, "steil"),
  },
];

/**
 * Die Antwort, die ein Mensch nach einer Alltagsregel gibt, ohne die Seite: U durch I mit den Zahlen, wie sie dastehen
 * (Widerstand), die Länge allein entscheidet (Draht), jedes Bauteil gehorcht demselben Gesetz (Kennlinie).
 */
export function naiv(task: Task): Answer {
  return (FEHLER.find((f) => f.art === task.art) as (typeof FEHLER)[number]).antwort(task);
}

/** Eine falsche Antwort: die des naiven Lösers, sonst eine Zahl daneben. */
export function wrong(task: Task): Answer {
  const n = naiv(task);
  if (!check(task, n)) return n;
  return task.art === "kennlinie" ? (task.richtig + 1) % 3 : task.richtig + 7;
}

const nahAn = (a: number, b: number): boolean => Math.abs(a - b) <= Math.max(Math.abs(b) * 0.02, 1e-6);

export function reason(task: Task, answer: Answer, _props?: Props, _lang?: string): string | undefined {
  if (check(task, answer)) return undefined;
  const fehler = FEHLER.filter((f) => f.art === task.art);
  const treffer = fehler.findIndex((f) => nahAn(answer, f.antwort(task)));
  switch (task.art) {
    case "widerstand":
      if (treffer === 0)
        return "Du hast U durch I geteilt, aber die Stromstärke steht im Diagramm in Milliampere. Das Gesetz braucht Ampere: Rechne vorher um, tausend Milliampere sind ein Ampere.";
      if (treffer === 1)
        return "Du hast die Stromstärke durch die Spannung geteilt. Der Widerstand ist Spannung durch Stromstärke: Er sagt, wie viel Spannung für 1 A nötig ist.";
      return "Lies einen Messpunkt ab: die Spannung an der waagerechten Achse, die Stromstärke an der senkrechten. Die Stromstärke steht in mA. Der Widerstand ist R = U : I mit I in A.";
    case "draht":
      if (treffer === 0)
        return "Du hast nur die Länge beachtet. Der Querschnitt des zweiten Drahtes ist auch anders. Dickere Drähte leiten besser, dünnere hemmen den Strom stärker.";
      if (treffer === 1)
        return "Prüfe, wie der Querschnitt wirkt: Ein dickerer Draht hat weniger Widerstand, nicht mehr. Der Querschnitt gehört in den Nenner.";
      return "Der Widerstand wächst mit der Länge und sinkt mit dem Querschnitt: R ist proportional zu l : A. Vergleiche, um welchen Faktor sich l und A ändern, und rechne den Faktor für R aus.";
    default:
      if (treffer === 0)
        return "Das ohmsche Gesetz gilt für einen Draht bei gleicher Temperatur: Dort liegen die Punkte auf einer Geraden durch den Ursprung. Eine Lampe wird heiß, ihr Widerstand wächst. Suche die Reihe, die nicht gerade ist.";
      if (treffer === 1)
        return "Wie steil die Gerade ist, sagt nur, wie groß der Widerstand des Drahtes ist. Bei der Lampe ist die Kennlinie keine Gerade: Achte auf die Form, nicht auf die Höhe.";
      return "Prüfe bei jeder Reihe, ob die Punkte auf einer Geraden durch den Ursprung liegen. Wird mit der doppelten Spannung nicht die doppelte Stromstärke erreicht, gilt das ohmsche Gesetz dort nicht.";
  }
}

/** Die Zahlen der Aufgabe als Text, für alle ohne die Zeichnung (und für den Tutor). */
export const angaben = (task: Task): string => {
  if (task.draehte) {
    const d = task.draehte;
    return `Beide Drähte sind aus demselben Material. Draht 1: ${zahl(d.l1, 1)} m lang, ${zahl(d.a1, 2)} mm² Querschnitt, ${zahl(d.r1, 0)} Ω. Draht 2: ${zahl(d.l2, 1)} m lang, ${zahl(d.a2, 2)} mm² Querschnitt.`;
  }
  return task.reihen
    .map((r) => `${r.titel}: ${r.punkte.map((p) => `${zahl(p.u, 0)} V, ${zahl(p.i, 1)} mA`).join("; ")}.`)
    .join(" ");
};

export const show = (answer: Answer, task?: Task, _props?: Props, _lang?: string): string =>
  task && task.art === "kennlinie" ? (task.optionen[answer] ?? "") : `${zahl(answer, 2)} Ω`;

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
  widerstand:
    "Ein U-I-Diagramm mit fünf Messpunkten an einem Draht, Stromstärke in mA. Das Kind gibt den Widerstand in Ω an.",
  draht:
    "Zwei Drähte aus demselben Material, der Widerstand des ersten steht an der Skizze, Länge und Querschnitt des zweiten ändern sich. Das Kind gibt den Widerstand des zweiten in Ω an.",
  kennlinie:
    "Drei Messreihen A, B, C im Diagramm: zwei Drähte und eine Glühlampe. Das Kind wählt, welche Reihe zur Lampe gehört (oder keine).",
};

export const about = {
  task: Object.values(ABOUT).join(" Oder: "),
  answer: "Eine Zahl in Ω (Komma oder Punkt) oder die gewählte Aussage; danach „Prüfen“.",
  correct:
    "Richtig ist R = U : I mit der Stromstärke in A, bei den Drähten R ∝ l : A, und bei der Kennlinie die Reihe, die keine Gerade durch den Ursprung ist.",
  mistakes: FEHLER.map((f) => f.text),
};
