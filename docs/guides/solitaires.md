---
title: Deal, play and solve solitaires
section: how-to
order: 5
description: Deal, play and solve Klondike, FreeCell and Spider with their engines.
---

## Use the engine for each game

Search the [game catalogue](api:findGames) for `solitaire` to list all three games, or use the tag `open-tableau` to find FreeCell.

Klondike, FreeCell and Spider each have a layout, functions that list legal moves, immutable play, deal codes, replay and a solver. They use card numbers, not the string ids of the twelve games. Create a deck from a deal code with `deckOf` or `spiderDeckOf`.

```ts
import { dealKlondike, dealOfSeed, deckOf, movesFrom, playKlondike } from "@johnmorrisdotca/toranpu/klondike";

const table = dealKlondike(deckOf(dealOfSeed(42))!, { draw: 3, passes: 3 });
const move = movesFrom(table)[0]!;
const next = playKlondike(table, move);
console.log(move, table.stock.length, next?.stock.length);
```

## Know the pile names

Klondike columns are `"1"`–`"7"`, waste `"w"`, stock `"s"` and foundations S/H/D/C. FreeCell columns are `"1"`–`"8"`, cells a/b/c/d and foundations S/H/D/C. Spider uses columns `"0"`–`"9"`, stock `"s"` and completed runs `"f"`. To turn a picked-up card and a destination into a move, use `moveFor` and the lift functions.

## Budget a solver

A solver limits the number of table states it searches, not the time, so the same deal and budget always give the same result. A null move list means that no solution was found within the budget; it does not prove that the deal cannot be won. Run long searches outside page rendering.

```ts no-run
import { dealFreeCell, dealOfSeed, deckOf, solveFreeCell } from "@johnmorrisdotca/toranpu/freecell";

const table = dealFreeCell(deckOf(dealOfSeed(42))!, 4);
const result = solveFreeCell(table, 10000);
console.log(result.tables, result.moves);
```

[Klondike](entry:klondike), [FreeCell](entry:freecell) and [Spider](entry:spider) list all their types and functions, including when each returns null.
