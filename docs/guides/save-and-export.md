---
title: Save, restore and export
section: how-to
order: 3
description: Save a game as its setup and moves, read it back by replaying them, and export JSON, a code, text or CSV.
---

## Keep setup and moves

A saved game records the game, its length, the names, the computer seats, the seed and the moves in order. Loading it recreates the game and replays every move under the rules. Hands and scores are not stored, and a save with an illegal move is rejected.

```ts
import { fromCode, fromJSON, newGame, rulesFor, toCSV, toCode, toJSON } from "@johnmorrisdotca/toranpu";

const game = newGame("war", { players: ["Aki", "Ben"], seed: 42 })!;
const next = rulesFor("war").play(game, { turn: true })!;
console.log(fromJSON(toJSON("war", next))?.kind);
console.log(fromCode(toCode("war", next))?.kind);
console.log(toCSV("war", next));
console.log(fromJSON("not JSON"));
```

## Choose an output

`toJSON` writes a structured record and `toCode` a compact code. `fromJSON` and `fromCode` read them and return a `ReadGame`, which is typed by game, or null. `toText` describes the moves in the chosen language, and `toCSV` writes rows for a spreadsheet. [Export and import](../export-and-import.md) describes the formats in full.

## Handle an invalid save

Check the result before you resume a game. Null means that the format, game, setup or moves are invalid. A saved game contains the player names, and its seed and moves reveal every card, so decide carefully what to store or share.
