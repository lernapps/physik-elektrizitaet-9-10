<script setup lang="ts">
// Aufgaben zur Ladung. Die Logik steht in LadungAufgabe.ts. Die Komponente ist nur die Eingabe der Aufgabe: sie zeigt
// die Körper und sendet die Antwort mit `answer`; „Prüfen“, die Rückmeldung und „Neue Aufgabe“ kommen vom Explainer.
// Nach „Prüfen“ zeigt die Influenz-Aufgabe, wohin die Elektronen im Schnipsel wandern.
import { computed, ref } from "vue";
import Ladungsbuehne from "./Ladungsbuehne.vue";
import { check, angaben, generate } from "./LadungAufgabe.ts";
import { influenz, zahlLesen } from "./Strom.ts";

const props = defineProps<{
  /** Welche Aufgabe: Kugeln berühren, Pulli und Ballons, Schnipsel und Ballon. */
  art: "beruehren" | "reiben" | "influenz";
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
const aktuell = ref<number | undefined>(undefined);
// erst nach einer richtigen Antwort zeigt das Bild den Zustand danach: nach einer falschen verriete es die Lösung
const geloest = computed(() => props.checked && check(task.value, aktuell.value));

// nach „Prüfen“ steht die Lösung im Bild: bei der Influenz sind die Elektronen im Schnipsel verschoben
const koerper = computed(() =>
  task.value.koerper.map((k) => {
    if (!geloest.value) return k;
    const q = Number(task.value.daten["q"]);
    // berührt: zwei Elektronen sind vom Ballon auf den Schnipsel übergegangen
    if (task.value.daten["fall"] === "negativ-beruehrt")
      return k.form === "schnipsel" ? { ...k, minus: k.minus + 2 } : { ...k, minus: k.minus - 2 };
    if (k.form !== "schnipsel") return k;
    // der Schnipsel steht rechts vom Ballon: „nah“ heißt zum Ballon hin
    return { ...k, versch: influenz(q) };
  }),
);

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
</script>

<template>
  <div class="ladung-aufgabe">
    <p>{{ frage }}</p>
    <p class="nur-vorlesen">{{ angaben(task) }}</p>
    <Ladungsbuehne
      :name="`Körper aus Zeichen: ein „+“ ist ein Atomrumpf, ein „−“ ein Elektron. ${task.koerper.map((k) => k.name).join(', ')}.`"
      :koerper="koerper"
      ohne-knopf
    />
    <p class="legende">Ein „+“ ist ein Atomrumpf (bleibt am Platz), ein „−“ ein Elektron (beweglich).</p>
    <fieldset v-if="task.optionen.length > 0" class="wahl">
      <legend>Wähle die Aussage, die stimmt.</legend>
      <label v-for="(o, i) in task.optionen" :key="i">
        <input type="radio" :name="`ladung-${seed}`" :checked="gewaehlt === i" @change="waehlen(i)" />
        <span>{{ o }}</span>
      </label>
    </fieldset>
    <label v-else class="zahl">
      <span>Deine Antwort in e (Minus bei negativer Ladung)</span>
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
.ladung-aufgabe {
  display: grid;
  gap: 0.75rem;
}
.zahl {
  display: grid;
  gap: 0.25rem;
  max-width: 20rem;
}
.zahl input {
  min-height: 2.75rem;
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
.wahl label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 2.75rem;
}
</style>
