import { cardGameCodec } from "../card-game-codec.ts";
import type { CardGameRules } from "../card-games.types.ts";

import { isWarMove, playWar, startWar, warMoves, warWinners } from "./war.ts";
import type { WarGame, WarMove } from "./war.types.ts";
import { warComputer } from "./war-computer.ts";

/**
 * The War rules, saved as setup, seed and moves (`cardGameCodec`). */

const codec = cardGameCodec<WarGame, WarMove>("war", startWar, playWar, isWarMove);
/**
 * Encodes a game of War as text: the setup, the seed and the moves. Piles are not stored.
 *
 * @param game - The current game. It is not modified.
 * @returns The encoded game.
 *
 * @example
 * ```ts
 * import { CARD_GAME_TABLES, newGame } from "@johnmorrisdotca/toranpu";
 * import { encodeWar } from "@johnmorrisdotca/toranpu/war";
 *
 * const names = Array.from({ length: CARD_GAME_TABLES.war.defaultPlayers }, (_, seat) => `Seat ${seat + 1}`);
 * let game = newGame("war", { players: names, seed: 42 })!;
 * console.log(encodeWar(game));
 * ```
 */
export const encodeWar = codec.encode;
/** Text read back into the game of War it records, by playing every move again through the rules; null for anything they cannot play out.
 *
 * @param text - The notation, encoded state or saved text to read.
 * @returns Text read back into the game of War it records, by playing every move again through the rules; null for anything they cannot play out.
 *
 * @example
 * ```ts
 * import { CARD_GAME_TABLES, newGame } from "@johnmorrisdotca/toranpu";
 * import { decodeWar, encodeWar } from "@johnmorrisdotca/toranpu/war";
 *
 * const names = Array.from({ length: CARD_GAME_TABLES.war.defaultPlayers }, (_, seat) => `Seat ${seat + 1}`);
 * let game = newGame("war", { players: names, seed: 42 })!;
 * console.log(decodeWar(encodeWar(game))?.phase);
 * ```
 */
export const decodeWar = codec.decode;

/**
 * The rules of War as a `CardGameRules` object.
 *
 * @example
 * ```ts
 * import { WAR_RULES } from "@johnmorrisdotca/toranpu/war";
 * console.log(Object.keys(WAR_RULES));
 * ```
 */
export const WAR_RULES: CardGameRules<WarGame, WarMove> = {
  start: startWar,
  moves: warMoves,
  play: playWar,
  over: (game) => game.phase === "over",
  winners: warWinners,
  encode: encodeWar,
  decode: decodeWar,
  toPlay: (game) => game.toPlay,
  computer: warComputer,
  seats: (game) => ({ players: game.players, computers: game.computers }),
};
