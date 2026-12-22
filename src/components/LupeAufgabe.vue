<script setup lang="ts">
// Aufgaben zur Elektronen-Lupe. Die Logik steht in LupeAufgabe.ts. Die Komponente ist nur die Eingabe der Aufgabe: sie
// zeigt die Lupe und sendet die gewählte Aussage mit `answer`; „Prüfen“, die Rückmeldung und „Neue Aufgabe“ kommen vom
// Explainer. Bei Vorhersagen steht die Lupe still; nach „Prüfen“ läuft sie in Echtzeit los und bleibt am Ende stehen.
import { computed, ref, watch } from "vue";
import Elektronenlupe from "./Elektronenlupe.vue";
import { check, angaben, generate } from "./LupeAufgabe.ts";
import { zahlLesen } from "./Strom.ts";

const props = defineProps<{
  /** Welche Aufgabe: Richtung der Elektronen, technische Stromrichtung, Tempo in zwei Drähten. */
  art: "elektronen-richtung" | "technische-richtung" | "dicke";
  /** Die Frage über der Zeichnung. Die Lage steht in der Zeichnung, nicht hier. */
  frage: string;
  /** Die Nummer der Aufgabe, die der Explainer gibt. */
  seed: number;
  /** Ob der Explainer die Antwort geprüft hat. */
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [number | undefined] }>();

const task = computed(() => generate(props.seed, props));
const gewaehlt = ref<number | undefined>(undefined);
const abspielen = ref(0);
const aktuell = ref<number | undefined>(undefined);
// erst nach einer richtigen Antwort läuft der Vorgang in Echtzeit ab: nach einer falschen verriete das Bild die Lösung
const geloest = computed(() => props.checked && check(task.value, aktuell.value));
watch(geloest, (ja) => {
  if (ja) abspielen.value += 1;
});
// bei zwei Drähten fließt immer 0,3 A: so bleibt das Tempo im Bild unter der Grenze der Lupe und das Verhältnis stimmt
const spannung = computed(() => (props.art === "dicke" ? (3 * 0.1) / task.value.dicke : 3));
const text = ref("");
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
// „elektronen-richtung“ und „dicke“ sind Vorhersagen: die Lupe steht still, bis geprüft ist
const ruhend = computed(() => props.art !== "technische-richtung");
const name = computed(() =>
  props.art === "dicke"
    ? "Zwei Drähte im selben Stromkreis, stark vergrößert, mit Atomrümpfen und Elektronen. Der obere hat den Querschnitt von Draht 1, der untere von Draht 2."
    : "Ein Stück Draht, stark vergrößert, mit Atomrümpfen (Quadrate mit „+“) und Elektronen (Kreise mit „−“). An den Enden stehen Pluspol und Minuspol.",
);
</script>

<template>
  <div class="lupe-aufgabe">
    <p>{{ frage }}</p>
    <p class="nur-vorlesen">{{ angaben(task) }}</p>
    <Elektronenlupe
      :key="seed"
      :name="name"
      :modus="task.modus"
      :spannung="spannung"
      :pluspol="task.pluspol"
      :dicke="task.dicke"
      v-bind="task.dicke2 === undefined ? {} : { dicke2: task.dicke2 }"
      :ruhend="ruhend"
      :abspielen="abspielen"
      :ohne-knopf="ruhend && !geloest"
    />
    <p class="legende">Ein Quadrat mit „+“ ist ein Atomrumpf (bleibt am Platz), ein Kreis mit „−“ ein Elektron.</p>
    <label v-if="art === 'dicke'" class="zahl">
      <span>Wie viel mal so schnell? Deine Antwort (Komma erlaubt)</span>
      <input type="text" inputmode="decimal" autocomplete="off" :value="text" @input="eingabe" />
    </label>
    <fieldset v-else class="wahl">
      <legend>Wähle die Aussage, die stimmt.</legend>
      <label v-for="(o, i) in task.optionen" :key="i">
        <input type="radio" :name="`lupe-${seed}`" :checked="gewaehlt === i" @change="waehlen(i)" />
        <span>{{ o }}</span>
      </label>
    </fieldset>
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
.lupe-aufgabe {
  display: grid;
  gap: 0.75rem;
}
.legende {
  margin: 0;
}
.wahl {
  display: grid;
  gap: 0.25rem;
  border: 0;
  padding: 0;
  margin: 0;
}
.zahl {
  display: grid;
  gap: 0.25rem;
}
.zahl input {
  max-width: 10rem;
  min-height: 2.75rem;
}
.wahl label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 2.75rem;
}
</style>
