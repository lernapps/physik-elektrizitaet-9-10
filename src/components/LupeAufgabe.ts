// Die Logik von LupeAufgabe.vue: Elektronen im Draht deuten. Rein und deterministisch: gleicher Seed, gleiche Aufgabe.
// Die Lage (Pluspol, Dicke der Drähte) steht in der Zeichnung, nicht im Aufgabentext. Die Antwort ist der Platz einer
// Option (0 bis 3) in der Reihenfolge, in der die Seite sie zeigt.
import { mische, wahl, zufall } from "./Strom.ts";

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
  // 0 richtig (der dünnere), 1 der dickere, 2 gleich schnell, 3 hängt von der Länge ab
  dicke: [
    "Im dünneren Draht, denn dort ist der Querschnitt kleiner",
    "Im dickeren Draht, denn dort ist mehr Platz zum Laufen",
    "In beiden gleich schnell, denn die Stromstärke ist gleich",
    "Das hängt nur von der Länge der beiden Drähte ab",
  ],
};

const DICKEN: readonly (readonly [number, number])[] = [
  [0.1, 0.3],
  [0.1, 0.4],
  [0.2, 0.4],
  [0.1, 0.2],
  [0.2, 0.3],
  [0.3, 0.4],
];

export function generate(seed: number, props: Props): Task {
  const next = zufall(seed);
  const pluspol = wahl(next, ["rechts", "links"] as const);
  const reihe = mische(next, [0, 1, 2, 3]);
  const roh = OPTIONEN[props.art];
  const optionen = reihe.map((r) => roh[r] as string);
  let dicke = wahl(next, [0.1, 0.2, 0.3, 0.4]);
  let dicke2: number | undefined;
  let duennOben = true;
  if (props.art === "dicke") {
    const [d, k] = wahl(next, DICKEN);
    duennOben = next() < 0.5;
    dicke = duennOben ? d : k;
    dicke2 = duennOben ? k : d;
  }
  return {
    art: props.art,
    pluspol,
    dicke,
    dicke2,
    optionen,
    richtig: reihe.indexOf(0),
    daten: {
      verwechselt: reihe.indexOf(1),
      pendeln: reihe.indexOf(2),
      ruempfe: reihe.indexOf(3),
      duennOben: duennOben ? "ja" : "nein",
    },
  };
}

export const check = (task: Task, answer: Answer | undefined): boolean =>
  typeof answer === "number" && Number.isFinite(answer) && answer === task.richtig;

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
    text: "Gedacht, in gleicher Stromstärke seien die Elektronen gleich schnell.",
    antwort: (t) => num(t, "pendeln"),
  },
  {
    art: "dicke",
    text: "Gedacht, im dickeren Draht hätten die Elektronen mehr Platz und liefen schneller.",
    antwort: (t) => num(t, "verwechselt"),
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
  return check(task, n) ? (task.richtig + 1) % 4 : n;
}

export function reason(task: Task, answer: Answer, _props?: Props, _lang?: string): string | undefined {
  if (check(task, answer)) return undefined;
  const fehler = FEHLER.filter((f) => f.art === task.art);
  const treffer = fehler.findIndex((f) => f.antwort(task) === answer);
  switch (task.art) {
    case "elektronen-richtung":
      if (treffer === 0)
        return "Du hast an die technische Stromrichtung gedacht. Die Elektronen sind negativ geladen. Wohin zieht der Pluspol negative Ladung, wohin stößt der Minuspol sie ab?";
      if (treffer === 1)
        return "Die Atomrümpfe sitzen fest im Gitter, nur die Elektronen können wandern. Das Bild zeigt es: Die Quadrate bleiben, die Kreise bewegen sich.";
      return "Bei Gleichstrom gibt es eine feste Richtung. Überlege, wohin negative Ladungen von den Polen gezogen oder gestoßen werden.";
    case "technische-richtung":
      if (treffer === 0)
        return "Das ist die Richtung, in die die Elektronen wandern. Die technische Stromrichtung hat man davor festgelegt und nicht geändert: Sie ist die Richtung, in die sich positive Ladung bewegen würde.";
      if (treffer === 1)
        return "Es gibt eine Vereinbarung: Strom fließt in der Schaltung von Plus nach Minus. Sie ist unabhängig davon, was die Elektronen im Draht tun.";
      return "Die technische Stromrichtung ist festgelegt, auch wenn die Elektronen im Draht in die andere Richtung wandern. Sie gilt, wie wenn positive Ladung wanderte.";
    default:
      if (treffer === 0)
        return "Die Stromstärke ist gleich, aber nicht das Tempo. Stell dir vor, wie viele Elektronen in einer Sekunde durch den Querschnitt müssen und wie viele nebeneinander Platz haben.";
      if (treffer === 1)
        return "Mehr Platz heißt nicht schneller. In einem breiten Draht gehen viele Elektronen nebeneinander durch. Die Zahl, die pro Sekunde den Querschnitt passiert, ist aber bei gleicher Stromstärke dieselbe.";
      return "Die Länge ändert den Widerstand, hier aber ist die Stromstärke gleich. Frage dich: Wie viele Elektronen passieren pro Sekunde einen Querschnitt, und wie viele Elektronen nebeneinander stehen dort?";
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
  task === undefined ? String(answer + 1) : (task.optionen[answer] ?? "");

export function describe(task: Task, props: Props, _lang: string): { task: string; solution: string } {
  const optionen = task.optionen.map((o, i) => `${i + 1}. ${o}`).join("; ");
  return { task: `${props.frage} ${angaben(task)} Optionen: ${optionen}.`, solution: show(task.richtig, task) };
}

export const template = (props: Props, _l: string): string => `${props.frage} {angaben} Optionen: {optionen}`;

export function params(task: Task, _props: Props, _l: string): Record<string, string | number> {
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
    "Zwei Drähte mit verschiedenem Querschnitt im selben Stromkreis. Das Kind wählt, wo die Elektronen schneller sind; danach laufen beide Drähte in Echtzeit.",
};

export const about = {
  task: Object.values(ABOUT).join(" Oder: "),
  answer: "Eine der vier Aussagen wählen; danach „Prüfen“.",
  correct:
    "Richtig ist: Elektronen wandern zum Pluspol, die technische Stromrichtung zeigt zum Minuspol, und bei gleicher Stromstärke sind die Elektronen im dünneren Draht schneller.",
  mistakes: FEHLER.map((f) => f.text),
};
