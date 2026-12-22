---
title: More examples
section: tutorial
order: 16
description: More short examples to copy, from a single page to a look of your own.
---

## 1. The API alone

```ts
import { CARD_GAME_TABLES, fromJSON, newGame, playComputers, rulesFor, toJSON, toText } from "@johnmorrisdotca/toranpu";

CARD_GAME_TABLES.euchre;      // { fewestPlayers: 4, mostPlayers: 4, defaultPlayers: 4, sizes: [5, 10], defaultSize: 10 }

const start = newGame("euchre", { players: ["North", "East", "South", "West"], seed: 42, computers: [true, true, true, true] })!;
const { game, moves } = playComputers("euchre", start);   // computers in every seat play it out
const rules = rulesFor("euchre");
rules.over(game);             // true
rules.winners(game);          // [0, 2]: North and South
game.scores;                  // [11, 6]
moves.length;                 // 330

const saved = toJSON("euchre", game);    // the table, the seed and the moves; never a hand
fromJSON(saved)!.kind;                   // "euchre": every move played through the rules again
toText("euchre", game).split("\n")[0];   // "Euchre for 4, seed 42: North, East, South, West"
```

## 2. Plain HTML

```html
<p id="status"></p>
<div id="moves"></div>
<script type="module">
  import { moveText, namesList, newGame, playComputers, rulesFor } from "./node_modules/@johnmorrisdotca/toranpu/dist/index.js";

  const players = ["You", "Aiko", "Ben"];
  const rules = rulesFor("goFish");
  let game = playComputers("goFish", newGame("goFish", { players, seed: 2026, computers: [false, true, true] })).game;

  function draw() {
    const over = rules.over(game);
    document.getElementById("status").textContent = over ? `Won by ${namesList(rules.winners(game).map((seat) => players[seat]))}` : "Your turn";
    document.getElementById("moves").replaceChildren(
      ...(over ? [] : rules.moves(game)).map((move) => {
        const button = Object.assign(document.createElement("button"), { textContent: moveText("goFish", move, { players }) });
        button.addEventListener("click", () => {
          game = playComputers("goFish", rules.play(game, move)).game;
          draw();
        });
        return button;
      }),
    );
  }
  draw();
</script>
```

No bundler is needed: every file in `dist` is an ES module that imports
nothing outside the package.

## A page with nothing else

Save this as a file and open it: one script and one tag, and a game of Hearts at a table, against the computer. The seed deals the same cards to everybody who opens the page:

```html
<!doctype html>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Hearts</title>
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/toranpu@2/dist/table-define.js"></script>
<toranpu-table game="hearts" players="4" seed="2026"></toranpu-table>
```

## A card as a picture

A card is SVG text, never a font: its letters cannot be selected by a drag or a long press, and it is named for a screen reader:

```ts
import { cardBackSvg } from "@johnmorrisdotca/toranpu/card-backs";
import { cardFaceSvg } from "@johnmorrisdotca/toranpu/card-faces";

const queen = cardFaceSvg("QS")!;
console.log(queen.startsWith("<svg"), queen.includes('aria-label="queen of spades"'));     // → true true
console.log(cardBackSvg("classic-blue", { width: 70 }).includes('width="70"'));          // → true
```

## Solitaire, alone

Klondike, FreeCell and Spider are their own entry points, with the table as plain data, a seed that deals the same cards everywhere and a solver. This is the first deal of seed 2026:

```ts
import { dealKlondike, dealOfSeed, deckOf, movesFrom } from "@johnmorrisdotca/toranpu/klondike";

const table = dealKlondike(deckOf(dealOfSeed(2026))!, { draw: 1, passes: Infinity });
console.log(movesFrom(table).length);                        // → 2
```

## From a terminal

```sh
npx @johnmorrisdotca/toranpu deal --hands 2 --each 5 --seed 42
```

```text
Seat 1: 3♣ 2♥ K♣ 7♠ 10♦
Seat 2: 9♣ K♥ 9♦ J♣ 5♣
Left: J♥ 3♠ A♥ 4♥ 2♣ Q♣ …
```

The listing of what is left is trimmed with `…`. `toranpu games` lists the twelve games, `toranpu play hearts --seed 42` lets the computers play one through, and `toranpu check` checks a saved game; all are under [The command line](words-export-and-command-line.md#the-command-line).

## Your own cards

A site's own backs, faces and wholly new cards are drawn the same way as the standard ones (see [Your own branding](deck-sounds-and-designs.md#your-own-branding)):

```ts no-run
import { registerCardDesign } from "@johnmorrisdotca/toranpu/card-faces";

registerCardDesign({
  name: "frontier",
  box: [100, 140],
  art: { KS: '<svg viewBox="0 0 100 140"><rect width="100" height="140" rx="8" fill="#f3e6c8"/></svg>' },   // a face for a standard card, as SVG
});
```

## A look of your own

Every colour of the demo is a CSS variable, and the table in [docs/theming.md](../theming.md) lists the ones the card backs take:

```css
toranpu-table { --toranpu-focus: #d4a017; }
```
