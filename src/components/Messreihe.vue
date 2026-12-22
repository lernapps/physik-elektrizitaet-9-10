<script setup lang="ts">
// Die Messreihe: Spannung einstellen, an Voltmeter und Amperemeter (Zeiger und Skala) ablesen, den Messpunkt ins U-I-
// Diagramm eintragen. Ein Draht (Material, Länge, Querschnitt) oder eine Glühlampe. Mit `punkte` zeigt sie nur das
// Diagramm mit diesen Punkten (für Aufgaben). Sie ist nur eine Anzeige: die Rechnung steht in Strom.ts, dieselbe, mit der
// die Aufgabenkomponente prüft.
//
// Beispiel: <Messreihe name="…" quelle="draht" :stellbar="['laenge', 'dicke']" />
import { computed, ref, watch } from "vue";
import { MATERIALNAME, messStrom, skalenEnde, zahl, zeigerWinkel } from "./Strom.ts";
import type { Material, Punkt, Quelle } from "./Strom.ts";

type Stell = "quelle" | "laenge" | "dicke" | "material";

const props = defineProps<{
  /** Was die Messreihe zeigt, für Bildschirmleser. */
  name: string;
  quelle?: Quelle;
  material?: Material;
  /** Länge in m. */
  laenge?: number;
  /** Querschnitt in mm². */
  dicke?: number;
  /** Was Lernende ändern dürfen. */
  stellbar?: Stell[];
  /** Feste Skala des Amperemeters und der I-Achse in A, damit Kennlinien verschiedener Bauteile vergleichbar bleiben. */
  stromSkala?: number;
  /** Spannung am Ende der Achse in V. */
  umax?: number;
  /** Nur das Diagramm mit diesen Punkten (Spannung in V, Stromstärke in der Einheit der Achse). */
  punkte?: Punkt[];
  /** Einheit der Stromstärke-Achse im Diagramm. */
  einheit?: "A" | "mA";
  /** Ende der Stromstärke-Achse in `einheit`. */
  imax?: number;
  /** Die Achsen tragen Zahlen. */
  ohneZahlen?: boolean;
  /** Eine Linie vom Ursprung durch die Punkte. */
  linie?: boolean;
  /** Eine Überschrift im Diagramm, zum Beispiel „Reihe A“. */
  titel?: string;
}>();

const W = 320;
const quelle = ref<Quelle>(props.quelle ?? "draht");
const material = ref<Material>(props.material ?? "konstantan");
const laenge = ref(props.laenge ?? 2);
const dicke = ref(props.dicke ?? 0.2);
const u = ref(6);
const aufgenommen = ref<Punkt[]>([]);
const mitLinie = ref(props.linie ?? false);
const umax = computed(() => props.umax ?? 12);
const statisch = computed(() => props.punkte !== undefined);
const kann = (s: Stell): boolean => props.stellbar?.includes(s) ?? false;
watch([quelle, material, laenge, dicke], () => {
  aufgenommen.value = [];
});

const strom = computed(() => messStrom(quelle.value, u.value, material.value, laenge.value, dicke.value));
// dieselben Angaben wie im Bild, für Bildschirmleser
const vorlesen = computed(() => `Voltmeter: ${zahl(u.value, 1)} V. Amperemeter: ${zahl(strom.value, 3)} A.`);
// Der Skalenendwert des Amperemeters passt zum Bauteil: bei der höchsten Spannung noch im Bereich
const stromEnde = computed(
  () =>
    props.stromSkala ??
    skalenEnde(messStrom(quelle.value, umax.value, material.value, laenge.value, dicke.value) * 1.05),
);

function aufnehmen(): void {
  const rest = aufgenommen.value.filter((p) => p.u !== u.value);
  aufgenommen.value = [...rest, { u: u.value, i: strom.value }].sort((a, b) => a.u - b.u);
}
function loeschen(): void {
  aufgenommen.value = [];
}

// Messgeräte
const R = 76;
const geraete = computed(() => [
  { x: 5, buchstabe: "V", wert: u.value, ende: umax.value, einheit: "V", titel: "Voltmeter" },
  { x: 165, buchstabe: "A", wert: strom.value, ende: stromEnde.value, einheit: "A", titel: "Amperemeter" },
]);
const winkel = (g: { wert: number; ende: number }): number => zeigerWinkel(g.wert, g.ende);
const ort = (g: { x: number }, grad: number, radius: number): { x: number; y: number } => ({
  x: g.x + 75 + radius * Math.sin((grad * Math.PI) / 180),
  y: 92 - radius * Math.cos((grad * Math.PI) / 180) + 10,
});
/** Zahl der kleinen Teile der Skala: 24 bei 12 V (Zahlen alle 2 V), sonst 20 (fünf Zahlen). */
const teile = (g: { ende: number }): number => (g.ende === 12 ? 24 : 20);
const striche = (g: { x: number; ende: number }) =>
  Array.from({ length: teile(g) + 1 }, (_, k) => {
    const grad = -55 + (110 * k) / teile(g);
    const gross = k % 4 === 0;
    const a = ort(g, grad, R);
    const b = ort(g, grad, gross ? R - 10 : R - 5);
    const t = ort(g, grad, R + 12);
    return { a, b, t, gross, text: gross ? zahl((g.ende * k) / teile(g), 2) : "" };
  });

// Diagramm
const oben = computed(() => (statisch.value ? (props.titel ? 30 : 8) : 150));
const dh = computed(() => (statisch.value ? 150 : 128));
const hoehe = computed(() => oben.value + dh.value + 44 + (statisch.value ? 0 : 0));
const X0 = 50;
const DB = 258;
const einheit = computed(() => props.einheit ?? "A");
const yEnde = computed(() => (statisch.value ? (props.imax ?? 1) : stromEnde.value));
const alle = computed<Punkt[]>(() => (statisch.value ? (props.punkte ?? []) : aufgenommen.value));
const px = (uu: number): number => X0 + (DB * uu) / umax.value;
const py = (ii: number): number => oben.value + dh.value - (dh.value * ii) / yEnde.value;
const xTicks = computed(() => Array.from({ length: umax.value / 2 + 1 }, (_, k) => k * 2));
const yTicks = computed(() => Array.from({ length: 6 }, (_, k) => (yEnde.value * k) / 5));
const linienPunkte = computed(() =>
  [{ u: 0, i: 0 }, ...[...alle.value].sort((a, b) => a.u - b.u)].map((p) => `${px(p.u)},${py(p.i)}`).join(" "),
);
const yText = computed(() => (statisch.value ? `I in ${einheit.value}` : "I in A"));
const nameLampe = computed(() => (quelle.value === "lampe" ? "Glühlampe" : `${MATERIALNAME[material.value]}-Draht`));
</script>

<template>
  <div class="messreihe">
    <svg :viewBox="`0 0 ${W} ${hoehe}`" role="img" :aria-label="`${name} ${vorlesen}`">
      <g v-if="!statisch">
        <g v-for="g in geraete" :key="g.buchstabe">
          <path
            class="bogen"
            :d="`M ${ort(g, -55, R).x} ${ort(g, -55, R).y} A ${R} ${R} 0 0 1 ${ort(g, 55, R).x} ${ort(g, 55, R).y}`"
          />
          <g v-for="(s, k) in striche(g)" :key="k">
            <line class="skala" :x1="s.a.x" :y1="s.a.y" :x2="s.b.x" :y2="s.b.y" :class="{ gross: s.gross }" />
            <text v-if="s.gross" class="zahl" :x="s.t.x" :y="s.t.y + 4" text-anchor="middle">{{ s.text }}</text>
          </g>
          <text class="geraet" :x="g.x + 75" y="132" text-anchor="middle">{{ g.titel }} in {{ g.einheit }}</text>
          <line
            class="zeiger"
            :x1="g.x + 75"
            :y1="102"
            :x2="ort(g, winkel(g), R - 8).x"
            :y2="ort(g, winkel(g), R - 8).y"
          />
          <circle class="achse" :cx="g.x + 75" cy="102" r="4" />
        </g>
      </g>
      <text v-if="titel" class="titel" :x="X0" :y="16">{{ titel }}</text>
      <!-- Achsen -->
      <line class="achse-linie" :x1="X0" :y1="oben + dh" :x2="X0 + DB" :y2="oben + dh" />
      <line class="achse-linie" :x1="X0" :y1="oben" :x2="X0" :y2="oben + dh" />
      <g v-for="t in xTicks" :key="`x${t}`">
        <line class="skala" :x1="px(t)" :y1="oben + dh" :x2="px(t)" :y2="oben + dh + 4" />
        <text v-if="!ohneZahlen" class="zahl" :x="px(t)" :y="oben + dh + 17" text-anchor="middle">{{ t }}</text>
      </g>
      <g v-for="t in yTicks" :key="`y${t}`">
        <line class="skala" :x1="X0 - 4" :y1="py(t)" :x2="X0" :y2="py(t)" />
        <text v-if="!ohneZahlen" class="zahl" :x="X0 - 7" :y="py(t) + 4" text-anchor="end">{{ zahl(t, 3) }}</text>
      </g>
      <text class="zahl" :x="X0 + DB / 2" :y="oben + dh + 36" text-anchor="middle">U in V</text>
      <text class="zahl" :x="2" :y="oben + dh / 2" text-anchor="start" :transform="`rotate(-90 12 ${oben + dh / 2})`">
        {{ yText }}
      </text>
      <polyline v-if="mitLinie && alle.length > 0" class="linie" :points="linienPunkte" />
      <g v-for="(p, k) in alle" :key="k">
        <line class="punkt" :x1="px(p.u) - 5" :y1="py(p.i) - 5" :x2="px(p.u) + 5" :y2="py(p.i) + 5" />
        <line class="punkt" :x1="px(p.u) - 5" :y1="py(p.i) + 5" :x2="px(p.u) + 5" :y2="py(p.i) - 5" />
      </g>
    </svg>
    <div v-if="!statisch" class="regler">
      <p class="bauteil">
        Bauteil: {{ nameLampe
        }}<span v-if="quelle === 'draht'">, {{ zahl(laenge, 1) }} m, {{ zahl(dicke, 1) }} mm²</span>
      </p>
      <label>
        <span>Spannung: {{ zahl(u, 0) }} V</span>
        <input v-model.number="u" type="range" min="0" :max="umax" step="1" />
      </label>
      <div class="knoepfe">
        <button type="button" @click="aufnehmen">Messpunkt aufnehmen</button>
        <button type="button" :disabled="aufgenommen.length === 0" @click="loeschen">Punkte löschen</button>
        <label class="haken"><input v-model="mitLinie" type="checkbox" /> <span>Linie durch die Punkte</span></label>
      </div>
      <div v-if="kann('quelle')" class="gruppe" role="group" aria-label="Bauteil">
        <button type="button" :aria-pressed="quelle === 'draht'" @click="quelle = 'draht'">Draht</button>
        <button type="button" :aria-pressed="quelle === 'lampe'" @click="quelle = 'lampe'">Glühlampe</button>
      </div>
      <template v-if="quelle === 'draht'">
        <label v-if="kann('laenge')">
          <span>Länge des Drahtes: {{ zahl(laenge, 1) }} m</span>
          <input v-model.number="laenge" type="range" min="1" max="4" step="0.5" />
        </label>
        <label v-if="kann('dicke')">
          <span>Querschnitt: {{ zahl(dicke, 1) }} mm²</span>
          <input v-model.number="dicke" type="range" min="0.1" max="0.4" step="0.1" />
        </label>
        <label v-if="kann('material')">
          <span>Material</span>
          <select v-model="material">
            <option value="konstantan">Konstantan</option>
            <option value="eisen">Eisen</option>
            <option value="kupfer">Kupfer</option>
          </select>
        </label>
      </template>
    </div>
  </div>
</template>

<style scoped>
.messreihe {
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
.bogen {
  fill: none;
  stroke: currentColor;
  stroke-width: 1.5;
}
.skala {
  stroke: currentColor;
  stroke-width: 1;
}
.skala.gross {
  stroke-width: 2;
}
.achse-linie {
  stroke: currentColor;
  stroke-width: 1.5;
}
.zeiger {
  stroke: var(--page-accent);
  stroke-width: 2.5;
}
.achse {
  fill: currentColor;
}
.zahl {
  font-size: 12px;
  fill: currentColor;
}
.geraet {
  font-size: 13px;
  font-weight: 700;
  fill: currentColor;
}
.titel {
  font-size: 13px;
  font-weight: 700;
  fill: currentColor;
}
.punkt {
  stroke: var(--page-accent);
  stroke-width: 2.5;
}
.linie {
  fill: none;
  stroke: currentColor;
  stroke-width: 1.5;
  stroke-dasharray: 5 3;
}
.regler {
  display: grid;
  gap: 0.5rem;
}
.regler label {
  display: grid;
  gap: 0.25rem;
}
.regler input[type="range"],
.regler select {
  min-height: 2.75rem;
}
.haken {
  display: flex !important;
  align-items: center;
  gap: 0.5rem;
  min-height: 2.75rem;
}
.bauteil {
  margin: 0;
}
.gruppe,
.knoepfe {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  align-items: center;
}
button {
  min-height: 2.75rem;
  padding: 0 1rem;
  border: 1px solid var(--page-border);
  border-radius: 0.25rem;
  background: var(--page-surface);
  color: var(--page-text);
  font: inherit;
  cursor: pointer;
}
button[aria-pressed="true"] {
  background: var(--page-accent);
  color: var(--page-on-accent);
}
</style>
