<script setup lang="ts">
// Aufgaben zur Messreihe. Die Logik steht in MessreiheAufgabe.ts. Die Komponente ist nur die Eingabe der Aufgabe: sie
// zeigt Diagramme oder die Skizze der Drähte und sendet die Antwort mit `answer`; „Prüfen“, die Rückmeldung und „Neue
// Aufgabe“ kommen vom Explainer.
import { computed, ref } from "vue";
import Messreihe from "./Messreihe.vue";
import { angaben, generate } from "./MessreiheAufgabe.ts";
import { zahl, zahlLesen } from "./Strom.ts";

const props = defineProps<{
  /** Welche Aufgabe: Widerstand aus dem Diagramm, zweiter Draht, Kennlinie der Lampe. */
  art: "widerstand" | "draht" | "kennlinie";
  /** Die Frage über der Zeichnung. Die Zahlen stehen in der Zeichnung, nicht hier. */
  frage: string;
  /** Die Nummer der Aufgabe, die der Explainer gibt. */
  seed: number;
  /** Ob der Explainer die Antwort geprüft hat. */
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [number | undefined] }>();

const task = computed(() => generate(props.seed, props));
const text = ref("");
const gewaehlt = ref<number | undefined>(undefined);

function eingabe(e: Event): void {
  text.value = (e.target as HTMLInputElement).value;
  emit("answer", zahlLesen(text.value));
}
function waehlen(i: number): void {
  gewaehlt.value = i;
  emit("answer", i);
}

// Skizze der Drähte: 36 Bildpunkte je m Länge, 60 je mm² Querschnitt
const draehte = computed(() => {
  const d = task.value.draehte;
  if (!d) return undefined;
  return { ...d, b1: 36 * d.l1, h1: 60 * d.a1, b2: 36 * d.l2, h2: 60 * d.a2 };
});
</script>

<template>
  <div class="messreihe-aufgabe">
    <p>{{ frage }}</p>
    <p class="nur-vorlesen">{{ angaben(task) }}</p>
    <svg
      v-if="draehte"
      viewBox="0 0 320 160"
      role="img"
      aria-label="Zwei Drähte aus demselben Material, der obere mit bekanntem Widerstand"
    >
      <text class="beschr" x="12" y="18">
        Draht 1: {{ zahl(draehte.l1, 1) }} m, {{ zahl(draehte.a1, 2) }} mm², {{ draehte.r1 }} Ω
      </text>
      <rect class="draht" x="12" :y="26 + (24 - draehte.h1) / 2" :width="draehte.b1" :height="draehte.h1" />
      <text class="beschr" x="12" y="84">Draht 2: {{ zahl(draehte.l2, 1) }} m, {{ zahl(draehte.a2, 2) }} mm², ? Ω</text>
      <rect class="draht" x="12" :y="92 + (24 - draehte.h2) / 2" :width="draehte.b2" :height="draehte.h2" />
      <text class="beschr" x="12" y="140">Beide Drähte sind aus demselben Material.</text>
      <text class="beschr" x="12" y="154">Breite im Bild: Länge. Höhe: Querschnitt.</text>
    </svg>
    <template v-else>
      <Messreihe
        v-for="r in task.reihen"
        :key="r.titel"
        :name="`${r.titel}: U-I-Diagramm mit Messpunkten`"
        :punkte="r.punkte"
        einheit="mA"
        :imax="task.imax"
        :umax="12"
        :titel="task.art === 'kennlinie' ? r.titel : ''"
        :linie="task.art === 'kennlinie'"
      />
    </template>
    <fieldset v-if="task.optionen.length > 0" class="wahl">
      <legend>Welche Aussage stimmt?</legend>
      <label v-for="(o, i) in task.optionen" :key="i">
        <input type="radio" :name="`messreihe-${seed}`" :checked="gewaehlt === i" @change="waehlen(i)" />
        <span>{{ o }}</span>
      </label>
    </fieldset>
    <label v-else class="zahl">
      <span>Deine Antwort in Ω</span>
      <input type="text" inputmode="decimal" autocomplete="off" :value="text" @input="eingabe" />
    </label>
  </div>
</template>

<style scoped>
.nur-vorlesen {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}
.messreihe-aufgabe {
  display: grid;
  gap: 0.75rem;
}
svg {
  width: 100%;
  height: auto;
  border: 1px solid var(--page-border);
  border-radius: 0.25rem;
  background: var(--page-surface);
  color: var(--page-text);
}
.draht {
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
}
.beschr {
  font-size: 12px;
  fill: currentColor;
}
.zahl {
  display: grid;
  gap: 0.25rem;
  max-width: 20rem;
}
.zahl input {
  min-height: 2.75rem;
}
.wahl {
  display: grid;
  gap: 0.25rem;
  border: 0;
  padding: 0;
  margin: 0;
}
.wahl label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 2.75rem;
}
</style>
