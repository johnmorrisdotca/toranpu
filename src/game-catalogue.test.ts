import { describe, expect, it } from "vitest";
import { CARD_GAME_LIST, facets, findGames, GAME_CATALOGUE, runCli, TAGS } from "./index.ts";

const ids = (games: ReturnType<typeof findGames>) => games.map(({ id }) => id);
const tricks = ["hearts", "spades", "euchre", "ohHell"];
const solitaires = ["klondike", "freecell", "spider"];

describe("the game catalogue", () => {
  it("covers all games and uses each tag, with sorted IDs and inherited parents", () => {
    expect(GAME_CATALOGUE.map(({ id }) => id)).toEqual([...CARD_GAME_LIST, ...solitaires]);
    const byId = new Map(TAGS.map((tag) => [tag.id, tag]));
    expect(byId.size).toBe(TAGS.length);
    const used = new Set();
    for (const game of GAME_CATALOGUE) {
      expect(game.tags.length).toBeGreaterThan(0);
      expect(game.tags).toEqual([...new Set(game.tags)].sort());
      for (const id of game.tags) {
        used.add(id);
        expect(byId.has(id)).toBe(true);
        const seen = new Set([id]);
        for (let parent = byId.get(id)?.parent; parent !== undefined; parent = byId.get(parent)?.parent) {
          expect(seen.has(parent)).toBe(false);
          expect(game.tags).toContain(parent);
          seen.add(parent);
        }
      }
    }
    expect(used).toEqual(new Set(byId.keys()));
  });

  it("indexes every label, reading and synonym for each game carrying that tag", () => {
    for (const tag of TAGS) {
      expect(tag.id).toMatch(/^[a-z]+(?:-[a-z]+)*$/);
      expect(tag.reading).toMatch(/^[ぁ-ゖー]+$/u);
      const games = GAME_CATALOGUE.filter((game) => game.tags.includes(tag.id));
      for (const language of ["en", "ja", "fr"] as const) {
        expect(tag[language].trim()).not.toBe("");
        expect(tag.search[language].length).toBeGreaterThan(0);
        for (const term of [tag.id, tag.reading, tag[language], ...tag.search[language]]) {
          expect(term.trim()).not.toBe("");
          expect(findGames(term), term).toEqual(expect.arrayContaining([...games]));
        }
      }
    }
  });

  it("finds kinds across languages and orders exact game names and IDs first", () => {
    expect(ids(findGames("Trick taking"))).toEqual(tricks);
    expect(ids(findGames("hand shedding"))).toEqual(["crazyEights", "bigTwo", "president"]);
    expect(ids(findGames("一人用カードゲーム"))).toEqual(solitaires);
    expect(ids(findGames("ひとりようかーどげーむ"))).toEqual(solitaires);
    expect(ids(findGames("jeux de defausse"))).toEqual(["crazyEights", "bigTwo", "president"]);
    expect(ids(findGames("  ＴＲＩＣＫ-taking  "))).toEqual(tricks);
    expect(ids(findGames("crazy-eights matching"))).toEqual(["crazyEights"]);
    expect(ids(findGames("Spider solitaire"))).toEqual(["spider"]);
    expect(ids(findGames("spades")).slice(0, 2)).toEqual(["spades", "hearts"]);
    expect(ids(findGames("huit américain"))[0]).toBe("crazyEights");
    expect(ids(findGames("大富豪"))[0]).toBe("president");
    expect(findGames("  ")).toEqual(GAME_CATALOGUE);
    expect(findGames("plimwuzzle")).toEqual([]);
    expect(findGames("--")).toEqual([]);
  });

  it("combines tag, text and player filters and counts inherited tags", () => {
    expect(ids(findGames("trick taking", { tag: ["partnership", "rummy"], players: 4 }))).toEqual(["spades", "euchre"]);
    expect(ids(findGames("", { tag: ["rummy", "open-tableau"] }))).toEqual(["ginRummy", "freecell"]);
    expect(ids(findGames("", { players: 1 }))).toEqual(solitaires);
    expect(findGames("", { players: 1.5 })).toEqual([]);
    expect(findGames("", { tag: [] })).toEqual([]);
    expect(facets().tags["sequence-building"]).toBe(4);
    expect(facets(findGames("", { players: 1 })).tags).toMatchObject({
      "foundation-building": 3,
      "open-tableau": 1,
      "sequence-building": 3,
      solitaire: 3,
      shedding: 0,
    });
  });
});

describe("games on the command line", () => {
  it("searches by kind without changing the unfiltered listing or exact play lookup", () => {
    const list = (args: string[]) => runCli(["games", ...args], { locale: "en" });
    const json = (args: string[]) => JSON.parse(list([...args, "--json"]).out) as { games: { game: string }[] };
    expect(json([]).games.map(({ game }) => game)).toEqual(CARD_GAME_LIST);
    expect(json(["trick", "taking"]).games.map(({ game }) => game)).toEqual(tricks);
    expect(json(["一人用カードゲーム"]).games).toEqual(
      solitaires.map((game) =>
        expect.objectContaining({ game, fewestPlayers: 1, mostPlayers: 1, tags: expect.any(Array) }),
      ),
    );
    expect(list(["ソリティア", "--lang", "ja"]).out).toContain("クロンダイク");
    expect(list(["solitaire", "--csv"]).out).toContain("freecell,FreeCell,フリーセル,1,1,1,,,FreeCell\r\n");
    expect(list(["plimwuzzle"])).toEqual({ code: 0, out: "", err: "" });
    expect(json(["plimwuzzle"]).games).toEqual([]);
    expect(runCli(["play", "trick taking"], { locale: "en" }).code).toBe(1);
  });
});
