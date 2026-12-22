<script setup lang="ts">
// Das Haus: Geräte hängen parallel an 230 V. Jedes Gerät zieht I = P : U aus der Steckdose. Das Amperemeter (Zeiger und
// Skala) zeigt die Summe. Über 16 A erwärmt sich die Leitung; hält die Überlast zwei Sekunden an (Echtzeit), löst die
// Sicherung aus und trennt die Leitung. Im Modus „kosten“ rechnet sie Energie in kWh und Kosten aus. Sie ist nur eine
// Anzeige: die Rechnung steht in Strom.ts, dieselbe, mit der die Aufgabenkomponente prüft.
//
// Beispiel: <Haus name="…" :geraete="[{ name: 'Toaster', watt: 800, an: false }]" stellbar :zeigen="['strom']" />
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import {
  NETZ,
  SICHERUNG,
  START,
  UEBERLAST_MS,
  energieKwh,
  gesamtStrom,
  hausSchritt,
  jetzt,
  kosten,
  zahl,
  zeigerWinkel,
} from "./Strom.ts";
import type { HausZustand } from "./Strom.ts";

interface Teil {
  name: string;
  watt: number;
  an: boolean;
  /** Stunden Betrieb pro Tag (Modus „kosten“). */
  stunden: number;
}

const props = defineProps<{
  /** Was das Haus zeigt, für Bildschirmleser. */
  name: string;
  geraete: Teil[];
  /** Lernende schalten die Geräte selbst. */
  stellbar?: boolean;
  /** „strom“: Amperemeter. „sicherung“: Marke bei 16 A, Leitung und Sicherung. „kosten“: Energie und Kosten. */
  zeigen?: ("strom" | "sicherung" | "kosten")[];
  /** Preis in € je kWh. */
  preis?: number;
  /** Tage für die Kosten. */
  tage?: number;
  /** Zählt hoch, wenn die Geräte der Reihe nach einschalten sollen (alle Sekunde eines), zum Beispiel nach „Prüfen“. */
  abspielen?: number;
  /** Blendet den Knopf „Sicherung wieder einschalten“ aus. */
  ohneKnopf?: boolean;
  /** Ende der Skala des Amperemeters in A (5 oder 25); ohne Angabe 25. */
  skala?: number;
  /** Zeigt den Knopf „Kurzschluss“: die Drähte der Leitung berühren sich, die Sicherung löst sofort aus. */
  kurzschluss?: boolean;
}>();

const an = ref<boolean[]>(props.geraete.map((g) => g.an));
const stunden = ref<number[]>(props.geraete.map((g) => g.stunden));
const zustand = ref<HausZustand>(START);
// ein Kurzschluss: der Widerstand ist fast null, die Stromstärke weit über der Skala, die Sicherung trennt sofort
const kurz = ref(false);
watch(
  () => props.geraete,
  (g) => {
    an.value = g.map((x) => x.an);
    stunden.value = g.map((x) => x.stunden);
    zustand.value = START;
  },
);
const zeigt = (z: "strom" | "sicherung" | "kosten"): boolean => props.zeigen?.includes(z) ?? false;

// Rechnung
const laufend = computed(() => props.geraete.filter((_, i) => an.value[i] === true).map((g) => g.watt));
const nenn = computed(() => (zustand.value.ausgeloest ? 0 : gesamtStrom(laufend.value)));
const preis = computed(() => props.preis ?? 0.35);
const tage = computed(() => props.tage ?? 30);
const kwh = computed(() =>
  props.geraete.reduce((s, g, i) => s + energieKwh(g.watt, stunden.value[i] ?? 0) * tage.value, 0),
);

// Zeit: läuft mit der Uhr
let uhr: ReturnType<typeof setInterval> | undefined;
let zuletzt = 0;
function tick(): void {
  const j = jetzt();
  zustand.value = hausSchritt(zustand.value, gesamtStrom(laufend.value), j - zuletzt);
  zuletzt = j;
}
onMounted(() => {
  zuletzt = jetzt();
  uhr = setInterval(tick, 33);
});
onBeforeUnmount(() => {
  if (uhr !== undefined) clearInterval(uhr);
});

// nach „Prüfen“: die Geräte der Reihe nach einschalten, alle Sekunde eines
let folge: ReturnType<typeof setTimeout>[] = [];
watch(
  () => props.abspielen,
  () => {
    folge.forEach(clearTimeout);
    zustand.value = START;
    an.value = props.geraete.map(() => false);
    folge = props.geraete.map((_, i) =>
      setTimeout(
        () => {
          an.value = an.value.map((a, k) => a || k === i);
        },
        1000 * (i + 1),
      ),
    );
  },
);
onBeforeUnmount(() => folge.forEach(clearTimeout));

function umschalten(i: number): void {
  if (!props.stellbar || zustand.value.ausgeloest) return;
  an.value = an.value.map((a, k) => (k === i ? !a : a));
}
function kurzschliessen(): void {
  if (zustand.value.ausgeloest) return;
  kurz.value = true;
  zustand.value = { ueberlast: 0, ausgeloest: true };
}
function wieder(): void {
  kurz.value = false;
  zustand.value = START;
  an.value = props.geraete.map(() => false);
}

// Amperemeter: 0 bis 25 A
const ENDE = props.skala ?? 25;
const nadel = computed(() => zeigerWinkel(nenn.value, ENDE));
const ort = (grad: number, r: number): { x: number; y: number } => ({
  x: 90 + r * Math.sin((grad * Math.PI) / 180),
  y: 112 - r * Math.cos((grad * Math.PI) / 180),
});
const R = 80;
// bei 25 A ein Strich je 1 A, bei 5 A einer je 0,2 A; große Striche mit Zahl alle 5 A beziehungsweise 1 A
const schritt = ENDE <= 5 ? 0.2 : 1;
const striche = Array.from({ length: Math.round(ENDE / schritt) + 1 }, (_, n) => {
  const k = Math.round(n * schritt * 10) / 10;
  const grad = zeigerWinkel(k, ENDE);
  const gross = ENDE <= 5 ? Number.isInteger(k) : k % 5 === 0;
  return { a: ort(grad, R), b: ort(grad, gross ? R - 11 : R - 6), t: ort(grad, R + 12), gross, text: String(k) };
});
const grenzeGrad = zeigerWinkel(SICHERUNG, ENDE);
const hitze = computed(() => Math.min(1, zustand.value.ueberlast / UEBERLAST_MS));
const monatsKosten = computed(() => kosten(kwh.value, preis.value));
// dieselben Angaben wie im Bild, für Bildschirmleser
const vorlesen = computed(
  () =>
    `Amperemeter: ${zahl(nenn.value, 1)} A.` +
    (zeigt("sicherung")
      ? ` Sicherung 16 A: ${zustand.value.ausgeloest ? "ausgelöst, Strom aus" : "Strom fließt"}.`
      : ""),
);
</script>

<template>
  <div class="haus">
    <svg v-if="zeigt('strom')" viewBox="0 0 320 150" role="img" :aria-label="`${name} ${vorlesen}`">
      <path
        class="bogen"
        :d="`M ${ort(-55, R).x} ${ort(-55, R).y} A ${R} ${R} 0 0 1 ${ort(55, R).x} ${ort(55, R).y}`"
      />
      <g v-for="(s, k) in striche" :key="k">
        <line class="skala" :class="{ gross: s.gross }" :x1="s.a.x" :y1="s.a.y" :x2="s.b.x" :y2="s.b.y" />
        <text v-if="s.gross" class="zahl" :x="s.t.x" :y="s.t.y + 4" text-anchor="middle">{{ s.text }}</text>
      </g>
      <g v-if="zeigt('sicherung')">
        <line
          class="grenze"
          :x1="ort(grenzeGrad, R + 4).x"
          :y1="ort(grenzeGrad, R + 4).y"
          :x2="ort(grenzeGrad, R - 16).x"
          :y2="ort(grenzeGrad, R - 16).y"
        />
        <text class="zahl fett" :x="ort(grenzeGrad, R + 22).x + 4" :y="ort(grenzeGrad, R + 22).y + 4">16 A</text>
      </g>
      <text class="zahl" x="90" y="140" text-anchor="middle">Amperemeter in A</text>
      <line class="zeiger" x1="90" y1="112" :x2="ort(nadel, R - 8).x" :y2="ort(nadel, R - 8).y" />
      <circle class="achse" cx="90" cy="112" r="4" />
      <g v-if="zeigt('sicherung')">
        <text class="zahl fett" x="200" y="30">Leitung</text>
        <rect class="rahmen" x="200" y="36" width="110" height="16" rx="3" />
        <rect class="hitze" x="200" y="36" :width="110 * hitze" height="16" rx="3" />
        <text class="zahl" x="200" y="68">Überhitzung</text>
        <text class="zahl fett" x="200" y="88">Sicherung 16 A</text>
        <line class="schalter" x1="200" y1="112" x2="228" y2="112" />
        <line v-if="!zustand.ausgeloest" class="schalter" x1="228" y1="112" x2="260" y2="112" />
        <line v-else class="schalter" x1="228" y1="112" x2="250" y2="100" />
        <circle class="achse" cx="228" cy="112" r="3" />
        <line class="schalter" x1="260" y1="112" x2="310" y2="112" />
        <text class="zahl fett" x="200" y="140">{{ zustand.ausgeloest ? "Strom aus" : "Strom fließt" }}</text>
      </g>
    </svg>
    <ul class="geraete" aria-label="Geräte">
      <li v-for="(g, i) in geraete" :key="g.name">
        <button
          v-if="stellbar"
          type="button"
          :aria-pressed="an[i]"
          :disabled="zustand.ausgeloest"
          @click="umschalten(i)"
        >
          {{ g.name }}, {{ zahl(g.watt, 0) }} W, {{ an[i] ? "an" : "aus" }}
        </button>
        <span v-else class="typenschild" :class="{ aus: !an[i] }">{{ g.name }}, {{ zahl(g.watt, 0) }} W</span>
        <label v-if="zeigt('kosten')" class="stunden">
          <span>
            {{ zahl(stunden[i] ?? 0, 1) }} h pro Tag, in {{ tage }} Tagen
            {{ zahl(energieKwh(g.watt, stunden[i] ?? 0) * tage, 1) }} kWh
          </span>
          <input
            v-model.number="stunden[i]"
            type="range"
            min="0"
            max="8"
            step="0.5"
            :aria-label="`Stunden pro Tag: ${g.name}`"
          />
        </label>
      </li>
    </ul>
    <p v-if="kurz" class="leise" role="status">
      Kurzschluss: Für einen winzigen Augenblick lag die Stromstärke weit über dem Ende der Skala, schneller, als der
      Zeiger ausschlagen kann. Die Sicherung hat sofort ausgelöst, bevor die Leitung überhitzen konnte.
    </p>
    <div v-if="zeigt('sicherung') && stellbar && !ohneKnopf" class="knoepfe">
      <button v-if="kurzschluss" type="button" :disabled="zustand.ausgeloest" @click="kurzschliessen">
        Kurzschluss: Drähte der Leitung berühren sich
      </button>
      <button type="button" :disabled="!zustand.ausgeloest" @click="wieder">
        Sicherung einschalten, alle Geräte aus
      </button>
    </div>
    <p v-if="zeigt('kosten')" class="kosten">
      Zusammen in {{ tage }} Tagen: {{ zahl(kwh, 1) }} kWh. Bei {{ zahl(preis, 2) }} € je kWh sind das
      {{ zahl(monatsKosten, 2) }} €.
    </p>
    <p v-if="zeigt('strom')" class="leise">Alle Geräte hängen parallel an {{ NETZ }} V.</p>
  </div>
</template>

<style scoped>
.haus {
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
.bogen,
.rahmen {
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
.grenze {
  stroke: currentColor;
  stroke-width: 3;
  stroke-dasharray: 3 2;
}
.zeiger {
  stroke: var(--page-accent);
  stroke-width: 2.5;
}
.achse {
  fill: currentColor;
}
.hitze {
  fill: var(--page-accent);
}
.schalter {
  stroke: currentColor;
  stroke-width: 3;
  stroke-linecap: round;
}
.zahl {
  font-size: 12px;
  fill: currentColor;
}
.fett {
  font-weight: 700;
}
.geraete {
  display: grid;
  gap: 0.25rem;
  list-style: none;
  padding: 0;
  margin: 0;
}
.geraete button {
  width: 100%;
  text-align: left;
}
.typenschild {
  display: block;
  padding: 0.25rem 0;
}
.typenschild::before {
  content: "• ";
}
.stunden {
  display: grid;
  gap: 0.25rem;
}
.stunden input {
  min-height: 2.75rem;
}
.knoepfe {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.kosten,
.leise {
  margin: 0;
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
button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
