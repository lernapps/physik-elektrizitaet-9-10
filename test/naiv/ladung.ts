import type { Loeser } from "./typ.ts";

const naiv: Record<string, Loeser> = {
  // „Die Zahl aus der Aufgabe nehmen“: Die Ladung in nC als Zahl der Elektronen, ohne die Elementarladung zu kennen
  "elektronen-zahl": (w) => Math.round(Number(w["q"])),
  "ion-abgabe": [
    // „Wer etwas abgibt, hat danach weniger“: die Ladung um die Abgabe verkleinern
    (w) => Number(w["q"]) - Number(w["a"]),
    // „Abgabe heißt Minus“, die Ladung vorher übersehen
    (w) => -Number(w["a"]),
    // „Der Kern zählt“: Kernladung minus Abgabe
    (w) => Number(w["k"]) - Number(w["a"]),
  ],
  "ion-aufnahme": [
    // „Wer etwas aufnimmt, hat danach mehr“: plus die Aufnahme
    (w) => Number(w["k"]) - Number(w["n"]) + Number(w["a"]),
    // „Aufnehmen macht negativ“, die Ladung vorher übersehen
    (w) => -Number(w["a"]),
    // „Die Elektronen zählen“: Zahl der Elektronen danach
    (w) => Number(w["n"]) + Number(w["a"]),
  ],
  // „Die Ladung dazuzählen, wie sie dasteht“
  "ion-elektronen": (w) => Number(w["k"]) + Number(w["q"]),
};
export default naiv;
