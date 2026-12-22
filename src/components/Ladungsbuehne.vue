<script setup lang="ts">
// Die Ladungsbühne: Körper (Ballon, Pulli, Kugeln, ein Papierschnipsel) aus Zeichen. Ein „+“ ist ein Atomrumpf und
// bleibt am Platz, ein „−“ ist ein Elektron. Beim Reiben wandern Elektronen von einem Körper zum anderen, in Echtzeit,
// eines nach dem anderen. Sie ist nur eine Anzeige; die Rechnung steht in Strom.ts, dieselbe, mit der die
// Aufgabenkomponente prüft.
//
// Beispiel: <Ladungsbuehne name="…" :koerper="[{ name: 'Pulli', plus: 8, minus: 8, form: 'eckig' }, { name: 'Ballon', plus: 6, minus: 6, form: 'rund' }]" :uebertrag="{ von: 0, nach: 1, anzahl: 3 }" />
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { SPALTEN, jetzt, kraft, ladung, reibenFortschritt, reibenZeit, zeilen } from "./Strom.ts";

interface Teil {
  name: string;
  plus: number;
  minus: number;
  /** rund (Ballon, Kugel), eckig (Pulli), schnipsel (kleines Stück Papier) oder atom (Kern in der Mitte, Elektronen auf einem Ring; `plus` ist die Ladung des Kerns). */
  form: "rund" | "eckig" | "schnipsel" | "atom";
  /** Beim Schnipsel: Die Elektronen sammeln sich auf der Seite zum Nachbarn („nah“) oder davon weg („fern“). */
  versch: "gleich" | "nah" | "fern";
}

const props = defineProps<{
  /** Was die Bühne zeigt, für Bildschirmleser. */
  name: string;
  /** Die Körper von links nach rechts (höchstens drei). */
  koerper: Teil[];
  /** Elektronen wandern vom Körper `von` zum Körper `nach` (Zahl in der Reihenfolge von links, ab 0). */
  uebertrag?: { von: number; nach: number; anzahl: number };
  /** Schreibt die Kraft zwischen den ersten beiden Körpern unter das Bild. */
  zeigeKraft?: boolean;
  /** Schreibt die Ladung unter jeden Körper. */
  zeigeLadung?: boolean;
  /** Zählt hoch, wenn der Übertrag in Echtzeit vorgeführt werden soll. */
  abspielen?: number;
  /** Der Übertrag ist von Anfang an fertig. */
  fertig?: boolean;
  /** Blendet die Knöpfe aus. */
  ohneKnopf?: boolean;
}>();

const W = 320;
const H = 205;
const ms = ref(0);
const laeuft = ref(false);
let uhr: ReturnType<typeof setInterval> | undefined;
let ruhig = false;

const n = computed(() => props.koerper.length);
const anzahl = computed(() => props.uebertrag?.anzahl ?? 0);
const ende = computed(() => reibenZeit(anzahl.value));

function stoppen(): void {
  if (uhr !== undefined) clearInterval(uhr);
  uhr = undefined;
  laeuft.value = false;
}
function los(): void {
  stoppen();
  if (ruhig || anzahl.value === 0) {
    ms.value = Infinity;
    return;
  }
  ms.value = 0;
  laeuft.value = true;
  // die Zeit kommt von der Uhr, nicht vom Zählen der Bilder: so läuft die Bühne in Echtzeit
  const start = jetzt();
  uhr = setInterval(() => {
    ms.value = jetzt() - start;
    if (ms.value >= ende.value) stoppen();
  }, 16);
}
function zurueck(): void {
  stoppen();
  ms.value = 0;
}
watch(
  () => props.abspielen,
  () => los(),
);
watch(
  () => props.koerper,
  () => {
    stoppen();
    ms.value = props.fertig ? Infinity : 0;
  },
);
onMounted(() => {
  ruhig = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // bei reduzierter Bewegung steht der Anfang still; „Reiben“ zeigt den Endzustand sofort
  if (props.fertig) ms.value = Infinity;
});
onBeforeUnmount(stoppen);

const fortschritt = computed(() => reibenFortschritt(anzahl.value, ms.value));

/** Die Körper mit ihren Maßen im Bild. */
const BREITE = 96;
const rahmen = computed(() => {
  const k = n.value;
  const platz = W / k;
  return props.koerper.map((t, i) => {
    const schnipsel = t.form === "schnipsel";
    const w = schnipsel ? Math.min(platz - 16, 84) : Math.min(platz - 14, k === 1 ? 140 : k === 2 ? 132 : BREITE);
    const h = schnipsel ? 44 : 118;
    const x = platz * i + (platz - w) / 2;
    const y = schnipsel ? 14 + (118 - h) / 2 : 14;
    return { x, y, w, h, mitte: platz * i + platz / 2 };
  });
});

interface Marke {
  x: number;
  y: number;
  zeichen: "+" | "−";
  /** Index, wenn es ein wanderndes Elektron ist. */
  wanderer?: number;
  /** Ein Elektron in der Hülle eines Atoms: mit Kreis, damit es sich vom Ring abhebt. */
  kreis?: boolean;
}

/** Position der Zelle `i` eines Körpers (Mitte). */
function zelle(i: number, idx: number): { x: number; y: number; dx: number } {
  const r = rahmen.value[idx]!;
  const t = props.koerper[idx]!;
  const maxZ = Math.max(t.plus, t.minus, props.uebertrag && idx === props.uebertrag.nach ? t.minus + anzahl.value : 0);
  const zl = zeilen({ plus: maxZ, minus: maxZ });
  const zw = r.w / SPALTEN;
  const zh = Math.min(24, (r.h - 10) / zl);
  const col = i % SPALTEN;
  const row = Math.floor(i / SPALTEN);
  return {
    x: r.x + zw * (col + 0.5),
    y: r.y + (r.h - zl * zh) / 2 + zh * (row + 0.5) + 4,
    dx: Math.min(7, zw / 4),
  };
}

const marken = computed<Marke[]>(() => {
  const ergebnis: Marke[] = [];
  props.koerper.forEach((t, idx) => {
    const r = rahmen.value[idx]!;
    if (t.form === "schnipsel") {
      if (t.versch === "gleich") {
        // gleichmäßig verteilt: „+“ und „−“ abwechselnd in einer Zeile
        const reihe: ("+" | "−")[] = [];
        for (let i = 0; i < Math.max(t.plus, t.minus); i++) {
          if (i < t.plus) reihe.push("+");
          if (i < t.minus) reihe.push("−");
        }
        reihe.forEach((zeichen, i) =>
          ergebnis.push({ x: r.x + (r.w * (i + 1)) / (reihe.length + 1), y: r.y + 26, zeichen }),
        );
      } else {
        // der Nachbar steht rechts, wenn dies der erste Körper ist, sonst links; „nah“: die „−“ liegen auf der Seite des Nachbarn
        const nachbarLinks = idx > 0;
        const minusLinks = t.versch === "nah" ? nachbarLinks : !nachbarLinks;
        const reihe: ("+" | "−")[] = [...Array<"+">(t.plus).fill("+"), ...Array<"−">(t.minus).fill("−")];
        if (minusLinks) reihe.reverse();
        reihe.forEach((zeichen, i) =>
          ergebnis.push({ x: r.x + (r.w * (i + 1)) / (reihe.length + 1), y: r.y + 26, zeichen }),
        );
      }
      return;
    }
    if (t.form === "atom") {
      const radius = Math.min(r.w, r.h) / 2 - 8;
      for (let i = 0; i < t.minus; i++) {
        const w = (2 * Math.PI * i) / t.minus - Math.PI / 2;
        ergebnis.push({
          x: r.x + r.w / 2 + radius * Math.cos(w),
          y: r.y + r.h / 2 + radius * Math.sin(w) + 5,
          zeichen: "−",
          kreis: true,
        });
      }
      return;
    }
    const ue = props.uebertrag;
    const abgabe = ue && ue.von === idx ? ue.anzahl : 0;
    for (let i = 0; i < t.plus; i++) {
      const z = zelle(i, idx);
      ergebnis.push({ x: z.x - z.dx, y: z.y, zeichen: "+" });
    }
    // feste Elektronen: beim Absender die, die bleiben; beim Empfänger alle, die schon da waren
    const bleiben = t.minus - abgabe;
    for (let i = 0; i < bleiben; i++) {
      const z = zelle(i, idx);
      ergebnis.push({ x: z.x + z.dx, y: z.y, zeichen: "−" });
    }
  });
  // wandernde Elektronen
  const ue = props.uebertrag;
  if (ue) {
    const von = props.koerper[ue.von]!;
    const nach = props.koerper[ue.nach]!;
    fortschritt.value.forEach((p, j) => {
      const a = zelle(von.minus - 1 - j, ue.von);
      const b = zelle(nach.minus + j, ue.nach);
      const ax = a.x + a.dx;
      const bx = b.x + b.dx;
      // die Absender-Zeile hat vor dem Übertrag mehr Elektronen: `von.minus` zählt vor dem Reiben
      const q = p >= 1 ? 1 : p;
      ergebnis.push({
        x: ax + (bx - ax) * q,
        y: a.y + (b.y - a.y) * q - Math.sin(q * Math.PI) * 14,
        zeichen: "−",
        wanderer: j,
      });
    });
  }
  return ergebnis;
});

/** Zählt die Ladung der Körper so, wie sie im Bild gerade stehen (vor und nach dem Übertrag). */
const zustand = computed(() => {
  const ue = props.uebertrag;
  const fertigZahl = fortschritt.value.filter((p) => p >= 1).length;
  return props.koerper.map((t, idx) => {
    if (!ue) return t.plus - t.minus;
    if (idx === ue.von) return ladung({ plus: t.plus, minus: t.minus }) + fertigZahl;
    if (idx === ue.nach) return ladung({ plus: t.plus, minus: t.minus }) - fertigZahl;
    return ladung(t);
  });
});

const kraftText = computed(() => {
  if (!props.zeigeKraft || n.value < 2) return "";
  const k = kraft(zustand.value[0]!, zustand.value[1]!);
  return k === "an" ? "Sie ziehen sich an." : k === "ab" ? "Sie stoßen sich ab." : "Sie spüren keine Kraft.";
});
const ladungsText = (q: number): string => (q > 0 ? `+${q} e` : q < 0 ? `−${-q} e` : "0 e");
const fertigLauf = computed(() => ms.value >= ende.value);
const knopfZeigen = computed(() => !props.ohneKnopf && props.uebertrag !== undefined && anzahl.value > 0);
</script>

<template>
  <div class="buehne">
    <svg :viewBox="`0 0 ${W} ${H}`" role="img" :aria-label="name">
      <g v-for="(t, i) in koerper" :key="i">
        <g v-if="t.form === 'atom'">
          <circle
            class="form ring"
            :cx="rahmen[i]!.mitte"
            :cy="rahmen[i]!.y + rahmen[i]!.h / 2"
            :r="Math.min(rahmen[i]!.w, rahmen[i]!.h) / 2 - 8"
          />
          <circle class="form kern" :cx="rahmen[i]!.mitte" :cy="rahmen[i]!.y + rahmen[i]!.h / 2" r="17" />
          <text class="marke" :x="rahmen[i]!.mitte" :y="rahmen[i]!.y + rahmen[i]!.h / 2 + 5" text-anchor="middle">
            +{{ t.plus }}
          </text>
        </g>
        <rect
          v-else-if="t.form === 'rund'"
          class="form"
          :x="rahmen[i]!.x - 4"
          :y="rahmen[i]!.y"
          :width="rahmen[i]!.w + 8"
          :height="rahmen[i]!.h"
          rx="38"
        />
        <rect
          v-else
          class="form"
          :class="{ schnipsel: t.form === 'schnipsel' }"
          :x="rahmen[i]!.x"
          :y="rahmen[i]!.y"
          :width="rahmen[i]!.w"
          :height="rahmen[i]!.h"
          rx="8"
        />
        <text class="name" :x="rahmen[i]!.mitte" :y="14 + 118 + 18" text-anchor="middle">{{ t.name }}</text>
        <text v-if="zeigeLadung" class="ladung" :x="rahmen[i]!.mitte" :y="14 + 118 + 36" text-anchor="middle">
          {{ ladungsText(zustand[i]!) }}
        </text>
      </g>
      <circle
        v-for="(m, i) in marken.filter((x) => x.kreis)"
        :key="`k${i}`"
        class="huelle-elektron"
        :cx="m.x"
        :cy="m.y - 5"
        r="8"
      />
      <text
        v-for="(m, i) in marken"
        :key="i"
        class="marke"
        :class="{ plus: m.zeichen === '+', minus: m.zeichen === '−', wandert: m.wanderer !== undefined }"
        :x="m.x"
        :y="m.y"
        text-anchor="middle"
      >
        {{ m.zeichen }}
      </text>
      <text v-if="kraftText" class="kraft" :x="W / 2" :y="H - 6" text-anchor="middle">{{ kraftText }}</text>
    </svg>
    <div v-if="knopfZeigen" class="knoepfe">
      <button type="button" @click="los">
        {{ laeuft ? "Läuft …" : fertigLauf && ms > 0 ? "Noch einmal ansehen" : "Reiben" }}
      </button>
      <button v-if="ms > 0" type="button" @click="zurueck">Zurück zum Anfang</button>
    </div>
  </div>
</template>

<style scoped>
.buehne {
  display: grid;
  gap: 0.5rem;
  max-width: 40rem;
}
svg {
  width: 100%;
  height: auto;
  border: 1px solid var(--page-border);
  border-radius: 0.25rem;
  background: var(--page-surface);
  color: var(--page-text);
}
.form {
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
}
.form.ring {
  stroke-dasharray: 3 4;
  stroke-width: 1;
}
.form.kern {
  stroke-width: 2.5;
}
.form.schnipsel {
  stroke-dasharray: 5 3;
}
.marke {
  font-size: 15px;
  font-weight: 700;
  fill: currentColor;
}
.huelle-elektron {
  fill: var(--page-background);
  stroke: currentColor;
  stroke-width: 1.5;
}
.marke.wandert {
  fill: var(--page-accent);
  text-decoration: underline;
}
.name {
  font-size: 12.5px;
  fill: currentColor;
}
.ladung {
  font-size: 12.5px;
  font-weight: 700;
  fill: currentColor;
}
.kraft {
  font-size: 13px;
  font-weight: 700;
  fill: currentColor;
}
.knoepfe {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
button {
  min-height: 2.75rem;
  padding: 0 1rem;
  border: 1px solid var(--page-border);
  border-radius: 0.25rem;
  background: var(--page-accent);
  color: var(--page-on-accent);
  font: inherit;
  cursor: pointer;
}
</style>
