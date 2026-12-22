/**
 * Toranpu トランプ: a deck of playing cards and twelve card games to play with
 * it, each with a computer player.
 *
 * - Every game by name: `newGame`, `rulesFor`, `playComputers`, and every
 *   game's rules in `CARD_GAME_RULES`.
 * - Each game's own functions and types, as a namespace here (`hearts`,
 *   `spades`…) or from its own entry point (`@johnmorrisdotca/toranpu/hearts`).
 * - The cards the games deal, as two-letter ids ("QS", "TD"), and the helpers
 *   every game shares: dealing, seats, choices, the saved-game format.
 * - The deck as card objects, for a game of your own: `@johnmorrisdotca/toranpu/deck`.
 * - Any game written out and read back (`toJSON`, `fromJSON`, `toCode`,
 *   `toText`, `toCSV`), and the games, cards and moves in words, in English,
 *   Japanese and French (`gameName`, `cardText`, `moveText`, `STRINGS`).
 * - The command line as a function: `runCli`.
 */

export * as bigTwo from "./big-two.ts";
export { type CliResult, type CliSurroundings, cliLanguage, runCli } from "./cli.ts";
export * as crazyEights from "./crazy-eights.ts";
export * as cribbage from "./cribbage.ts";
export * as euchre from "./euchre.ts";
export { facets, findGames, GAME_CATALOGUE, type GameRecord } from "./game-catalogue.ts";
export * from "./games/card-game-codec.ts";
export * from "./games/card-game-rules.ts";
export * from "./games/card-games.constants.ts";
export type * from "./games/card-games.types.ts";
export * from "./games/cards.ts";
export * as ginRummy from "./gin-rummy.ts";
export * as goFish from "./go-fish.ts";
export * as hearts from "./hearts.ts";
export * as ohHell from "./oh-hell.ts";
export * from "./play.ts";
export * as president from "./president.ts";
export type { Random } from "./random.ts";
export { seededRandom, shuffled } from "./random.ts";
export * from "./save.ts";
export * as spades from "./spades.ts";
export * as stackUp from "./stack-up.ts";
export * from "./strings.ts";
export { type GameTag, TAGS } from "./strings.data.ts";
export { VERSION } from "./version.ts";
export * as war from "./war.ts";
export * from "./words.ts";
