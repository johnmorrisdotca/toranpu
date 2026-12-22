import { CARD_GAME_LIST, CARD_GAME_TABLES, type CardGameKind, type CardGameTable } from "./games/card-games.constants.ts";
import type { Language } from "./strings.ts";
import { type GameTag, SOLITAIRE_NAMES, TAGS } from "./strings.data.ts";
import { gameName } from "./words.ts";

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
