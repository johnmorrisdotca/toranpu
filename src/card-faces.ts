/**
 * Card faces as SVG, in the same 100 by 140 box as the backs. The designs are plain (the default),
 * four colour, the English pattern with drawn kings, queens and jacks, and a realistic deck. The
 * last two are separate entry points because of their size. Jokers (`RJ`, `BJ`) are included for
 * your own games.
 *
 * ```ts
 * import { cardFaceSvg, cardFaceUrl, loadCardDesign } from "@johnmorrisdotca/toranpu/card-faces";
 *
 * element.innerHTML = cardFaceSvg("QS");
 * image.src = cardFaceUrl("TD", { design: "four-colour" });
 * const english = await loadCardDesign("english");
 * element.innerHTML = cardFaceSvg("KS", { design: english });
 * ```
 *
 * You can register your own design, with art for the standard cards, for cards that no deck has
 * (such as a territory card), or both. Then use its name on any card, hand, pile or table.
 *
 * ```ts
 * import { registerCardDesign, cardFaceSvg } from "@johnmorrisdotca/toranpu/card-faces";
 *
 * registerCardDesign({
 *   name: "frontier",
 *   box: [100, 140],
 *   art: {},
 *   draw: (card) => (card.startsWith("land-") ? `<text x="50" y="76" text-anchor="middle" font-size="12">${card.slice(5)}</text>` : null),
 *   label: (card) => `Territory ${card.slice(5)}`,
 * });
 * element.innerHTML = cardFaceSvg("land-ridge", { design: "frontier" });
 * ```
 */

export type { CardDesignName, CardFaceOptions } from "./ui/card-faces.ts";
export {
  CARD_DESIGNS,
  CARD_FACE_COLOURS,
  CARD_FACE_PROPERTIES,
  cardFaceFromArt,
  cardFaceSvg,
  cardFaceUrl,
  EXTRA_CARDS,
  EXTRA_LIMITS,
  faceName,
  isCardFace,
  JOKERS,
  loadCardDesign,
  pipPlaces,
} from "./ui/card-faces.ts";
export type { CardDesign } from "./ui/card-faces.types.ts";
export { cleanMarkup, safeImageUrl } from "./ui/markup.ts";
export {
  CUSTOM_CARD_ID,
  registerDesign as registerCardDesign,
  registeredDesignNames as registeredCardDesigns,
  unregisterDesign as unregisterCardDesign,
} from "./ui/registry.ts";
