/**
 * WHERE CARDS LIE: the arithmetic behind the elements, kept apart from the DOM
 * so that it is the same in every browser and is tested without one. A hand
 * fanned or squared up, a pile neat or messy, and a hand written as text.
 */
import { cardFromCode, cardId } from "../cards/deck.ts";
import { seededRandom } from "../random.ts";
import { customCardKnown } from "./registry.ts";

/**
 * The position of one card: x and y in card widths from the first card, and its rotation in
 * degrees.
 *
 * @example
 * ```ts
 * import type { CardPlace } from "@johnmorrisdotca/toranpu/element";
 * import { handLayout } from "@johnmorrisdotca/toranpu/element";
 *
 * const value: CardPlace = handLayout(1)[0]!;
 * console.log(value);
 * ```
 */
export type CardPlace = { x: number; y: number; rotate: number };

/** How a hand is laid out.
 *
 * @example
 * ```ts
 * import type { HandLayoutOptions } from "@johnmorrisdotca/toranpu/element";
 *
 * const value: HandLayoutOptions = { open: 1, step: 30 };
 * console.log(value.open);
 * ```
 */
export type HandLayoutOptions = {
  /** How far open, from 0 (squared up: only the top card shows) to 1 (a clear fan). Default: 1. */
  open?: number;
  /** How far apart neighbours lie when the hand is open, in card widths. Default: 0.42. */
  step?: number;
  /** How far the cards turn across the whole fan when it is open, in degrees. Default: 4 a card, at most 40. */
  turn?: number;
  /** How much of each card under the top one still shows when the hand is squared up, in card widths. Default: 0.04. */
  peek?: number;
};

/**
 * Computes the position of each card in a hand of `count` cards: a fan when open, a stack showing a
 * sliver of each card when closed, and any point in between. The middle card is rotated least, and
 * the first card is at x = 0.
 *
 * @param count - The requested number of cards, sounds or layout positions.
 * @param options - Options for this call; omitted fields retain their documented defaults.
 * @returns The card positions.
 *
 * @example
 * ```ts
 * import { handLayout } from "@johnmorrisdotca/toranpu/element";
 *
 * console.log(handLayout(3, { open: 1 }));
 * ```
 */
export function handLayout(count: number, options: HandLayoutOptions = {}): CardPlace[] {
  const whole = Math.max(0, Math.floor(Number.isFinite(count) ? count : 0));
  const open = clamp01(options.open ?? 1);
  const step = Math.max(0, options.step ?? 0.42);
  const peek = Math.max(0, options.peek ?? 0.04);
  const turn = options.turn ?? Math.min(40, 4 * Math.max(0, whole - 1));
  const middle = (whole - 1) / 2;
  const each = peek + (step - peek) * open;
  return Array.from({ length: whole }, (_, at) => {
    const off = whole <= 1 ? 0 : (at - middle) / Math.max(1, whole - 1);
    const rotate = turn * off * open;
    // A fan's ends dip a little, as cards held in a hand do.
    const y = whole <= 1 ? 0 : 0.06 * (2 * off) ** 2 * open;
    return { x: round(at * each), y: round(y), rotate: round(rotate) };
  });
}

/** How a pile is laid out.
 *
 * @example
 * ```ts
 * import type { PileLayoutOptions } from "@johnmorrisdotca/toranpu/element";
 *
 * const value: PileLayoutOptions = { seed: 42, depth: 10, messiness: 0.5 };
 * console.log(value.seed);
 * ```
 */
export type PileLayoutOptions = {
  /** From 0 (squared up neatly) to 1 (very messy). Default: 0.3. */
  messiness?: number;
  /** The pile's own seed: the same seed always lays the same pile the same way. Default: 1. */
  seed?: number;
  /** How many cards under the top one are drawn at most, so a pile of fifty-two costs no more than one of ten. Default: 10. */
  depth?: number;
};

/**
 * Computes the position of each card in a pile of `count` cards, bottom card first. With messiness
 * 0 it is a neat stack with a thin edge showing for each card. Towards 1, each card is offset and
 * rotated more. The layout depends only on the seed, so a pile always looks the same, and adding a
 * card does not move the others. Only the top card and `depth` cards under it get positions.
 *
 * @param count - The requested number of cards, sounds or layout positions.
 * @param options - Options for this call; omitted fields retain their documented defaults.
 * @returns The card positions.
 *
 * @example
 * ```ts
 * import { pileLayout } from "@johnmorrisdotca/toranpu/element";
 *
 * console.log(pileLayout(3, { seed: 42, messiness: 0.5 }));
 * ```
 */
export function pileLayout(count: number, options: PileLayoutOptions = {}): CardPlace[] {
  const whole = Math.max(0, Math.floor(Number.isFinite(count) ? count : 0));
  const mess = clamp01(options.messiness ?? 0.3);
  const depth = Math.max(0, Math.floor(options.depth ?? 10));
  const shown = Math.min(whole, depth + 1);
  const seed = Number.isFinite(options.seed) ? (options.seed as number) : 1;
  const places: CardPlace[] = [];
  for (let at = 0; at < shown; at++) {
    // The card's place in the whole pile, counted from the bottom, decides its nudge, so a card keeps its place as others land on it.
    const index = whole - shown + at;
    const random = seededRandom((seed * 2654435761 + index * 40503) >>> 0);
    const below = shown - 1 - at;
    // A neat pile still shows its thickness, down and to the right, a little for every card.
    const edge = 0.012 * below;
    const nudge = 0.09 * mess;
    const x = edge * 0.6 + (random() * 2 - 1) * nudge;
    const y = edge + (random() * 2 - 1) * nudge * 0.8;
    const rotate = (random() * 2 - 1) * 14 * mess ** 1.3;
    places.push({ x: round(x), y: round(y), rotate: round(rotate) });
  }
  return places;
}

/** The extras a hand may hold (`EXTRA_CARDS` in cardFaces.ts), and the most of each kind (`EXTRA_LIMITS`), spelled here so the layout needs no drawing. */
const EXTRAS: readonly string[] = ["RJ", "BJ", "R1", "R2", "BL"];

/** Whether a hand holds no more extras than one pack has: four jokers, two rules cards, two blanks. */
function withinLimits(ids: readonly string[]): boolean {
  const count = (test: (id: string) => boolean) => ids.filter(test).length;
  return (
    count((id) => id === "RJ" || id === "BJ") <= 4 &&
    count((id) => id === "R1" || id === "R2") <= 2 &&
    count((id) => id === "BL") <= 2
  );
}

/**
 * Parses a hand from text: two-character ids separated by spaces or commas (`"AS KH 10D TC RJ"`;
 * ten is `10` or `T`), or the deck's one-letter codes without separators (`"pvOZ"`). It also
 * accepts the words `JOKER` (red and black in turn), `RULES` and `BLANK`.
 *
 * @param text - The notation, encoded state or saved text to read.
 * @returns The cards, or null for invalid text or too many extra cards.
 *
 * @example
 * ```ts
 * import { readHand } from "@johnmorrisdotca/toranpu/element";
 *
 * console.log(readHand("AS KH 10D"));
 * ```
 */
export function readHand(text: string | null | undefined): string[] | null {
  const originals = String(text ?? "")
    .trim()
    .split(/[\s,;+]+/)
    .filter(Boolean);
  if (originals.length === 0) return [];
  // The extras by their words: each JOKER the next of red and black, each RULES the next rules card, BLANK the blank.
  let jokers = 0;
  let rules = 0;
  const standard = (id: string) => /^[A2-9TJQK][SHDC]$/.test(id) || EXTRAS.includes(id);
  const ids = originals.map((original) => {
    const word = original.toUpperCase();
    if (word === "JOKER" || word === "JK") return jokers++ % 2 === 0 ? "RJ" : "BJ";
    if (word === "RULES") return rules++ % 2 === 0 ? "R1" : "R2";
    if (word === "BLANK") return "BL";
    const plain = word.replace(/^10(?=[SHDC]$)/, "T");
    // A card no deck has, which a design the page registered draws, keeps its own spelling.
    return standard(plain) || !customCardKnown(original) ? plain : original;
  });
  if (ids.every((id) => standard(id) || customCardKnown(id))) return withinLimits(ids) ? ids : null;
  const raw = String(text ?? "").trim();
  if (/^[A-Za-z]+$/.test(raw)) {
    const cards: string[] = [];
    for (const code of raw) {
      const card = cardFromCode(code);
      if (card === null) return null;
      cards.push(cardId(card));
    }
    return cards;
  }
  return null;
}

function clamp01(value: number): number {
  return Number.isFinite(value) ? Math.min(1, Math.max(0, value)) : 1;
}

/** A number kept to three places, so a layout reads the same everywhere. */
function round(value: number): number {
  const kept = Math.round(value * 1000) / 1000;
  return Object.is(kept, -0) ? 0 : kept;
}

/** How a hand's cards are laid out: as they were dealt, by rank, grouped by suit, or the number cards apart from the face cards.
 *
 * @example
 * ```ts
 * import type { CardOrder } from "@johnmorrisdotca/toranpu/element";
 *
 * const value: CardOrder = "rank";
 * console.log(value);
 * ```
 */
export type CardOrder = "dealt" | "rank" | "suit" | "face";

/** The ranks low to high, the ace high, as a sorted hand reads left to right. */
const RANKS = "23456789TJQKA";
/** Where the face cards begin among `RANKS`: the jack. */
const FIRST_FACE = RANKS.indexOf("J");
/** The suits in the order a grouped hand lays them: spades, hearts, clubs, diamonds, so no two of a colour lie side by side. */
const SUITS = "SHCD";

/**
 * Returns a sorted copy of a hand. `"rank"` sorts low to high, ace high, with equal ranks in suit
 * order. `"suit"` groups by suit (spades, hearts, clubs, diamonds), in rank order within each.
 * `"face"` puts the number cards (ace to ten) before the jacks, queens and kings. `"dealt"` keeps
 * the given order. Jokers, rules cards and blanks come last, in the order dealt. The sort is
 * stable.
 *
 * ```ts
 * arrangeCards(["QH", "2S", "AH", "2H"], "rank"); // ["2S", "2H", "QH", "AH"]
 * arrangeCards(["QH", "2S", "AH", "2H", "KS"], "suit"); // ["2S", "KS", "2H", "QH", "AH"]
 * arrangeCards(["QH", "2S", "AH", "KS", "9D"], "face"); // ["AH", "2S", "9D", "QH", "KS"]
 * ```
 *
 * @param cards - The cards in their current order.
 * @param by - The card order to apply.
 * @returns A hand laid out another way, as a new list (the one given is left alone): `"rank"` sorts it low to high, the ace high, a rank's cards in suit order; `"suit"` groups it by suit, spades, hearts, clubs, diamonds, each in rank order; `"face"` groups it into the number cards, ace to ten, and then the face cards, jack, queen, king, each group in rank order and a rank's cards in suit order; `"dealt"` keeps the order given. The extras (jokers, rules cards, the blank) come last, in the order dealt. Cards of the same id keep their order, so a sort is stable. ```ts arrangeCards(["QH", "2S", "AH", "2H"], "rank"); // ["2S", "2H", "QH", "AH"] arrangeCards(["QH", "2S", "AH", "2H", "KS"], "suit"); // ["2S", "KS", "2H", "QH", "AH"] arrangeCards(["QH", "2S", "AH", "KS", "9D"], "face"); // ["AH", "2S", "9D", "QH", "KS"] ```
 *
 * @example
 * ```ts
 * import { arrangeCards } from "@johnmorrisdotca/toranpu/element";
 *
 * console.log(arrangeCards(["KH", "AS", "2D"], "rank"));
 * ```
 */
export function arrangeCards(cards: readonly string[], by: CardOrder): string[] {
  if (by !== "rank" && by !== "suit" && by !== "face") return [...cards];
  const key = (card: string, at: number): [number, number, number] => {
    const rank = RANKS.indexOf(card[0] ?? "");
    const suit = SUITS.indexOf(card[1] ?? "");
    if (card.length !== 2 || rank === -1 || suit === -1) return [1, 0, at];
    if (by === "face") {
      // The ace counts as one here, the first of the number cards; the jack, queen and king are the face cards.
      const low = rank === RANKS.length - 1 ? -1 : rank;
      return [0, (rank >= FIRST_FACE && rank < RANKS.length - 1 ? 100 : 0) + (low + 1) * 4 + suit, at];
    }
    return [0, by === "rank" ? rank * 4 + suit : suit * 13 + rank, at];
  };
  return cards
    .map((card, at) => ({ card, key: key(card, at) }))
    .sort((a, b) => a.key[0] - b.key[0] || a.key[1] - b.key[1] || a.key[2] - b.key[2])
    .map((each) => each.card);
}

/**
 * Returns a shuffled copy of a hand. If the hand has at least two different cards, the order always
 * changes. `random` returns numbers in [0, 1) and defaults to `Math.random`.
 *
 * @param cards - The cards in their current order.
 * @param random - A source of numbers in [0, 1), such as seededRandom(seed).
 * @returns The new list.
 *
 * @example
 * ```ts
 * import { mixCards } from "@johnmorrisdotca/toranpu/element";
 * import { seededRandom } from "@johnmorrisdotca/toranpu/deck";
 *
 * console.log(mixCards(["AS", "KH", "TD"], seededRandom(42)));
 * ```
 */
export function mixCards(cards: readonly string[], random: () => number = Math.random): string[] {
  const mixed = [...cards];
  if (new Set(cards).size < 2) return mixed;
  do {
    for (let at = mixed.length - 1; at > 0; at--) {
      const other = Math.floor(random() * (at + 1));
      [mixed[at], mixed[other]] = [mixed[other] as string, mixed[at] as string];
    }
  } while (mixed.join(" ") === cards.join(" "));
  return mixed;
}

/**
 * Returns a copy of a hand without the first matching card. The hand is unchanged if it does not
 * have that card.
 *
 * @param cards - The cards in their current order.
 * @param card - The physical card or card id to read, draw or play.
 * @returns The new list.
 *
 * @example
 * ```ts
 * import { tossCard } from "@johnmorrisdotca/toranpu/element";
 *
 * console.log(tossCard(["AS", "KH"], "AS"));
 * ```
 */
export function tossCard(cards: readonly string[], card: string): string[] {
  const at = cards.indexOf(card);
  return at === -1 ? [...cards] : [...cards.slice(0, at), ...cards.slice(at + 1)];
}

/**
 * Where a new card is added to a hand: at the front or at the end.
 *
 * @example
 * ```ts
 * import type { CardLands } from "@johnmorrisdotca/toranpu/element";
 *
 * const value: CardLands = "end";
 * console.log(value);
 * ```
 */
export type CardLands = "front" | "end";

/**
 * Returns a copy of a hand with one card removed and another added at the front or the end. The
 * hand is unchanged if it does not have the card.
 *
 * @param cards - The cards in their current order.
 * @param card - The physical card or card id to read, draw or play.
 * @param next - The replacement card or next state.
 * @param lands - Where a replacement card is placed in the hand.
 * @returns The new list.
 *
 * @example
 * ```ts
 * import { replaceCard } from "@johnmorrisdotca/toranpu/element";
 *
 * console.log(replaceCard(["AS", "KH"], "AS", "2D"));
 * ```
 */
export function replaceCard(cards: readonly string[], card: string, next: string, lands: CardLands = "end"): string[] {
  if (!cards.includes(card)) return [...cards];
  const rest = tossCard(cards, card);
  return lands === "front" ? [next, ...rest] : [...rest, next];
}

/** How a parted hand is laid out.
 *
 * @example
 * ```ts
 * import type { PartOptions } from "@johnmorrisdotca/toranpu/element";
 *
 * const value: PartOptions = { gap: 30, lift: 10 };
 * console.log(value.gap);
 * ```
 */
export type PartOptions = {
  /** The room left on each side of the parted card, in card widths. Default: 0.12. */
  gap?: number;
  /** How far the parted card is lifted above the rest, in card widths. Default: 0.2. */
  lift?: number;
  /** The least the cards of a group may lie apart, squared up as they close in. Default: 0.04. */
  peek?: number;
};

/**
 * Computes a hand parted at one card. That card is raised and fully visible, and the cards on each
 * side move away into a group (only one group if it is the first or last card). The groups close up
 * to make room, so that the hand keeps the width of its fan where possible; a very short hand needs
 * slightly more. It is based on the open fan of `handLayout`. If `at` is not a card in the hand,
 * you get the fan.
 *
 * ```ts
 * partedHandLayout(7, 3); // three cards squared up on the left, the fourth lifted clear, three on the right
 * ```
 *
 * @param count - The requested number of cards, sounds or layout positions.
 * @param at - The zero-based split or card position.
 * @param options - Options for this call; omitted fields retain their documented defaults.
 * @returns The card positions.
 *
 * @example
 * ```ts
 * import { partedHandLayout } from "@johnmorrisdotca/toranpu/element";
 *
 * console.log(partedHandLayout(3, 1, { gap: 30 }));
 * ```
 */
export function partedHandLayout(
  count: number,
  at: number,
  options: HandLayoutOptions & PartOptions = {},
): CardPlace[] {
  const fan = handLayout(count, { ...options, open: 1 });
  const whole = fan.length;
  if (!Number.isInteger(at) || at < 0 || at >= whole) return fan;
  const gap = Math.max(0, options.gap ?? 0.12);
  const lift = options.lift ?? 0.2;
  const peek = Math.max(0, options.peek ?? 0.04);
  const step = whole > 1 ? (fan[1] as CardPlace).x : 0;
  const span = step * (whole - 1);
  const beside = (at > 0 ? 1 : 0) + (at < whole - 1 ? 1 : 0);
  const others = whole - 1 - beside;
  // The step inside each group: as much of the fan's as the room left allows, never less than a sliver.
  const inside = others > 0 ? Math.min(step, Math.max(peek, (span - beside * (1 + gap)) / others)) : step;
  let x = 0;
  return fan.map((place, i) => {
    if (i > 0) x += i === at || i - 1 === at ? 1 + gap : inside;
    return i === at ? { x: round(x), y: round(-lift), rotate: 0 } : { ...place, x: round(x) };
  });
}
