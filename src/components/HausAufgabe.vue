<script setup lang="ts">
// Aufgaben zum Haus. Die Logik steht in HausAufgabe.ts. Die Komponente ist nur die Eingabe der Aufgabe: sie zeigt die
// Geräte mit ihren Typenschildern (oder die Angaben der Kostenrechnung) und sendet die Antwort mit `answer`; „Prüfen“, die
// Rückmeldung und „Neue Aufgabe“ kommen vom Explainer. Nach „Prüfen“ schaltet das Haus bei „ausloesen“ die Geräte der
// Reihe nach ein, in Echtzeit, und die Sicherung löst aus oder nicht.
import { computed, ref, watch } from "vue";
import Haus from "./Haus.vue";
import { check, angaben, generate } from "./HausAufgabe.ts";
import { zahl, zahlLesen } from "./Strom.ts";

const props = defineProps<{
  /** Welche Aufgabe: löst die Sicherung aus, Gesamtstromstärke, Kosten. */
  art: "ausloesen" | "strom" | "kosten";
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
const abspielen = ref(0);
const aktuell = ref<number | undefined>(undefined);
// erst nach einer richtigen Antwort schalten die Geräte der Reihe nach ein: nach einer falschen verriete das Bild die Lösung
const geloest = computed(() => props.checked && check(task.value, aktuell.value));
watch(geloest, (ja) => {
  if (ja && props.art === "ausloesen") abspielen.value += 1;
});
function eingabe(e: Event): void {
  text.value = (e.target as HTMLInputElement).value;
  aktuell.value = zahlLesen(text.value);
  emit("answer", aktuell.value);
}
function waehlen(i: number): void {
  gewaehlt.value = i;
  aktuell.value = i;
  emit("answer", i);
}
const geraete = computed(() =>
  task.value.geraete.map((g) => ({ name: g.name, watt: g.watt, an: props.art !== "ausloesen", stunden: 0 })),
);
const zeigen = computed<("strom" | "sicherung" | "kosten")[]>(() =>
  props.art === "ausloesen" && geloest.value ? ["strom", "sicherung"] : [],
);
const einheit = computed(() => (props.art === "kosten" ? "€" : "A"));
</script>

<template>
  <div class="haus-aufgabe">
    <p>{{ frage }}</p>
    <p class="nur-vorlesen">{{ angaben(task) }}</p>
    <svg v-if="art === 'kosten'" viewBox="0 0 320 130" role="img" aria-label="Angaben zum Gerät">
      <rect class="rahmen" x="6" y="6" width="308" height="118" rx="6" />
      <text class="beschr gross" x="16" y="30">Angaben zum Gerät: {{ task.geraete[0]?.name }}</text>
      <text class="beschr" x="16" y="52">Leistung: {{ zahl(task.geraete[0]?.watt ?? 0, 0) }} W</text>
      <text class="beschr" x="16" y="72">Betrieb: {{ zahl(task.stunden, 1) }} Stunden pro Tag</text>
      <text class="beschr" x="16" y="92">Zeitraum: {{ task.tage }} Tage</text>
      <text class="beschr" x="16" y="112">Strompreis: {{ zahl(task.preis, 2) }} € je kWh</text>
    </svg>
    <Haus
      v-else
      :key="`${seed}-${zeigen.length}`"
      name="Geräte an einer Leitung mit Sicherung"
      :geraete="geraete"
      :zeigen="zeigen"
      :abspielen="abspielen"
      ohne-knopf
    />
    <fieldset v-if="task.optionen.length > 0" class="wahl">
      <legend>Welche Aussage stimmt?</legend>
      <label v-for="(o, i) in task.optionen" :key="i">
        <input type="radio" :name="`haus-${seed}`" :checked="gewaehlt === i" @change="waehlen(i)" />
        <span>{{ o }}</span>
      </label>
    </fieldset>
    <label v-else class="zahl">
      <span>Deine Antwort in {{ einheit }}</span>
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
.haus-aufgabe {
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
.rahmen {
  fill: none;
  stroke: currentColor;
  stroke-width: 1.5;
}
.beschr {
  font-size: 13px;
  fill: currentColor;
}
.gross {
  font-weight: 700;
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
