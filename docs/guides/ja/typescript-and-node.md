---
title: TypeScript と Node
section: how-to
order: 22
description: パッケージの型を使い、DOM のないサーバーでルールを動かします。
---

TypeScript の型定義はパッケージに含まれています。ルールは純粋な関数なので、Node、Deno、Bun、Worker、ブラウザーのどこでも同じ結果になります。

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

`@ts-expect-error` は、間違った型をコンパイラーが受け付けないことを示すためのものです。

## サーバーで使う

サーバーに DOM は要りません。保存したゲームをルールに沿って読み込み、ルールで認められる手だけを受け付けます。認められない手を渡すと、null が返ります。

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
