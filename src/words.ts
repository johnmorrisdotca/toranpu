import { RANK_DISPLAY, SUIT_DISPLAY } from "./cards/cards.constants.ts";
import type { CardGameKind } from "./games/card-games.constants.ts";
import type { CardId, CardRank, CardSuit } from "./games/card-games.types.ts";
import { cardOfId, isCard, rankOf, rankWords, suitOf } from "./games/cards.ts";
import type { MoveOf } from "./play.ts";
import { fillIn, type Language, STRINGS, type ToranpuStrings } from "./strings.ts";

/**
 * THE GAMES, THE CARDS AND THE MOVES IN WORDS, in English, Japanese or French:
 * what a table prints on a button, in a log and in a record of a game.
 * Everything here reads `STRINGS` and draws nothing.
 */

const NAME_KEYS: Record<CardGameKind, keyof ToranpuStrings> = {
  hearts: "gameHearts",
  spades: "gameSpades",
  euchre: "gameEuchre",
  cribbage: "gameCribbage",
  ohHell: "gameOhHell",
  crazyEights: "gameCrazyEights",
  goFish: "gameGoFish",
  bigTwo: "gameBigTwo",
  president: "gamePresident",
  ginRummy: "gameGinRummy",
  war: "gameWar",
  stackUp: "gameStackUp",
};

const SAYS_KEYS: Record<CardGameKind, keyof ToranpuStrings> = {
  hearts: "saysHearts",
  spades: "saysSpades",
  euchre: "saysEuchre",
  cribbage: "saysCribbage",
  ohHell: "saysOhHell",
  crazyEights: "saysCrazyEights",
  goFish: "saysGoFish",
  bigTwo: "saysBigTwo",
  president: "saysPresident",
  ginRummy: "saysGinRummy",
  war: "saysWar",
  stackUp: "saysStackUp",
};

const SUIT_KEYS: Record<CardSuit, keyof ToranpuStrings> = { S: "suitS", H: "suitH", D: "suitD", C: "suitC" };
const SUIT_SYMBOLS: Record<CardSuit, string> = {
  S: SUIT_DISPLAY.spades.symbol,
  H: SUIT_DISPLAY.hearts.symbol,
  D: SUIT_DISPLAY.diamonds.symbol,
  C: SUIT_DISPLAY.clubs.symbol,
};

/** A game's name: "Hearts", or "ハーツ" in Japanese.
 *
 * @param kind - The named card game or sound kind.
 * @param language - English, Japanese or French for the displayed words.
 * @returns A game's name: "Hearts", or "ハーツ" in Japanese.
 *
 * @example
 * ```ts
 * import { gameName } from "@johnmorrisdotca/toranpu";
 *
 * console.log(gameName("hearts", "ja"));
 * ```
 */
export function gameName(kind: CardGameKind, language: Language = "en"): string {
  return STRINGS[language][NAME_KEYS[kind]];
}

/** A game in a line: what it is about, for a list of games.
 *
 * @param kind - The named card game or sound kind.
 * @param language - English, Japanese or French for the displayed words.
 * @returns A game in a line: what it is about, for a list of games.
 *
 * @example
 * ```ts
 * import { gameSays } from "@johnmorrisdotca/toranpu";
 *
 * console.log(gameSays("hearts", "en"));
 * ```
 */
export function gameSays(kind: CardGameKind, language: Language = "en"): string {
  return STRINGS[language][SAYS_KEYS[kind]];
}

/** A suit's name: "spades", or "スペード" in Japanese.
 *
 * @param suit - The card suit to compare or name.
 * @param language - English, Japanese or French for the displayed words.
 * @returns A suit's name: "spades", or "スペード" in Japanese.
 *
 * @example
 * ```ts
 * import { suitName } from "@johnmorrisdotca/toranpu";
 *
 * console.log(suitName("S", "en"));
 * ```
 */
export function suitName(suit: CardSuit, language: Language = "en"): string {
  return STRINGS[language][SUIT_KEYS[suit]];
}

/** A suit's symbol: ♠ ♥ ♦ ♣.
 *
 * @param suit - The card suit to compare or name.
 * @returns A suit's symbol: ♠ ♥ ♦ ♣.
 *
 * @example
 * ```ts
 * import { suitSymbol } from "@johnmorrisdotca/toranpu";
 *
 * console.log(suitSymbol("S"));
 * ```
 */
export function suitSymbol(suit: CardSuit): string {
  return SUIT_SYMBOLS[suit];
}

/** A rank as a sentence names one card of it: "queen", "seven"; in Japanese "クイーン", "7".
 *
 * @param rank - The card rank to inspect or name.
 * @param language - English, Japanese or French for the displayed words.
 * @returns A rank as a sentence names one card of it: "queen", "seven"; in Japanese "クイーン", "7".
 *
 * @example
 * ```ts
 * import { rankName } from "@johnmorrisdotca/toranpu";
 *
 * console.log(rankName(1, "en"));
 * ```
 */
export function rankName(rank: CardRank, language: Language = "en"): string {
  if (language === "en") return RANK_DISPLAY[rank].name;
  if (rank === 1 || rank >= 11) return STRINGS[language][`rank${rank}` as "rank1" | "rank11" | "rank12" | "rank13"];
  return String(rank);
}

/** A card's name in full: "queen of spades", or "スペードのクイーン" in Japanese. What a screen reader should say.
 *
 * @param card - The physical card or card id to read, draw or play.
 * @param language - English, Japanese or French for the displayed words.
 * @returns A card's name in full: "queen of spades", or "スペードのクイーン" in Japanese. What a screen reader should say.
 *
 * @example
 * ```ts
 * import { cardText } from "@johnmorrisdotca/toranpu";
 *
 * console.log(cardText("AS", "ja"));
 * ```
 */
export function cardText(card: CardId, language: Language = "en"): string {
  return fillIn(STRINGS[language].cardName, {
    rank: rankName(rankOf(card), language),
    suit: suitName(suitOf(card), language),
  });
}

/** A card as a corner shows it: "Q♠", "10♦". The same in every language.
 *
 * @param card - The physical card or card id to read, draw or play.
 * @returns A card as a corner shows it: "Q♠", "10♦". The same in every language.
 *
 * @example
 * ```ts
 * import { cardShort } from "@johnmorrisdotca/toranpu";
 *
 * console.log(cardShort("AS"));
 * ```
 */
export function cardShort(card: CardId): string {
  const { rank, suit } = cardOfId(card);
  return `${RANK_DISPLAY[rank].short}${SUIT_DISPLAY[suit].symbol}`;
}

/** Cards as corners show them, with a space between: "Q♠ 10♦ A♥".
 *
 * @param cards - The cards in their current order.
 * @returns Cards as corners show them, with a space between: "Q♠ 10♦ A♥".
 *
 * @example
 * ```ts
 * import { cardsShort } from "@johnmorrisdotca/toranpu";
 *
 * console.log(cardsShort(["AS", "KH", "TD"]));
 * ```
 */
export function cardsShort(cards: readonly CardId[]): string {
  return cards.map(cardShort).join(" ");
}

/** Names in a list: "Ann, Ben", or "Ann、Ben" in Japanese.
 *
 * @param names - The player names in seat order.
 * @param language - English, Japanese or French for the displayed words.
 * @returns Names in a list: "Ann, Ben", or "Ann、Ben" in Japanese.
 *
 * @example
 * ```ts
 * import { namesList } from "@johnmorrisdotca/toranpu";
 *
 * console.log(namesList(["Aki", "Ben", "Cy"], "en"));
 * ```
 */
export function namesList(names: readonly string[], language: Language = "en"): string {
  return names.join(STRINGS[language].listJoin);
}

/** How a move is put into words.
 *
 * @example
 * ```ts
 * import type { MoveTextOptions } from "@johnmorrisdotca/toranpu";
 *
 * const value: MoveTextOptions = { language: "ja", form: "offer" };
 * console.log(value.language);
 * ```
 */
export type MoveTextOptions = {
  /** English unless said. */
  language?: Language;
  /**
   * `"offer"` is a button's words for the player to move ("Play Q♠"), which is
   * what is given unless said. `"did"` is what a record says after a name
   * ("plays Q♠"). `"hidden"` is `"did"` as another player at the table saw
   * it: cards passed, given or laid away face down are counted, not named.
   */
  form?: "offer" | "did" | "hidden";
  /** The players' names by seat, for a move that names one (Go Fish's ask). A seat without a name is "Seat 2". */
  players?: readonly string[];
};

/**
 * A move in words, for any of the twelve games: `moveText("hearts", { play: "QS" })`
 * is "Play Q♠", and with `{ form: "did" }` it is "plays Q♠". `kind` is needed
 * because a bid of nought is "nil" in Spades and "0" in Oh Hell.
 *
 * @param kind - The named card game or sound kind.
 * @param move - The native move to validate or apply.
 * @param options - Options for this call; omitted fields retain their documented defaults.
 * @returns A move in words, for any of the twelve games: `moveText("hearts", { play: "QS" })` is "Play Q♠", and with `{ form: "did" }` it is "plays Q♠". `kind` is needed because a bid of nought is "nil" in Spades and "0" in Oh Hell.
 *
 * @example
 * ```ts
 * import { moveText, newGame, rulesFor } from "@johnmorrisdotca/toranpu";
 *
 * const game = newGame("hearts", { players: ["Aki", "Ben", "Cy", "Dev"], seed: 42 })!;
 * console.log(moveText("hearts", rulesFor("hearts").moves(game)[0]!, { language: "en" }));
 * ```
 */
export function moveText<K extends CardGameKind>(kind: K, move: MoveOf<K>, options: MoveTextOptions = {}): string {
  const language = options.language ?? "en";
  const form = options.form ?? "offer";
  const t = STRINGS[language];
  const say = (name: string, values: Record<string, string | number> = {}) =>
    fillIn(t[`${form === "offer" ? "offer" : "did"}${name}` as keyof ToranpuStrings], values);
  const hid = (name: "PassCards" | "Crib" | "Give", cards: readonly CardId[]) =>
    form === "hidden" ? fillIn(t[`hid${name}`], { n: cards.length }) : say(name, { cards: cardsShort(cards) });
  const given = move as Record<string, unknown>;
  const cards = (value: unknown): CardId[] =>
    Array.isArray(value) ? value.filter(isCard) : isCard(value) ? [value] : [];
  if (kind === "stackUp") {
    const cardWord = (id: unknown) =>
      id === "nw" ? t.cardStackUpWild : String(Number.parseInt(String(id).slice(1), 10));
    if ("pass" in given) return say("Pass");
    if ("discard" in given) return say("StackUpPut", { card: cardWord(given.discard), pile: (given.to as number) + 1 });
    const from =
      given.from === "hand"
        ? t.stackUpFromHand
        : given.from === "stock"
          ? t.stackUpFromStock
          : fillIn(t.stackUpFromDiscard, { n: (given.pile as number) + 1 });
    return say("StackUpPlay", { card: cardWord(given.play), from, pile: (given.to as number) + 1 });
  }
  if (Array.isArray(given.pass)) return hid("PassCards", cards(given.pass));
  if ("crib" in given) return hid("Crib", cards(given.crib));
  if ("give" in given) return hid("Give", cards(given.give));
  if ("play" in given) {
    const suit = given.suit as CardSuit | undefined;
    return suit === undefined
      ? say("Play", { cards: cardsShort(cards(given.play)) })
      : say("PlaySuit", { cards: cardsShort(cards(given.play)), suit: suitName(suit, language) });
  }
  if ("turn" in given) return say("Turn");
  if ("pass" in given) return say("Pass");
  if ("draw" in given) return given.draw === "discard" ? say("TakeDiscard") : say("Draw");
  if ("discard" in given) return say("Discard", { cards: cardsShort(cards(given.discard)) });
  if ("knock" in given) return say("Knock", { cards: cardsShort(cards(given.knock)) });
  if ("order" in given) return say("Order");
  if ("call" in given) return say("Call", { suit: suitName(given.call as CardSuit, language) });
  if ("bid" in given)
    return given.bid === 0 && kind === "spades" ? say("BidNil") : say("Bid", { n: given.bid as number });
  if ("ask" in given) {
    const seat = given.ask as number;
    const rank = given.rank as CardRank;
    const named = language === "en" ? rankWords(rank) : rankName(rank, language);
    return say("Ask", {
      player: options.players?.[seat] ?? fillIn(t.seatName, { n: seat + 1 }),
      rank: language === "fr" && rank >= 11 ? `${named}s` : named,
    });
  }
  return JSON.stringify(move);
}
