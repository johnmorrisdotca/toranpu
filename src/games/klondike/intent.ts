import {
  allFaceUp,
  carriedFrom,
  columnAt,
  foundationAt,
  foundationPileOf,
  isColumnPile,
  isFoundationPile,
  klondikeWon,
  movesFrom,
  playKlondike,
  RANKS_A_SUIT,
} from "./klondike.ts";
import type { KlondikeMove, KlondikePile, KlondikeTable } from "./klondike.types.ts";
import { solveKlondike } from "./solve.ts";

/**
 * WHAT A PERSON MEANT, read against the rules: the card they took hold of or
 * tapped, and where they let it go or tapped next, as a move — or nothing.
 * Pure, so every way of moving a card (a drag, two taps, a double tap, a key)
 * goes through the same few lines, and a test can drive them without a browser.
 */

/** A card on the table, as a person points at it: the pile, and its place from the bottom (-1 for the pile's empty place).
 *
 * @example
 * ```ts
 * import type { TableSpot } from "@johnmorrisdotca/toranpu/klondike";
 *
 * const value: TableSpot = { pile: "1", index: 0 };
 * console.log(value.pile);
 * ```
 */
export type TableSpot = { pile: KlondikePile; index: number };

/**
 * The cards of a pile, bottom first.
 *
 * @param table - The solitaire table. It is not modified.
 * @param pile - The pile to inspect or arrange.
 * @returns The cards.
 *
 * @example
 * ```ts
 * import { dealKlondike, dealOfSeed, deckOf, pileCards } from "@johnmorrisdotca/toranpu/klondike";
 *
 * const table = dealKlondike(deckOf(dealOfSeed(42))!, { draw: 3, passes: 3 });
 * console.log(pileCards(table, "1"));
 * ```
 */
export function pileCards(table: KlondikeTable, pile: KlondikePile): readonly number[] {
  if (pile === "s") return table.stock;
  if (pile === "w") return table.waste;
  if (isFoundationPile(pile)) {
    const suit = foundationAt(pile);
    return Array.from({ length: table.foundation[suit] }, (_, at) => suit * RANKS_A_SUIT + at);
  }
  return table.tableau[columnAt(pile)].cards;
}

/**
 * The cards a person can pick up from a spot: the top card of the waste or a foundation, or a
 * face-up column card together with the run on top of it.
 *
 * @param table - The solitaire table. It is not modified.
 * @param spot - The source or destination card location.
 * @returns The cards, or an empty list.
 *
 * @example
 * ```ts
 * import { dealKlondike, dealOfSeed, deckOf, liftable } from "@johnmorrisdotca/toranpu/klondike";
 *
 * const table = dealKlondike(deckOf(dealOfSeed(42))!, { draw: 3, passes: 3 });
 * console.log(liftable(table, { pile: "1", index: table.tableau[0]!.cards.length - 1 }));
 * ```
 */
export function liftable(table: KlondikeTable, spot: TableSpot): readonly number[] {
  const cards = pileCards(table, spot.pile);
  if (spot.index < 0 || spot.index >= cards.length || spot.pile === "s") return [];
  if (!isColumnPile(spot.pile)) return spot.index === cards.length - 1 ? [cards[spot.index]] : [];
  const column = table.tableau[columnAt(spot.pile)];
  return spot.index >= column.down ? cards.slice(spot.index) : [];
}

/**
 * The move that takes the picked-up cards from `from` to `to`, if the rules allow exactly those
 * cards there. A column moves only the run that fits, so the card you pick up must be the bottom of
 * that run: picking up the 7 of 9-8-7 and dropping it on an 8 moves the 7, not another card that
 * would fit.
 *
 * @param table - The solitaire table. It is not modified.
 * @param from - The source position or source state specified by this API.
 * @param to - The destination position or state specified by this API.
 * @returns The move, or null if exactly those cards cannot go there.
 *
 * @example
 * ```ts
 * import { dealKlondike, dealOfSeed, deckOf, moveFor } from "@johnmorrisdotca/toranpu/klondike";
 *
 * const table = dealKlondike(deckOf(dealOfSeed(42))!, { draw: 3, passes: 3 });
 * console.log(moveFor(table, { pile: "1", index: table.tableau[0]!.cards.length - 1 }, "2"));
 * ```
 */
export function moveFor(table: KlondikeTable, from: TableSpot, to: KlondikePile): KlondikeMove | null {
  if (from.pile === to || liftable(table, from).length === 0) return null;
  if (isColumnPile(from.pile) && carriedFrom(table, columnAt(from.pile), to) !== from.index) return null;
  const move: KlondikeMove = { kind: "carry", from: from.pile, to };
  return playKlondike(table, move) === null ? null : move;
}

/** The move that sends a top card home, if it can go: what a double tap does.
 *
 * @param table - The solitaire table. It is not modified.
 * @param spot - The source or destination card location.
 * @returns The legal move to a foundation, or null when the selected top card cannot go home.
 *
 * @example
 * ```ts
 * import { dealKlondike, dealOfSeed, deckOf, homeMove } from "@johnmorrisdotca/toranpu/klondike";
 *
 * const table = dealKlondike(deckOf(dealOfSeed(42))!, { draw: 3, passes: 3 });
 * console.log(homeMove(table, { pile: "1", index: table.tableau[0]!.cards.length - 1 }));
 * ```
 */
export function homeMove(table: KlondikeTable, spot: TableSpot): KlondikeMove | null {
  const held = liftable(table, spot);
  if (held.length !== 1) return null;
  return moveFor(table, spot, foundationPileOf(held[0]));
}

/**
 * The move for a click or tap on the stock: draw, or recycle the waste, or none when no passes are
 * left.
 *
 * @param table - The solitaire table. It is not modified.
 * @returns The move, or null.
 *
 * @example
 * ```ts
 * import { dealKlondike, dealOfSeed, deckOf, stockMove } from "@johnmorrisdotca/toranpu/klondike";
 *
 * const table = dealKlondike(deckOf(dealOfSeed(42))!, { draw: 3, passes: 3 });
 * console.log(stockMove(table));
 * ```
 */
export function stockMove(table: KlondikeTable): KlondikeMove | null {
  const move: KlondikeMove = table.stock.length > 0 ? { kind: "draw" } : { kind: "recycle" };
  return playKlondike(table, move) === null ? null : move;
}

/**
 * AUTO-FINISH. Once every column card is face up, this returns the moves that send the remaining
 * cards to the foundations. It uses the solver with a small budget.
 *
 * @param table - The solitaire table. It is not modified.
 * @returns The moves, or null while a card is face down or no solution is found.
 *
 * @example
 * ```ts
 * import { dealKlondike, dealOfSeed, deckOf, finishingMoves } from "@johnmorrisdotca/toranpu/klondike";
 *
 * const table = dealKlondike(deckOf(dealOfSeed(42))!, { draw: 3, passes: 3 });
 * console.log(finishingMoves(table));
 * ```
 */
export function finishingMoves(table: KlondikeTable): KlondikeMove[] | null {
  if (!allFaceUp(table) || klondikeWon(table)) return null;
  return solveKlondike(table, 2000).moves;
}

/**
 * Whether the game is certainly stuck: no card can move, and the stock can be neither turned nor
 * recycled. With passes left, turning the stock may still help, so this returns false.
 *
 * @param table - The solitaire table. It is not modified.
 * @returns True if the game is stuck.
 *
 * @example
 * ```ts
 * import { dealKlondike, dealOfSeed, deckOf, stuck } from "@johnmorrisdotca/toranpu/klondike";
 *
 * const table = dealKlondike(deckOf(dealOfSeed(42))!, { draw: 3, passes: 3 });
 * console.log(stuck(table));
 * ```
 */
export function stuck(table: KlondikeTable): boolean {
  return !klondikeWon(table) && movesFrom(table).length === 0;
}
