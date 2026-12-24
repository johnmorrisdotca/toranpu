import { cardGameCodec } from "../card-game-codec.ts";
import type { CardGameRules } from "../card-games.types.ts";

import { playSpades, spadesMoves, spadesWinners, startSpades } from "./spades.ts";
import type { SpadesGame, SpadesMove } from "./spades.types.ts";
import { spadesComputer } from "./spades-computer.ts";

/**
 * The Spades rules, saved as setup, seed and moves (`cardGameCodec`). */

function isSpadesMove(value: unknown): value is SpadesMove {
  if (typeof value !== "object" || value === null) return false;
  const move = value as Record<string, unknown>;
  return typeof move.play === "string" || typeof move.bid === "number";
}

const codec = cardGameCodec<SpadesGame, SpadesMove>("spades", startSpades, playSpades, isSpadesMove);
/**
 * Encodes a game of Spades as text: the setup, the seed and the moves. Hands are not stored.
 *
 * @param game - The current game. It is not modified.
 * @returns The encoded game.
 *
 * @example
 * ```ts
 * import { CARD_GAME_TABLES, newGame } from "@johnmorrisdotca/toranpu";
 * import { encodeSpades } from "@johnmorrisdotca/toranpu/spades";
 *
 * const names = Array.from({ length: CARD_GAME_TABLES.spades.defaultPlayers }, (_, seat) => `Seat ${seat + 1}`);
 * let game = newGame("spades", { players: names, seed: 42 })!;
 * console.log(encodeSpades(game));
 * ```
 */
export const encodeSpades = codec.encode;
/** Text read back into the game of Spades it records, by playing every move again through the rules; null for anything they cannot play out.
 *
 * @param text - The notation, encoded state or saved text to read.
 * @returns Text read back into the game of Spades it records, by playing every move again through the rules; null for anything they cannot play out.
 *
 * @example
 * ```ts
 * import { CARD_GAME_TABLES, newGame } from "@johnmorrisdotca/toranpu";
 * import { decodeSpades, encodeSpades } from "@johnmorrisdotca/toranpu/spades";
 *
 * const names = Array.from({ length: CARD_GAME_TABLES.spades.defaultPlayers }, (_, seat) => `Seat ${seat + 1}`);
 * let game = newGame("spades", { players: names, seed: 42 })!;
 * console.log(decodeSpades(encodeSpades(game))?.phase);
 * ```
 */
export const decodeSpades = codec.decode;

/**
 * The rules of Spades as a `CardGameRules` object.
 *
 * @example
 * ```ts
 * import { SPADES_RULES } from "@johnmorrisdotca/toranpu/spades";
 * console.log(Object.keys(SPADES_RULES));
 * ```
 */
export const SPADES_RULES: CardGameRules<SpadesGame, SpadesMove> = {
  start: startSpades,
  moves: spadesMoves,
  play: playSpades,
  over: (game) => game.phase === "over",
  winners: spadesWinners,
  encode: encodeSpades,
  decode: decodeSpades,
  toPlay: (game) => game.toPlay,
  computer: spadesComputer,
  seats: (game) => ({ players: game.players, computers: game.computers }),
};
