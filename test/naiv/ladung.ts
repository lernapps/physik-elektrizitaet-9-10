import type { Naiv } from "./typ.ts";

const naiv: Record<string, Naiv> = {
  // „Der Unterschied der Zahlen, ohne Vorzeichen“: Mehr Zeichen von einer Sorte heißt eine Zahl, kein Minus
  "ladung-nach-reiben": (w) => Number(w["m"]) - Number(w["p"]),
  // „Wer etwas abgibt, hat danach weniger, also ein Minus“
  "ion-abgabe": (w) => -Number(w["a"]),
  // „Wer etwas aufnimmt, hat danach mehr, also ein Plus“
  "ion-aufnahme": (w) => Number(w["a"]),
  // „Die Ladung dazuzählen, wie sie dasteht“
  "ion-elektronen": (w) => Number(w["k"]) + Number(w["q"]),
};
export default naiv;
