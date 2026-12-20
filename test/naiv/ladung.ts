import type { Naiv } from "./typ.ts";

const naiv: Record<string, Naiv> = {
  // „Die Zahl aus der Aufgabe nehmen“: Die Ladung in nC als Zahl der Elektronen, ohne die Elementarladung zu kennen
  "elektronen-zahl": (w) => Math.round(Number(w["q"])),
  // „Wer etwas abgibt, hat danach weniger, also ein Minus“
  "ion-abgabe": (w) => -Number(w["a"]),
  // „Wer etwas aufnimmt, hat danach mehr, also ein Plus“
  "ion-aufnahme": (w) => Number(w["a"]),
  // „Die Ladung dazuzählen, wie sie dasteht“
  "ion-elektronen": (w) => Number(w["k"]) + Number(w["q"]),
};
export default naiv;
