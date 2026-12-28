<p align="center"><a href="https://johnmorrisdotca.github.io/toranpu/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/toranpu/main/docs/images/thumbnail-dark.png"><img src="https://raw.githubusercontent.com/johnmorrisdotca/toranpu/main/docs/images/thumbnail.png" alt="Toranpu: a fanned hand of the package's own playing cards, from a red back to the ace of spades." width="1200"></picture></a></p>

<h1 align="center">Toranpu <sub>トランプ</sub> — Playing cards, card games and solitaire</h1>

<p align="center"><strong>A deck of playing cards and twelve card games, each with a computer player.</strong><br>
Hearts, Spades, Euchre, Cribbage, Oh Hell, Crazy Eights, Go Fish, Big Two, President, Gin Rummy, War and Stack Up: the rules as pure functions, seeded deals, saved games and a ready-to-use card table. You can use your own card backs and faces.</p>

<p align="center" lang="ja"><strong>トランプ1組と、コンピューターと遊べる12種類のカードゲームです。</strong><br>
ハーツ、スペード、ユーカー、クリベッジ、オー・ヘル、クレイジーエイト、ゴーフィッシュ、ビッグツー、大富豪、ジン・ラミー、戦争、積み上げ。ルールは純粋関数で、シードからカードを配り、ゲームを保存できます。すぐに使える対戦テーブルがあり、好みの絵柄の表面や裏面も使えます。</p>

<p align="center">
  <a href="https://github.com/johnmorrisdotca/toranpu/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/johnmorrisdotca/toranpu/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/toranpu"><img alt="npm" src="https://img.shields.io/npm/v/@johnmorrisdotca/toranpu?color=2f5d4a"></a>
  <a href="./LICENSE"><img alt="MIT licence" src="https://img.shields.io/badge/licence-MIT-2f5d4a"></a>
  <img alt="No dependencies" src="https://img.shields.io/badge/dependencies-0-2f5d4a">
  <img alt="TypeScript" src="https://img.shields.io/badge/types-TypeScript-3178c6">
  <a href="https://johnmorrisdotca.github.io/toranpu/docs/api/main/index.html"><img alt="46.4 kB minified and gzipped" src="https://img.shields.io/badge/min%2Bgzip-46.4%20kB-2f5d4a"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/toranpu#provenance"><img alt="Published with npm provenance" src="https://img.shields.io/badge/npm-provenance-2f5d4a"></a>
</p>

<p align="center"><a href="https://johnmorrisdotca.github.io/toranpu/"><strong>Play a hand against the computer →</strong></a> · <a href="https://johnmorrisdotca.github.io/toranpu/docs/">Documentation</a> · <a href="https://johnmorrisdotca.github.io/toranpu/docs/guides/getting-started.html">Getting started</a> · <a href="https://johnmorrisdotca.github.io/toranpu/api.html">API reference</a></p>

<p align="center" lang="ja"><a href="https://johnmorrisdotca.github.io/toranpu/"><strong>コンピューターと一局遊ぶ →</strong></a> · <a href="https://johnmorrisdotca.github.io/toranpu/docs/">ドキュメント</a> · <a href="https://johnmorrisdotca.github.io/toranpu/docs/guides/getting-started.html">はじめに</a> · <a href="https://johnmorrisdotca.github.io/toranpu/api.html">API リファレンス</a></p>

<table align="center">
<tr>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/toranpu/main/docs/images/hero-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/toranpu/main/docs/images/hero-desk-light.webp" alt="The demo on a desk, with a game of Hearts a few tricks in, under the page's header with its language chooser, Docs and API reference links, and cloth swatches: the choice of game, players and seed, and a green table with the four seats, the cards played to the trick, the player's hand of cards in a fan and the buttons for the moves allowed." width="720">
</picture>
<br><em>A game of Hearts, a few tricks in, on a desk.</em>
<br><em lang="ja">パソコンでハーツを数トリック進めたところです。</em>
</td>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/toranpu/main/docs/images/hero-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/toranpu/main/docs/images/hero-phone-light.webp" alt="The demo on a phone, in Japanese: a game of Go Fish for three at a green table, the players with their cards and books, the deck, the player's hand of nine cards and the buttons for the asks allowed." width="220">
</picture>
<br><em>A game of Go Fish on a phone, in Japanese, in the device's light or dark.</em>
<br><em lang="ja">スマートフォンで遊ぶ日本語のゴーフィッシュです。端末のライト・ダーク設定に合わせて表示します。</em>
</td>
</tr>
</table>

Toranpu is a playing card library and card game engine for JavaScript and
TypeScript. It has a standard 52-card deck with a seeded shuffle, and the full
rules of twelve classic card games. A computer player (bot) can take any seat.

JavaScript と TypeScript 向けのトランプライブラリー兼カードゲームエンジンです。標準の52枚をシードでシャッフルでき、定番のカードゲーム12種類のルールをすべて備えています。どのゲームでも、どの席もコンピューター（ボット）に任せられます。

- **What is different.** The games include the rules that players often argue
  about. All twelve use the same interface, so one table can play any of them.
  A computer player sees only what its seat could see. A game is stored as its
  seed and moves, so you can save, share, replay and check it.
  <br>**ほかと違うところ。** 遊ぶ人の間で意見が分かれる細かなルールまで揃っています。どのゲームも同じ操作で進められるので、1つのテーブルで12種類すべてを遊べます。コンピューターに見えるのは、その席から分かることだけです。ゲームはシードと打った手で表せるので、保存、共有、再生、検証ができます。
- **Small.** No dependencies and one import. A single game is 5 to 10 kB
  minified.
  <br>**軽量です。** 依存パッケージはなく、import は1つだけです。1ゲームだけなら最小化後で5〜10 kBです。

## In 30 seconds / 30秒で試す

```sh
npm install @johnmorrisdotca/toranpu    # or pnpm add, or yarn add
```

```ts
import { moveText, newGame, playComputers, rulesFor } from "@johnmorrisdotca/toranpu";

const players = ["You", "Aiko", "Ben"];
const rules = rulesFor("goFish");
let game = newGame("goFish", { players, seed: 2026, computers: [false, true, true] })!;

game = playComputers("goFish", game).game;        // the computers move until it is your turn
const offered = rules.moves(game);                // every move you may make: 12 of them
moveText("goFish", offered[0], { players });      // "Ask Aiko for fours"
game = rules.play(game, offered[0])!;             // the game after your move; the old one is untouched
```

You can also use it from a terminal on Linux, macOS or Windows:

Linux、macOS、Windows では、ターミナルからも使えます。

```sh
npx @johnmorrisdotca/toranpu deal --hands 2 --each 5 --seed 42   # Seat 1: 3♣ 2♥ K♣ 7♠ 10♦ …
```

To try it without installing anything, [play a hand in the demo](https://johnmorrisdotca.github.io/toranpu/).

インストールせずに[デモで一局遊ぶ](https://johnmorrisdotca.github.io/toranpu/)こともできます。

## Who it is for / こんな方に

- **Anybody building a card table.** The rules, the deal, the turn order, the
  scoring and the computer players are included. You build the interface.
  <br>**対戦テーブルを作りたい方。** ルール、配り方、手番、得点計算、コンピュータープレイヤーは揃っています。画面は自分で作ります。
- **Games sites and apps.** Twelve games behind one interface, for people,
  computers or a mix. Loading a saved game replays it, so illegal moves are rejected.
  <br>**ゲームサイトやアプリ。** 1つのインターフェースで12種類のゲームを使えます。人だけでも、コンピューターだけでも、混ざっていても遊べます。保存データを読み込むと手順を再生するので、ルール上できない手は受け付けません。
- **Bots and research.** The rules are pure functions over plain data. Play a
  million games in a loop, or replay any game from its seed and moves.
  <br>**ボットや研究に。** 単純なデータを扱う純粋関数です。ループで100万局回したり、シードと打った手から任意のゲームを再生したりできます。
- **Your own game.** Use the deck by itself: 52 cards, a seeded shuffle,
  dealing, and codes short enough to put in a URL.
  <br>**自作のゲームに。** デッキだけでも使えます。52枚のカード、シードでのシャッフル、カードを配る処理、リンクに入れられる短いコードがあります。
- **Teaching.** Each game's rules are a few hundred lines of readable code,
  with tests next to them.
  <br>**教材に。** 各ゲームのルールは数百行のコードで読めます。そばにテストもあります。

The games are traditional and in the public domain. Toranpu is not affiliated
with or endorsed by any publisher of an edition of them.

いずれも昔から遊ばれているパブリックドメインのゲームです。Toranpu は、これらのゲームの製品を販売するどの会社とも関係がなく、推薦も受けていません。

## Features / 特長

The full list of features is in [Features and API overview](docs/guides/features-and-api.md).

すべての特長は、[特長と API の概要](docs/guides/ja/features-and-api.md)に載せています。

### What's in it / 収録内容

Each picture is a part of [the demo](https://johnmorrisdotca.github.io/toranpu/), taken with `pnpm screenshots:readme`, in light and dark. The deal comes from a fixed seed (`?seed=2026`) and the computers move at once, so retaking the pictures gives the same result.

各画像は[デモ](https://johnmorrisdotca.github.io/toranpu/)の一部を、`pnpm screenshots:readme` でライトとダークの両方で撮ったものです。配り方はシード（`?seed=2026`）で決まり、コンピューターはすぐに応答するので、撮り直しても同じ画像になります。

<table>
<tr>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/toranpu/main/docs/images/hearts-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/toranpu/main/docs/images/hearts-desk-light.webp" alt="A game of Hearts at a green table: four seats with their scores, the cards played to the trick and the player's hand in a fan, with buttons for the moves allowed." width="400">
</picture>
<br><em><strong>Hearts</strong>: pass, avoid the queen of spades, shoot the moon.</em>
<br><em lang="ja"><strong>ハーツ</strong>では、カードを渡し、スペードのクイーンを避け、シュート・ザ・ムーンを狙います。</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/toranpu/main/docs/images/go-fish-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/toranpu/main/docs/images/go-fish-desk-light.webp" alt="A game of Go Fish for three at a green table: the players with their cards and books, the deck, the player's hand and the asks allowed as buttons." width="400">
</picture>
<br><em><strong>Go Fish</strong>: ask for a rank, collect books of four.</em>
<br><em lang="ja"><strong>ゴーフィッシュ</strong>では、相手に数字を聞いて、同じ数字4枚のブックを集めます。</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/toranpu/main/docs/images/crazy-eights-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/toranpu/main/docs/images/crazy-eights-desk-light.webp" alt="A game of Crazy Eights for three: the discard pile with its top card, the stock, and the player's hand with buttons for the cards that may be played." width="400">
</picture>
<br><em><strong>Crazy Eights</strong>: match suit or rank; eights are wild.</em>
<br><em lang="ja"><strong>クレイジーエイト</strong>では、スートか数字を合わせます。8はワイルドです。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/toranpu/main/docs/images/stack-up-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/toranpu/main/docs/images/stack-up-desk-light.webp" alt="A game of Stack Up for three at a green table: four shared piles built up in numbers, the player's discard piles, the stock of fifteen with its top card, the player's hand with a wild card, and a button for each pile a picked card may go on." width="400">
</picture>
<br><em><strong>Stack Up</strong>: build the piles in order, play your stock first.</em>
<br><em lang="ja"><strong>積み上げ</strong>では、数字の順に山に重ね、自分のストックを先に出しきります。</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/toranpu/main/docs/images/designs-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/toranpu/main/docs/images/designs-desk-light.webp" alt="The card designs panel: buttons for Plain, Four colour, English pattern and Realistic, a spread of cards in the chosen design, and the code that draws them." width="400">
</picture>
<br><em><strong>Card designs</strong>: plain, four colour, the English pattern, realistic.</em>
<br><em lang="ja"><strong>カードの絵柄</strong>は、通常、4色、イングリッシュパターン、写実の4種類です。</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/toranpu/main/docs/images/backs-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/toranpu/main/docs/images/backs-desk-light.webp" alt="The card backs panel: a classic red, a classic blue and an ink back with dots to choose, fields for your own colour and mark, and a large view of the chosen back." width="400">
</picture>
<br><em><strong>Card backs</strong>: three designs that you can recolour or mark.</em>
<br><em lang="ja"><strong>カードの裏面</strong>は3種類です。色やマークを変えられます。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/toranpu/main/docs/images/branding-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/toranpu/main/docs/images/branding-desk-light.webp" alt="The branding panel: a hand of standard cards beside invented territory cards, each a place and a soldier, a horse or a cannon, and backs made from a picture." width="400">
</picture>
<br><em><strong>Your own branding</strong>: backs, faces and wholly new cards.</em>
<br><em lang="ja"><strong>独自のブランド</strong>に合わせて、裏面、表面、まったく新しいカードを作れます。</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/toranpu/main/docs/images/one-card-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/toranpu/main/docs/images/one-card-desk-light.webp" alt="The one card panel: a large king of spades that turns over when tapped, a choice of card, and the same card as a plain picture beside its code." width="400">
</picture>
<br><em><strong>One card</strong>: <code>&lt;toranpu-card&gt;</code>, turned by a tap.</em>
<br><em lang="ja"><strong>カード1枚</strong>を <code>&lt;toranpu-card&gt;</code> で表示し、タップで裏返せます。</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/toranpu/main/docs/images/hand-controls-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/toranpu/main/docs/images/hand-controls-desk-light.webp" alt="The hand controls panel: a fanned hand of cards with buttons to turn it face down, gather, part, sort, group, mix, toss, swap and spin it." width="400">
</picture>
<br><em><strong>A hand</strong>: <code>&lt;toranpu-hand&gt;</code> and the things people do with a hand of cards.</em>
<br><em lang="ja"><strong>手札</strong>を <code>&lt;toranpu-hand&gt;</code> で表示し、実物のように操作できます。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/toranpu/main/docs/images/messy-piles-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/toranpu/main/docs/images/messy-piles-desk-light.webp" alt="The piles panel: a stock face down and a discard pile with its top card, the cards under each showing as a stack from squared to very messy." width="400">
</picture>
<br><em><strong>Messy piles</strong>: stock and discard piles, from neat to very messy.</em>
<br><em lang="ja"><strong>乱れた山</strong>では、山札と捨て札をきれいに重ねたり、大きく乱したりできます。</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/toranpu/main/docs/images/whole-table-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/toranpu/main/docs/images/whole-table-desk-light.webp" alt="The whole table panel: a game of Crazy Eights for three in one tag, its seats, the pile, the stock and the hand of the current player." width="400">
</picture>
<br><em><strong>A whole table</strong>: any of the twelve games in one tag.</em>
<br><em lang="ja"><strong>対戦テーブル</strong>をタグ1つで。12種類のゲームから選べます。</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/toranpu/main/docs/images/card-sounds-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/toranpu/main/docs/images/card-sounds-desk-light.webp" alt="The card sounds panel: a button for each recorded sound, to tap and hear." width="400">
</picture>
<br><em><strong>Card sounds</strong>: recorded from real cards.</em>
<br><em lang="ja"><strong>カードの音</strong>は、実物のカードから録音したものです。</em>
</td>
</tr>
</table>

## Use it in your project / プロジェクトで使う

The [shared card builder](https://johnmorrisdotca.github.io/toranpu/builder.html) previews hands, cards and piles and writes code for your page. [The element guide](./docs/ELEMENTS.md#the-shared-builder-and-standard-iframe-pages) explains the validated iframe pages and event messages.

[共通のカードビルダー](https://johnmorrisdotca.github.io/toranpu/builder.html)で手札、カード、山をプレビューし、ページに載せるコードを作れます。[要素のガイド](./docs/ELEMENTS.md#the-shared-builder-and-standard-iframe-pages)では、入力を検証する iframe ページとイベントメッセージを説明しています。

### Install under another name / 別名でインストール

```sh
npm install playing-cards@npm:@johnmorrisdotca/toranpu
```

```ts no-check
import { newGame } from "playing-cards";
console.log(newGame);
```

### Install / インストール

```sh
npm install @johnmorrisdotca/toranpu
```

```sh
pnpm add @johnmorrisdotca/toranpu
```

```sh
yarn add @johnmorrisdotca/toranpu
```

Without a bundler, load a table, hand or card element from a CDN. Include the major version in the URL, so that you decide when to take a breaking release:

バンドラーを使わないページでは、テーブル、手札、カードをタグとして CDN から読み込めます。メジャーバージョンを指定しておけば、使っている機能に変更が入るリリースへ切り替える時期を自分で選べます。

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/toranpu@2/dist/table-define.js"></script>
```

Toranpu has three parts that you can use separately: **the games**, as plain
functions over plain data; **the deck**, for your own game; and **a React
hook** that holds a game in state. You draw your own table, and the
[backs](docs/guides/deck-sounds-and-designs.md#card-backs) and the [sounds](docs/guides/deck-sounds-and-designs.md#card-sounds) are optional.
Each example below builds the same small table: a game of Go Fish against two
computers, with a button for each legal move.

Toranpu は、単純なデータを扱う普通の関数でできた**ゲーム**、自作のゲームに使える**デッキ**、ゲームを状態として保持する **React フック**の3つから成り、それぞれを単独で使えます。テーブルの描画は自分で行い、必要に応じて[カードの裏面](docs/guides/ja/deck-sounds-and-designs.md#カードの裏面)と[カードの音](docs/guides/ja/deck-sounds-and-designs.md#カードの音)を使えます。以下の例はどれも同じ小さなテーブルです。コンピューター2人を相手にゴーフィッシュを遊び、選べる手ごとにボタンがあります。

The API on its own and a page in plain HTML are in [More examples](docs/guides/more-examples.md).

API だけで使う例と、HTML だけで使う例は、[その他の使用例](docs/guides/ja/more-examples.md)にあります。

### React

```tsx
import { moveText, namesList } from "@johnmorrisdotca/toranpu";
import { useCardGame } from "@johnmorrisdotca/toranpu/react";

const players = ["You", "Aiko", "Ben"];

export function GoFish({ seed }: { seed: number }) {
  const table = useCardGame("goFish", { players, seed, computers: [false, true, true] }, 0);
  return (
    <>
      <p id="status">{table.over ? `Won by ${namesList(table.winners.map((seat) => players[seat]))}` : table.computerToPlay ? "Thinking…" : "Your turn"}</p>
      <div id="moves">
        {table.moves.map((move) => (
          <button key={JSON.stringify(move)} onClick={() => table.play(move)}>
            {moveText("goFish", move, { players })}
          </button>
        ))}
      </div>
    </>
  );
}
```

`useCardGame(kind, options, computerDelay)` holds the game, lists the legal
moves of the person whose turn it is, and moves the computers automatically,
one move every `computerDelay` milliseconds. The default is 700, so that a
person can follow. This example uses 0. In Next.js, use it from a client component
(`"use client"`).

`useCardGame(kind, options, computerDelay)` はゲームを保持し、手番の人が選べる手を示します。コンピューターは `computerDelay` ミリ秒ごとに自動で1手進めます。既定は人が手を追えるよう700ミリ秒で、この例では0です。Next.js ではクライアントコンポーネント（`"use client"`）から使います。

### Vue

```vue
<script setup>
import { computed, shallowRef } from "vue";
import { moveText, namesList, newGame, playComputers, rulesFor } from "@johnmorrisdotca/toranpu";

const props = defineProps({ seed: Number });
const players = ["You", "Aiko", "Ben"];
const rules = rulesFor("goFish");
const game = shallowRef(playComputers("goFish", newGame("goFish", { players, seed: props.seed, computers: [false, true, true] })).game);
const over = computed(() => rules.over(game.value));
const moves = computed(() => (over.value ? [] : rules.moves(game.value)));
const status = computed(() => (over.value ? `Won by ${namesList(rules.winners(game.value).map((seat) => players[seat]))}` : "Your turn"));
const play = (move) => (game.value = playComputers("goFish", rules.play(game.value, move)).game);
</script>

<template>
  <p id="status">{{ status }}</p>
  <div id="moves">
    <button v-for="move in moves" :key="JSON.stringify(move)" @click="play(move)">{{ moveText("goFish", move, { players }) }}</button>
  </div>
</template>
```

### Svelte and Angular

```svelte
<script>
  import { moveText, namesList, newGame, playComputers, rulesFor } from "@johnmorrisdotca/toranpu";

  let { seed } = $props();
  const players = ["You", "Aiko", "Ben"];
  const rules = rulesFor("goFish");
  let game = $state.raw(playComputers("goFish", newGame("goFish", { players, seed, computers: [false, true, true] })).game);
  const over = $derived(rules.over(game));
  const play = (move) => (game = playComputers("goFish", rules.play(game, move)).game);
</script>

<p id="status">{over ? `Won by ${namesList(rules.winners(game).map((seat) => players[seat]))}` : "Your turn"}</p>
<div id="moves">
  {#each over ? [] : rules.moves(game) as move (JSON.stringify(move))}
    <button onclick={() => play(move)}>{moveText("goFish", move, { players })}</button>
  {/each}
</div>
```

```ts no-check
// Angular: a standalone component
import { Component, computed, input, linkedSignal } from "@angular/core";
import { moveText, namesList, newGame, playComputers, rulesFor, type MoveOf } from "@johnmorrisdotca/toranpu";

const players = ["You", "Aiko", "Ben"];
const rules = rulesFor("goFish");

@Component({
  selector: "go-fish",
  template: `
    <p id="status">{{ status() }}</p>
    <div id="moves">
      @for (move of moves(); track words(move)) {
        <button (click)="play(move)">{{ words(move) }}</button>
      }
    </div>
  `,
})
export class GoFish {
  seed = input.required<number>();
  game = linkedSignal(() => playComputers("goFish", newGame("goFish", { players, seed: this.seed(), computers: [false, true, true] })!).game);
  over = computed(() => rules.over(this.game()));
  moves = computed(() => (this.over() ? [] : rules.moves(this.game())));
  status = computed(() => (this.over() ? `Won by ${namesList(rules.winners(this.game()).map((seat) => players[seat]))}` : "Your turn"));
  words = (move: MoveOf<"goFish">) => moveText("goFish", move, { players });
  play(move: MoveOf<"goFish">) {
    this.game.set(playComputers("goFish", rules.play(this.game(), move)!).game);
  }
}
```

The React, Vue, Svelte and Angular examples here, and the plain HTML page in
[More examples](docs/guides/more-examples.md#plain-html), are built from the
packed tarball and tested by `scripts/check-frameworks.mjs` before a release.
The script opens each one in Chromium and WebKit, taps its buttons until the
game ends, and checks that the result matches the seed and the taps.

ここに載せた React、Vue、Svelte、Angular の例と、[その他の使用例](docs/guides/ja/more-examples.md#html-だけで使う)の HTML だけのページは、リリース前に `scripts/check-frameworks.mjs` で確かめます。配布用の tarball からビルドし、Chromium と WebKit で開いて、ボタンを押して最後まで遊びます。どの例も、結果がシードとボタンを押した順から決まるとおりになるかを確認します。

## Examples / 使用例

Every TypeScript and JavaScript block that can run is type-checked against the built package and run by `pnpm test:readme`, so the output after `// →` is what the code prints. The rules need no DOM, network or clock. A game is defined by its setup, seed and moves.

実行できる TypeScript と JavaScript のコードブロックはすべて、ビルド済みのパッケージに対して型を検査し、`pnpm test:readme` で実行します。`// →` の後に書いてあるのは、コードの実際の出力です。ルールを動かすのに DOM、ネットワーク、時計は不要です。ゲームは設定、シード、打った手で表せます。

### Deal from a seed / シードからカードを配る

The same seed always deals the same cards on every device. A deck is an array of 52 card objects, and can be written as a 52-letter string:

同じシードなら、いつでもどの端末でも同じカードが配られます。デッキは52枚のカードオブジェクトで、全体を52文字の文字列で表せます。

```ts
import { cardName, cardShortName, dealRound, shuffledDeck, writeCards } from "@johnmorrisdotca/toranpu/deck";

const { hands, rest } = dealRound(shuffledDeck(7), 4, 5);   // four hands of five, one card at a time round the table
console.log(hands[0].map(cardShortName).join(" "));         // → J♥ 7♣ 2♣ A♣ 3♥
console.log(cardName({ suit: "hearts", rank: 12 }));        // → queen of hearts
console.log(rest.length, writeCards(shuffledDeck(7)).length);   // → 32 52
```

### Let the computers play a whole game / コンピューター同士で最後まで遊ぶ

Each game has its own computer player, which sees only what its seat could see. Here, four of them play Hearts to 100:

ゲームごとに専用のコンピューターがいて、その席で分かることだけを使います。ここでは4席のコンピューターが、終了点を100点とするハーツを遊びます。

```ts
import { newGame, playComputers, rulesFor, toText } from "@johnmorrisdotca/toranpu";

const players = ["Ann", "Ben", "Cho", "Dee"];
const start = newGame("hearts", { players, seed: 2026, computers: [true, true, true, true] })!;
const { game, moves } = playComputers("hearts", start);
const rules = rulesFor("hearts");
console.log(rules.over(game), rules.winners(game));          // → true [ 3 ]
console.log(game.scores, moves.length);                      // → [ 105, 76, 98, 59 ] 716
console.log(toText("hearts", game).split("\n").slice(0, 3));
// → [ 'Hearts for 4, seed 2026: Ann, Ben, Cho, Dee', '1. Ann: passes 5♣ A♦ Q♥', '2. Ben: passes J♣ Q♣ A♥' ]
```

### Play a move yourself / 自分で手を打つ

All games have the same interface. `moves` lists the legal moves for the current seat, `play` returns the next game (or `null` for an illegal move), and `moveText` describes a move in English, Japanese or French:

どのゲームも同じ呼び出しで扱えます。`moves` は手番のプレイヤーが選べる手を一覧にし、`play` は手を打った後のゲームを返します。ルール上できない手なら `null` を返します。`moveText` は各手を英語、日本語、フランス語のいずれかで言葉にします。

```ts
import { moveText, newGame, rulesFor } from "@johnmorrisdotca/toranpu";

const players = ["You", "Aiko", "Ben"];
const rules = rulesFor("goFish");
const game = newGame("goFish", { players, seed: 2026, computers: [false, true, true] })!;
const offered = rules.moves(game);
console.log(offered.length, moveText("goFish", offered[0], { players }));     // → 12 Ask Aiko for fours
console.log(rules.play(game, offered[0]) !== null, rules.toPlay(game));       // → true 0
```

### Say it in Japanese or French / 日本語やフランス語で表示する

Every card, game and move has a name or description in English, Japanese and French, all from one table:

すべてのカード、ゲーム、手に英語、日本語、フランス語の表示文があり、1つの表にまとまっています。

```ts
import { cardShort, cardText, gameName, moveText } from "@johnmorrisdotca/toranpu";

console.log(gameName("president"), gameName("president", "ja"));              // → President 大富豪
console.log(cardText("QS"), cardText("QS", "ja"), cardShort("TD"));            // → queen of spades スペードのクイーン 10♦
console.log(gameName("goFish", "fr"), cardText("QS", "fr"));                  // → Pige dans le lac dame de pique
console.log(moveText("hearts", { play: "QS" }), moveText("hearts", { play: "QS" }, { form: "did" }));   // → Play Q♠ plays Q♠
```

### Save a game and read it back / ゲームを保存して読み戻す

A save contains only the setup, the seed and the moves. The code form is one line. Loading it replays every move under the rules, so a save with an illegal move is rejected:

書き出すのは、テーブルの設定、シード、打った手だけです。コードは1行です。読み戻すときはルールに沿って手順を再生するので、ルール上できない手を含む保存データは受け付けません。

```ts
import { fromCode, newGame, toCode } from "@johnmorrisdotca/toranpu";

const game = newGame("hearts", { players: ["Ann", "Ben", "Cho", "Dee"], seed: 2026, computers: [true, true, true, true] })!;
const code = toCode("hearts", game);
console.log(code.slice(0, 40));                                // → {"v":1,"g":"hearts","size":100,"players":
console.log(fromCode(code) !== null, fromCode("not a game")); // → true null
```

### A hand on any page / 好きなページに手札を置く

`<toranpu-hand>` shows a fanned hand in any design. You can turn the cards face down, together or one at a time, and do the other things people do with a hand (see [Hand controls](docs/guides/cards-on-a-page.md#hand-controls)):

`<toranpu-hand>` は、好きな絵柄の手札を扇状に並べます。一度に伏せたり1枚ずつ伏せたりでき、実物の手札と同じように操作できます。[手札の操作](docs/guides/ja/cards-on-a-page.md#手札の操作)をご覧ください。

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/toranpu@2/dist/element-define.js"></script>
<toranpu-hand cards="AS KH QD JC 10S" design="english" back="classic-blue"></toranpu-hand>
<toranpu-card card="KS" design="four-colour" flip></toranpu-card>
```

## Guides / ガイド

The guides cover each topic in detail.

くわしい説明は、次のガイドにあります。

| Guide / ガイド | What it covers / 内容 |
| --- | --- |
| [The games](docs/guides/the-games.md)<br>[ゲーム一覧](docs/guides/ja/the-games.md) | The twelve card games, their rules, the three solitaires and how to find a game by kind.<br>12種類のカードゲーム、各ゲームのルール、3種類のソリティア、種類でゲームを探す方法です。 |
| [Deck, sounds and card designs](docs/guides/deck-sounds-and-designs.md)<br>[デッキ、音、カードの絵柄](docs/guides/ja/deck-sounds-and-designs.md) | Use the deck, play card sounds, and choose or make card backs and faces.<br>デッキの使い方、カードの音、裏面と表面の選び方や作り方です。 |
| [Cards and hands on a page](docs/guides/cards-on-a-page.md)<br>[ページに置くカードと手札](docs/guides/ja/cards-on-a-page.md) | Put a card, a hand, a pile, an embedded hand or a whole table on a page.<br>カード、手札、山、埋め込みの手札、対戦テーブルをページに置く方法です。 |
| [Words, saving and the command line](docs/guides/words-export-and-command-line.md)<br>[表示する言葉、保存、コマンドライン](docs/guides/ja/words-export-and-command-line.md) | The words shown, writing a game out and reading it back, and the command line.<br>表示する言葉、ゲームの書き出しと読み込み、コマンドラインの使い方です。 |
| [Features and API overview](docs/guides/features-and-api.md)<br>[特長と API の概要](docs/guides/ja/features-and-api.md) | Every feature, what a developer gets, the entry points and the calls to learn first.<br>すべての特長、開発に使えるもの、エントリーポイント、最初に覚える呼び出しです。 |
| [More examples](docs/guides/more-examples.md)<br>[その他の使用例](docs/guides/ja/more-examples.md) | More short examples to copy, from a single page to custom styling.<br>最小限のページから見た目の変更まで、コピーして使える短い例です。 |
| [Plain HTML and CDNs](docs/guides/html-and-cdn.md)<br>[HTML と CDN](docs/guides/ja/html-and-cdn.md) | One script tag from jsDelivr or unpkg.<br>jsDelivr か unpkg の script タグ1つで使います。 |
| [Vite and webpack](docs/guides/bundlers.md)<br>[Vite と webpack](docs/guides/ja/bundlers.md) | Install it and show a hand in a project with a bundler.<br>インストールして、バンドラーを使うプロジェクトで手札を表示します。 |
| [Embed in an iframe](docs/guides/embed-in-an-iframe.md)<br>[iframe で埋め込む](docs/guides/ja/embed-in-an-iframe.md) | Put a hand on a page without writing code.<br>コードを書かずに、ページに手札を置きます。 |
| [React, Vue, Svelte and Angular](docs/guides/frameworks.md)<br>[React、Vue、Svelte、Angular](docs/guides/ja/frameworks.md) | The hand's element in each framework.<br>各フレームワークで手札の要素を使います。 |
| [TypeScript and Node](docs/guides/typescript-and-node.md)<br>[TypeScript と Node](docs/guides/ja/typescript-and-node.md) | The types, and the rules on a server.<br>型定義と、サーバーでのルールの使い方です。 |
| [Theming, support and development](docs/guides/support-and-development.md)<br>[テーマ、対応状況、開発](docs/guides/ja/support-and-development.md) | Theming, accessibility, the browsers and runtimes supported, languages, plans and development.<br>テーマの設定、アクセシビリティ、対応ブラウザーと実行環境、対応言語、今後の予定、開発の方法です。 |

## API / API の概要

Everything is typed, and your editor shows each function's documentation. The
[API reference](https://johnmorrisdotca.github.io/toranpu/api.html) lists
every export of every entry point with its signature and its doc comment; it
keeps the older page anchors working. The [documentation](https://johnmorrisdotca.github.io/toranpu/docs/) has bilingual guides, local search and tested examples, and `pnpm docs:site` builds it from the source. The main entry points are summarised below.

すべてに型があり、各関数の説明はエディターで確認できます。[API リファレンス](https://johnmorrisdotca.github.io/toranpu/api.html)では、各エントリーポイントのすべてのエクスポートを、シグネチャとドキュメントコメント付きで載せています。以前からのアンカー（ページ内のリンク先）もそのまま使えます。[ドキュメント](https://johnmorrisdotca.github.io/toranpu/docs/)は `pnpm docs:site` でソースから生成しており、2言語のガイド、ローカル検索、検証済みの公開例を含みます。以下はその全体像です。

### Every export / すべてのエクスポート

The tables of every export of every entry point are in [docs/API.md](docs/API.md), and each one, with its signature and doc comment, is in the [API reference](https://johnmorrisdotca.github.io/toranpu/api.html).

各エントリーポイントの全エクスポートをまとめた表は [docs/API.md](docs/API.md) にあります。各エクスポートのシグネチャとドキュメントコメントは [API リファレンス](https://johnmorrisdotca.github.io/toranpu/api.html)に載っています。

## Theming / テーマの設定

The custom properties and how to change the look are in [Theming, support and development](docs/guides/support-and-development.md).

CSS のカスタムプロパティと見た目の変え方は、[テーマ、対応状況、開発](docs/guides/ja/support-and-development.md)で説明しています。

## Limits / 制限

Players, game lengths, seeds, the deck, a save's format, the names and ids you register, and the addresses a back's picture may use all have limits. [docs/limits.md](docs/limits.md) lists all ten, with the constant or function that defines each.

プレイヤー数、ゲームの長さ、シード、デッキ、保存形式、登録する名前と ID、裏面の画像に使えるアドレスには、それぞれ制限があり、定数で定めています。[docs/limits.md](docs/limits.md) に10項目すべてを載せています。

Long games make long saves. A game of Hearts to 100 is about 600 moves and
9,000 characters of code.

長いゲームは保存データも長くなります。ハーツで終了点を100点にした場合、約600手でコードは約9,000文字です。

## Accessibility / アクセシビリティ

Screen reader, keyboard and motion support is in [Theming, support and development](docs/guides/support-and-development.md).

スクリーンリーダー、キーボード、動きへの対応は、[テーマ、対応状況、開発](docs/guides/ja/support-and-development.md)で説明しています。

## Browser and runtime support / 対応ブラウザーと実行環境

The browsers and runtimes supported are listed in [Theming, support and development](docs/guides/support-and-development.md).

対応しているブラウザーと実行環境は、[テーマ、対応状況、開発](docs/guides/ja/support-and-development.md)に載せています。

## Languages / 対応言語

The languages included, and where their strings are listed, are in [Theming, support and development](docs/guides/support-and-development.md).

対応している言語と、表示文の一覧の場所は、[テーマ、対応状況、開発](docs/guides/ja/support-and-development.md)で説明しています。

## Roadmap / 今後の予定

Planned features, and features deliberately left out, are in [Theming, support and development](docs/guides/support-and-development.md).

今後の予定と、あえて入れていないものは、[テーマ、対応状況、開発](docs/guides/ja/support-and-development.md)に載せています。

## Architecture / 構成

Each game is a folder of its own under `src/games/`: its rules as pure
functions, its types, its computer player, and the code that saves a game as
text. The twelve card games and three solitaires share the deck, the saving and
the translated strings. The drawing code is separate, under `ui/`, so the rules run without a DOM. Also,
every game and every browser part is an entry point of its own, so a page
loads only what it uses. The full file tree, including tests, scripts,
sounds and demo, is in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

各ゲームには `src/games/` の下に専用のフォルダーがあり、純粋関数で書いたルール、型、コンピュータープレイヤー、テーブルの状態をテキストで保存するコードが入っています。12種類のカードゲームと3種類のソリティアは、デッキ、保存、表示文を共有します。描画は `ui/` に分けてあるので、ルールは DOM なしで動きます。ゲームごと、ブラウザー向けの部分ごとにエントリーポイントがあり、ページは使うものだけを読み込みます。テスト、スクリプト、音、デモの場所も含めたファイル構成は [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) にあります。

<a name="the-name"></a>

## The name / 名前について

*Toranpu* (トランプ) is the everyday Japanese word for a deck of playing cards,
and for card games played with one. It comes from the English word "trump".
It has four beats: to-ra-n-pu.

「トランプ」は、プレイングカードの一組や、そのカードで遊ぶゲームを指すふだんの日本語です。英語の「trump」に由来し、ト・ラ・ン・プの4拍で発音します。

## Where it comes from, and where it is used / 作ったきっかけと利用先

Toranpu was built for [Itsutsu](https://itsutsu.com), a site for board games,
puzzles, card games and dice games played at your own pace. *Itsutsu* (五つ) is
Japanese for "five", after five in a row, the game the site began with. The
card tables there use this package as published.

Toranpu は、ボードゲーム、パズル、カードゲーム、サイコロのゲームを自分のペースで遊べるサイト [Itsutsu](https://itsutsu.com) のために作りました。Itsutsu（五つ）は日本語で数の5を表し、サイトで最初に扱った五目並べにちなんでいます。サイトの対戦テーブルは、ここで公開しているパッケージをそのまま使ってカードゲームを進めています。

### Used by / 利用例

- [Itsutsu](https://itsutsu.com), for its card games.
  <br>[Itsutsu](https://itsutsu.com) のカードゲームで使われています。

No other projects are listed yet. If you use Toranpu, open an
[*Add my project*](https://github.com/johnmorrisdotca/toranpu/issues/new?template=add-my-project.md)
issue to be added.

今のところ、利用例は以上です。Toranpu を使っているプロジェクトがあれば、[*Add my project* の issue](https://github.com/johnmorrisdotca/toranpu/issues/new?template=add-my-project.md) を作ってください。一覧に加えます。

### The family / 関連パッケージ

<!-- family:start (made by kazoku-family-readme from @johnmorrisdotca/kazoku-ui/family-template; change that, not this) -->
Toranpu is one of a family of small packages, all made for the same site. [See them all](https://johnmorrisdotca.github.io/).
Each is at [github.com/johnmorrisdotca](https://github.com/johnmorrisdotca) or [github.com/spxis](https://github.com/spxis). Each is MIT unless it says otherwise.

Toranpu は、同じサイトのために作られた小さなパッケージのファミリーの一つです。すべてのパッケージは[一覧ページ](https://johnmorrisdotca.github.io/)で見られます。どのパッケージも上の2つのアカウントのどちらかにあります。特に書かれていなければ、ライセンスは MIT です。

**Games / ゲーム**

- [Domino](https://github.com/johnmorrisdotca/domino) (ドミノ), [demo](https://johnmorrisdotca.github.io/domino/): dominoes and Mexican Train.
  ドミノとメキシカントレイン。
- [Gunjin](https://github.com/johnmorrisdotca/gunjin) (軍人), [demo](https://johnmorrisdotca.github.io/gunjin/): hidden-rank strategy games.
  駒の階級を隠して遊ぶ戦略ゲーム。
- [Hitotsu](https://github.com/johnmorrisdotca/hitotsu) (一つ), [demo](https://johnmorrisdotca.github.io/hitotsu/): a coloured-card shedding game.
  色つきのカードを出し切るゲーム。
- [Houseki](https://github.com/johnmorrisdotca/houseki) (宝石), [demo](https://johnmorrisdotca.github.io/houseki/): gem matching puzzles.
  宝石をそろえるパズル。
- [Jarajara](https://github.com/johnmorrisdotca/jarajara) (ジャラジャラ), [demo](https://johnmorrisdotca.github.io/jarajara/): mahjong tiles as SVG.
  SVG の麻雀牌。
- [Jirai](https://github.com/johnmorrisdotca/jirai) (地雷), [demo](https://johnmorrisdotca.github.io/jirai/): minesweeper with no guessing.
  当てずっぽうに頼らず解けるマインスイーパー。
- [Karakuri](https://github.com/johnmorrisdotca/karakuri) (からくり), [demo](https://johnmorrisdotca.github.io/karakuri/): eight hyper-casual puzzles.
  手軽に遊べる8種類のパズル。
- [Kazu](https://github.com/johnmorrisdotca/kazu) (数), [demo](https://johnmorrisdotca.github.io/kazu/): Sudoku and other number puzzles.
  ナンプレなどの数字パズル。
- [Korokoro](https://github.com/johnmorrisdotca/korokoro) (コロコロ), [demo](https://johnmorrisdotca.github.io/korokoro/): dice and their odds.
  ダイスと出目の確率。
- [Kumimoji](https://github.com/johnmorrisdotca/kumimoji) (組み文字), [demo](https://johnmorrisdotca.github.io/kumimoji/): a fast crossword tile game.
  文字タイルをクロスワードのように並べて速さを競うゲーム。
- [Kyuubu](https://github.com/johnmorrisdotca/kyuubu) (キューブ), [demo](https://johnmorrisdotca.github.io/kyuubu/): a cube puzzle, 2×2 to 7×7.
  回して遊ぶキューブパズル（2×2〜7×7）。
- [Meikyuu](https://github.com/johnmorrisdotca/meikyuu) (迷宮), [demo](https://johnmorrisdotca.github.io/meikyuu/): mazes on grids of many shapes.
  さまざまな形のマスで作る迷路。
- [Narabe](https://github.com/johnmorrisdotca/narabe) (並べ), [demo](https://johnmorrisdotca.github.io/narabe/): abstract board games on one engine.
  一つのエンジンで動くアブストラクトゲーム。
- [Sugoroku](https://github.com/johnmorrisdotca/sugoroku) (双六), [demo](https://johnmorrisdotca.github.io/sugoroku/): backgammon and its variants.
  バックギャモンとその派生ルール。
- [Suido](https://github.com/johnmorrisdotca/suido) (水道), [demo](https://johnmorrisdotca.github.io/suido/): a pipe puzzle.
  パイプをつなぐパズル。
- [Tenka](https://github.com/johnmorrisdotca/tenka) (天下), [demo](https://johnmorrisdotca.github.io/tenka/): a conquest game on a real map.
  実際の地図で遊ぶ征服ゲーム。
- [Tobiishi](https://github.com/johnmorrisdotca/tobiishi) (飛び石), [demo](https://johnmorrisdotca.github.io/tobiishi/): peg solitaire.
  ペグ・ソリティア。
- [Toranpu](https://github.com/johnmorrisdotca/toranpu) (トランプ), [demo](https://johnmorrisdotca.github.io/toranpu/): playing cards and solitaire.
  トランプとソリティア。
- [Tsunagi](https://github.com/johnmorrisdotca/tsunagi) (繋ぎ), [demo](https://johnmorrisdotca.github.io/tsunagi/): a connect-the-pairs puzzle.
  線をつなぐ論理パズル。

**Drawings / 図とイラスト**

- [Chizu](https://github.com/johnmorrisdotca/chizu) (地図), [demo](https://johnmorrisdotca.github.io/chizu/): maps of the world and its regions.
  世界と各地域の地図。
- [Dougu Sports](https://github.com/johnmorrisdotca/dougu-sports) (道具), [demo](https://johnmorrisdotca.github.io/dougu-sports/): sports emblems and gear as SVG.
  SVG のスポーツのエンブレムと用具。
- [Fuda Cards](https://github.com/johnmorrisdotca/fuda-cards) (札), [demo](https://johnmorrisdotca.github.io/fuda-cards/): frames for collectible cards.
  コレクション用のカード枠。
- [Hako Devices](https://github.com/johnmorrisdotca/hako-devices) (箱), [demo](https://johnmorrisdotca.github.io/hako-devices/): computer, phone and console drawings.
  コンピューター、携帯電話、ゲーム機の図。
- [Hata](https://github.com/johnmorrisdotca/hata) (旗), [demo](https://johnmorrisdotca.github.io/hata/): flags as SVG.
  SVG の旗。
- [Kamon Crests](https://github.com/johnmorrisdotca/kamon-crests) (家紋), [demo](https://johnmorrisdotca.github.io/kamon-crests/): Japanese family crests as SVG.
  日本の家紋を SVG で。
- [Koyomi Calendars](https://github.com/johnmorrisdotca/koyomi-calendars) (暦), [demo](https://johnmorrisdotca.github.io/koyomi-calendars/): calendar icons and calendars as SVG.
  SVG のカレンダーアイコンと月間カレンダー。
- [Kyogijo Stadiums](https://github.com/johnmorrisdotca/kyogijo-stadiums) (競技場), [demo](https://johnmorrisdotca.github.io/kyogijo-stadiums/): sports venues drawn to scale.
  縮尺どおりに描いた競技場。
- [Senshu Jerseys](https://github.com/johnmorrisdotca/senshu-jerseys) (選手), [demo](https://johnmorrisdotca.github.io/senshu-jerseys/): sports jerseys and kits as SVG.
  SVG のスポーツ用ジャージとユニフォーム。
- [Taisen Brackets](https://github.com/johnmorrisdotca/taisen-brackets) (対戦), [demo](https://johnmorrisdotca.github.io/taisen-brackets/): tournament brackets as SVG.
  SVG のトーナメント表。

**Look-ups / 辞典・データ**

- [Bushu](https://github.com/johnmorrisdotca/bushu) (部首), [demo](https://johnmorrisdotca.github.io/bushu/): find a kanji by its parts.
  漢字を部品から探す。
- [Darekana](https://github.com/johnmorrisdotca/darekana) (誰かな), [demo](https://johnmorrisdotca.github.io/darekana/): Japanese family names looked up.
  日本の名字を調べる。
- [Jisho](https://github.com/johnmorrisdotca/jisho) (辞書), [demo](https://johnmorrisdotca.github.io/jisho/): Japanese words and kanji.
  日本語の単語と漢字。
- [Kinshu](https://github.com/johnmorrisdotca/kinshu) (金種), [demo](https://johnmorrisdotca.github.io/kinshu/): currencies, cash and exchange rates.
  通貨、現金、為替レート。
- [Kotoba](https://github.com/johnmorrisdotca/kotoba) (言葉), [demo](https://johnmorrisdotca.github.io/kotoba/): word lists and word-game rules.
  単語リストとことば遊びのルール。
- [Kuni](https://github.com/johnmorrisdotca/kuni) (国), [demo](https://johnmorrisdotca.github.io/kuni/): countries and their regions.
  世界の国と行政区画。
- [Meigen Sports](https://github.com/johnmorrisdotca/meigen-sports) (名言), [demo](https://johnmorrisdotca.github.io/meigen-sports/): sports quotations and history.
  スポーツの名言と歴史。
- [Nanori](https://github.com/johnmorrisdotca/nanori) (名乗り), [demo](https://johnmorrisdotca.github.io/nanori/): Japanese names for test data.
  テストデータ用の日本人の名前。

**Text tools / テキストツール**

- [Address Plus](https://github.com/johnmorrisdotca/address-plus) (アドレスプラス), [demo](https://johnmorrisdotca.github.io/address-plus/): address parsing and formatting.
  住所の解析と整形。
- [Dokokana](https://github.com/johnmorrisdotca/dokokana) (どこかな), [demo](https://johnmorrisdotca.github.io/dokokana/): Japanese name search.
  日本人の名前の検索。
- [Hikidashi](https://github.com/johnmorrisdotca/hikidashi) (引き出し), [demo](https://johnmorrisdotca.github.io/hikidashi/): tools for Japanese text.
  日本語の文章に使える小さなツール。
- [Kirimoji](https://github.com/johnmorrisdotca/kirimoji) (切り文字), [demo](https://johnmorrisdotca.github.io/kirimoji/): a Japanese word splitter, with readings.
  日本語の文章の分かち書きと読み。
- [Korasiku](https://github.com/johnmorrisdotca/korasiku) (コラシック), [demo](https://johnmorrisdotca.github.io/korasiku/): many terms found in a text at once.
  文章の中の多くの語をまとめて検索。
- [Ludishtein](https://github.com/johnmorrisdotca/ludishtein) (ルーディシュタイン), [demo](https://johnmorrisdotca.github.io/ludishtein/): the closest word in a list.
  いちばん近い単語の検索。

**Developer tools / 開発ツール**

- [REST in Pieces](https://github.com/spxis/rest-in-pieces) (レスト・イン・ピーシーズ), [demo](https://spxis.github.io/rest-in-pieces/): seeded test data and REST APIs.
  シード値で再現できるテストデータと REST API。
- [SumiLabu Client](https://github.com/johnmorrisdotca/sumilabu-client) (スミラブ・クライアント), [demo](https://johnmorrisdotca.github.io/sumilabu-client/): a ticket and telemetry client.
  チケットとテレメトリーのクライアント。
- [Tane](https://github.com/johnmorrisdotca/tane) (種), [demo](https://johnmorrisdotca.github.io/tane/): seeded random numbers.
  シード値で再現できる乱数。

**Fonts / フォント**

- [Asanova](https://github.com/johnmorrisdotca/asanova) (アサノヴァ), [demo](https://johnmorrisdotca.github.io/asanova/): a single-case Latin and kana display font.
  欧文大文字とかなの見出し用書体。
- [Dotastra](https://github.com/johnmorrisdotca/dotastra) (ドタストラ), [demo](https://johnmorrisdotca.github.io/dotastra/): an alphabet of bars and dots.
  棒と点だけのアルファベットのフォント。
- [Kamon Font](https://github.com/johnmorrisdotca/kamon-font) (家紋フォント), [demo](https://johnmorrisdotca.github.io/kamon-font/): Japanese family crests as a font. Not on npm yet.
  日本の家紋を収録したフォント。npm ではまだ公開していません。
- [Microma JP](https://github.com/johnmorrisdotca/michroma-jp) (ミクロマ), [demo](https://johnmorrisdotca.github.io/michroma-jp/): a wide Latin and kana display font.
  横長の欧文・かなの見出し用書体。
- [Moji Editor](https://github.com/johnmorrisdotca/moji-editor) (文字エディター), [demo](https://johnmorrisdotca.github.io/moji-editor/): an open-source glyph editor.
  フォントの字形を描くオープンソースのエディター。

**Space Program X**

- [Chikyu Earth](https://github.com/johnmorrisdotca/chikyu-earth) (地球), [demo](https://johnmorrisdotca.github.io/chikyu-earth/): a line-drawn globe.
  線画の地球儀。
- [Hoshi Stars](https://github.com/johnmorrisdotca/hoshi-stars) (星), [demo](https://johnmorrisdotca.github.io/hoshi-stars/): stars, constellations and sky maps.
  恒星、星座、星図。
- [Uchusen Rockets](https://github.com/johnmorrisdotca/uchusen-rockets) (宇宙船), [demo](https://johnmorrisdotca.github.io/uchusen-rockets/): rocket drawings and 3D views.
  ロケットの図と3D表示。
- [Wakusei Planets](https://github.com/johnmorrisdotca/wakusei-planets) (惑星), [demo](https://johnmorrisdotca.github.io/wakusei-planets/): the Sun, planets and moons.
  太陽、惑星、衛星。


**This package is Toranpu.** All the demos share one header and footer and link to each other.

**このパッケージは Toranpu です。** デモはすべて同じヘッダーとフッターを使っていて、どのデモからもほかのデモに移れます。
<!-- family:end -->

## Development / 開発

How to build and check the package is in [Theming, support and development](docs/guides/support-and-development.md).

パッケージのビルドと確認の方法は、[テーマ、対応状況、開発](docs/guides/ja/support-and-development.md)で説明しています。

## Contributing / コントリビュート

See [CONTRIBUTING.md](./CONTRIBUTING.md). In short: run `pnpm check` before you push (see [Development](#development--開発)).

[CONTRIBUTING.md](./CONTRIBUTING.md) をご覧ください。要点は、プッシュする前に `pnpm check` を実行することです。[開発](#development--開発)もご覧ください。

Please follow the [code of conduct](./CODE_OF_CONDUCT.md).

[行動規範](./CODE_OF_CONDUCT.md)に従ってください。

## Changes / 変更履歴

See [CHANGELOG.md](./CHANGELOG.md).

[CHANGELOG.md](./CHANGELOG.md) をご覧ください。

## Licence / ライセンス

[MIT](./LICENSE) © John Morris. The plain and four-colour faces and the card backs were drawn for Toranpu. The other included artwork and sounds are CC0 or public domain: the English pattern deck is by Dmitry Fomin; in the realistic deck, the number cards and three of the aces are by Byron Knoll and the other cards are Fomin's; and the card sounds are from Kenney's Casino Audio. [docs/credits.md](docs/credits.md) gives the source of each and the date its licence was checked.

ライセンスは [MIT](./LICENSE) です（© John Morris）。シンプルと4色の表面、カードの裏面は、Toranpu のために描いたものです。そのほかの同梱するカードの絵と音は CC0 またはパブリックドメインです。イングリッシュパターンのデッキは Dmitry Fomin の作品です。写実的な絵柄のデッキは、数字の札と3枚のエースが Byron Knoll の作品、そのほかの札が Fomin の作品です。カードの音は Kenney の Casino Audio から採っています。[docs/credits.md](docs/credits.md) にそれぞれの出典と確認日を載せています。
