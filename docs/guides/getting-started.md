---
title: Getting started
section: tutorial
order: 1
description: Install Toranpu, start a seeded game and play one legal move.
---

Install the package, start a seeded game and make one legal move. The engines are plain functions and work in Node 22 or later without a page.

## Install

```sh
npm install @johnmorrisdotca/toranpu
```

The package has no runtime dependencies and includes its types. React is an optional peer for the separate hook entry.

## Start and play

```ts
import { newGame, rulesFor } from "@johnmorrisdotca/toranpu";

const game = newGame("hearts", { players: ["Aki", "Ben", "Cy", "Dev"], seed: 42 });
if (game === null) throw new Error("Unsupported setup");
const rules = rulesFor("hearts");
const next = rules.play(game, rules.moves(game)[0]!);
console.log(game.phase, game.moves.length);
console.log(next?.phase, next?.moves.length);
```

Before card play begins, a move may be a pass, a bid or a discard. `rules.moves` lists the current choices. `play` returns a new game and does not modify the input. It returns null for an illegal move.

## Pick an entry

The [main entry](entry:main) has all twelve games by key, plus the shared translations and save functions. Each game also has its own entry point and a namespace in the main entry, such as `hearts`. The [deck entry](entry:deck) has card objects for your own games. The solitaires have separate entry points.

## Next steps

[Run computers](run-computers.md), [save and export](save-and-export.md), [display your cards](display-and-branding.md), [play a solitaire](solitaires.md), or [embed and use React](embed-and-react.md).
