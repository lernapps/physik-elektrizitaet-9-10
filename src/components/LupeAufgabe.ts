// Die Logik von LupeAufgabe.vue: Elektronen im Draht deuten. Rein und deterministisch: gleicher Seed, gleiche Aufgabe.
// Die Lage (Pluspol, Dicke der Drähte) steht in der Zeichnung, nicht im Aufgabentext. Die Antwort ist der Platz einer
// Option (0 bis 3) in der Reihenfolge, in der die Seite sie zeigt; bei „dicke“ eine Zahl: wie viel mal so schnell die
// Elektronen in Draht 1 sind wie in Draht 2.
import { mische, wahl, zahl, zufall } from "./Strom.ts";

export type Art = "elektronen-richtung" | "technische-richtung" | "dicke";

export interface Props {
  art: Art;
  /** Die Frage über der Zeichnung. */
  frage: string;
}

export type Answer = number;

export interface Task {
  art: Art;
  pluspol: "rechts" | "links";
  /** Querschnitt in mm² von Draht 1 und, bei der Aufgabe „dicke“, von Draht 2. */
  dicke: number;
  dicke2: number | undefined;
  optionen: string[];
  richtig: number;
  /** Die Plätze der Optionen mit einer bestimmten Bedeutung, für die Rückmeldung. */
  daten: Record<string, number | string>;
}

const OPTIONEN: Record<Art, readonly string[]> = {
  // 0 richtig, 1 Stromrichtung verwechselt, 2 Wechselstrom-Bild, 3 Rümpfe wandern
  "elektronen-richtung": [
    "Zum Pluspol hin, vom Minuspol weg",
    "Zum Minuspol hin, vom Pluspol weg",
    "Sie pendeln nur hin und her und kommen nicht voran",
    "Sie bleiben am Platz, nur die Atomrümpfe wandern",
  ],
  // 0 richtig (zum Minuspol), 1 wie die Elektronen, 2 hin und her, 3 keine Richtung
  "technische-richtung": [
    "Zum Minuspol hin, wie man es vereinbart hat",
    "Zum Pluspol hin, wie die Elektronen selbst",
    "Hin und her, wie die Elektronen zittern",
    "Sie hat keine feste Richtung, man darf wählen",
  ],
  // „dicke“ hat keine Optionen: die Antwort ist eine Zahl
  dicke: [],
};

/** Querschnitte zweier Drähte in mm²: dünner und dicker, das Verhältnis ist eine kurze Dezimalzahl. */
const DICKEN: readonly (readonly [number, number])[] = [
  [0.1, 0.2],
  [0.2, 0.4],
  [0.1, 0.4],
  [0.1, 0.5],
  [0.2, 0.5],
  [0.4, 0.5],
];
/** Gerundet auf zwei Stellen, so wie man es eintippt. */
const rund = (x: number): number => Math.round(x * 100) / 100;

export function generate(seed: number, props: Props): Task {
  const next = zufall(seed);
  const pluspol = wahl(next, ["rechts", "links"] as const);
  const reihe = mische(next, [0, 1, 2, 3]);
  const roh = OPTIONEN[props.art];
  const optionen = roh.length === 0 ? [] : reihe.map((r) => roh[r] as string);
  let dicke = wahl(next, [0.1, 0.2, 0.3, 0.4]);
  let dicke2: number | undefined;
  let duennOben = true;
  if (props.art === "dicke") {
    const [d, k] = wahl(next, DICKEN);
    duennOben = next() < 0.5;
    dicke = duennOben ? d : k;
    dicke2 = duennOben ? k : d;
  }
  // bei „dicke“: das Tempo ist bei gleicher Stromstärke umgekehrt proportional zum Querschnitt, v1 : v2 = A2 : A1
  const richtig = props.art === "dicke" ? rund((dicke2 as number) / dicke) : reihe.indexOf(0);
  return {
    art: props.art,
    pluspol,
    dicke,
    dicke2,
    optionen,
    richtig,
    daten: {
      verwechselt: reihe.indexOf(1),
      pendeln: reihe.indexOf(2),
      ruempfe: reihe.indexOf(3),
      duennOben: duennOben ? "ja" : "nein",
    },
  };
}

export const check = (task: Task, answer: Answer | undefined): boolean =>
  typeof answer === "number" &&
  Number.isFinite(answer) &&
  (task.art === "dicke" ? Math.abs(answer - task.richtig) < 0.011 : answer === task.richtig);

export const solution = (task: Task): Answer => task.richtig;

const num = (task: Task, key: string): number => Number(task.daten[key]);

/** Typische Fehler mit der Antwort, die sie geben: je Eintrag von `about.mistakes` einer. */
const FEHLER: { art: Art; text: string; antwort: (t: Task) => number }[] = [
  {
    art: "elektronen-richtung",
    text: "Die technische Stromrichtung für die Richtung der Elektronen gehalten: Sie wandern zum Minuspol.",
    antwort: (t) => num(t, "verwechselt"),
  },
  {
    art: "elektronen-richtung",
    text: "Die Atomrümpfe wandern, nicht die Elektronen.",
    antwort: (t) => num(t, "ruempfe"),
  },
  {
    art: "technische-richtung",
    text: "Die Richtung der Elektronen als technische Stromrichtung angegeben.",
    antwort: (t) => num(t, "verwechselt"),
  },
  {
    art: "technische-richtung",
    text: "Gemeint, die technische Stromrichtung sei nicht festgelegt.",
    antwort: (t) => num(t, "ruempfe"),
  },
  {
    art: "dicke",
    text: "Gedacht, bei gleicher Stromstärke seien die Elektronen gleich schnell (Antwort 1).",
    antwort: () => 1,
  },
  {
    art: "dicke",
    text: "Das Verhältnis umgedreht: im dickeren Draht schneller, weil dort mehr Platz ist.",
    antwort: (t) => rund(t.dicke / (t.dicke2 as number)),
  },
];

/**
 * Die Antwort, die ein Mensch nach einer Alltagsregel gibt, ohne die Seite: Der Strom fließt von Plus nach Minus, also
 * auch die Elektronen (Richtung); in einem Stromkreis ist überall dasselbe los (Dicke).
 */
export function naiv(task: Task): Answer {
  return (FEHLER.find((f) => f.art === task.art) as (typeof FEHLER)[number]).antwort(task);
}

/** Eine falsche Antwort: die des naiven Lösers, sonst eine Option daneben. */
export function wrong(task: Task): Answer {
  const n = naiv(task);
  if (!check(task, n)) return n;
  return task.art === "dicke" ? task.richtig + 1 : (task.richtig + 1) % 4;
}

export function reason(task: Task, answer: Answer, _props?: Props, _lang?: string): string | undefined {
  if (check(task, answer)) return undefined;
  const fehler = FEHLER.filter((f) => f.art === task.art);
  const treffer = fehler.findIndex((f) => Math.abs(f.antwort(task) - answer) < 0.011);
  switch (task.art) {
    case "elektronen-richtung":
      if (treffer === 0)
        return "Die Elektronen sind negativ geladen. Wohin zieht der Pluspol negative Ladung, wohin stößt der Minuspol sie ab?";
      if (treffer === 1)
        return "Die Atomrümpfe sitzen fest im Gitter, nur die Elektronen können wandern. Das Bild zeigt es: Die Quadrate bleiben, die Kreise bewegen sich.";
      return "Bei Gleichstrom gibt es eine feste Richtung. Überlege, wohin negative Ladungen von den Polen gezogen oder gestoßen werden.";
    case "technische-richtung":
      if (treffer === 0)
        return "Die technische Stromrichtung wurde festgelegt, bevor man Elektronen kannte. Lies auf der Seite nach, wofür sie steht.";
      if (treffer === 1)
        return "Die technische Stromrichtung ist festgelegt. Es gibt eine Vereinbarung, die unabhängig davon ist, was die Elektronen im Draht tun.";
      return "Die technische Stromrichtung ist festgelegt, unabhängig von dem, was die Elektronen tun. Lies auf der Seite nach, was man dabei vereinbart hat.";
    default:
      if (treffer === 0)
        return "Beide Drähte liegen im selben Stromkreis. Was heißt das für die Zahl der Elektronen, die in jeder Sekunde durch jeden Querschnitt müssen, und wie viele haben dort nebeneinander Platz?";
      if (treffer === 1)
        return "Prüfe die Richtung deines Verhältnisses. In welchem Draht müssen gleich viele Elektronen je Sekunde durch weniger Platz?";
      return "Lies die beiden Querschnitte unter dem Bild ab. Wie hängt bei gleicher Stromstärke das Tempo vom Querschnitt ab? Das steht im Abschnitt „Elektronen wandern, Rümpfe bleiben“.";
  }
}

/** Die Lage der Aufgabe als Text, für alle ohne die Zeichnung (und für den Tutor). */
export const angaben = (task: Task): string => {
  const pol = task.pluspol === "rechts" ? "rechts" : "links";
  const gegen = task.pluspol === "rechts" ? "links" : "rechts";
  if (task.art === "dicke")
    return `Zwei Drähte im selben Stromkreis, durch beide fließt dieselbe Stromstärke. Draht 1 hat einen Querschnitt von ${String(task.dicke).replace(".", ",")} mm², Draht 2 von ${String(task.dicke2).replace(".", ",")} mm².`;
  return `Ein Stück Draht, stark vergrößert. Der Pluspol liegt ${pol}, der Minuspol ${gegen}. Gleichstrom.`;
};

export const show = (answer: Answer, task?: Task, _props?: Props, _lang?: string): string =>
  task === undefined
    ? String(answer + 1)
    : task.art === "dicke"
      ? `${zahl(answer, 2)} mal so schnell`
      : (task.optionen[answer] ?? "");

export function describe(task: Task, props: Props, _lang: string): { task: string; solution: string } {
  const optionen = task.optionen.map((o, i) => `${i + 1}. ${o}`).join("; ");
  const wahl = optionen === "" ? "" : ` Optionen: ${optionen}.`;
  return { task: `${props.frage} ${angaben(task)}${wahl}`, solution: show(task.richtig, task) };
}

export const template = (props: Props, _l: string): string =>
  props.art === "dicke" ? `${props.frage} {angaben}` : `${props.frage} {angaben} Optionen: {optionen}`;

export function params(task: Task, _props: Props, _l: string): Record<string, string | number> {
  if (task.art === "dicke") return { angaben: angaben(task) };
  return { angaben: angaben(task), optionen: task.optionen.map((o, i) => `${i + 1}. ${o}`).join("; ") };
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
  "elektronen-richtung":
    "Ein vergrößertes Stück Draht mit Pluspol und Minuspol. Das Kind wählt, wohin die Elektronen wandern (eine von vier Aussagen).",
  "technische-richtung":
    "Ein vergrößertes Stück Draht, in dem die Elektronen zum Pluspol wandern. Das Kind wählt, wohin die technische Stromrichtung zeigt.",
  dicke:
    "Zwei Drähte mit verschiedenem Querschnitt im selben Stromkreis, die Querschnitte stehen unter dem Bild. Das Kind gibt an, wie viel mal so schnell die Elektronen in Draht 1 sind wie in Draht 2; danach laufen beide Drähte in Echtzeit.",
};

export const about = {
  task: Object.values(ABOUT).join(" Oder: "),
  answer: "Eine der vier Aussagen wählen oder beim Tempo eine Zahl eintippen (Komma oder Punkt); danach „Prüfen“.",
  correct:
    "Richtig ist: Elektronen wandern zum Pluspol, die technische Stromrichtung zeigt zum Minuspol, und bei gleicher Stromstärke ist das Tempo umgekehrt proportional zum Querschnitt: v₁ : v₂ = A₂ : A₁.",
  mistakes: FEHLER.map((f) => f.text),
};
