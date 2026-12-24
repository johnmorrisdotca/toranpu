---
title: TypeScript and Node
section: how-to
order: 22
description: Use the package's types, and run the rules on a server without a DOM.
---

The package includes TypeScript types. The rules are plain functions, so a call returns the same result in Node, Deno, Bun, a worker or a browser.

```ts
import { type GameOf, newGame, rulesFor } from "@johnmorrisdotca/toranpu";

const start = newGame("hearts", { players: ["Aki", "Ben", "Cy", "Dev"], seed: 2026 });
if (start === null) throw new Error("Unsupported setup");
const game: GameOf<"hearts"> = start;
const rules = rulesFor("hearts");
console.log(rules.moves(game).length > 0, game.seed);

// @ts-expect-error a seed is a number, not a string
const wrong: string = game.seed;
console.log(typeof wrong);
```

`@ts-expect-error` shows that the compiler rejects the wrong type.

## On a server

A server needs no DOM. It loads a saved game and accepts only legal moves: an illegal move returns null.

```mjs
// A server stores a game as saved text and accepts only legal moves. No DOM or browser globals.
import { fromJSON, newGame, rulesFor, toJSON } from "@johnmorrisdotca/toranpu";

const rules = rulesFor("hearts");
const start = newGame("hearts", { players: ["Aki", "Ben", "Cy", "Dev"], seed: 2026 });
const move = rules.moves(start)[0];
const saved = toJSON("hearts", rules.play(start, move));
const read = fromJSON(saved);
// The next seat does not have the cards for that move, so the same move is rejected.
console.log(read.kind, read.game.moves.length, rules.play(read.game, move) === null);
```
