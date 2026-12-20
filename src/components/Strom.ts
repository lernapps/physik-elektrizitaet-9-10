// Rechenkern der Komponenten: gemeinsame Hilfen, Ladung, Elektronen im Draht, Widerstand, Haus. Rein und deterministisch:
// gleicher Seed, gleiche Aufgabe. Anzeige und Prüfung rechnen mit diesem Code. Alle Größen in SI-Einheiten (V, A, Ω, W, s).

/** Ein Zufallsgenerator mit festem Seed (mulberry32): gleicher Seed, gleiche Folge. */
export function zufall(seed: number): () => number {
  let a = (seed * 2654435761) >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Eine ganze Zahl von `von` bis `bis` (mit), in Schritten. */
export const ganz = (next: () => number, von: number, bis: number, schritt = 1): number =>
  von + schritt * Math.floor(next() * (Math.floor((bis - von) / schritt) + 1));

export const wahl = <T>(next: () => number, liste: readonly T[]): T => liste[Math.floor(next() * liste.length)] as T;

/** Die Liste in einer Reihenfolge, die nur vom Zufallsgenerator abhängt. */
export function mische<T>(next: () => number, liste: readonly T[]): T[] {
  const a = [...liste];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [a[i], a[j]] = [a[j] as T, a[i] as T];
  }
  return a;
}

export const rund = (wert: number, stellen = 2): number => {
  const f = 10 ** stellen;
  return Math.round(wert * f) / f;
};

/** Eine Zahl mit Dezimalkomma, auf `stellen` Stellen gerundet, ohne überflüssige Nullen. */
export function zahl(wert: number, stellen = 1): string {
  const g = rund(wert, stellen);
  return String(Object.is(g, -0) ? 0 : g).replace(".", ",");
}

/** Die Ladung mit Vorzeichen als Text: „+2 e“, „−3 e“, „0 e“. */
export const ladungText = (q: number): string => (q > 0 ? `+${q} e` : q < 0 ? `−${-q} e` : "0 e");

/** Das Minuszeichen des Textes (U+2212), so wie die Seite es zeigt. */
export const MINUS = "−";

/** Gibt es eine Uhr in Millisekunden, die mit der wirklichen Zeit läuft? Einzige Stelle für die Echtzeit der Komponenten. */
export const jetzt = (): number => performance.now();

// ---------------------------------------------------------------------------------------------------------------
// Ladung: ein Körper hat `plus` positive Ladungen in den Atomrümpfen und `minus` Elektronen. Ladung q = plus − minus,
// in Elementarladungen e. Beim Reiben wandern nur Elektronen.

export interface Koerper {
  plus: number;
  minus: number;
}

export const ladung = (k: Koerper): number => k.plus - k.minus;

/** Zwei gleiche Metallkugeln berühren sich: die Ladung verteilt sich gleichmäßig. */
export const nachBeruehren = (a: Koerper, b: Koerper): number => (ladung(a) + ladung(b)) / 2;

/** Zeit für ein Elektron beim Reiben in s, und der Abstand, mit dem das nächste startet. Echtzeit. */
export const REIBEN_DAUER = 0.8;
export const REIBEN_ABSTAND = 0.5;

/** Wie weit jedes der `n` Elektronen nach `ms` Millisekunden ist: 0 = beim Pulli, 1 = am Ballon. */
export function reibenFortschritt(n: number, ms: number): number[] {
  return Array.from({ length: n }, (_, j) => Math.min(1, Math.max(0, (ms / 1000 - j * REIBEN_ABSTAND) / REIBEN_DAUER)));
}

/** Wie lange das Reiben von `n` Elektronen dauert, in ms. */
export const reibenZeit = (n: number): number => (n <= 0 ? 0 : ((n - 1) * REIBEN_ABSTAND + REIBEN_DAUER) * 1000);

/** Die Kraft zwischen zwei Körpern mit den Ladungen `a` und `b`: ein geladener Körper zieht einen neutralen an (Influenz). */
export type Kraft = "an" | "ab" | "keine";
export function kraft(a: number, b: number): Kraft {
  if (a === 0 && b === 0) return "keine";
  if (a === 0 || b === 0) return "an";
  return a * b > 0 ? "ab" : "an";
}

/** Wohin sich die Elektronen eines neutralen Schnipsels verschieben, wenn ein Körper mit der Ladung `q` nah ist. */
export const influenz = (q: number): "nah" | "fern" | "gleich" => (q < 0 ? "fern" : q > 0 ? "nah" : "gleich");

/** Zellen eines Körpers: 3 Spalten; Zelle `i` hat ein „+“ (Atomrumpf) und ein „−“ (Elektron). */
export const SPALTEN = 3;
export const zeilen = (k: Koerper): number => Math.max(1, Math.ceil(Math.max(k.plus, k.minus) / SPALTEN));
