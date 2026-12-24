/**
 * Card backs as SVG, shared by every card game in the family. Three are included: a classic red and
 * a classic blue in the style of a casino back, and ink with dots. You can recolour each one, put a
 * site's mark in the middle, and get it as an SVG document or a data URL.
 *
 * ```ts
 * import { cardBackSvg, cardBackUrl } from "@johnmorrisdotca/toranpu/card-backs";
 *
 * element.innerHTML = cardBackSvg("classic-blue", { width: 70 });
 * image.src = cardBackUrl("ink-dots", { colour: "#8f2826", mark: "五つ" });
 * ```
 *
 * For a back of your own, give SVG art, a picture or colours, and a logo for the middle. Draw it
 * with `cardBackSvg`, or register it under a name and use `back="…"` on any card, hand, pile or
 * table.
 *
 * ```ts
 * import { registerCardBack, cardBackSvg } from "@johnmorrisdotca/toranpu/card-backs";
 *
 * registerCardBack("frontier", { colour: "#2f4a3a", ink: "#e7d9a8", logo: `<circle cx='50' cy='50'
 * r='40'/>` });
 * element.innerHTML = cardBackSvg("frontier", { width: 70 });
 * ```
 */

export type { CardBackName, CardBackOptions } from "./ui/card-backs.ts";
export {
  CARD_BACK_LOOK,
  CARD_BACK_PROPERTIES,
  CARD_BACKS,
  cardBackNames,
  cardBackSvg,
  cardBackUrl,
} from "./ui/card-backs.ts";
export type { RegisteredCardBack } from "./ui/registry.ts";
export {
  registerBack as registerCardBack,
  registeredBackNames as registeredCardBacks,
  unregisterBack as unregisterCardBack,
} from "./ui/registry.ts";
export { CARD_BOX, SUIT_PATHS } from "./ui/svg.ts";
export type { CardSuitLetter } from "./ui/svg.types.ts";
