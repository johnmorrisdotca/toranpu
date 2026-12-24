import type { Rank } from "../cards/cards.types.ts";

/**
 * THE CARD GAMES' VOCABULARY: Hearts, Spades, Euchre, Cribbage, Oh Hell,
 * Crazy Eights, Go Fish, Big Two, President, Gin Rummy and War, each a table of people and
 * computers in any mix, and every one answering the same questions
 * (`CardGameRules`), so one table can play any of them.
 */

/** A card by its short name: rank letter then suit letter, "QS", "TD", "AH" (`cards.ts`).
 *
 * @example
 * ```ts
 * import type { CardId } from "@johnmorrisdotca/toranpu";
 *
 * const value: CardId = "AS";
 * console.log(value);
 * ```
 */
export type CardId = string;

/** Clubs, diamonds, hearts, spades.
 *
 * @example
 * ```ts
 * import type { CardSuit } from "@johnmorrisdotca/toranpu";
 *
 * const value: CardSuit = "S";
 * console.log(value);
 * ```
 */
export type CardSuit = "C" | "D" | "H" | "S";

/** The deck's rank, ace low: 1 is the ace, 11 the jack, 12 the queen, 13 the king. Each game orders them its own way.
 *
 * @example
 * ```ts
 * import type { CardRank } from "@johnmorrisdotca/toranpu";
 *
 * const value: CardRank = 1;
 * console.log(value);
 * ```
 */
export type CardRank = Rank;

/**
 * The players: the name of each seat, and whether a computer plays it.
 *
 * @example
 * ```ts
 * import type { CardSeats } from "@johnmorrisdotca/toranpu";
 *
 * const value: CardSeats = { players: ["Aki", "Ben"], computers: [false, true] };
 * console.log(value.computers);
 * ```
 */
export type CardSeats = {
  players: readonly string[];
  /** One a seat: true where a computer plays it. A seat nobody named a computer for is a person's. */
  computers: readonly boolean[];
};

/**
 * THE RULES INTERFACE of every card game. `S` is a game in progress and `M` is a move. Both are
 * plain data, so you can save, send and compare them.
 *
 * - Every function is pure: it returns a new game and does not modify its input.
 * - `computer` sees only what the player in that seat could see: their own hand, the cards on the
 *   table and the moves so far. Each game's computer gets its own view (`<game>View`), so it
 *   cannot look at your hand. Tests check this.
 *
 * @example
 * ```ts
 * import type { CardGameRules, GameOf, MoveOf } from "@johnmorrisdotca/toranpu";
 * import { rulesFor } from "@johnmorrisdotca/toranpu";
 *
 * const value: CardGameRules<GameOf<"hearts">, MoveOf<"hearts">> = rulesFor("hearts");
 * console.log(typeof value.play);
 * ```
 */
export type CardGameRules<S, M> = {
  /**
   * Starts a game with one player name for each seat, or returns null if the game does not support
   * that number of players or that size. `size` is the game length (`CARD_GAME_TABLES`). The deal
   * is shuffled from `seed`, so the same seed and moves always give the same game. `computers` has
   * one flag for each seat. The third argument is unused. It is reserved so that these rules fit
   * the same signature as word games, which are played in a language.
   */
  start: (
    size: number,
    players: readonly string[],
    _reserved?: unknown,
    seed?: number,
    computers?: readonly boolean[],
  ) => S | null;
  /** Every legal move for the player whose turn it is. Empty when the game is over. */
  moves: (game: S) => readonly M[];
  /** The game after the move, or null if the move is illegal. */
  play: (game: S, move: M) => S | null;
  over: (game: S) => boolean;
  /** The winning seats of a finished game. A partnership or a tie has more than one. */
  winners: (game: S) => readonly number[];
  /** Encodes the game as text: the setup, seed and moves, but no hands (`cardGameCodec`). */
  encode: (game: S) => string;
  /** Decodes a saved game, or returns null if its moves cannot be replayed under these rules. */
  decode: (text: string | null) => S | null;
  /** The seat whose turn it is, or null when the game is over. */
  toPlay: (game: S) => number | null;
  /** The computer's move for the current seat. It is always one of `moves(game)`. */
  computer: (game: S) => M;
  /** The player names and which seats are computers. */
  seats: (game: S) => CardSeats;
  /**
   * A random but reasonable move, for tests and simulations of games that uniformly random play
   * would almost never finish (in Gin Rummy, random players rarely knock). It is always one of
   * `moves(game)`. Games that random play can finish do not define it.
   */
  sensible?: (game: S, random: () => number) => M;
};
