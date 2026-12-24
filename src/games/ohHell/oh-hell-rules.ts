import { cardGameCodec } from "../card-game-codec.ts";
import type { CardGameRules } from "../card-games.types.ts";

import { ohHellMoves, ohHellWinners, playOhHell, startOhHell } from "./oh-hell.ts";
import type { OhHellGame, OhHellMove } from "./oh-hell.types.ts";
import { ohHellComputer } from "./oh-hell-computer.ts";

/**
 * The Oh Hell rules, saved as setup, seed and moves (`cardGameCodec`). */

function isOhHellMove(value: unknown): value is OhHellMove {
  if (typeof value !== "object" || value === null) return false;
  const move = value as Record<string, unknown>;
  return typeof move.play === "string" || (typeof move.bid === "number" && Number.isInteger(move.bid));
}

const codec = cardGameCodec<OhHellGame, OhHellMove>("ohHell", startOhHell, playOhHell, isOhHellMove);
/**
 * Encodes a game of Oh Hell as text: the setup, the seed and the moves. Hands are not stored.
 *
 * @param game - The current game. It is not modified.
 * @returns The encoded game.
 *
 * @example
 * ```ts
 * import { CARD_GAME_TABLES, newGame } from "@johnmorrisdotca/toranpu";
 * import { encodeOhHell } from "@johnmorrisdotca/toranpu/oh-hell";
 *
 * const names = Array.from({ length: CARD_GAME_TABLES.ohHell.defaultPlayers }, (_, seat) => `Seat ${seat + 1}`);
 * let game = newGame("ohHell", { players: names, seed: 42 })!;
 * console.log(encodeOhHell(game));
 * ```
 */
export const encodeOhHell = codec.encode;
/** Text read back into the game of Oh Hell it records, by playing every move again through the rules; null for anything they cannot play out.
 *
 * @param text - The notation, encoded state or saved text to read.
 * @returns Text read back into the game of Oh Hell it records, by playing every move again through the rules; null for anything they cannot play out.
 *
 * @example
 * ```ts
 * import { CARD_GAME_TABLES, newGame } from "@johnmorrisdotca/toranpu";
 * import { decodeOhHell, encodeOhHell } from "@johnmorrisdotca/toranpu/oh-hell";
 *
 * const names = Array.from({ length: CARD_GAME_TABLES.ohHell.defaultPlayers }, (_, seat) => `Seat ${seat + 1}`);
 * let game = newGame("ohHell", { players: names, seed: 42 })!;
 * console.log(decodeOhHell(encodeOhHell(game))?.phase);
 * ```
 */
export const decodeOhHell = codec.decode;

/**
 * The rules of Oh Hell as a `CardGameRules` object.
 *
 * @example
 * ```ts
 * import { OH_HELL_RULES } from "@johnmorrisdotca/toranpu/oh-hell";
 * console.log(Object.keys(OH_HELL_RULES));
 * ```
 */
export const OH_HELL_RULES: CardGameRules<OhHellGame, OhHellMove> = {
  start: startOhHell,
  moves: ohHellMoves,
  play: playOhHell,
  over: (game) => game.phase === "over",
  winners: ohHellWinners,
  encode: encodeOhHell,
  decode: decodeOhHell,
  toPlay: (game) => game.toPlay,
  computer: ohHellComputer,
  seats: (game) => ({ players: game.players, computers: game.computers }),
};
