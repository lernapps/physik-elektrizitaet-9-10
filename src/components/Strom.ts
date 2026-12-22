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

// ---------------------------------------------------------------------------------------------------------------
// Widerstand eines Drahtes und die Elektronen-Lupe

export type Material = "kupfer" | "eisen" | "konstantan";
/** Spezifischer Widerstand in Ω · mm² / m (gerundet). */
export const RHO: Record<Material, number> = { kupfer: 0.017, eisen: 0.1, konstantan: 0.5 };
export const MATERIALNAME: Record<Material, string> = { kupfer: "Kupfer", eisen: "Eisen", konstantan: "Konstantan" };

/** Widerstand eines Drahtes in Ω aus Material, Länge in m und Querschnitt in mm². */
export const drahtWiderstand = (material: Material, laenge: number, querschnitt: number): number =>
  (RHO[material] * laenge) / querschnitt;

/** Eine Glühlampe: Die Stromstärke wächst langsamer als die Spannung, der Widerstand steigt mit der Wärme. */
export const LAMPE_U = 6;
export const LAMPE_I = 0.3;
export const lampeStrom = (u: number): number => (u <= 0 ? 0 : LAMPE_I * (u / LAMPE_U) ** 0.6);

/** Die Lupe: Atomrümpfe auf einem festen Gitter, Elektronen dazwischen. Maße in Bildpunkten. */
export const LUPE = { x0: 16, breite: 288, zeile: 22, abstand: 36, schwingung: 2, ausschlag: 22 };
/** Die Zeilen im Bild für einen Querschnitt in mm²: eine Zeile je 0,1 mm², dicker heißt mehr Zeilen. */
export const lupeZeilen = (querschnitt: number): number => Math.min(5, Math.max(1, Math.round(querschnitt * 10)));
/** Elektronen je Zeile im Bild: gleich viele, die Dichte ist in jedem Draht gleich. */
export const ELEKTRONEN_JE_ZEILE = LUPE.breite / LUPE.abstand;

/**
 * Das Tempo der Elektronen im Bild in Bildpunkten je Sekunde: ∝ I / Querschnitt.
 * shortcut: höchstens 90, damit die Bewegung lesbar bleibt; bei sehr kleinem Widerstand und hoher Spannung ist das Tempo
 * dann nicht mehr proportional. Die Seiten stellen 1 bis 12 V bei 5 Ω ein (höchstens 80).
 */
export const lupeTempo = (strom: number, zeilen: number): number => Math.min(90, (100 * strom) / zeilen);

export type Modus = "gleich" | "wechsel" | "ruhe";

/** Ein Elektron: Anfangsort x0 (Bildpunkte, ab Drahtanfang), Zeile, Phase des Zickzacks. */
export interface Elektron {
  x0: number;
  zeile: number;
  phase: number;
}
export function elektronen(zeilen: number): Elektron[] {
  const liste: Elektron[] = [];
  for (let z = 0; z < zeilen; z++)
    for (let j = 0; j < ELEKTRONEN_JE_ZEILE; j++)
      liste.push({
        x0: (j * LUPE.abstand + ((z * 13 + 7) % LUPE.abstand)) % LUPE.breite,
        zeile: z,
        phase: z * 1.7 + j,
      });
  return liste;
}

/** Der Ort eines Elektrons nach `ms` Millisekunden: x ab Drahtanfang, y als Abstand von der Zeilenmitte. Echtzeit. */
export function lupeOrt(
  e: Elektron,
  ms: number,
  modus: Modus,
  tempo: number,
  richtung: 1 | -1,
): { x: number; y: number } {
  const t = ms / 1000;
  let x = e.x0;
  if (modus === "gleich") x = (((e.x0 + richtung * tempo * t) % LUPE.breite) + LUPE.breite) % LUPE.breite;
  if (modus === "wechsel")
    x = Math.min(LUPE.breite - 6, Math.max(6, e.x0 + LUPE.ausschlag * Math.sin((2 * Math.PI * t) / LUPE.schwingung)));
  // Das Zickzack zwischen den Atomrümpfen: eine Welle je Gitterabstand
  const y = 4 * Math.sin((2 * Math.PI * x) / LUPE.abstand + e.phase);
  return { x, y };
}

/** Wie viele Elektronen seit dem Start den Zählstrich bei `xc` überquert haben (Richtung nach rechts). */
export function ueberStrich(liste: Elektron[], ms: number, tempo: number, xc: number): number {
  const weg = (tempo * ms) / 1000;
  return liste.reduce(
    (n, e) => n + Math.floor((e.x0 + weg - xc) / LUPE.breite) - Math.floor((e.x0 - xc) / LUPE.breite),
    0,
  );
}

// ---------------------------------------------------------------------------------------------------------------
// Messreihe: Spannung einstellen, Stromstärke messen

export type Quelle = "draht" | "lampe";

/** Die Stromstärke in A bei der Spannung `u` in V: Draht nach R = ρ · l / A (konstant), Lampe mit krummer Kennlinie. */
export function messStrom(quelle: Quelle, u: number, material: Material, laenge: number, querschnitt: number): number {
  return quelle === "lampe" ? lampeStrom(u) : u / drahtWiderstand(material, laenge, querschnitt);
}

const SCHRITTE = [0.01, 0.02, 0.025, 0.05, 0.1, 0.2, 0.25, 0.5, 1, 2, 2.5, 5, 10, 20];
/** Der kleinste glatte Skalenendwert, der `x` fasst: 0,25 · 0,5 · 1 · 2 · 2,5 · 5 · 10 und so weiter. */
export const skalenEnde = (x: number): number => SCHRITTE.find((s) => s >= x) ?? Math.ceil(x);

/** Der Zeiger eines Messgerätes: Winkel in Grad (0 = senkrecht), die Skala geht von −55° bis +55°. */
export const zeigerWinkel = (wert: number, ende: number): number =>
  -55 + (110 * Math.min(Math.max(wert, 0), ende)) / ende;

/** Ein Messpunkt: Spannung in V, Stromstärke in A. */
export interface Punkt {
  u: number;
  i: number;
}

// ---------------------------------------------------------------------------------------------------------------
// Haus: Steckdosen mit 230 V, Sicherung 16 A

/** Die Netzspannung in V (Effektivwert) und der Nennstrom der Sicherung in A. */
export const NETZ = 230;
export const SICHERUNG = 16;
/** Die Leistung in W, bei der 16 A fließen: 16 A · 230 V. */
export const GRENZE_W = NETZ * SICHERUNG;
/** Wie lange die Überlast in ms dauern muss, bis die Sicherung auslöst. Vereinfachung: eine feste Zeit. */
export const UEBERLAST_MS = 2000;

export interface Geraet {
  name: string;
  /** Leistung auf dem Typenschild in W. */
  watt: number;
}

/** Die Geräte des Hauses mit ihrer Leistung auf dem Typenschild. */
export const GERAETE: readonly Geraet[] = [
  { name: "Leselampe", watt: 60 },
  { name: "Fernseher", watt: 150 },
  { name: "Computer", watt: 300 },
  { name: "Kühlschrank", watt: 120 },
  { name: "Mikrowelle", watt: 1200 },
  { name: "Toaster", watt: 800 },
  { name: "Staubsauger", watt: 1600 },
  { name: "Haartrockner", watt: 1800 },
  { name: "Bügeleisen", watt: 2200 },
  { name: "Wasserkocher", watt: 2000 },
  { name: "Heizlüfter", watt: 2000 },
  { name: "Waschmaschine", watt: 2300 },
];

/** Die Stromstärke in A, die ein Gerät aus der Steckdose zieht: I = P : U. */
export const geraetStrom = (watt: number): number => watt / NETZ;
/** Die Gesamtstromstärke in A aller laufenden Geräte (alle parallel an 230 V). */
export const gesamtStrom = (watts: readonly number[]): number => watts.reduce((s, w) => s + w, 0) / NETZ;
/** Löst die Sicherung bei dieser Gesamtleistung auf? */
export const loestAus = (watts: readonly number[]): boolean => gesamtStrom(watts) > SICHERUNG;

/** Der Zustand der Leitung: wie lange schon Überlast herrscht, und ob die Sicherung ausgelöst hat. */
export interface HausZustand {
  ueberlast: number;
  ausgeloest: boolean;
}
export const START: HausZustand = { ueberlast: 0, ausgeloest: false };

/** Ein Zeitschritt von `dt` ms: bei mehr als 16 A wächst die Überlast in Echtzeit, sonst kühlt die Leitung ab. */
export function hausSchritt(z: HausZustand, strom: number, dt: number): HausZustand {
  if (z.ausgeloest) return z;
  const ueber = strom > SICHERUNG ? z.ueberlast + dt : Math.max(0, z.ueberlast - 2 * dt);
  return { ueberlast: Math.min(ueber, UEBERLAST_MS), ausgeloest: ueber >= UEBERLAST_MS };
}

/** Die Energie in kWh: Leistung in W, Zeit in h. */
export const energieKwh = (watt: number, stunden: number): number => (watt / 1000) * stunden;
/** Die Kosten in € bei einem Preis in € je kWh. */
export const kosten = (kwh: number, preis: number): number => kwh * preis;

/**
 * Liest eine eingetippte Zahl: Komma oder Punkt, „+“ oder „−“ davor, eine Einheit dahinter („6 e“, „+6e“, „7,84 €“,
 * „125 Ω“). Gibt `undefined` zurück, wenn keine Zahl dasteht.
 */
export function zahlLesen(eingabe: string): number | undefined {
  const t = eingabe
    .trim()
    .replace(/[−–]/g, "-")
    .replace(/\s*(e|C|A|mA|V|W|kW|kWh|Wh|Ω|Ohm|€|Euro|h|mal)\s*$/i, "")
    .replace(/\s+/g, "")
    .replace(",", ".");
  if (t === "" || !/^[+-]?(\d+(\.\d*)?|\.\d+)$/.test(t)) return undefined;
  return Number(t);
}
