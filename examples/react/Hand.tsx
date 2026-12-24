import "@johnmorrisdotca/toranpu/element/define";
import { createElement } from "react";

export function Hand() {
  return createElement("toranpu-hand", {
    cards: "AS KH QD JC TS",
    size: "medium",
    lang: "en",
  });
}
