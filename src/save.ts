import type { KeptCardGame } from "./games/card-game-codec.ts";
import { CARD_GAME_RULES } from "./games/card-game-rules.ts";
import type { CardGameKind } from "./games/card-games.constants.ts";
import { CARD_GAME_LIST } from "./games/card-games.constants.ts";
import type { GameOf, MoveOf } from "./play.ts";
import { rulesFor } from "./play.ts";
import { fillIn, type Language, STRINGS } from "./strings.ts";
import { VERSION } from "./version.ts";
import { gameName, moveText, namesList } from "./words.ts";

/**
 * Saving and loading games: as JSON with a format number, as the short code from each game's
 * `encode`, as readable text and as CSV.
 *
 * Saved data never contains a hand. It contains the setup (game, length, names and computer seats),
 * the seed and every move. Loading does not trust the data: it starts the game from the setup and
 * seed and replays every move under the rules, so you get exactly the game that those moves
 * produce, or null.
 */

/**
 * The version of the saved JSON format. It changes only when an older reader would misread the new
 * format.
 *
 * @example
 * ```ts
 * import { SAVE_FORMAT } from "@johnmorrisdotca/toranpu";
 * console.log(SAVE_FORMAT);
 * ```
 */
export const SAVE_FORMAT = 1;

/** A game as `toJSON` writes it.
 *
 * @example
 * ```ts
 * import { newGame, savedGame } from "@johnmorrisdotca/toranpu";
 * import type { SavedGame } from "@johnmorrisdotca/toranpu";
 *
 * const game = newGame("hearts", { players: ["Aki", "Ben", "Cy", "Dev"], seed: 42 })!;
 * const value: SavedGame<"hearts"> = savedGame("hearts", game);
 * console.log(value.seed);
 * ```
 */
export type SavedGame<K extends CardGameKind = CardGameKind> = {
  /** The shape of this object: `SAVE_FORMAT`. */
  format: typeof SAVE_FORMAT;
  /** What wrote it, such as `"toranpu 1.2.0"`. For people; nothing reads it back. */
  generator: string;
  /** Which game: `"hearts"`, `"ginRummy"`… */
  game: K;
  /** How long the game lasts, in its own terms (`CARD_GAME_TABLES`). */
  size: number;
  /** One name a seat. */
  players: string[];
  /** One a seat: true where a computer plays. */
  computers: boolean[];
  /** The seed every deal is shuffled from. */
  seed: number;
  /** Every move so far, in order. */
  moves: MoveOf<K>[];
};

/** A game read back: which game it is, and the game itself.
 *
 * @example
 * ```ts
 * import { fromJSON, newGame, toJSON } from "@johnmorrisdotca/toranpu";
 * import type { ReadGame } from "@johnmorrisdotca/toranpu";
 *
 * const game = newGame("hearts", { players: ["Aki", "Ben", "Cy", "Dev"], seed: 42 })!;
 * const value: ReadGame = fromJSON(toJSON("hearts", game))!;
 * console.log(value.kind);
 * ```
 */
export type ReadGame = { [K in CardGameKind]: { kind: K; game: GameOf<K> } }[CardGameKind];

/** One move of a record: which seat made it, and the move.
 *
 * @example
 * ```ts
 * import { newGame, rulesFor } from "@johnmorrisdotca/toranpu";
 * import type { RecordedMove } from "@johnmorrisdotca/toranpu";
 *
 * const game = newGame("hearts", { players: ["Aki", "Ben", "Cy", "Dev"], seed: 42 })!;
 * const value: RecordedMove<"hearts"> = { seat: 0, move: rulesFor("hearts").moves(game)[0]! };
 * console.log(value.seat);
 * ```
 */
export type RecordedMove<K extends CardGameKind = CardGameKind> = { seat: number; move: MoveOf<K> };

const kept = <K extends CardGameKind>(game: GameOf<K>) => game as unknown as KeptCardGame<MoveOf<K>>;

/** A game as the object `toJSON` writes: its table, its seed and its moves.
 *
 * @param kind - The named card game or sound kind.
 * @param game - The current game. It is not modified.
 * @returns A game as the object `toJSON` writes: its table, its seed and its moves.
 *
 * @example
 * ```ts
 * import { newGame, savedGame } from "@johnmorrisdotca/toranpu";
 *
 * const game = newGame("hearts", { players: ["Aki", "Ben", "Cy", "Dev"], seed: 42 })!;
 * console.log(savedGame("hearts", game));
 * ```
 */
export function savedGame<K extends CardGameKind>(kind: K, game: GameOf<K>): SavedGame<K> {
  const { size, players, computers, seed, moves } = kept(game);
  return {
    format: SAVE_FORMAT,
    generator: `toranpu ${VERSION}`,
    game: kind,
    size,
    players: [...players],
    computers: [...computers],
    seed,
    moves: [...moves],
  };
}

/** A game as JSON, two spaces deep, with the format's number first. `fromJSON` reads it back.
 *
 * @param kind - The named card game or sound kind.
 * @param game - The current game. It is not modified.
 * @returns A game as JSON, two spaces deep, with the format's number first. `fromJSON` reads it back.
 *
 * @example
 * ```ts
 * import { newGame, toJSON } from "@johnmorrisdotca/toranpu";
 *
 * const game = newGame("hearts", { players: ["Aki", "Ben", "Cy", "Dev"], seed: 42 })!;
 * console.log(toJSON("hearts", game));
 * ```
 */
export function toJSON<K extends CardGameKind>(kind: K, game: GameOf<K>): string {
  return `${JSON.stringify(savedGame(kind, game), null, 2)}\n`;
}

/**
 * Encodes a game as one line, using the game's own `encode`. It is shorter than the JSON. Itsutsu
 * stores this form.
 *
 * @param kind - The named card game or sound kind.
 * @param game - The current game. It is not modified.
 * @returns The encoded game.
 *
 * @example
 * ```ts
 * import { newGame, toCode } from "@johnmorrisdotca/toranpu";
 *
 * const game = newGame("hearts", { players: ["Aki", "Ben", "Cy", "Dev"], seed: 42 })!;
 * console.log(toCode("hearts", game));
 * ```
 */
export function toCode<K extends CardGameKind>(kind: K, game: GameOf<K>): string {
  return rulesFor(kind).encode(game);
}

function isKind(value: unknown): value is CardGameKind {
  return typeof value === "string" && (CARD_GAME_LIST as readonly string[]).includes(value);
}

/**
 * Reads text written by `toJSON` or `toCode`, for any of the games. It does not trust the data: it
 * replays every move under the rules. Returns null if the text is not JSON, names no known game,
 * uses a later format than this version reads, or contains an illegal move.
 *
 * @param text - The notation, encoded state or saved text to read.
 * @returns The game and its kind, or null.
 *
 * @example
 * ```ts
 * import { fromJSON, newGame, toJSON } from "@johnmorrisdotca/toranpu";
 *
 * const game = newGame("hearts", { players: ["Aki", "Ben", "Cy", "Dev"], seed: 42 })!;
 * console.log(fromJSON(toJSON("hearts", game))?.kind);
 * ```
 */
export function fromJSON(text: string): ReadGame | null {
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    return null;
  }
  if (typeof data !== "object" || data === null || Array.isArray(data)) return null;
  const given = data as Record<string, unknown>;
  // The code a game's own `encode` writes names its game as `g` and its version as `v`.
  if ("g" in given && !("format" in given)) {
    if (!isKind(given.g)) return null;
    const game = CARD_GAME_RULES[given.g].decode(text);
    return game === null ? null : ({ kind: given.g, game } as ReadGame);
  }
  const { format, game: kind, size, players, computers, seed, moves } = given;
  if (typeof format !== "number" || !Number.isInteger(format) || format < 1 || format > SAVE_FORMAT || !isKind(kind))
    return null;
  const game = CARD_GAME_RULES[kind].decode(JSON.stringify({ v: 1, g: kind, size, players, computers, seed, moves }));
  return game === null ? null : ({ kind, game } as ReadGame);
}

/** A game from its code or its JSON: the same as `fromJSON`, under the name that pairs with `toCode`.
 *
 * @param text - The notation, encoded state or saved text to read.
 * @returns The reconstructed game, or null when the code or JSON does not represent a supported legal game.
 *
 * @example
 * ```ts
 * import { fromCode, newGame, toCode } from "@johnmorrisdotca/toranpu";
 *
 * const game = newGame("hearts", { players: ["Aki", "Ben", "Cy", "Dev"], seed: 42 })!;
 * console.log(fromCode(toCode("hearts", game))?.kind);
 * ```
 */
export const fromCode = fromJSON;

/**
 * Lists every move of a game with the seat that made it, in order, by replaying the game from its
 * seed.
 *
 * @param kind - The named card game or sound kind.
 * @param game - The current game. It is not modified.
 * @returns The moves, or null if they do not replay (which cannot happen for a game made by the rules).
 *
 * @example
 * ```ts
 * import { newGame, recordOf } from "@johnmorrisdotca/toranpu";
 *
 * const game = newGame("hearts", { players: ["Aki", "Ben", "Cy", "Dev"], seed: 42 })!;
 * console.log(recordOf("hearts", game));
 * ```
 */
export function recordOf<K extends CardGameKind>(kind: K, game: GameOf<K>): RecordedMove<K>[] | null {
  const rules = rulesFor(kind);
  const { size, players, computers, seed, moves } = kept(game);
  let now = rules.start(size, players, undefined, seed, computers);
  const record: RecordedMove<K>[] = [];
  for (const move of moves) {
    if (now === null) return null;
    const seat = rules.toPlay(now);
    if (seat === null) return null;
    record.push({ seat, move });
    now = rules.play(now, move);
  }
  return now === null ? null : record;
}

/**
 * Formats a game as readable text: a heading, a numbered line for each move with the player who
 * made it, and the current result. The default language is English. It names every card, including
 * cards passed face down, so do not show it to players during a game.
 *
 * @param kind - The named card game or sound kind.
 * @param game - The current game. It is not modified.
 * @param language - English, Japanese or French for the displayed words.
 * @returns The text.
 *
 * @example
 * ```ts
 * import { newGame, toText } from "@johnmorrisdotca/toranpu";
 *
 * const game = newGame("hearts", { players: ["Aki", "Ben", "Cy", "Dev"], seed: 42 })!;
 * console.log(toText("hearts", game));
 * ```
 */
export function toText<K extends CardGameKind>(kind: K, game: GameOf<K>, language: Language = "en"): string {
  const rules = rulesFor(kind);
  const t = STRINGS[language];
  const { players, seed } = kept(game);
  const lines = [
    fillIn(t.recordHead, {
      game: gameName(kind, language),
      n: players.length,
      seed,
      players: namesList(players, language),
    }),
  ];
  (recordOf(kind, game) ?? []).forEach(({ seat, move }, at) => {
    lines.push(`${at + 1}. ${players[seat]}: ${moveText(kind, move, { language, form: "did", players })}`);
  });
  const seat = rules.toPlay(game);
  lines.push(
    rules.over(game) || seat === null
      ? fillIn(t.recordOver, {
          players: namesList(
            rules.winners(game).map((winner) => players[winner] as string),
            language,
          ),
        })
      : fillIn(t.recordGoing, { player: players[seat] as string }),
  );
  return `${lines.join("\n")}\n`;
}

/** The columns of the CSV, in order.
 *
 * @example
 * ```ts
 * import { CSV_COLUMNS } from "@johnmorrisdotca/toranpu";
 * console.log(CSV_COLUMNS);
 * ```
 */
export const CSV_COLUMNS = ["move", "seat", "player", "action", "cards", "detail", "text"] as const;

/** A field of CSV: quoted when it holds a comma, a quote or a line break. */
function field(text: string): string {
  return /[",\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

/**
 * A game's moves as CSV for a spreadsheet: a header, then a row a move, with
 * its number from 1, the seat from 1 and its player, the kind of move
 * (`play`, `bid`, `pass`…), the cards it names as two-letter ids with spaces
 * between, the move itself as JSON, and the move in English. Lines end CRLF,
 * as RFC 4180 has it. It is for reading, and is not read back.
 *
 * @param kind - The named card game or sound kind.
 * @param game - The current game. It is not modified.
 * @returns A game's moves as CSV for a spreadsheet: a header, then a row a move, with its number from 1, the seat from 1 and its player, the kind of move (`play`, `bid`, `pass`…), the cards it names as two-letter ids with spaces between, the move itself as JSON, and the move in English. Lines end CRLF, as RFC 4180 has it. It is for reading, and is not read back.
 *
 * @example
 * ```ts
 * import { newGame, toCSV } from "@johnmorrisdotca/toranpu";
 *
 * const game = newGame("hearts", { players: ["Aki", "Ben", "Cy", "Dev"], seed: 42 })!;
 * console.log(toCSV("hearts", game));
 * ```
 */
export function toCSV<K extends CardGameKind>(kind: K, game: GameOf<K>): string {
  const { players } = kept(game);
  const rows = [CSV_COLUMNS.join(",")];
  (recordOf(kind, game) ?? []).forEach(({ seat, move }, at) => {
    const given = move as Record<string, unknown>;
    const action =
      ["play", "pass", "bid", "crib", "give", "draw", "discard", "knock", "order", "call", "ask", "turn"].find(
        (key) => key in given,
      ) ?? "";
    const cards = Object.values(given)
      .flatMap((value) => (Array.isArray(value) ? value : [value]))
      .filter((value): value is string => typeof value === "string" && /^[A2-9TJQK][SHDC]$/.test(value));
    rows.push(
      [
        String(at + 1),
        String(seat + 1),
        field(players[seat] as string),
        action,
        cards.join(" "),
        field(JSON.stringify(move)),
        field(moveText(kind, move, { form: "did", players })),
      ].join(","),
    );
  });
  return `${rows.join("\r\n")}\r\n`;
}
