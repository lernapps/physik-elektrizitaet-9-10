// Die Logik von LadungAufgabe.vue: Aufladen vorhersagen. Rein und deterministisch: gleicher Seed, gleiche Aufgabe.
// Die Zahlen einer Aufgabe stehen in der Zeichnung (die Zeichen „+“ und „−“ auf den Körpern), nicht im Aufgabentext.
// Die Antwort ist eine Zahl (Ladung in e) oder der Platz einer Option (Influenz).
import { ganz, ladung, ladungText, mische, nachBeruehren, zahl, zufall } from "./Strom.ts";

export type Art = "beruehren" | "reiben" | "influenz";

export interface Props {
  art: Art;
  /** Die Frage über der Zeichnung. */
  frage: string;
}

export type Answer = number;

export interface Teil {
  name: string;
  plus: number;
  minus: number;
  form: "rund" | "eckig" | "schnipsel" | "atom";
  versch: "gleich" | "nah" | "fern";
}

export interface Task {
  art: Art;
  koerper: Teil[];
  /** Bei einer Wahl: die Optionen in der Reihenfolge, in der die Seite sie zeigt. */
  optionen: string[];
  richtig: number;
  einheit: string;
  /** Die Zahlen der Aufgabe für den Tutor und die Rückmeldung. */
  daten: Record<string, number | string>;
}

const teil = (name: string, plus: number, minus: number, form: Teil["form"] = "rund"): Teil => ({
  name,
  plus,
  minus,
  form,
  versch: "gleich",
});

// ---------------------------------------------------------------------------------------------------------------
// Zwei gleiche Metallkugeln berühren sich

/** Überschuss `a` an Elektronen auf der einen Kugel, Mangel `b` auf der anderen; das Ergebnis ist ganz und nicht null. */
const PAARE: readonly (readonly [number, number])[] = [
  [1, 3],
  [3, 1],
  [2, 4],
  [4, 2],
  [5, 1],
  [5, 3],
  [6, 2],
  [6, 4],
];

function beruehren(seed: number): Task {
  const next = zufall(seed);
  const [a, b] = PAARE[Math.floor(next() * PAARE.length)] as readonly [number, number];
  const getauscht = next() < 0.5;
  const plus = ganz(next, 4, 6);
  const ueber = teil(getauscht ? "Kugel B" : "Kugel A", plus, plus + a);
  const mangel = teil(getauscht ? "Kugel A" : "Kugel B", plus, plus - b);
  const koerper = getauscht ? [mangel, ueber] : [ueber, mangel];
  return {
    art: "beruehren",
    koerper,
    optionen: [],
    richtig: nachBeruehren(ueber, mangel),
    einheit: "e",
    daten: { qA: ladung(koerper[0] as Teil), qB: ladung(koerper[1] as Teil) },
  };
}

// ---------------------------------------------------------------------------------------------------------------
// Zwei Ballons am selben Pulli gerieben: Wie geladen ist der Pulli?

function reiben(seed: number): Task {
  const next = zufall(seed);
  const k1 = ganz(next, 2, 5);
  let k2 = ganz(next, 1, 4);
  if (k2 === k1) k2 = k1 === 4 ? 1 : k1 + 1;
  const p1 = ganz(next, 5, 7);
  const p2 = ganz(next, 5, 7);
  return {
    art: "reiben",
    koerper: [teil("Ballon 1", p1, p1 + k1), teil("Ballon 2", p2, p2 + k2)],
    optionen: [],
    richtig: k1 + k2,
    einheit: "e",
    daten: { k1, k2 },
  };
}

// ---------------------------------------------------------------------------------------------------------------
// Ein Ballon kommt an einen neutralen Papierschnipsel: Was geschieht mit den Elektronen im Schnipsel? Vier Lagen, jede
// mit einer anderen richtigen Antwort: negativ und nah, positiv und nah, ungeladen und nah, negativ und berührt.

const INFLUENZ_OPTIONEN = [
  "Sie sammeln sich auf der Seite zum Ballon hin",
  "Sie sammeln sich auf der Seite vom Ballon weg",
  "Sie bleiben gleichmäßig im Schnipsel verteilt",
  "Elektronen aus dem Ballon kommen noch hinzu",
];
/** Die Plätze der Optionen im Rohzustand: zugewandt, abgewandt, gleich verteilt, Elektronen kommen hinzu. */
const ZUGEWANDT = 0;
const ABGEWANDT = 1;
const GLEICH = 2;
const HINZU = 3;
export type Fall = "negativ-nah" | "positiv-nah" | "neutral-nah" | "negativ-beruehrt";
const FAELLE: readonly Fall[] = ["negativ-nah", "positiv-nah", "neutral-nah", "negativ-beruehrt"];
const RICHTIG: Record<Fall, number> = {
  "negativ-nah": ABGEWANDT,
  "positiv-nah": ZUGEWANDT,
  "neutral-nah": GLEICH,
  "negativ-beruehrt": HINZU,
};

function influenzAufgabe(seed: number): Task {
  const next = zufall(seed);
  // jede Lage kommt gleich oft vor: die Nummer der Aufgabe wählt sie, der Zufall den Rest
  const fall = FAELLE[(seed - 1) % 4] as Fall;
  const k = ganz(next, 2, 4);
  const reihe = mische(next, [0, 1, 2, 3]);
  const q = fall === "neutral-nah" ? 0 : fall === "positiv-nah" ? k : -k;
  const p = ganz(next, 5, 7);
  const ballon = teil(fall === "negativ-beruehrt" ? "Ballon (berührt)" : "Ballon (nah)", p, p - q);
  const schnipsel: Teil = { name: "Papierschnipsel", plus: 3, minus: 3, form: "schnipsel", versch: "gleich" };
  return {
    art: "influenz",
    koerper: [ballon, schnipsel],
    optionen: reihe.map((r) => INFLUENZ_OPTIONEN[r] as string),
    richtig: reihe.indexOf(RICHTIG[fall]),
    einheit: "",
    daten: {
      q,
      fall,
      vorzeichen: q < 0 ? "negativ" : q > 0 ? "positiv" : "neutral",
      gleich: reihe.indexOf(GLEICH),
      zugewandt: reihe.indexOf(ZUGEWANDT),
      abgewandt: reihe.indexOf(ABGEWANDT),
      hinzu: reihe.indexOf(HINZU),
    },
  };
}

export function generate(seed: number, props: Props): Task {
  switch (props.art) {
    case "beruehren":
      return beruehren(seed);
    case "reiben":
      return reiben(seed);
    default:
      return influenzAufgabe(seed);
  }
}

export const check = (task: Task, answer: Answer | undefined): boolean =>
  typeof answer === "number" && Number.isFinite(answer) && Math.abs(answer - task.richtig) < 1e-9;

export const solution = (task: Task): Answer => task.richtig;

const num = (task: Task, key: string): number => Number(task.daten[key]);

/** Typische Fehler mit der Antwort, die sie geben: je Eintrag von `about.mistakes` einer. */
const FEHLER: { art: Art; text: string; antwort: (t: Task) => number }[] = [
  {
    art: "beruehren",
    text: "Plus und Minus heben sich auf: Beide Kugeln sind danach ungeladen.",
    antwort: () => 0,
  },
  {
    art: "beruehren",
    text: "Die ganze Ladung beider Kugeln auf eine gerechnet: Summe statt Hälfte.",
    antwort: (t) => num(t, "qA") + num(t, "qB"),
  },
  {
    art: "reiben",
    text: "Nur einen Ballon gezählt: der Pulli hat an beide Ballons Elektronen abgegeben.",
    antwort: (t) => num(t, "k1"),
  },
  {
    art: "reiben",
    text: "Das Vorzeichen vertauscht: dem Pulli fehlen Elektronen, seine Ladung ist positiv.",
    antwort: (t) => -(num(t, "k1") + num(t, "k2")),
  },
  {
    art: "influenz",
    text: "Der Schnipsel ist neutral, also passiert nichts: Die Elektronen bleiben gleichmäßig verteilt.",
    antwort: (t) => num(t, "gleich"),
  },
  {
    art: "influenz",
    text: "„Ballon zieht an“: Die Elektronen gehen immer auf die Seite zum Ballon, gleich wie er geladen ist.",
    antwort: (t) => num(t, "zugewandt"),
  },
];

/**
 * Die Antwort, die ein Mensch nach einer Alltagsregel gibt, ohne die Seite: Plus und Minus heben sich auf (Berühren),
 * nur ein Ballon zählt (Reiben), ein neutraler Körper bleibt, wie er ist (Influenz).
 */
export function naiv(task: Task): Answer {
  return (FEHLER.find((f) => f.art === task.art) as (typeof FEHLER)[number]).antwort(task);
}

/** Eine falsche Antwort: die des naiven Lösers, sonst eine Zahl daneben. */
export function wrong(task: Task): Answer {
  const n = naiv(task);
  if (!check(task, n)) return n;
  return task.art === "influenz" ? (task.richtig + 1) % 4 : task.richtig + 7;
}

export function reason(task: Task, answer: Answer, _props?: Props, _lang?: string): string | undefined {
  if (check(task, answer)) return undefined;
  const fehler = FEHLER.filter((f) => f.art === task.art);
  const treffer = fehler.findIndex((f) => f.antwort(task) === answer);
  switch (task.art) {
    case "beruehren":
      if (treffer === 0)
        return "Plus und Minus heben sich nicht einfach auf. Zähle zuerst die Ladung jeder Kugel: Was bleibt von der Ladung beider Kugeln zusammen, wenn nichts verloren geht? Die gleich großen Kugeln teilen es sich.";
      if (treffer === 1)
        return "Das ist die Ladung beider Kugeln zusammen. Nach dem Berühren sind es zwei gleich große Kugeln, die sich diese Ladung teilen.";
      return "Zähle bei jeder Kugel die „+“ und die „−“: Ladung = Zahl der „+“ minus Zahl der „−“. Beim Berühren geht keine Ladung verloren, und gleich große Kugeln teilen sie gleich auf.";
    case "reiben":
      if (treffer === 0)
        return "Du hast nur die Elektronen eines Ballons gezählt. Der Pulli hat an beide Ballons Elektronen abgegeben.";
      if (treffer === 1)
        return "Prüfe das Vorzeichen. Woher haben die Ballons ihre überzähligen Elektronen? Was bedeutet das für den Pulli?";
      return "Beim Reiben entsteht keine Ladung, sie wandert nur. Bestimme die Ladung jedes Ballons im Bild. Welche Ladung muss der Pulli dann haben, damit alles zusammen wieder so viel ist wie vorher?";
    default:
      return "Lies zuerst im Bild ab: Ist der Ballon geladen, und mit welchem Vorzeichen? Berührt er den Schnipsel oder ist er nur nah? Dann denk an die Merke-Regeln für gleichnamige und ungleichnamige Ladungen und an das, was bei einer Berührung geschieht.";
  }
}

/** Die Zahlen der Aufgabe als Text, für alle ohne die Zeichnung (und für den Tutor). */
export const angaben = (task: Task): string =>
  task.koerper
    .map(
      (k) =>
        `${k.name}: ${zahl(k.plus, 0)} Atomrümpfe (+) und ${zahl(k.minus, 0)} Elektronen (−)${k.form === "schnipsel" ? ", als Ganzes neutral" : ""}.`,
    )
    .join(" ");

export const show = (answer: Answer, task?: Task, _props?: Props, _lang?: string): string =>
  task && task.art === "influenz" ? (task.optionen[answer] ?? "") : ladungText(answer);

export function describe(task: Task, props: Props, _lang: string): { task: string; solution: string } {
  const optionen =
    task.optionen.length > 0 ? ` Optionen: ${task.optionen.map((o, i) => `${i + 1}. ${o}`).join("; ")}.` : "";
  return {
    task: `${props.frage} ${angaben(task)}${optionen}`,
    solution: show(task.richtig, task),
  };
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
  beruehren:
    "Zwei gleich große Metallkugeln aus „+“ und „−“, jede anders geladen. Sie werden berührt und wieder getrennt. Das Kind gibt die Ladung jeder Kugel danach in e an (Zahl, Minus bei negativer Ladung).",
  reiben:
    "Zwei Ballons, die am selben neutralen Pulli gerieben wurden, mit ihren „+“ und „−“. Das Kind gibt die Ladung des Pullis in e an (Zahl, Minus bei negativer Ladung).",
  influenz:
    "Ein Ballon (negativ, positiv oder ungeladen; nah oder berührend) kommt an einen neutralen Papierschnipsel. Das Kind wählt, was mit den Elektronen im Schnipsel geschieht (eine von vier Aussagen).",
};

export const about = {
  task: Object.values(ABOUT).join(" Oder: "),
  answer: "Eine Zahl in e (Komma oder Punkt; Minus bei negativer Ladung) oder die gewählte Aussage; danach „Prüfen“.",
  correct:
    "Richtig ist die Ladung nach der Regel „Ladung = Zahl der + minus Zahl der −“, mit Erhaltung der Gesamtladung; bei der Influenz die Verschiebung, die zum Vorzeichen des Ballons passt; ungeladen: nichts; Berührung: Elektronen gehen über.",
  mistakes: FEHLER.map((f) => f.text),
};
