import {
  CARD_GAME_LIST,
  CARD_GAME_TABLES,
  type CardGameKind,
  type CardGameTable,
} from "./games/card-games.constants.ts";
import { type GameTag, SOLITAIRE_NAMES, TAGS } from "./strings.data.ts";
import type { Language } from "./strings.ts";
import { gameName, gameSays } from "./words.ts";

type SolitaireId = (typeof SOLITAIRE_NAMES)[number]["id"];
type TagId = GameTag["id"];

/** A built-in game with its names, tag IDs and table options where offered.
 *
 * @example
 * ```ts
 * import { GAME_CATALOGUE, type GameRecord } from "@johnmorrisdotca/toranpu";
 *
 * const game: GameRecord = GAME_CATALOGUE[0];
 * console.log(game.names.en, game.tags);
 * ```
 */
export type GameRecord = Readonly<
  { names: Readonly<Record<Language, string>>; tags: readonly TagId[] } & (
    | { id: CardGameKind; table: Readonly<CardGameTable> }
    | { id: SolitaireId; table?: never }
  )
>;

// The multiplayer assignments follow docs/games.md and the solitaire assignments follow docs/guides/solitaires.md.
const GAME_TAG_IDS: Record<GameRecord["id"], readonly TagId[]> = {
  hearts: ["trick-taking", "scoring"],
  spades: ["trick-taking", "partnership", "scoring"],
  euchre: ["trick-taking", "partnership", "scoring"],
  cribbage: ["scoring"],
  ohHell: ["trick-taking", "scoring"],
  crazyEights: ["shedding", "matching", "scoring"],
  goFish: ["fishing"],
  bigTwo: ["shedding", "scoring"],
  president: ["shedding", "scoring"],
  ginRummy: ["rummy", "scoring"],
  war: ["capture", "comparing-ranks"],
  stackUp: ["sequence-building"],
  klondike: ["solitaire", "foundation-building"],
  freecell: ["open-tableau", "foundation-building"],
  spider: ["solitaire", "foundation-building"],
};

const parents = new Map(TAGS.map(({ id, parent }) => [id, parent]));

function tagsOf(id: GameRecord["id"]): TagId[] {
  const tags = new Set<TagId>();
  for (const assigned of GAME_TAG_IDS[id]) {
    for (let tag: TagId | undefined = assigned; tag !== undefined && !tags.has(tag); tag = parents.get(tag)) {
      tags.add(tag);
    }
  }
  return [...tags].sort();
}

/** The twelve multiplayer games followed by Klondike, FreeCell and Spider.
 *
 * @example
 * ```ts
 * import { GAME_CATALOGUE } from "@johnmorrisdotca/toranpu";
 * console.log(GAME_CATALOGUE.length);
 * ```
 */
export const GAME_CATALOGUE: readonly GameRecord[] = [
  ...CARD_GAME_LIST.map((id) => ({
    id,
    names: { en: gameName(id, "en"), ja: gameName(id, "ja"), fr: gameName(id, "fr") },
    table: CARD_GAME_TABLES[id],
    tags: tagsOf(id),
  })),
  ...SOLITAIRE_NAMES.map(({ id, names }) => ({ id, names, tags: tagsOf(id) })),
];

/** Fold case and separators for an exact game-name or ID lookup. */
export function gameNameKey(text: string): string {
  return text.toLowerCase().replace(/[\s\-_・]/g, "");
}

function normalize(text: string): string {
  return text
    .normalize("NFKD")
    .replace(/(\p{Script=Latin})\p{M}+/gu, "$1")
    .normalize("NFC")
    .toLowerCase();
}

function words(text: string): string[] {
  return text.match(/[\p{L}\p{N}]+/gu) ?? [];
}

const languages = ["en", "ja", "fr"] as const satisfies readonly Language[];
const tagWords = new Map(
  TAGS.map((tag) => [tag.id, [tag.id, tag.reading, ...languages.flatMap((lang) => [tag[lang], ...tag.search[lang]])]]),
);

const searchIndex = GAME_CATALOGUE.map((game) => {
  const names = [game.id, ...Object.values(game.names)];
  const descriptions = game.table === undefined ? [] : languages.map((lang) => gameSays(game.id, lang));
  const searchText = [...names, ...descriptions, ...game.tags.flatMap((id) => tagWords.get(id) ?? [])].join(" ");
  return {
    game,
    names: names.map((name) => gameNameKey(normalize(name))),
    words: new Set(words(normalize(searchText))),
  };
});

/** Find games by ID, name, description or kind in any of the three languages.
 *
 * @param text - Every word must match. An empty query lists all eligible games.
 * @param options - Filter by an exact player count and any one of the supplied tag IDs.
 * @returns Matching records with exact names and IDs first, then in catalogue order.
 *
 * @example
 * ```ts
 * import { findGames } from "@johnmorrisdotca/toranpu";
 *
 * console.log(findGames("trick taking", { players: 4 }).map((game) => game.id));
 * ```
 */
export function findGames(
  text = "",
  { players, tag }: { players?: number; tag?: TagId | readonly TagId[] } = {},
): GameRecord[] {
  const normalized = normalize(text);
  const key = gameNameKey(normalized);
  const query = words(normalized);
  if (text.trim() && query.length === 0) return [];
  if (players !== undefined && !Number.isInteger(players)) return [];
  const tags = typeof tag === "string" ? [tag] : tag;
  const exact: GameRecord[] = [];
  const matches: GameRecord[] = [];

  for (const entry of searchIndex) {
    const { game } = entry;
    const fewest = game.table?.fewestPlayers ?? 1;
    const most = game.table?.mostPlayers ?? 1;
    if (players !== undefined && (players < fewest || players > most)) continue;
    if (tags !== undefined && !tags.some((id) => game.tags.includes(id))) continue;
    if (entry.names.includes(key)) exact.push(game);
    else if (query.every((word) => entry.words.has(word))) matches.push(game);
  }
  return [...exact, ...matches];
}

/** Count each game once per tag, including inherited tags.
 *
 * @param games - The games to count, typically the result of `findGames`. Defaults to the whole catalogue.
 * @returns Counts keyed by tag ID, including zero counts.
 *
 * @example
 * ```ts
 * import { facets, findGames } from "@johnmorrisdotca/toranpu";
 *
 * console.log(facets(findGames("solitaire")).tags["open-tableau"]);
 * ```
 */
export function facets(games: readonly GameRecord[] = GAME_CATALOGUE): { tags: Record<TagId, number> } {
  const tags = Object.fromEntries(TAGS.map(({ id }) => [id, 0])) as Record<TagId, number>;
  for (const game of games) {
    for (const id of game.tags) tags[id] += 1;
  }
  return { tags };
}
