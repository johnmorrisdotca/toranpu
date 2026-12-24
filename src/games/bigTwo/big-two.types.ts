import type { KeptCardGame } from "../card-game-codec.ts";
import type { CardId } from "../card-games.types.ts";
import type { ClimbMove, ClimbTrick } from "../climbing/climbing.types.ts";

/**
 * A game of Big Two: the saved setup and moves, and the current deal that they produce. `size` is
 * the number of deals: 1, 3 or 5.
 *
 * @example
 * ```ts
 * import { CARD_GAME_TABLES, newGame } from "@johnmorrisdotca/toranpu";
 * import type { BigTwoGame } from "@johnmorrisdotca/toranpu/big-two";
 *
 * const names = Array.from({ length: CARD_GAME_TABLES.bigTwo.defaultPlayers }, (_, seat) => `Seat ${seat + 1}`);
 * const game = newGame("bigTwo", { players: names, seed: 42 })!;
 * const value: BigTwoGame = game;
 * console.log(value.phase);
 * ```
 */
export type BigTwoGame = KeptCardGame<ClimbMove> &
  ClimbTrick & {
    /** Which deal this is, from 0. */
    deal: number;
    phase: "playing" | "over";
    /** The lowest card dealt, which the first play of the deal must include; null once it has been played. */
    opening: CardId | null;
    /** Each seat's penalty points so far: the lowest total wins. */
    penalties: number[];
    /** Each finished deal: who went out, and what every seat was charged. */
    deals: { winner: number; charged: number[] }[];
  };
