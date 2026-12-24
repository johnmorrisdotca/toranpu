import { allShowing, canDeal, movesFrom, playSpider, runLength, spiderWon } from "./rules.ts";
import { solveSpider } from "./solve.ts";
import type { SpiderMove, SpiderTable } from "./spider.types.ts";

/**
 * WHAT A PERSON MEANT, read against Spider's rules, as Solitaire's
 * `intent.ts` reads Klondike's: the card they took hold of or tapped, and the
 * column they let it go on or tapped next, as a move — or nothing.
 *
 * A spot's pile is a column's number as a string (`"0"`–`"9"`), the stock
 * `"s"`, or a made run's place `"f"`.
 */

/** A place a tap lands on the table: the pile, and which card in it from the bottom.
 *
 * @example
 * ```ts
 * import type { SpiderSpot } from "@johnmorrisdotca/toranpu/spider";
 *
 * const value: SpiderSpot = { pile: "1", index: 0 };
 * console.log(value.pile);
 * ```
 */
export type SpiderSpot = { pile: string; index: number };

/** The column a pile names, or null for the stock and the made runs.
 *
 * @param pile - The pile to inspect or arrange.
 * @returns The column a pile names, or null for the stock and the made runs.
 *
 * @example
 * ```ts
 * import { spiderColumnOf } from "@johnmorrisdotca/toranpu/spider";
 *
 * console.log(spiderColumnOf("0"));
 * ```
 */
export function spiderColumnOf(pile: string): number | null {
  return /^[0-9]$/.test(pile) ? Number(pile) : null;
}

/**
 * The cards a person can pick up from a spot: a face-up card together with the run of its own suit
 * on top of it.
 *
 * @param table - The solitaire table. It is not modified.
 * @param spot - The source or destination card location.
 * @returns The cards, or an empty list.
 *
 * @example
 * ```ts
 * import { dealSpider, spiderDealOfSeed, spiderDeckOf, spiderLiftable } from "@johnmorrisdotca/toranpu/spider";
 *
 * const table = dealSpider(spiderDeckOf(spiderDealOfSeed(42, 1), 1)!);
 * console.log(spiderLiftable(table, { pile: "0", index: table.tableau[0]!.cards.length - 1 }));
 * ```
 */
export function spiderLiftable(table: SpiderTable, spot: SpiderSpot): readonly number[] {
  const column = spiderColumnOf(spot.pile);
  if (column === null) return [];
  const { cards } = table.tableau[column];
  if (spot.index < 0 || spot.index >= cards.length) return [];
  return cards.length - spot.index <= runLength(table.tableau[column]) ? cards.slice(spot.index) : [];
}

/** The move that carries the cards held at `from` onto the column `to`, if the rules allow exactly those cards there.
 *
 * @param table - The solitaire table. It is not modified.
 * @param from - The source position or source state specified by this API.
 * @param to - The destination position or state specified by this API.
 * @returns The legal run carry, or null when the selected run cannot move onto that column.
 *
 * @example
 * ```ts
 * import { dealSpider, spiderDealOfSeed, spiderDeckOf, spiderMoveFor } from "@johnmorrisdotca/toranpu/spider";
 *
 * const table = dealSpider(spiderDeckOf(spiderDealOfSeed(42, 1), 1)!);
 * console.log(spiderMoveFor(table, { pile: "0", index: table.tableau[0]!.cards.length - 1 }, "1"));
 * ```
 */
export function spiderMoveFor(table: SpiderTable, from: SpiderSpot, to: string): SpiderMove | null {
  const source = spiderColumnOf(from.pile);
  const target = spiderColumnOf(to);
  const held = spiderLiftable(table, from);
  if (source === null || target === null || source === target || held.length === 0) return null;
  const move: SpiderMove = { kind: "carry", from: source, to: target, count: held.length };
  return playSpider(table, move) === null ? null : move;
}

/**
 * The move for a double tap in Spider, which has no automatic moves to a foundation. It moves the
 * run to the best column: one topped by the same suit, otherwise any card one rank higher,
 * otherwise an empty column.
 *
 * @param table - The solitaire table. It is not modified.
 * @param spot - The source or destination card location.
 * @returns The move, or null if no column can take the run.
 *
 * @example
 * ```ts
 * import { dealSpider, spiderBestMove, spiderDealOfSeed, spiderDeckOf } from "@johnmorrisdotca/toranpu/spider";
 *
 * const table = dealSpider(spiderDeckOf(spiderDealOfSeed(42, 1), 1)!);
 * console.log(spiderBestMove(table, { pile: "0", index: table.tableau[0]!.cards.length - 1 }));
 * ```
 */
export function spiderBestMove(table: SpiderTable, spot: SpiderSpot): SpiderMove | null {
  const held = spiderLiftable(table, spot);
  if (held.length === 0) return null;
  const foot = held[0];
  const fits = table.tableau
    .map((column, to) => ({ to, top: column.cards.at(-1) }))
    .filter(({ to }) => spiderMoveFor(table, spot, String(to)) !== null);
  const best =
    fits.find(({ top }) => top !== undefined && Math.floor(top / 13) === Math.floor(foot / 13)) ??
    fits.find(({ top }) => top !== undefined) ??
    fits[0];
  return best === undefined ? null : spiderMoveFor(table, spot, String(best.to));
}

/**
 * The move for a click or tap on the stock: deal, unless a column is empty or the stock is used up.
 *
 * @param table - The solitaire table. It is not modified.
 * @returns The move, or null.
 *
 * @example
 * ```ts
 * import { dealSpider, spiderDealMove, spiderDealOfSeed, spiderDeckOf } from "@johnmorrisdotca/toranpu/spider";
 *
 * const table = dealSpider(spiderDeckOf(spiderDealOfSeed(42, 1), 1)!);
 * console.log(spiderDealMove(table));
 * ```
 */
export function spiderDealMove(table: SpiderTable): SpiderMove | null {
  return canDeal(table) ? { kind: "deal" } : null;
}

/**
 * AUTO-FINISH. Once every card is dealt and face up, this returns the moves that complete the
 * remaining runs. It uses the solver with a small budget.
 *
 * @param table - The solitaire table. It is not modified.
 * @returns The moves, or null while a card is hidden or no solution is found.
 *
 * @example
 * ```ts
 * import { dealSpider, spiderDealOfSeed, spiderDeckOf, spiderFinishingMoves } from "@johnmorrisdotca/toranpu/spider";
 *
 * const table = dealSpider(spiderDeckOf(spiderDealOfSeed(42, 1), 1)!);
 * console.log(spiderFinishingMoves(table));
 * ```
 */
export function spiderFinishingMoves(table: SpiderTable): SpiderMove[] | null {
  if (!allShowing(table) || spiderWon(table)) return null;
  return solveSpider(table, 2000).moves;
}

/** Whether nothing can be done but give up: no card can move and the stock cannot deal.
 *
 * @param table - The solitaire table. It is not modified.
 * @returns Whether nothing can be done but give up: no card can move and the stock cannot deal.
 *
 * @example
 * ```ts
 * import { dealSpider, spiderDealOfSeed, spiderDeckOf, spiderStuck } from "@johnmorrisdotca/toranpu/spider";
 *
 * const table = dealSpider(spiderDeckOf(spiderDealOfSeed(42, 1), 1)!);
 * console.log(spiderStuck(table));
 * ```
 */
export function spiderStuck(table: SpiderTable): boolean {
  return !spiderWon(table) && movesFrom(table).length === 0;
}
