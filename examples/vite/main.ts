import "@johnmorrisdotca/toranpu/element/define";

const hand = document.createElement("toranpu-hand");
for (const [name, value] of Object.entries({
  cards: "AS KH QD JC TS",
  size: "medium",
  lang: "en",
}))
  hand.setAttribute(name, value);
document.querySelector("#toranpu")!.append(hand);
