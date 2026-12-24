import { cardGameCodec } from "../card-game-codec.ts";
import type { CardGameRules } from "../card-games.types.ts";

import { isStackUpMove, playStackUp, stackUpMoves, stackUpWinners, startStackUp } from "./stack-up.ts";
import type { StackUpGame, StackUpMove } from "./stack-up.types.ts";
import { stackUpComputer } from "./stack-up-computer.ts";

/**
 * The Stack Up rules, saved as setup, seed and moves (`cardGameCodec`). */

const codec = cardGameCodec<StackUpGame, StackUpMove>("stackUp", startStackUp, playStackUp, isStackUpMove);

/**
 * Encodes a game of Stack Up as text: the setup, the seed and the moves. Hands are not stored.
 *
 * @param game - The current game. It is not modified.
 * @returns The encoded game.
 *
 * @example
 * ```ts
 * import { encodeStackUp, startStackUp } from "@johnmorrisdotca/toranpu/stack-up";
 * console.log(encodeStackUp(startStackUp(15, ["Aki", "Ben"], undefined, 42)!).length > 0);
 * ```
 */
export const encodeStackUp = codec.encode;

/** Text read back into the game of Stack Up it records, by playing every move again through the rules; null for anything they cannot play out.
 *
 * @param text - The notation, encoded state or saved text to read.
 * @returns The game, or null.
 *
 * @example
 * ```ts
 * import { decodeStackUp, encodeStackUp, startStackUp } from "@johnmorrisdotca/toranpu/stack-up";
 * console.log(decodeStackUp(encodeStackUp(startStackUp(15, ["Aki", "Ben"], undefined, 42)!))?.phase);
 * ```
 */
export const decodeStackUp = codec.decode;

/**
 * The rules of Stack Up as a `CardGameRules` object.
 *
 * @example
 * ```ts
 * import { STACK_UP_RULES } from "@johnmorrisdotca/toranpu/stack-up";
 * console.log(Object.keys(STACK_UP_RULES));
 * ```
 */
export const STACK_UP_RULES: CardGameRules<StackUpGame, StackUpMove> = {
  start: startStackUp,
  moves: stackUpMoves,
  play: playStackUp,
  over: (game) => game.phase === "over",
  winners: stackUpWinners,
  encode: encodeStackUp,
  decode: decodeStackUp,
  toPlay: (game) => game.toPlay,
  computer: stackUpComputer,
  seats: (game) => ({ players: game.players, computers: game.computers }),
};
