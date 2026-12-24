/**
 * The options of a game's setup: the number of players and the game lengths.
 *
 * @example
 * ```ts
 * import type { CardGameTable } from "@johnmorrisdotca/toranpu";
 * import { CARD_GAME_TABLES } from "@johnmorrisdotca/toranpu";
 *
 * const value: CardGameTable = CARD_GAME_TABLES.hearts;
 * console.log(value.defaultPlayers);
 * ```
 */
export type CardGameTable = {
  /** The fewest players a table may start with. */
  fewestPlayers: number;
  /** The most. */
  mostPlayers: number;
  /** The usual number. */
  defaultPlayers: number;
  /** The lengths of game offered, in the game's own terms (below). */
  sizes: readonly number[];
  /** The usual length. */
  defaultSize: number;
};

/**
 * The card games and their setup options. A game's "size" is its length, measured in its own way:
 *
 * - Hearts (3 or 4 players): the score that ends the game, 50 or 100 (the default).
 * - Big Two (2 to 4): the number of deals, 1, 3 or 5; fewest points wins.
 * - President (3 to 8): the number of rounds, 3, 5 or 7; most points wins.
 * - Go Fish (2 to 6): one deal, played until all books are made.
 * - Crazy Eights (2 to 7): the winning score, 50, 100 or 200.
 * - Spades (4, two partnerships): the winning score, 200, 300 or 500.
 * - Gin Rummy (2): the winning score, 50, 100 or 150.
 * - Euchre (4, two partnerships): the winning score, 5 or 10.
 * - Cribbage (2): the winning score, 61 (once round the board) or 121.
 * - Oh Hell (3 or 4): the number of deals, 7 (hands of one to seven cards) or 13 (up and back
 *   down).
 * - War (2): the maximum number of turns, 25, 50, 100, 200 or 1000; most cards wins when the turns
 *   run out.
 * - Stack Up (2 to 6): the number of cards in each stock pile, 10, 15 or 20.
 *
 * Any seat can be played by a person or a computer.
 *
 * @example
 * ```ts
 * import type { CardGameKind } from "@johnmorrisdotca/toranpu";
 *
 * const value: CardGameKind = "hearts";
 * console.log(value);
 * ```
 */
export type CardGameKind =
  | "hearts"
  | "bigTwo"
  | "president"
  | "goFish"
  | "crazyEights"
  | "spades"
  | "ginRummy"
  | "euchre"
  | "cribbage"
  | "ohHell"
  | "war"
  | "stackUp";

/** The twelve kinds by name, for code that would rather not type a string twice.
 *
 * @example
 * ```ts
 * import { CARD_GAME_KINDS } from "@johnmorrisdotca/toranpu";
 * console.log(CARD_GAME_KINDS);
 * ```
 */
export const CARD_GAME_KINDS = {
  hearts: "hearts",
  bigTwo: "bigTwo",
  president: "president",
  goFish: "goFish",
  crazyEights: "crazyEights",
  spades: "spades",
  ginRummy: "ginRummy",
  euchre: "euchre",
  cribbage: "cribbage",
  ohHell: "ohHell",
  war: "war",
  stackUp: "stackUp",
} as const satisfies Record<CardGameKind, CardGameKind>;

/** Every card game.
 *
 * @example
 * ```ts
 * import { CARD_GAME_LIST } from "@johnmorrisdotca/toranpu";
 * console.log(CARD_GAME_LIST);
 * ```
 */
export const CARD_GAME_LIST: readonly CardGameKind[] = [
  CARD_GAME_KINDS.hearts,
  CARD_GAME_KINDS.spades,
  CARD_GAME_KINDS.euchre,
  CARD_GAME_KINDS.cribbage,
  CARD_GAME_KINDS.ohHell,
  CARD_GAME_KINDS.crazyEights,
  CARD_GAME_KINDS.goFish,
  CARD_GAME_KINDS.bigTwo,
  CARD_GAME_KINDS.president,
  CARD_GAME_KINDS.ginRummy,
  CARD_GAME_KINDS.war,
  CARD_GAME_KINDS.stackUp,
];

/**
 * The game lengths offered. Each game measures length in its own way, as described above.
 *
 * @example
 * ```ts
 * import { HEARTS_SIZES } from "@johnmorrisdotca/toranpu";
 * console.log(HEARTS_SIZES);
 * ```
 */
export const HEARTS_SIZES = { short: 50, full: 100 } as const;
/** How many deals a game of Big Two may last.
 *
 * @example
 * ```ts
 * import { BIG_TWO_DEALS } from "@johnmorrisdotca/toranpu";
 * console.log(BIG_TWO_DEALS);
 * ```
 */
export const BIG_TWO_DEALS = [1, 3, 5] as const;
/** How many rounds a game of President may last.
 *
 * @example
 * ```ts
 * import { PRESIDENT_ROUNDS } from "@johnmorrisdotca/toranpu";
 * console.log(PRESIDENT_ROUNDS);
 * ```
 */
export const PRESIDENT_ROUNDS = [3, 5, 7] as const;
/** Go Fish is one deal: its only size is 1.
 *
 * @example
 * ```ts
 * import { GO_FISH_SIZES } from "@johnmorrisdotca/toranpu";
 * console.log(GO_FISH_SIZES);
 * ```
 */
export const GO_FISH_SIZES = [1] as const;
/** The scores a game of Crazy Eights may be played to.
 *
 * @example
 * ```ts
 * import { CRAZY_EIGHTS_SIZES } from "@johnmorrisdotca/toranpu";
 * console.log(CRAZY_EIGHTS_SIZES);
 * ```
 */
export const CRAZY_EIGHTS_SIZES = [50, 100, 200] as const;
/** The scores a game of Spades may be played to.
 *
 * @example
 * ```ts
 * import { SPADES_SIZES } from "@johnmorrisdotca/toranpu";
 * console.log(SPADES_SIZES);
 * ```
 */
export const SPADES_SIZES = [200, 300, 500] as const;
/** The scores a game of Gin Rummy may be played to.
 *
 * @example
 * ```ts
 * import { GIN_SIZES } from "@johnmorrisdotca/toranpu";
 * console.log(GIN_SIZES);
 * ```
 */
export const GIN_SIZES = [50, 100, 150] as const;
/** The scores a game of Euchre may be played to.
 *
 * @example
 * ```ts
 * import { EUCHRE_SIZES } from "@johnmorrisdotca/toranpu";
 * console.log(EUCHRE_SIZES);
 * ```
 */
export const EUCHRE_SIZES = [5, 10] as const;
/** The scores a game of Cribbage may be played to: once round the board, or twice.
 *
 * @example
 * ```ts
 * import { CRIBBAGE_SIZES } from "@johnmorrisdotca/toranpu";
 * console.log(CRIBBAGE_SIZES);
 * ```
 */
export const CRIBBAGE_SIZES = [61, 121] as const;
/** How many deals a game of Oh Hell may last: up to seven cards, or up and back down.
 *
 * @example
 * ```ts
 * import { OH_HELL_DEALS } from "@johnmorrisdotca/toranpu";
 * console.log(OH_HELL_DEALS);
 * ```
 */
export const OH_HELL_DEALS = [7, 13] as const;
/** How many turns of the cards a game of War may last before the player holding more cards wins.
 *
 * @example
 * ```ts
 * import { WAR_ROUNDS } from "@johnmorrisdotca/toranpu";
 * console.log(WAR_ROUNDS);
 * ```
 */
export const WAR_ROUNDS = [25, 50, 100, 200, 1000] as const;

/** The cards in each player's stock pile at a game of Stack Up: the longer, the longer the game.
 *
 * @example
 * ```ts
 * import { STACK_UP_SIZES } from "@johnmorrisdotca/toranpu";
 * console.log(STACK_UP_SIZES);
 * ```
 */
export const STACK_UP_SIZES = [10, 15, 20] as const;

/** Every game's table: the fewest, the most and the usual number of players, the lengths of game offered and the usual one.
 *
 * @example
 * ```ts
 * import { CARD_GAME_TABLES } from "@johnmorrisdotca/toranpu";
 * console.log(Object.keys(CARD_GAME_TABLES));
 * ```
 */
export const CARD_GAME_TABLES: Record<CardGameKind, CardGameTable> = {
  hearts: {
    fewestPlayers: 3,
    mostPlayers: 4,
    defaultPlayers: 4,
    sizes: [HEARTS_SIZES.short, HEARTS_SIZES.full],
    defaultSize: HEARTS_SIZES.full,
  },
  bigTwo: { fewestPlayers: 2, mostPlayers: 4, defaultPlayers: 4, sizes: BIG_TWO_DEALS, defaultSize: 3 },
  president: { fewestPlayers: 3, mostPlayers: 8, defaultPlayers: 4, sizes: PRESIDENT_ROUNDS, defaultSize: 3 },
  goFish: { fewestPlayers: 2, mostPlayers: 6, defaultPlayers: 3, sizes: GO_FISH_SIZES, defaultSize: 1 },
  crazyEights: { fewestPlayers: 2, mostPlayers: 7, defaultPlayers: 3, sizes: CRAZY_EIGHTS_SIZES, defaultSize: 100 },
  spades: { fewestPlayers: 4, mostPlayers: 4, defaultPlayers: 4, sizes: SPADES_SIZES, defaultSize: 500 },
  ginRummy: { fewestPlayers: 2, mostPlayers: 2, defaultPlayers: 2, sizes: GIN_SIZES, defaultSize: 100 },
  euchre: { fewestPlayers: 4, mostPlayers: 4, defaultPlayers: 4, sizes: EUCHRE_SIZES, defaultSize: 10 },
  cribbage: { fewestPlayers: 2, mostPlayers: 2, defaultPlayers: 2, sizes: CRIBBAGE_SIZES, defaultSize: 121 },
  ohHell: { fewestPlayers: 3, mostPlayers: 4, defaultPlayers: 4, sizes: OH_HELL_DEALS, defaultSize: 13 },
  war: { fewestPlayers: 2, mostPlayers: 2, defaultPlayers: 2, sizes: WAR_ROUNDS, defaultSize: 100 },
  stackUp: { fewestPlayers: 2, mostPlayers: 6, defaultPlayers: 4, sizes: STACK_UP_SIZES, defaultSize: 15 },
};
