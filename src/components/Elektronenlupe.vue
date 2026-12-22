<script setup lang="ts">
// Die Elektronen-Lupe: ein Stück Draht, stark vergrößert. Die „+“ in Quadraten sind Atomrümpfe und bleiben am Platz, die
// „−“ in Kreisen sind Elektronen und wandern. Bei Gleichstrom wandern sie zum Pluspol, bei Wechselstrom pendeln sie hin
// und her. Alles läuft in Echtzeit nach der Uhr. Sie ist nur eine Anzeige: die Rechnung steht in Strom.ts, dieselbe, mit
// der die Aufgabenkomponente prüft. Ein Bild mit Grenze: Elektronen sind keine Kugeln, die im Metall anstoßen.
//
// Beispiel: <Elektronenlupe name="…" :stellbar="['spannung']" :zeigen="['pfeile', 'zaehler']" />
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import {
  LUPE,
  MATERIALNAME,
  drahtWiderstand,
  elektronen,
  jetzt,
  lupeOrt,
  lupeTempo,
  lupeZeilen,
  ueberStrich,
  zahl,
} from "./Strom.ts";
import type { Material, Modus } from "./Strom.ts";

type Stell = "spannung" | "laenge" | "dicke" | "modus";
type Zeige = "pfeile" | "zaehler" | "werte";

const props = defineProps<{
  /** Was die Lupe zeigt, für Bildschirmleser. */
  name: string;
  /** Gleichstrom, Wechselstrom oder ruhend (Strom aus). */
  modus?: Modus;
  /** Spannung in V. */
  spannung?: number;
  /** Länge des Drahtes in m (ändert den Widerstand, nicht den Bildausschnitt). */
  laenge?: number;
  /** Querschnitt in mm². */
  dicke?: number;
  material?: Material;
  /** Auf welcher Seite der Pluspol liegt. */
  pluspol?: "rechts" | "links";
  /** Ein zweiter Draht im selben Stromkreis (gleiche Stromstärke) mit diesem Querschnitt in mm². */
  dicke2?: number;
  /** Was Lernende ändern dürfen. */
  stellbar?: Stell[];
  /** Was sichtbar ist. */
  zeigen?: Zeige[];
  /** Die Lupe steht still, bis `abspielen` hochzählt (Vorhersage-Aufgaben). */
  ruhend?: boolean;
  /** Zählt hoch, wenn die Lupe loslaufen soll, zum Beispiel nach „Prüfen“. */
  abspielen?: number;
  /** Blendet den Knopf „Anhalten“ aus. */
  ohneKnopf?: boolean;
}>();

const modus = ref<Modus>(props.modus ?? "gleich");
const spannung = ref(props.spannung ?? 3);
const laenge = ref(props.laenge ?? 2);
const dicke = ref(props.dicke ?? 0.2);
watch(
  () => props.modus,
  (m) => {
    if (m !== undefined) modus.value = m;
  },
);
watch(
  () => props.spannung,
  (u) => {
    if (u !== undefined) spannung.value = u;
  },
);
watch(
  () => props.dicke,
  (d) => {
    if (d !== undefined) dicke.value = d;
  },
);

const material = computed<Material>(() => props.material ?? "konstantan");
const richtung = computed<1 | -1>(() => ((props.pluspol ?? "rechts") === "rechts" ? 1 : -1));
const kann = (s: Stell): boolean => props.stellbar?.includes(s) ?? false;
const zeigt = (z: Zeige): boolean => props.zeigen?.includes(z) ?? false;

// Rechnung
const widerstand = computed(() => drahtWiderstand(material.value, laenge.value, dicke.value));
const strom = computed(() => (modus.value === "ruhe" ? 0 : spannung.value / widerstand.value));
const zeilen = computed(() => lupeZeilen(dicke.value));
const zeilen2 = computed(() => (props.dicke2 === undefined ? 0 : lupeZeilen(props.dicke2)));
const tempo = computed(() => lupeTempo(strom.value, zeilen.value));
const tempo2 = computed(() => (zeilen2.value > 0 ? lupeTempo(strom.value, zeilen2.value) : 0));

// Zeit: läuft mit der Uhr, nicht mit dem Zählen der Bilder
const ms = ref(0);
const laeuft = ref(false);
let uhr: ReturnType<typeof setInterval> | undefined;
let zuletzt = 0;
let ruhig = false;
function stoppen(): void {
  if (uhr !== undefined) clearInterval(uhr);
  uhr = undefined;
  laeuft.value = false;
}
function starten(): void {
  stoppen();
  laeuft.value = true;
  zuletzt = jetzt();
  uhr = setInterval(() => {
    const jetztMs = jetzt();
    ms.value += jetztMs - zuletzt;
    zuletzt = jetztMs;
  }, 33);
}
function umschalten(): void {
  if (laeuft.value) stoppen();
  else starten();
}
/** Bei reduzierter Bewegung und für Lernende, die nicht warten wollen: eine Sekunde weiter. */
function schritt(): void {
  ms.value += 1000;
}
watch(
  () => props.abspielen,
  () => {
    ms.value = 0;
    if (!ruhig) starten();
    else ms.value = 1000;
  },
);
watch([modus, spannung, laenge, dicke], () => {
  ms.value = 0;
});
onMounted(() => {
  ruhig = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!ruhig && !props.ruhend) starten();
});
onBeforeUnmount(stoppen);

// Bild
const W = 320;
const draehte = computed(() => {
  const liste = [{ zeilen: zeilen.value, tempo: tempo.value }];
  if (zeilen2.value > 0) liste.push({ zeilen: zeilen2.value, tempo: tempo2.value });
  let y = 26;
  return liste.map((d) => {
    const h = d.zeilen * LUPE.zeile + 6;
    const bild = { ...d, y, h, elektronen: elektronen(d.zeilen) };
    y += h + 26;
    return bild;
  });
});
const hoehe = computed(() => {
  const letzter = draehte.value[draehte.value.length - 1]!;
  return letzter.y + letzter.h + (zeigt("pfeile") ? 46 : 14) + (zeigt("zaehler") || zeigt("werte") ? 40 : 0);
});
const steht = computed(() => props.ruhend === true && ms.value === 0 && !laeuft.value);
const bei = (d: { elektronen: ReturnType<typeof elektronen>; tempo: number }) =>
  d.elektronen.map((e) => ({ e, ...lupeOrt(e, steht.value ? 0 : ms.value, modus.value, d.tempo, richtung.value) }));

// Zählstrich in der Mitte des Drahtes
const strich = LUPE.breite / 2;
const zaehler = computed(() => {
  if (modus.value !== "gleich") return 0;
  const d = draehte.value[0]!;
  const liste = richtung.value === 1 ? d.elektronen : d.elektronen.map((e) => ({ ...e, x0: LUPE.breite - e.x0 }));
  const xc = richtung.value === 1 ? strich : LUPE.breite - strich;
  return ueberStrich(liste, ms.value, d.tempo, xc);
});
const pluspolLinks = computed(() => (props.pluspol ?? "rechts") === "links");
const stromText = computed(() => (strom.value === 0 ? "kein Strom" : `${zahl(strom.value, 2)} A`));
// dieselben Angaben wie im Bild, für Bildschirmleser
const vorlesen = computed(() => {
  const teile: string[] = [];
  if (modus.value === "wechsel") teile.push("An Wechselspannung.");
  else if (modus.value === "ruhe") teile.push("Schalter offen.");
  else
    teile.push(
      `Pluspol ${pluspolLinks.value ? "links" : "rechts"}, Minuspol ${pluspolLinks.value ? "rechts" : "links"}.`,
    );
  if (zeigt("zaehler") && modus.value === "gleich") teile.push(`Am Strich vorbei: ${zaehler.value}.`);
  if (zeigt("werte"))
    teile.push(
      `${MATERIALNAME[material.value]}, ${zahl(laenge.value, 1)} m, ${zahl(dicke.value, 1)} mm², R = ${zahl(widerstand.value, 1)} Ω, I = ${stromText.value}.`,
    );
  return teile.join(" ");
});
const elektronenPfeil = computed(() => (richtung.value === 1 ? "→" : "←"));
const technischPfeil = computed(() => (richtung.value === 1 ? "←" : "→"));
/** Platz unter den Pfeilen für Zähler und Werte. */
const unten = computed(() => (zeigt("zaehler") || zeigt("werte") ? 40 : 0));
</script>

<template>
  <div class="lupe">
    <svg :viewBox="`0 0 ${W} ${hoehe}`" role="img" :aria-label="`${name} ${vorlesen}`">
      <g v-for="(d, k) in draehte" :key="k">
        <rect class="rahmen" :x="LUPE.x0" :y="d.y" :width="LUPE.breite" :height="d.h" rx="6" />
        <text class="pol" :x="LUPE.x0" :y="d.y - 8" text-anchor="start">
          {{
            modus === "wechsel"
              ? "Wechselspannung"
              : modus === "ruhe"
                ? "Schalter offen"
                : pluspolLinks
                  ? "Pluspol"
                  : "Minuspol"
          }}
        </text>
        <text class="pol" :x="LUPE.x0 + LUPE.breite" :y="d.y - 8" text-anchor="end">
          {{ modus === "wechsel" ? "~" : modus === "ruhe" ? "" : pluspolLinks ? "Minuspol" : "Pluspol" }}
        </text>
        <template v-for="z in d.zeilen" :key="`z${z}`">
          <g v-for="j in Math.floor(LUPE.breite / LUPE.abstand)" :key="`r${z}-${j}`">
            <rect
              class="rumpf"
              :x="LUPE.x0 + (j - 1) * LUPE.abstand + LUPE.abstand / 2 - 7"
              :y="d.y + 3 + (z - 1) * LUPE.zeile + 2"
              width="14"
              height="14"
            />
            <text
              class="rumpf-zeichen"
              :x="LUPE.x0 + (j - 1) * LUPE.abstand + LUPE.abstand / 2"
              :y="d.y + 3 + (z - 1) * LUPE.zeile + 13"
              text-anchor="middle"
            >
              +
            </text>
          </g>
        </template>
        <g v-for="(o, i) in bei(d)" :key="`e${i}`">
          <circle class="elektron" :cx="LUPE.x0 + o.x" :cy="d.y + 3 + o.e.zeile * LUPE.zeile + 11 + o.y" r="6" />
          <text
            class="elektron-zeichen"
            :x="LUPE.x0 + o.x"
            :y="d.y + 3 + o.e.zeile * LUPE.zeile + 15.5 + o.y"
            text-anchor="middle"
          >
            −
          </text>
        </g>
        <g v-if="zeigt('zaehler') && k === 0 && modus === 'gleich'">
          <line class="strich" :x1="LUPE.x0 + strich" :x2="LUPE.x0 + strich" :y1="d.y - 4" :y2="d.y + d.h + 4" />
        </g>
      </g>
      <g v-if="zeigt('pfeile') && modus !== 'ruhe'">
        <text class="beschr gross" :x="W / 2" :y="hoehe - unten - 30" text-anchor="middle">
          {{ modus === "gleich" ? `${elektronenPfeil} Elektronen: von − nach +` : "↔ Elektronen: hin und her" }}
        </text>
        <text class="beschr gross" :x="W / 2" :y="hoehe - unten - 8" text-anchor="middle">
          {{
            modus === "gleich"
              ? `${technischPfeil} technische Stromrichtung: von + nach −`
              : "↔ Die Stromrichtung wechselt"
          }}
        </text>
      </g>
      <text v-if="zeigt('zaehler') && modus === 'gleich'" class="beschr" :x="LUPE.x0" :y="hoehe - 24">
        Am Strich vorbei: {{ zaehler }} {{ zaehler === 1 ? "Elektron" : "Elektronen" }}
      </text>
      <text v-if="zeigt('werte')" class="beschr" :x="LUPE.x0" :y="hoehe - 8">
        {{ MATERIALNAME[material] }}, {{ zahl(laenge, 1) }} m, {{ zahl(dicke, 1) }} mm²: R =
        {{ zahl(widerstand, 1) }} Ω, I = {{ stromText }}
      </text>
    </svg>
    <p v-if="draehte.length > 1" class="hinweis">
      Oben: Draht 1 mit {{ zahl(dicke, 1) }} mm². Unten: Draht 2 mit {{ zahl(dicke2 ?? 0, 1) }} mm², im selben
      Stromkreis.
    </p>
    <div v-if="stellbar && stellbar.length > 0" class="regler">
      <div v-if="kann('modus')" class="gruppe" role="group" aria-label="Stromart">
        <button type="button" :aria-pressed="modus === 'gleich'" @click="modus = 'gleich'">Gleichstrom</button>
        <button type="button" :aria-pressed="modus === 'wechsel'" @click="modus = 'wechsel'">Wechselstrom</button>
      </div>
      <label v-if="kann('spannung') && modus !== 'wechsel'">
        <span>Spannung: {{ zahl(spannung, 0) }} V</span>
        <input v-model.number="spannung" type="range" min="1" max="12" step="1" />
      </label>
      <label v-if="kann('laenge')">
        <span>Länge des Drahtes: {{ zahl(laenge, 1) }} m</span>
        <input v-model.number="laenge" type="range" min="1" max="4" step="0.5" />
      </label>
      <label v-if="kann('dicke')">
        <span>Querschnitt: {{ zahl(dicke, 1) }} mm²</span>
        <input v-model.number="dicke" type="range" min="0.1" max="0.4" step="0.1" />
      </label>
    </div>
    <div v-if="!ohneKnopf" class="knoepfe">
      <button type="button" @click="umschalten">{{ laeuft ? "Anhalten" : "Weiter" }}</button>
      <button v-if="!laeuft" type="button" @click="schritt">Eine Sekunde weiter</button>
    </div>
  </div>
</template>

<style scoped>
.lupe {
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
.rahmen {
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
}
.rumpf {
  fill: none;
  stroke: currentColor;
  stroke-width: 1.5;
}
.rumpf-zeichen {
  font-size: 12px;
  font-weight: 700;
  fill: currentColor;
}
.elektron {
  fill: var(--page-surface);
  stroke: var(--page-accent);
  stroke-width: 1.5;
}
.elektron-zeichen {
  font-size: 12px;
  font-weight: 700;
  fill: currentColor;
}
.strich {
  stroke: currentColor;
  stroke-width: 1.5;
  stroke-dasharray: 4 3;
}
.gross {
  font-size: 13px;
  font-weight: 700;
}
.pol,
.beschr {
  font-size: 12px;
  fill: currentColor;
}
.hinweis {
  margin: 0;
}
.regler {
  display: grid;
  gap: 0.5rem;
}
.regler label {
  display: grid;
  gap: 0.25rem;
}
.regler input[type="range"] {
  min-height: 2.75rem;
}
.gruppe,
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
