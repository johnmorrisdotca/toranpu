---
title: TypeScript and Node
section: how-to
order: 22
description: Use the package's types, and run the rules on a server with no DOM.
---

The package ships its own TypeScript types. The rules are plain functions, so the same call gives the same answer in Node, Deno, Bun, a worker and a browser.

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

`@ts-expect-error` is there to show that the compiler refuses the wrong type.

## On a server

A server needs no DOM. It reads a saved game through the rules and takes only moves they allow: a move the rules refuse gives back null.

```mjs
// A server keeps a game as its saved text, and takes a move only if the rules allow it. No DOM, no browser globals.
import { fromJSON, newGame, rulesFor, toJSON } from "@johnmorrisdotca/toranpu";

const rules = rulesFor("hearts");
const start = newGame("hearts", { players: ["Aki", "Ben", "Cy", "Dev"], seed: 2026 });
const move = rules.moves(start)[0];
const saved = toJSON("hearts", rules.play(start, move));
const read = fromJSON(saved);
// The next seat does not hold the cards of that move, so the same move is refused.
console.log(read.kind, read.game.moves.length, rules.play(read.game, move) === null);
```
