import { cardGameCodec } from "../card-game-codec.ts";
import type { CardGameRules } from "../card-games.types.ts";

import { euchreMoves, euchreWinners, playEuchre, startEuchre } from "./euchre.ts";
import type { EuchreGame, EuchreMove } from "./euchre.types.ts";
import { euchreComputer } from "./euchre-computer.ts";

/**
 * The Euchre rules, saved as setup, seed and moves (`cardGameCodec`). */

function isEuchreMove(value: unknown): value is EuchreMove {
  if (typeof value !== "object" || value === null) return false;
  const move = value as Record<string, unknown>;
  return (
    move.order === true ||
    move.pass === true ||
    typeof move.call === "string" ||
    typeof move.discard === "string" ||
    typeof move.play === "string"
  );
}

const codec = cardGameCodec<EuchreGame, EuchreMove>("euchre", startEuchre, playEuchre, isEuchreMove);
/**
 * Encodes a game of Euchre as text: the setup, the seed and the moves. Hands are not stored.
 *
 * @param game - The current game. It is not modified.
 * @returns The encoded game.
 *
 * @example
 * ```ts
 * import { CARD_GAME_TABLES, newGame } from "@johnmorrisdotca/toranpu";
 * import { encodeEuchre } from "@johnmorrisdotca/toranpu/euchre";
 *
 * const names = Array.from({ length: CARD_GAME_TABLES.euchre.defaultPlayers }, (_, seat) => `Seat ${seat + 1}`);
 * let game = newGame("euchre", { players: names, seed: 42 })!;
 * console.log(encodeEuchre(game));
 * ```
 */
export const encodeEuchre = codec.encode;
/** Text read back into the game of Euchre it records, by playing every move again through the rules; null for anything they cannot play out.
 *
 * @param text - The notation, encoded state or saved text to read.
 * @returns Text read back into the game of Euchre it records, by playing every move again through the rules; null for anything they cannot play out.
 *
 * @example
 * ```ts
 * import { CARD_GAME_TABLES, newGame } from "@johnmorrisdotca/toranpu";
 * import { decodeEuchre, encodeEuchre } from "@johnmorrisdotca/toranpu/euchre";
 *
 * const names = Array.from({ length: CARD_GAME_TABLES.euchre.defaultPlayers }, (_, seat) => `Seat ${seat + 1}`);
 * let game = newGame("euchre", { players: names, seed: 42 })!;
 * console.log(decodeEuchre(encodeEuchre(game))?.phase);
 * ```
 */
export const decodeEuchre = codec.decode;

/**
 * The rules of Euchre as a `CardGameRules` object.
 *
 * @example
 * ```ts
 * import { EUCHRE_RULES } from "@johnmorrisdotca/toranpu/euchre";
 * console.log(Object.keys(EUCHRE_RULES));
 * ```
 */
export const EUCHRE_RULES: CardGameRules<EuchreGame, EuchreMove> = {
  start: startEuchre,
  moves: euchreMoves,
  play: playEuchre,
  over: (game) => game.phase === "over",
  winners: euchreWinners,
  encode: encodeEuchre,
  decode: decodeEuchre,
  toPlay: (game) => game.toPlay,
  computer: euchreComputer,
  seats: (game) => ({ players: game.players, computers: game.computers }),
};
