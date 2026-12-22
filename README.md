<p align="center"><a href="https://johnmorrisdotca.github.io/toranpu/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/toranpu/main/docs/images/thumbnail-dark.png"><img src="https://raw.githubusercontent.com/johnmorrisdotca/toranpu/main/docs/images/thumbnail.png" alt="Toranpu: a fanned hand of the package's own playing cards, from a red back to the ace of spades." width="1200"></picture></a></p>

<h1 align="center">Toranpu <sub>トランプ</sub> — Playing cards, card games and solitaire</h1>

<p align="center"><strong>A deck of playing cards and twelve card games, each with a computer player.</strong><br>
Hearts, Spades, Euchre, Cribbage, Oh Hell, Crazy Eights, Go Fish, Big Two, President, Gin Rummy, War and Stack Up: the rules as pure functions, seeded deals, saved games, and a table that runs anywhere, in your own card backs and faces if you like.</p>

<p align="center" lang="ja"><strong>トランプ1組と、コンピュータと遊べる12種類のカードゲームです。</strong><br>
ハーツ、スペード、ユーカー、クリベッジ、オー・ヘル、クレイジーエイト、ゴーフィッシュ、ビッグツー、大富豪、ジン・ラミー、戦争、積み上げ。ルールは純粋関数で、シードからカードを配り、ゲームを保存できます。対戦テーブルはどこでも動き、好みの表面や裏面のカードを使えます。</p>

<p align="center">
  <a href="https://github.com/johnmorrisdotca/toranpu/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/johnmorrisdotca/toranpu/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/toranpu"><img alt="npm" src="https://img.shields.io/npm/v/@johnmorrisdotca/toranpu?color=2f5d4a"></a>
  <a href="./LICENSE"><img alt="MIT licence" src="https://img.shields.io/badge/licence-MIT-2f5d4a"></a>
  <img alt="No dependencies" src="https://img.shields.io/badge/dependencies-0-2f5d4a">
  <img alt="TypeScript" src="https://img.shields.io/badge/types-TypeScript-3178c6">
  <a href="https://johnmorrisdotca.github.io/toranpu/docs/api/main/index.html"><img alt="46.3 kB minified and gzipped" src="https://img.shields.io/badge/min%2Bgzip-46.3%20kB-2f5d4a"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/toranpu#provenance"><img alt="Published with npm provenance" src="https://img.shields.io/badge/npm-provenance-2f5d4a"></a>
</p>

<p align="center"><a href="https://johnmorrisdotca.github.io/toranpu/"><strong>Play a hand against the computer →</strong></a> · <a href="https://johnmorrisdotca.github.io/toranpu/docs/">Documentation</a> · <a href="https://johnmorrisdotca.github.io/toranpu/docs/guides/getting-started.html">Getting started</a> · <a href="https://johnmorrisdotca.github.io/toranpu/api.html">API reference</a></p>

<p align="center" lang="ja"><a href="https://johnmorrisdotca.github.io/toranpu/"><strong>コンピュータと一局遊ぶ →</strong></a> · <a href="https://johnmorrisdotca.github.io/toranpu/docs/">ドキュメント</a> · <a href="https://johnmorrisdotca.github.io/toranpu/docs/guides/getting-started.html">はじめに</a> · <a href="https://johnmorrisdotca.github.io/toranpu/api.html">API リファレンス</a></p>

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

A playing card library and a card game engine for JavaScript and TypeScript:
a standard 52-card deck with a seeded shuffle, and the full rules of twelve
classic card games, each with a computer opponent (a bot) for every seat.

JavaScript と TypeScript 向けのトランプライブラリー兼カードゲームエンジンです。標準の52枚をシードでシャッフルでき、定番のカードゲーム12種類のルールをすべて備えています。どのゲームでも、どの席もコンピュータ（ボット）に任せられます。

- **What is different.** The games are complete, down to the rules a table
  argues about, and every one answers the same few questions, so one table
  plays all twelve. The computers see only what their seat could see. A game is
  its seed and its moves, so it can be saved, shared, replayed and checked.
  <br>**Toranpu の特長。** 遊ぶ人の間で意見が分かれる細かなルールまで揃っています。どのゲームも同じ操作で進められるので、1つのテーブルで12種類すべてを遊べます。コンピュータに見えるのは、その席から分かることだけです。ゲームはシードと打った手で表せるので、保存、共有、再生、検証ができます。
- **What it costs a project.** Nothing: no dependencies, and one import. One
  game on its own is about 8 kB.
  <br>**導入の手間。** 依存パッケージはなく、インポートは1回だけです。1ゲームだけなら約8 kBです。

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

And from a terminal, on Linux, macOS or Windows:

Linux、macOS、Windows では、ターミナルからも使えます。

```sh
npx @johnmorrisdotca/toranpu deal --hands 2 --each 5 --seed 42   # Seat 1: 3♣ 2♥ K♣ 7♠ 10♦ …
```

Or with nothing to install, [play a hand in the demo](https://johnmorrisdotca.github.io/toranpu/).

インストールせずに[デモで一局遊ぶ](https://johnmorrisdotca.github.io/toranpu/)こともできます。

## Who it is for / こんな方に

- **Anybody building a card table.** The rules, the deal, the turn order, the
  scoring and the computer players are done. You draw the cards.
  <br>**対戦テーブルを作りたい方。** ルール、配り方、手番、得点計算、コンピュータの操作は揃っています。カードの描画は自分で行います。
- **Games sites and apps.** Twelve games behind one interface, playable by
  people, computers or any mix, with saves that cannot be tampered with.
  <br>**ゲームサイトやアプリ。** 1つのインターフェースで12種類のゲームを使えます。人同士でも、コンピュータ同士でも、混ざっても遊べます。保存データは改ざんできません。
- **Bots and research.** Pure functions over plain data: play a million games
  in a loop, or replay any game from its seed.
  <br>**ボットや研究に。** 単純なデータを扱う純粋関数です。ループで100万局回したり、シードから任意のゲームを再生したりできます。
- **A game of your own.** The deck by itself: fifty-two cards, a seeded
  shuffle, dealing, and codes short enough for a link.
  <br>**自作のゲームに。** デッキだけでも使えます。52枚のカード、シードでのシャッフル、カードを配る処理、リンクに入る短いコードがあります。
- **Teaching.** Each game's rules are a few hundred lines you can read, with
  its tests beside them.
  <br>**教材に。** 各ゲームのルールは数百行のコードで読めます。そばにテストもあります。

The games are traditional and in the public domain. Toranpu is not affiliated
with or endorsed by any publisher of an edition of them.

いずれも昔から遊ばれているパブリックドメインのゲームです。Toranpu はこれらのゲームを出版するどの出版社とも関係がなく、推薦も受けていません。

## Features / 特長

- **Twelve games, complete.** Every rule a table argues about is in: Hearts'
  pass and shooting the moon, Spades' nil and bags, Euchre's bowers and stick
  the dealer, Cribbage's pegging and the show, Oh Hell's hook on the dealer's
  bid, Gin Rummy's layoffs and undercuts, President's card swaps, Big Two's
  five-card hands, and War down to the wars inside wars. [The twelve
  games](./docs/games.md) says which rules are played, with a source for each.
  <br>**12種類のルールをすべて収録。** 卓で意見が分かれるルールも入っています。ハーツのカード渡しとシュート・ザ・ムーン、スペードのニルとバッグ、ユーカーのバウアーとスティック・ザ・ディーラー、クリベッジのペギングとショー、オー・ヘルのディーラーのビッド制限、ジン・ラミーのレイオフとアンダーカット、大富豪のカード交換、ビッグツーの5枚の役、戦争で再び起こる戦争まで扱います。[12種類のゲーム](./docs/games.md)に、採用したルールとそれぞれの出典があります。
- **A computer for every seat.** Each game has its own player, which sees
  only what its seat could see: its hand, the table and everything said
  aloud. It never peeks, and the tests hold it to that.
  <br>**どの席にもコンピュータ。** ゲームごとに専用のコンピュータがいて、その席で分かることだけを使います。見えるのは自分の手札、場、全員に伝わった情報です。それ以外をのぞき見しないことはテストで確かめています。
- **One interface for all of them.** Every game answers the same questions
  (`moves`, `play`, `toPlay`, `computer`, `over`, `winners`), so one table,
  one bot runner or one test harness plays any of them.
  <br>**全ゲーム共通のインターフェース。** どのゲームも同じ問いに答えます（`moves`、`play`、`toPlay`、`computer`、`over`、`winners`）。対戦テーブルもボットの実行もテストの仕組みも、1つで全ゲームに対応できます。
- **Seeded deals.** A game is its seed and its moves. The same seed deals the
  same cards on every device, for ever.
  <br>**シードからカードを配る。** ゲームはシードと打った手で表せます。同じシードなら、いつでもどの端末でも同じカードが配られます。
- **Saved games.** As a one-line code, as JSON with a format number, as a
  record in words and as CSV. What is read back is played through the rules
  again, so a tampered save is refused rather than trusted.
  <br>**ゲームの保存。** 1行のコード、形式番号付きの JSON、言葉で書いた記録、CSV が使えます。読み戻すときはルールに沿って手順を再生し、改ざんされた保存データを拒みます。
- **Every move in words**, in English, Japanese and French: "Play Q♠",
  "愛子にクイーンを聞く", "Jouer Q♠".
  <br>**すべての手を言葉で表示。** 英語、日本語、フランス語で表示できます。3言語での表示例は上のとおりです。
- **The deck on its own.** Fifty-two card objects, a seeded shuffle, dealing,
  one-character codes (a whole deck is a 52-letter string) and card names.
  <br>**デッキだけでも使えます。** 52枚のカードオブジェクト、シードでのシャッフル、カードを配る処理、1文字のコード、カードの名前が揃っています。デッキ全体は52文字の文字列で表せます。
- **A command line.** `toranpu deal`, `toranpu play hearts`, `toranpu check`.
  <br>**コマンドライン。** `toranpu deal`、`toranpu play hearts`、`toranpu check` が使えます。
- **Card sounds**, recorded from real cards: shuffle, deal, turn over, play,
  gather and fan, off until a table asks.
  <br>**カードの音。** 実物のカードで録音した、混ぜる、配る、めくる、出す、集める、扇状に広げる音です。テーブルが再生を求めるまで鳴りません。
- **A hand on any page**: `<toranpu-hand>`, turned face down all at once or
  one by one, or scrunched into a bundle that shows nothing, or held closed
  to open into a fan on a tap. See [Hand controls](#hand-controls--手札の操作) and
  [A closed hand](#a-closed-hand-that-opens-with-a-tap--タップで開く手札).
  <br>**好きなページに手札を置く。** `<toranpu-hand>` で、手札を一度に、または1枚ずつ伏せられます。中が見えないように束ねたり、閉じた状態からタップで扇状に広げたりもできます。[手札の操作](#hand-controls--手札の操作)と[タップで開く手札](#a-closed-hand-that-opens-with-a-tap--タップで開く手札)をご覧ください。
- **Embedding**: any hand on any page, as an iframe or one tag, at three
  sizes.
  <br>**埋め込み。** どんな手札でも、好きなページに iframe またはタグ1つで置けます。大きさは3種類です。
- **Messy piles**: `<toranpu-pile>`, a stock or a discard pile from neatly
  squared to very messy, the same every time for the same seed.
  <br>**乱れた山。** `<toranpu-pile>` は山札や捨て札を、きれいに重ねた状態から大きく乱れた状態まで表示します。同じシードなら毎回同じ並びです。
- **One card on any page**: `<toranpu-card>`, turned over by a tap, or any
  card as a picture.
  <br>**好きなページにカードを1枚置く。** `<toranpu-card>` ならタップで裏返せます。どのカードも画像として表示できます。
- **Card designs**: plain, four colour and the traditional English pattern
  with drawn kings, queens and jacks, jokers included.
  <br>**カードの絵柄。** 通常、4色、キング、クイーン、ジャックの絵が入った伝統的なイングリッシュパターンがあり、ジョーカーも含みます。
- **Card backs**, drawn as SVG: a classic red, a classic blue and ink with
  dots, recoloured or marked with a site's name.
  <br>**カードの裏面。** 定番の赤、定番の青、ドット入りのインク色を SVG で描きます。色を変えたりサイト名を入れたりできます。
- **Your own branding.** Card backs from your own colours, art, picture or
  logo; faces for the standard cards in your own art; and wholly new cards,
  such as a territory card with a place and a soldier, a horse or a cannon,
  by a design you register, a slot or a function. See
  [Your own branding](#your-own-branding--独自のブランド).
  <br>**独自のブランド。** 好みの色、絵、画像、ロゴで裏面を作れます。標準のカードに自分の絵で表面をつけたり、地名と兵士、馬、大砲のいずれかを描いた領地カードのような、まったく新しいカードを作ったりもできます。登録したデザイン、スロット、関数が使えます。[独自のブランド](#your-own-branding--独自のブランド)をご覧ください。
- **An optional React hook**, `useCardGame`.
  <br>**必要に応じて使える React フック。** `useCardGame` があります。

### What's in it / 収録内容

Each picture is a part of [the demo](https://johnmorrisdotca.github.io/toranpu/), taken with `pnpm screenshots:readme`, in light and dark. The deal is a seed (`?seed=2026`) and the computers answer at once, so the same pictures come again.

各画像は[デモ](https://johnmorrisdotca.github.io/toranpu/)の一部を、`pnpm screenshots:readme` でライトとダークの両方で撮ったものです。配り方はシード（`?seed=2026`）で決まり、コンピュータはすぐに応答するので、同じ画像を撮り直せます。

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
<br><em lang="ja"><strong>カードの絵柄</strong>は通常、4色、イングリッシュパターン、写実的な絵柄です。</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/toranpu/main/docs/images/backs-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/toranpu/main/docs/images/backs-desk-light.webp" alt="The card backs panel: a classic red, a classic blue and an ink back with dots to choose, a colour and a mark of your own, and the chosen back drawn large." width="400">
</picture>
<br><em><strong>Card backs</strong>: three of them, recoloured or marked.</em>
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
<br><em><strong>A hand</strong>: <code>&lt;toranpu-hand&gt;</code> and what a person does with one.</em>
<br><em lang="ja"><strong>手札</strong>を <code>&lt;toranpu-hand&gt;</code> で表示し、実物のように操作できます。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/toranpu/main/docs/images/messy-piles-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/toranpu/main/docs/images/messy-piles-desk-light.webp" alt="The piles panel: a stock face down and a discard pile with its top card, the cards under each showing as a stack from squared to very messy." width="400">
</picture>
<br><em><strong>Messy piles</strong>: stock and discard, neat to very messy.</em>
<br><em lang="ja"><strong>乱れた山</strong>では、山札と捨て札をきれいに重ねたり、大きく乱したりできます。</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/toranpu/main/docs/images/whole-table-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/toranpu/main/docs/images/whole-table-desk-light.webp" alt="The whole table panel: a game of Crazy Eights for three in one tag, its seats, the pile, the stock and the hand of whoever is to play." width="400">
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
<br><em lang="ja"><strong>カードの音</strong>は、実物のカードで録音しています。</em>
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

A page with no bundler loads a table, a hand or a card as a tag from a CDN, naming the major version so that a release that changes what you use is one you choose:

バンドラーを使わないページでは、テーブル、手札、カードをタグとして CDN から読み込めます。メジャーバージョンを指定しておけば、使っている機能に変更が入るリリースへ切り替える時期を自分で選べます。

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/toranpu@2/dist/table-define.js"></script>
```

Toranpu is three things, each usable without the others: **the games**, as
plain functions over plain data; **the deck**, for a game of your own; and
**a React hook** that holds a game in state. The table is yours to draw; the
[backs](#card-backs--カードの裏面) and the [sounds](#card-sounds--カードの音) are there if you want
them. The example below is the same small table each time, a game of Go
Fish against two computers with a button for every move you may make.

Toranpu は、単純なデータを扱うシンプルな関数で動く**ゲーム**、自作のゲームに使える**デッキ**、ゲームを状態として保持する **React フック**の3つから成り、それぞれを単独で使えます。テーブルの描画は自分で行い、必要に応じて[カードの裏面](#card-backs--カードの裏面)と[カードの音](#card-sounds--カードの音)を使えます。以下の例はどれも同じ小さなテーブルです。2席のコンピュータを相手にゴーフィッシュを遊び、選べる手ごとにボタンがあります。

### 1. The API alone / 1. API だけで使う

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

### 2. Plain HTML / 2. HTML だけで使う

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

バンドラーは不要です。`dist` の各ファイルは ES モジュールで、パッケージの外からインポートするものはありません。

### 3. React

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

`useCardGame(kind, options, computerDelay)` holds the game, offers the moves
of the person to play, and lets the computers take their turns by themselves,
one move every `computerDelay` milliseconds (700 unless said, so that a person
can follow them; 0 here). In Next.js, use it from a client component
(`"use client"`).

`useCardGame(kind, options, computerDelay)` はゲームを保持し、手番の人が選べる手を示します。コンピュータは `computerDelay` ミリ秒ごとに自動で1手進めます。既定は人が手を追えるよう700ミリ秒で、この例では0です。Next.js ではクライアントコンポーネント（`"use client"`）から使います。

### 4. Vue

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

### 5. Svelte and Angular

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

Each of the five is built from the packed tarball, opened in Chromium and
WebKit, and played to the end by tapping its buttons, by
`scripts/check-frameworks.mjs`, before a release names it. The game each one
reaches has to be the game the seed and those taps must give.

リリースに載せる前に、`scripts/check-frameworks.mjs` が、配布用の tarball から5つの例をそれぞれビルドし、Chromium と WebKit で開き、ボタンを押して最後まで遊びます。どの例も、シードとボタンを押した順から決まるゲームと一致する必要があります。

### What a developer gets / 開発に使えるもの

- **Typed results.** TypeScript types for everything, each game's state and
  moves included, with a doc comment on every export. `rulesFor("hearts")` is
  typed with Hearts' own game and move.
  <br>**戻り値にも型があります。** ゲームごとの状態と手を含め、すべてに TypeScript の型があり、各エクスポートにはドキュメントコメントが付いています。`rulesFor("hearts")` にはハーツ専用のゲームと手の型が使われます。
- **Pure and immutable.** Plain data in, new plain data out. No classes, no
  mutation, no timers, no DOM. It runs in a browser, a worker, Node, Deno,
  Bun or a serverless function.
  <br>**純粋関数で、入力を変更しません。** 単純なデータを受け取り、新しい単純なデータを返します。クラス、データの書き換え、タイマー、DOM は使いません。ブラウザー、ワーカー、Node、Deno、Bun、サーバーレス関数で動きます。
- **No dependencies**, ES modules, an entry point for each game, a `default`
  export condition for tools that resolve from CommonJS, and
  `sideEffects: false`, so a bundler drops what you do not import.
  <br>**依存パッケージなし。** ES モジュールで、ゲームごとにエントリーポイントがあります。CommonJS から読み込み先を探すツール向けに `default` のエクスポート条件があり、`sideEffects: false` によってバンドラーはインポートしない部分を省けます。
- **Sizes.** The deck alone is about 3 kB minified (1.4 kB gzipped). One game
  from its own entry point is 7 to 12 kB (Hearts is 9 kB, 3.5 kB gzipped).
  All twelve, with the words in three languages and the command line, are about
  95 kB (30 kB gzipped). What is drawn is apart from the games: the backs
  alone are about 2 kB gzipped, the three elements with the plain faces and
  the backs about 68 kB (21 kB gzipped), and the English pattern (166 kB
  gzipped) and the sounds (50 kB) are fetched only by a page that uses them.
  <br>**サイズ。** デッキだけなら最小化後で約3 kB（gzip 圧縮後は1.4 kB）です。個別のエントリーポイントから1ゲームを読み込むと7〜12 kB（ハーツは9 kB、gzip 圧縮後は3.5 kB）です。12種類すべてと3言語の表示文、コマンドラインを合わせると約95 kB（gzip 圧縮後は30 kB）です。描画はゲームと分かれており、裏面だけなら gzip 圧縮後で約2 kB、通常の表面と裏面を備えた3つの要素は約68 kB（gzip 圧縮後は21 kB）です。イングリッシュパターン（gzip 圧縮後は166 kB）と音（50 kB）は、使うページだけが取得します。
- **Where it runs.** Every current browser, Node 22 and later, Deno and Bun.
  <br>**動作環境。** 現行のすべてのブラウザー、Node 22 以降、Deno、Bun で動きます。

The cookbook, with the output of each example, is under [Examples](#examples--使用例).

各例の出力を載せたレシピ集は[使用例](#examples--使用例)にあります。

## Examples / 使用例

Every TypeScript and JavaScript block that can run is type-checked against the built package and run by `pnpm test:readme`, so the output after `// →` is what the code prints. The rules need no page, no network and no clock: a game is a seed and its moves.

実行できる TypeScript と JavaScript のコードブロックはすべて、ビルド済みのパッケージに対して型を検査し、`pnpm test:readme` で実行します。`// →` の後に書いてあるのは、コードの実際の出力です。ルールを動かすのにページ、ネットワーク、時計は不要です。ゲームはシードと打った手で表せます。

### A page with nothing else / 最小限のページ

Save this as a file and open it: one script and one tag, and a game of Hearts at a table, against the computer. The seed deals the same cards to everybody who opens the page:

ファイルに保存して開いてください。スクリプト1つとタグ1つで、テーブルを囲んでコンピュータ相手にハーツを遊べます。ページを開いた人には、シードから同じカードが配られます。

```html
<!doctype html>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Hearts</title>
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/toranpu@2/dist/table-define.js"></script>
<toranpu-table game="hearts" players="4" seed="2026"></toranpu-table>
```

### Deal from a seed / シードからカードを配る

The same seed deals the same cards on every device, for ever. A deck is fifty-two card objects, and a whole deck is written as a 52-letter string:

同じシードなら、いつでもどの端末でも同じカードが配られます。デッキは52枚のカードオブジェクトで、全体を52文字の文字列で表せます。

```ts
import { cardName, cardShortName, dealRound, shuffledDeck, writeCards } from "@johnmorrisdotca/toranpu/deck";

const { hands, rest } = dealRound(shuffledDeck(7), 4, 5);   // four hands of five, one card at a time round the table
console.log(hands[0].map(cardShortName).join(" "));         // → J♥ 7♣ 2♣ A♣ 3♥
console.log(cardName({ suit: "hearts", rank: 12 }));        // → queen of hearts
console.log(rest.length, writeCards(shuffledDeck(7)).length);   // → 32 52
```

### Let the computers play a whole game / コンピュータ同士で最後まで遊ぶ

Every game has its own computer player, which sees only what its seat could see. Four of them play a game of Hearts to 100:

ゲームごとに専用のコンピュータがいて、その席で分かることだけを使います。ここでは4席のコンピュータが、終了点を100点とするハーツを遊びます。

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

Every game answers the same questions: `moves` lists what the seat to move may do, `play` returns the next game (or `null` for a move the rules refuse), and the words for each move come from `moveText`, in English, Japanese or French:

どのゲームも同じ問いに答えます。`moves` は手番のプレイヤーが選べる手を一覧にし、`play` は手を打った後のゲームを返します。ルール上できない手なら `null` を返します。`moveText` は各手を英語、日本語、フランス語のいずれかで言葉にします。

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

Every card, game and move has words in English, Japanese and French, from one table:

すべてのカード、ゲーム、手に英語、日本語、フランス語の表示文があり、1つの表にまとまっています。

```ts
import { cardShort, cardText, gameName, moveText } from "@johnmorrisdotca/toranpu";

console.log(gameName("president"), gameName("president", "ja"));              // → President 大富豪
console.log(cardText("QS"), cardText("QS", "ja"), cardShort("TD"));            // → queen of spades スペードのクイーン 10♦
console.log(gameName("goFish", "fr"), cardText("QS", "fr"));                  // → Pige dans le lac dame de pique
console.log(moveText("hearts", { play: "QS" }), moveText("hearts", { play: "QS" }, { form: "did" }));   // → Play Q♠ plays Q♠
```

### Save a game and read it back / ゲームを保存して読み戻す

A game is its table, its seed and its moves, and that is all that is written. A code is one line; what is read back is played through the rules again, so a tampered save is refused:

書き出すのは、テーブルの設定、シード、打った手だけです。コードは1行です。読み戻すときはルールに沿って手順を再生するので、改ざんされた保存データは拒まれます。

```ts
import { fromCode, newGame, toCode } from "@johnmorrisdotca/toranpu";

const game = newGame("hearts", { players: ["Ann", "Ben", "Cho", "Dee"], seed: 2026, computers: [true, true, true, true] })!;
const code = toCode("hearts", game);
console.log(code.slice(0, 40));                                // → {"v":1,"g":"hearts","size":100,"players":
console.log(fromCode(code) !== null, fromCode("not a game")); // → true null
```

### A card as a picture / カードを画像にする

A card is SVG text, never a font: its letters cannot be selected by a drag or a long press, and it is named for a screen reader:

カードはフォントを使わず SVG のテキストとして書き出します。ドラッグや長押しで文字を選択できず、スクリーンリーダー用の名前が付いています。

```ts
import { cardBackSvg } from "@johnmorrisdotca/toranpu/card-backs";
import { cardFaceSvg } from "@johnmorrisdotca/toranpu/card-faces";

const queen = cardFaceSvg("QS")!;
console.log(queen.startsWith("<svg"), queen.includes('aria-label="queen of spades"'));     // → true true
console.log(cardBackSvg("classic-blue", { width: 70 }).includes('width="70"'));          // → true
```

### Solitaire, alone / ソリティアで一人遊び

Klondike, FreeCell and Spider are their own entry points, with the table as plain data, a seed that deals the same cards everywhere and a solver. This is the first deal of seed 2026:

クロンダイク、フリーセル、スパイダーにはそれぞれエントリーポイントがあります。場は単純なデータで表し、同じシードならどこでも同じカードが配られ、ソルバーも使えます。これはシード2026の最初の配りです。

```ts
import { dealKlondike, dealOfSeed, deckOf, movesFrom } from "@johnmorrisdotca/toranpu/klondike";

const table = dealKlondike(deckOf(dealOfSeed(2026))!, { draw: 1, passes: Infinity });
console.log(movesFrom(table).length);                        // → 2
```

### From a terminal / ターミナルで使う

```sh
npx @johnmorrisdotca/toranpu deal --hands 2 --each 5 --seed 42
```

```text
Seat 1: 3♣ 2♥ K♣ 7♠ 10♦
Seat 2: 9♣ K♥ 9♦ J♣ 5♣
Left: J♥ 3♠ A♥ 4♥ 2♣ Q♣ …
```

The listing of what is left is trimmed with `…`. `toranpu games` lists the twelve games, `toranpu play hearts --seed 42` lets the computers play one through, and `toranpu check` checks a saved game; all are under [The command line](#the-command-line--コマンドライン).

残りのカードの一覧は `…` で省略します。`toranpu games` は12種類のゲームを一覧にし、`toranpu play hearts --seed 42` はコンピュータ同士で最後まで対戦させ、`toranpu check` は保存したゲームを確かめます。詳しくは[コマンドライン](#the-command-line--コマンドライン)をご覧ください。

### A hand on any page / 好きなページに手札を置く

`<toranpu-hand>` is a fan of cards in any design, turned face down all at once or one after another, and everything else a person does with a hand (see [Hand controls](#hand-controls--手札の操作)):

`<toranpu-hand>` は、好きな絵柄の手札を扇状に並べます。一度に伏せたり1枚ずつ伏せたりでき、実物の手札と同じように操作できます。[手札の操作](#hand-controls--手札の操作)をご覧ください。

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/toranpu@2/dist/element-define.js"></script>
<toranpu-hand cards="AS KH QD JC 10S" design="english" back="classic-blue"></toranpu-hand>
<toranpu-card card="KS" design="four-colour" flip></toranpu-card>
```

### Your own cards / 独自のカード

A site's own backs, faces and wholly new cards are drawn the same way as the standard ones (see [Your own branding](#your-own-branding--独自のブランド)):

サイト独自の裏面や表面、まったく新しいカードも、標準のカードと同じ方法で描けます。[独自のブランド](#your-own-branding--独自のブランド)をご覧ください。

```ts no-run
import { registerCardDesign } from "@johnmorrisdotca/toranpu/card-faces";

registerCardDesign({
  name: "frontier",
  box: [100, 140],
  art: { KS: '<svg viewBox="0 0 100 140"><rect width="100" height="140" rx="8" fill="#f3e6c8"/></svg>' },   // a face for a standard card, as SVG
});
```

### A look of your own / 好みの見た目にする

Every colour of the demo is a CSS variable, and the table in [docs/theming.md](docs/theming.md) lists the ones the card backs take:

デモの色はすべて CSS 変数で指定します。カードの裏面に使える変数は [docs/theming.md](docs/theming.md) の表に載っています。

```css
toranpu-table { --toranpu-focus: #d4a017; }
```

## The games / ゲーム一覧

[docs/games.md](./docs/games.md) has each game's rules in full, in our own
words, with a source. In short:

[docs/games.md](./docs/games.md) には、各ゲームのルールを私たちの言葉で詳しくまとめ、出典も載せています。以下はその概要です。

| Game / ゲーム | Players / 人数 | `size` (how long a game lasts) / `size`（ゲームの長さ） | The computer / コンピュータ |
| --- | --- | --- | --- |
| **Hearts** | 3–4 | 50 or 100: the score that ends it, lowest wins<br>50点か100点に達すると終了し、点の少ない人が勝ちます | Passes the queen of spades and the cards that catch her, ducks tricks, dumps the queen as soon as it is safe<br>スペードのクイーンと、それを取ってしまいそうなカードを渡します。トリックを取らないようにし、安全になったらすぐクイーンを捨てます |
| **Spades** | 4, partners<br>4人でペアを組みます | 200, 300 or 500 to win<br>200点、300点、500点のいずれかで勝ちます | Bids what its hand is worth, nil only on a hand of nothing, ducks bags once the contract is made, covers its partner's nil<br>手札に見合う数をビッドし、取れそうなトリックがない手札でだけニルを選びます。ビッドを達成したらバッグを避け、パートナーのニルを守ります |
| **Euchre** | 4, partners<br>4人でペアを組みます | 5 or 10 to win<br>5点か10点で勝ちます | Weighs the bowers, trump honours and outside aces before making trump, leads trump when its side made it<br>バウアー、切り札の上位札、切り札以外のエースを見てから切り札を決めます。自分の組が切り札を決めたら、切り札を先に出します |
| **Cribbage** | 2 | 61 or 121 to win<br>61点か121点で勝ちます | Keeps the four worth most over every possible starter, counting its throw for or against its crib; pegs for points and never leads a five<br>最初にめくる札の候補すべてを踏まえ、捨てる2枚が自分のクリブに有利か不利かも考えて、最も得点の高い4枚を残します。ペギングで得点を狙い、最初に5は出しません |
| **Oh Hell** | 3–4 | 7 deals (one card up to seven) or 13 (and back down), highest score wins<br>7ディール（手札1枚から7枚まで）か13ディール（その後1枚まで戻ります）で、点の多い人が勝ちます | Bids the tricks its high and long trumps and outside aces should take, the nearest it may; takes tricks as cheaply as it can until its bid is made, then sheds its dangerous cards<br>強い切り札や切り札の枚数、ほかのスートのエースで取れそうなトリック数を見積もり、許されるうちで最も近い数をビッドします。その数に届くまではできるだけ弱い札でトリックを取り、その後は取ってしまいそうな札を捨てます |
| **Crazy Eights** | 2–7 | 50, 100 or 200 to win<br>50点、100点、200点のいずれかで勝ちます | Saves its eights, stays in its longest suit, sheds its points<br>8を温存し、枚数がいちばん多いスートで進め、点になる札を手放します |
| **Go Fish** | 2–6 | 1: a single deal<br>1ディールで終わります | Remembers everything asked and answered, and asks whoever it knows holds the rank<br>誰が何を聞き、どう答えたかをすべて覚え、その数字の札を持っていると分かっている相手に聞きます |
| **Big Two** | 2–4 | 1, 3 or 5 deals, fewest points wins<br>1、3、5ディールのいずれかで、点の少ない人が勝ちます | Sheds low cards first, beats cheaply without breaking up pairs, holds its aces and twos for the end<br>弱い札から手放します。ペアを崩さずにできるだけ弱い札で場の札に勝ち、エースと2は終盤まで残します |
| **President** | 3–8 | 3, 5 or 7 rounds, most points wins<br>3、5、7ラウンドのいずれかで、点の多い人が勝ちます | Hands back its lowest cards, leads low, keeps its twos and aces back<br>いちばん弱い札を返し、弱い札から出して、2とエースは温存します |
| **Gin Rummy** | 2 | 50, 100 or 150 to win<br>50点、100点、150点のいずれかで勝ちます | Takes the discard only into a meld, throws the card that leaves least deadwood, never feeds the other player's melds, knocks as soon as it may<br>役に組み込めるときだけ捨て札を取ります。デッドウッドが最も少なくなる札を捨て、相手の役に使える札は出さず、できるようになり次第ノックします |
| **War** | 2 | 25, 50, 100, 200 or 1000 turns, the most cards winning when they run out<br>25、50、100、200、1000ターンのいずれかで、ターン数が尽きたときにカードが最も多い人が勝ちます | Turns the cards over: there is nothing else to do, so a table of computers plays itself<br>カードをめくる以外にすることがないので、全員がコンピュータなら自動で進みます |
| **Stack Up** | 2–6 | A stock pile of 10, 15 or 20 cards: the first to play it all wins<br>ストックは10、15、20枚のいずれかで、先に出しきった人が勝ちます | Plays the stock card whenever it can, builds towards it, spends a wild only when it must, and discards downwards so the piles run in order<br>出せるときはストックの札を出し、出せるように山を積みます。必要なときだけワイルドを使い、捨て札の山が順に並ぶよう数字が下がる順に捨てます |

Cards are two-letter ids in play: rank `A 2 3 4 5 6 7 8 9 T J Q K`, then suit
`S H D C`. `"QS"` is the queen of spades and `"TD"` the ten of diamonds. Stack
Up has a deck of its own: `"n01"` to `"n12"` and the wild `"nw"`.

ゲーム中はカードを2文字の ID で表します。数字を示す `A 2 3 4 5 6 7 8 9 T J Q K` の後に、スートを示す `S H D C` が続きます。`"QS"` はスペードのクイーン、`"TD"` はダイヤの10です。積み上げは専用のデッキで、`"n01"` から `"n12"` とワイルドの `"nw"` を使います。

Moves are small objects, one shape per kind of action:

手は小さなオブジェクトで、操作の種類ごとに形が決まっています。

| Game / ゲーム | Moves / 手 |
| --- | --- |
| Hearts | `{ pass: [a, b, c] }`, `{ play: card }` |
| Spades | `{ bid: n }` (0 is nil), `{ play: card }`<br>`{ bid: n }` の 0 はニルです |
| Euchre | `{ order: true }`, `{ pass: true }`, `{ call: suit }`, `{ discard: card }`, `{ play: card }` |
| Cribbage | `{ crib: [a, b] }`, `{ play: card }` |
| Oh Hell | `{ bid: n }`, `{ play: card }` |
| Crazy Eights | `{ play: card, suit? }` (the suit an eight calls), `{ draw: true }`, `{ pass: true }`<br>`{ play: card, suit? }` の `suit` は、8を出すときに指定するスートです |
| Go Fish | `{ ask: seat, rank }` |
| Big Two | `{ play: cards }`, `{ pass: true }` |
| President | `{ give: cards }`, `{ play: cards }`, `{ pass: true }` |
| Gin Rummy | `{ draw: "stock" }`, `{ draw: "discard" }`, `{ discard: card }`, `{ knock: card }` |
| War | `{ turn: true }` |
| Stack Up | `{ play: card, from: "hand" \| "stock", to: pile }`, `{ play: card, from: "discard", pile, to: pile }`, `{ discard: card, to: pile }`, `{ pass: true }` |

`rules.moves(game)` always lists every move the player to move may make, so a
table never needs to know the rules to offer them.

`rules.moves(game)` は常に、手番のプレイヤーが選べる手をすべて返します。テーブル側でルールを知らなくても、選べる手を表示できます。

## Every game's rules / 各ゲームのルール

Every game answers the same questions through one `CardGameRules` type (`start`, `moves`, `play`, `toPlay`, `computer`, `over`, `winners`, and the keeping functions), so one table, one bot runner or one test harness plays any of them, and a board needs no rule of its own.

すべてのゲームが1つの `CardGameRules` 型を通して同じ問いに答えます（`start`、`moves`、`play`、`toPlay`、`computer`、`over`、`winners` と保存用の関数）。対戦テーブルもボットの実行もテストの仕組みも、1つでどのゲームにも対応できるので、盤面側に独自のルールは不要です。

The options, the attributes, every example and the tables are in [docs/RULES-API.md](docs/RULES-API.md#every-games-rules).

オプション、属性、すべての例と表は [docs/RULES-API.md](docs/RULES-API.md#every-games-rules) にあります。

## Solitaire: Klondike, FreeCell and Spider / ソリティア（クロンダイク、フリーセル、スパイダー）

Three games played alone, each its own entry point (`@johnmorrisdotca/toranpu/klondike`, `/freecell` and `/spider`): the table as plain data, the rules as pure functions, a seed that deals the same cards everywhere, its moves written as a short string, a solver, and what a tap on a card means.

一人で遊ぶ3種類のゲームには、個別のエントリーポイントがあります（`@johnmorrisdotca/toranpu/klondike`、`/freecell`、`/spider`）。場は単純なデータ、ルールは純粋関数で、同じシードからはどこでも同じカードが配られます。手は短い文字列で表せます。ソルバーや、カードをタップしたときの操作を判断する機能もあります。

The options, the attributes, every example and the tables are in [docs/RULES-API.md](docs/RULES-API.md#solitaire-klondike-freecell-and-spider).

オプション、属性、すべての例と表は [docs/RULES-API.md](docs/RULES-API.md#solitaire-klondike-freecell-and-spider) にあります。

## Find games by kind / 種類でゲームを探す

`findGames("trick taking")` searches all fifteen games in English, Japanese
and French. From a terminal, try `toranpu games hand shedding`. Each result
carries tag IDs. See [the game catalogue](docs/API.md#the-game-catalogue) for
labels, filters and counts.

`findGames("trick taking")` は、15種類すべてのゲームを英語、日本語、フランス語で検索できます。ターミナルからは `toranpu games hand shedding` を試してください。各結果にはタグ ID が付きます。ラベル、絞り込み、件数については[ゲーム一覧](docs/API.md#the-game-catalogue)をご覧ください。

## The deck / トランプのデッキ

```ts
import { cardName, cardShortName, dealRound, shuffledDeck, writeCards } from "@johnmorrisdotca/toranpu/deck";

const deck = shuffledDeck(42);                  // [{ suit: "clubs", rank: 3 }, …]: the same order for seed 42, always
const { hands, rest } = dealRound(deck, 4, 5);  // four hands of five, dealt one card at a time round the table
cardName(hands[0][0]);                          // "three of clubs"
hands[0].map(cardShortName).join(" ");          // "3♣ K♣ 10♦ A♥ 2♦"
rest.length;                                    // 32
writeCards(deck);                               // "pvOZziGxjrXCNQoybFwJnDstTEelhRBaPAVuSHLdkKUmcMYIgqWf": a letter a card
```

A card is `{ suit, rank }`, with the ace as rank 1 and the king as 13. A deck
is written as fifty-two letters, `A`–`Z` then `a`–`z`, in the order of a fresh
pack (spades, hearts, diamonds, clubs, each ace to king), so a deal is safe in
an address, a JSON body and a file name.

カードは `{ suit, rank }` で表し、エースは1、キングは13です。デッキは新品のトランプの並び（スペード、ハート、ダイヤ、クラブの順で、それぞれエースからキングまで）に従って、`A`〜`Z`、続いて `a`〜`z` の52文字で表します。配られたカードはアドレス、JSON の本文、ファイル名にそのまま入れられます。

## Card sounds / カードの音

Recordings of real cards for a table to play: the deck shuffled, a card dealt, turned over or laid down, a trick gathered in, a hand fanned. Nothing sounds unless a table asks, and nothing is fetched until the first sound (`@johnmorrisdotca/toranpu/card-sounds`).

対戦テーブルで鳴らせる、実物のカードを録音した音です。デッキを混ぜる、カードを配る、めくる、場に置く、トリックのカードを集める、手札を扇状に広げる音があります。テーブルが再生を求めるまで鳴らず、最初の音を鳴らすときまでデータも取得しません（`@johnmorrisdotca/toranpu/card-sounds`）。

The options, the attributes, every example and the tables are in [docs/CARDS.md](docs/CARDS.md#card-sounds).

オプション、属性、すべての例と表は [docs/CARDS.md](docs/CARDS.md#card-sounds) にあります。

## Card backs / カードの裏面

One home for the backs of the cards, for every card game in the family: three backs drawn as SVG in the same 100 by 140 box as every card (a classic red, a classic blue and ink with dots), recoloured, marked with a site's name, or made from your own art (`@johnmorrisdotca/toranpu/card-backs`).

関連するカードゲームすべてで使う裏面が、ここにまとまっています。定番の赤、定番の青、ドット入りのインク色の3種類を、各カードと同じ100×140の枠に SVG で描きます。色を変えたり、サイト名を入れたり、自分の絵で作ったりできます（`@johnmorrisdotca/toranpu/card-backs`）。

The options, the attributes, every example and the tables are in [docs/CARDS.md](docs/CARDS.md#card-backs).

オプション、属性、すべての例と表は [docs/CARDS.md](docs/CARDS.md#card-backs) にあります。

## Card designs / カードの絵柄

The faces of the cards, drawn as SVG in the same box as the backs: plain (the default), four colour, the traditional English pattern with drawn kings, queens and jacks, and a realistic deck. A card is a picture, never text: its letters cannot be selected by a drag or a long press (`@johnmorrisdotca/toranpu/card-faces`).

カードの表面は裏面と同じ枠に SVG で描きます。通常（既定）、4色、キング、クイーン、ジャックの絵が入った伝統的なイングリッシュパターン、写実的な絵柄があります。カードは画像なので、ドラッグや長押しで文字を選択できません（`@johnmorrisdotca/toranpu/card-faces`）。

The options, the attributes, every example and the tables are in [docs/CARDS.md](docs/CARDS.md#card-designs).

オプション、属性、すべての例と表は [docs/CARDS.md](docs/CARDS.md#card-designs) にあります。

## Your own branding / 独自のブランド

A site's own cards: its own backs, its own faces for the standard cards, and cards no deck has, drawn, turned over and laid out in hands, piles and tables like the standard ones. Nobody's trademark or artwork ships with Toranpu.

サイト独自のカードを作れます。独自の裏面、標準のカードに付ける独自の表面、既存のデッキにはないカードも、標準のカードと同じように描画し、裏返し、手札や山やテーブルに並べられます。Toranpu に他者の商標や作品は同梱していません。

The options, the attributes, every example and the tables are in [docs/CARDS.md](docs/CARDS.md#your-own-branding).

オプション、属性、すべての例と表は [docs/CARDS.md](docs/CARDS.md#your-own-branding) にあります。

## One card on any page / 好きなページにカードを1枚置く

`<toranpu-card>` is a card as an element, in any design and with any back, turned over by a tap: one script tag and one element, with nothing to install, or any card as a plain picture.

`<toranpu-card>` は、好きな絵柄と裏面を選べて、タップで裏返せるカードの要素です。インストールは不要で、スクリプトタグ1つと要素1つで使えます。どのカードも画像だけで表示することもできます。

The options, the attributes, every example and the tables are in [docs/ELEMENTS.md](docs/ELEMENTS.md#one-card-on-any-page).

オプション、属性、すべての例と表は [docs/ELEMENTS.md](docs/ELEMENTS.md#one-card-on-any-page) にあります。

## Hand controls / 手札の操作

`<toranpu-hand>` is a hand of cards on any page, fanned, in any design and with any back, and everything a person does with a hand where it lies: turn it face down all at once or one after another, gather it into a bundle, part it, sort it, group it, mix it up, toss a card, swap one and spin a card on the table.

`<toranpu-hand>` は好きな絵柄と裏面のカードを扇状の手札にして、どのページにも置けます。その場で一度に伏せる、1枚ずつ伏せる、束ねる、カードを抜き出す、並べ替える、グループに分ける、混ぜる、カードを捨てる、入れ替える、テーブルで回すといった、実物の手札の操作ができます。

The options, the attributes, every example and the tables are in [docs/ELEMENTS.md](docs/ELEMENTS.md#hand-controls).

オプション、属性、すべての例と表は [docs/ELEMENTS.md](docs/ELEMENTS.md#hand-controls) にあります。

## A closed hand that opens with a tap / タップで開く手札

A hand can lie squared up, only its top card showing, and open into a clear fan when it is tapped, as a reveal: `closed` says how closed it starts, from `0` (a fan) to `1` (squared up).

手札を揃えて一番上のカードだけを見せておき、タップで扇状に広げて全体を見せられます。`closed` は最初の閉じ具合を `0`（扇状）から `1`（揃えた状態）までの値で指定します。

The options, the attributes, every example and the tables are in [docs/ELEMENTS.md](docs/ELEMENTS.md#a-closed-hand-that-opens-with-a-tap).

オプション、属性、すべての例と表は [docs/ELEMENTS.md](docs/ELEMENTS.md#a-closed-hand-that-opens-with-a-tap) にあります。

## Messy piles / 乱れた山

`<toranpu-pile>` is a stock to draw from or a discard pile: its top card on top, and the cards under it showing as a stack, from neatly squared to very messy, laid out from its own seed so that it always looks the same.

`<toranpu-pile>` はカードを引く山札や捨て札の山です。一番上のカードを上に置き、その下のカードは束になって見えます。きれいに揃えた状態から大きく乱れた状態まで、山ごとのシードで並べるため、いつも同じ見た目になります。

The options, the attributes, every example and the tables are in [docs/ELEMENTS.md](docs/ELEMENTS.md#messy-piles).

オプション、属性、すべての例と表は [docs/ELEMENTS.md](docs/ELEMENTS.md#messy-piles) にあります。

## Embed a hand / 手札を埋め込む

Any hand of cards on any web page, written in the card codes (`AS KH 10D`), as an iframe where the page allows no scripts, or as one tag where it may, at three sizes.

カードのコード（`AS KH 10D`）を書けば、どんな手札でもどのウェブページにも置けます。スクリプトを使えないページでは iframe、使えるページではタグ1つで埋め込めます。大きさは3種類です。

The options, the attributes, every example and the tables are in [docs/ELEMENTS.md](docs/ELEMENTS.md#embed-a-hand).

オプション、属性、すべての例と表は [docs/ELEMENTS.md](docs/ELEMENTS.md#embed-a-hand) にあります。

## A whole table on a page / ページに対戦テーブルを置く

Any of the twelve games, ready to play, in one tag (`<toranpu-table>`): the seats round the felt, what lies on the table, the hand of whoever is to play and the moves they may make, with computers in the other seats.

12種類のゲームのどれでも、タグ1つ（`<toranpu-table>`）で遊べる状態になります。フェルトのテーブルを囲む席、場にあるカード、手番の人の手札と選べる手が表示され、ほかの席にはコンピュータが座ります。

The options, the attributes, every example and the tables are in [docs/ELEMENTS.md](docs/ELEMENTS.md#a-whole-table-on-a-page).

オプション、属性、すべての例と表は [docs/ELEMENTS.md](docs/ELEMENTS.md#a-whole-table-on-a-page) にあります。

## Words / 表示する言葉

```ts
import { cardShort, cardText, gameName, gameSays, moveText } from "@johnmorrisdotca/toranpu";

gameName("president");                       // "President"
gameName("president", "ja");                 // "大富豪"
cardText("QS");                              // "queen of spades"
cardText("QS", "ja");                        // "スペードのクイーン"
cardText("QS", "fr");                        // "dame de pique"
cardShort("TD");                             // "10♦"

moveText("hearts", { play: "QS" });                                       // "Play Q♠": a button's words
moveText("hearts", { play: "QS" }, { form: "did" });                      // "plays Q♠": a record's
moveText("hearts", { pass: ["QS", "AH", "KH"] }, { form: "hidden" });     // "passes cards: 3": what the table saw
moveText("spades", { bid: 0 });                                           // "Bid nil"
moveText("crazyEights", { play: "8S", suit: "D" }, { language: "ja" });   // "8♠を出してダイヤを指定する"
moveText("crazyEights", { play: "8S", suit: "D" }, { language: "fr" });   // "Jouer 8♠ et choisir carreau"
```

| Option of `moveText` / `moveText` のオプション | Means / 意味 | Unless said / 既定値 |
| --- | --- | --- |
| `language` | `"en"`, `"ja"` or `"fr"`<br>`"en"`、`"ja"`、`"fr"` のいずれか | `"en"` |
| `form` | `"offer"` for a button, `"did"` for a record, `"hidden"` for what another player saw<br>`"offer"` はボタン用、`"did"` は記録用、`"hidden"` はほかのプレイヤーから見えた内容です | `"offer"` |
| `players` | names by seat, for a move that names a player<br>プレイヤーの名前を含む手に使う、席ごとの名前です | "Seat 2" |

## Export and import / 書き出しと読み込み

The full reference and examples are in the linked guide. See [Export and import](./docs/export-and-import.md).

詳しいリファレンスと例は、[書き出しと読み込み](./docs/export-and-import.md)のガイドにあります。

## The command line / コマンドライン

```sh
npm install -g @johnmorrisdotca/toranpu    # then `toranpu`, or use npx with nothing installed
```

```text
Usage: toranpu <command> [options]

A deck of playing cards and twelve card games, dealt from a seed.

  toranpu games                     twelve games; add words to search by kind
  toranpu deal --seed 42            four hands of thirteen from a seeded shuffle
  toranpu deal -n 2 -e 5 -s 42      two hands of five, and what is left
  toranpu deal hearts --seed 42     a game's own first deal, seat by seat
  toranpu play euchre --seed 42     computers play a whole game; who won
  toranpu play hearts -s 42 --text  the same, with every move in words
  toranpu check saved.json          is this a saved game? (or --stdin)

Options:
  -s, --seed <n>       a whole number from 1; the same seed deals the same cards
  -p, --players <n>    how many sit down (each game's usual number unless said)
      --size <n>       how long the game lasts, in its own terms (see games)
  -n, --hands <n>      deal: how many hands (4 unless said)
  -e, --each <n>       deal: cards to a hand (the whole deck unless said)
      --text           play: print every move in words
  -j, --json           print JSON (format 1)
      --csv            print CSV
      --stdin          check: read the saved game from standard input
      --lang <code>    en, ja or fr (default: your system's)
      --no-color       no colour (NO_COLOR is honoured too)
  -h, --help           this help
  -v, --version        the version

With no seed, one is drawn and named on standard error, so that the run can
be repeated. Exit codes: 0 done, 1 what was asked for could not be done
(a saved game that is not one), 2 the command was wrong.
```

```sh
$ toranpu deal euchre --seed 42
Seat 1: 9♥ 10♥ Q♥ J♣ K♣
Seat 2: 9♠ K♠ A♠ 9♣ 10♣
Seat 3: Q♠ K♥ A♥ J♦ Q♦
Seat 4: J♠ A♣ 10♦ K♦ A♦
Turned up: 10♠
$ toranpu play euchre --seed 42
Euchre for 4, seed 42: 330 moves. Won by Seat 1, Seat 3.
Scores: 11 6
$ toranpu play euchre --seed 42 --json | toranpu check --stdin
Euchre for 4, seed 42, 330 moves. Over: won by Seat 1, Seat 3.
```

A game is found by its key or its name in any of the three languages
(`crazyEights`, `crazy-eights`, `大富豪`, `huit américain`). The language follows `--lang`, then `LC_ALL`,
`LC_MESSAGES` and `LANG`, then the system's. Output is plain when piped. It is
run as a child process on Linux, macOS and Windows in CI.

ゲームはキーか、3言語のいずれかの名前で探せます（`crazyEights`、`crazy-eights`、`大富豪`、`huit américain`）。表示言語は `--lang`、`LC_ALL`、`LC_MESSAGES`、`LANG`、システムの言語の順で決まります。パイプに渡すとプレーンテキストで出力します。CI では Linux、macOS、Windows で子プロセスとして実行しています。

From code, the whole command line is one pure function:

コードからは、コマンドラインの全機能を1つの純粋関数として呼び出せます。

```ts
import { runCli } from "@johnmorrisdotca/toranpu";

runCli(["deal", "--hands", "2", "--each", "2", "--seed", "42"]).out.split("\n")[0];   // "Seat 1: 3♣ 2♥"
```

## API / API の概要

Everything is typed, and your editor shows each function's documentation. The
[API reference](https://johnmorrisdotca.github.io/toranpu/api.html) lists
every export of every entry point with its signature and its doc comment; it
is kept as an index of the existing anchors. The [documentation](https://johnmorrisdotca.github.io/toranpu/docs/) includes bilingual guides, local search and checked public examples, built from the source by `pnpm docs:site`. What follows is the map.

すべてに型があり、各関数の説明はエディターで確認できます。[API リファレンス](https://johnmorrisdotca.github.io/toranpu/api.html)では、各エントリーポイントのすべてのエクスポートにシグネチャとドキュメントコメントを載せ、既存のアンカーを参照する索引として保っています。[ドキュメント](https://johnmorrisdotca.github.io/toranpu/docs/)は `pnpm docs:site` でソースから生成しており、2言語のガイド、ローカル検索、検証済みの公開例を含みます。以下はその全体像です。

### Entry points / エントリーポイント

| Entry point / エントリーポイント | What it holds / 含まれるもの |
| --- | --- |
| `@johnmorrisdotca/toranpu` | The twelve games, their rules and computers, saving and export, words, and the command line as a function<br>12種類のゲームとそのルールとコンピュータ、保存と書き出し、表示文、関数として使えるコマンドライン |
| `@johnmorrisdotca/toranpu/<game>` | One game on its own: Hearts, Spades, Euchre, Cribbage, Oh Hell, Crazy Eights, Go Fish, Big Two, President, Gin Rummy, War and Stack Up, and the solitaires Klondike, FreeCell and Spider<br>1ゲームずつ使えます。ハーツ、スペード、ユーカー、クリベッジ、オー・ヘル、クレイジーエイト、ゴーフィッシュ、ビッグツー、大富豪、ジン・ラミー、戦争、積み上げと、ソリティアのクロンダイク、フリーセル、スパイダーがあります |
| `@johnmorrisdotca/toranpu/deck` | Fifty-two cards, a seeded shuffle, dealing, one-letter codes and names<br>52枚のカード、シードでのシャッフル、カードを配る処理、1文字のコードとカード名 |
| `@johnmorrisdotca/toranpu/react` | `useCardGame`, a hook over one game<br>1つのゲームを扱うフック `useCardGame` |
| `@johnmorrisdotca/toranpu/card-sounds`, `/sounds` | The recorded card sounds, and their data<br>録音したカードの音とそのデータ |
| `@johnmorrisdotca/toranpu/card-backs` | The card backs as SVG, and `registerCardBack`<br>SVG のカード裏面と `registerCardBack` |
| `@johnmorrisdotca/toranpu/card-faces`, `/card-faces/english`, `/card-faces/realistic` | The card faces as SVG, the designs, and `registerCardDesign`<br>SVG のカード表面と絵柄、`registerCardDesign` |
| `@johnmorrisdotca/toranpu/element`, `/element/define` | `<toranpu-card>`, `<toranpu-hand>` and `<toranpu-pile>` |
| `@johnmorrisdotca/toranpu/table`, `/table/define` | `<toranpu-table>`, a whole game in one tag<br>タグ1つでゲーム全体を表示する `<toranpu-table>` |

### The calls to learn first / 最初に覚える呼び出し

| Call / 呼び出し | What it does / 働き |
| --- | --- |
| `newGame(kind, { players, seed, computers })` | A new game of any of the twelve, dealt from a seed<br>12種類のどれかを新しく始め、シードからカードを配ります |
| `rulesFor(kind)` | The game's rules: `moves`, `play`, `toPlay`, `over`, `winners`, and a computer's move<br>ゲームのルールを返します。`moves`、`play`、`toPlay`、`over`、`winners` と、コンピュータの手を選ぶ機能が使えます |
| `playComputers(kind, game)` | Let the computers play until a person is to move, or the game is over<br>人の手番になるか、ゲームが終わるまでコンピュータが手を打ちます |
| `moveText(kind, move, options?)`, `cardText(card, language?)`, `gameName(kind, language?)` | The words, in English, Japanese or French<br>英語、日本語、フランス語の表示文を返します |
| `toCode`, `toJSON`, `toText`, `toCSV` and `fromCode`, `fromJSON` | A game kept, and read back by replaying it<br>ゲームを保存し、手順を再生して読み戻します |
| `shuffledDeck(seed)`, `dealRound(deck, hands, each)` | The deck on its own<br>デッキだけを使います |
| `cardFaceSvg(card, options?)`, `cardBackSvg(back, options?)` | A card as SVG text<br>カードを SVG テキストにします |
| `<toranpu-table>`, `<toranpu-hand>`, `<toranpu-card>` | The tags<br>カード表示用のタグです |

### Every export / すべてのエクスポート

The tables of every export of every entry point are in [docs/API.md](docs/API.md), and each one, with its signature and doc comment, is in the [API reference](https://johnmorrisdotca.github.io/toranpu/api.html).

各エントリーポイントの全エクスポートをまとめた表は [docs/API.md](docs/API.md) にあります。各エクスポートのシグネチャとドキュメントコメントは [API リファレンス](https://johnmorrisdotca.github.io/toranpu/api.html)に載っています。

## Theming / テーマの設定

The games draw nothing: the table looks however you draw it. What Toranpu
does draw, the card backs, takes the custom properties under
[The drawings](#the-drawings--描画の設定) below.

ゲーム自体は何も描画しないので、テーブルの見た目は自由に決められます。Toranpu が描くカードの裏面には、下の[描画の設定](#the-drawings--描画の設定)にあるカスタムプロパティが使えます。

The demo's table is themed, and is the worked example: it wears the family's one stylesheet, [`demo/family.css`](./demo/family.css), and one of its own, [`demo/toranpu.css`](./demo/toranpu.css), and every colour and size in both is a CSS custom property on `:root`. [The demo's table](docs/theming.md#the-demos-table) lists each one with its light and dark value, and shows how to give a copy of the table another look.

実際にテーマを設定した例が、デモのテーブルです。共通のスタイルシート [`demo/family.css`](./demo/family.css) と、デモ専用の [`demo/toranpu.css`](./demo/toranpu.css) を使います。どちらも色と大きさはすべて `:root` の CSS カスタムプロパティです。[デモのテーブル](docs/theming.md#the-demos-table)に、各プロパティのライトとダークでの値と、テーブルを複製して見た目を変える方法を載せています。

### The drawings / 描画の設定

The backs and the plain and four-colour faces take custom properties when they are put into a page as SVG, and the elements take three more: a card's width, how long a card takes to turn, and the focus ring. [docs/theming.md](docs/theming.md) lists each property, what it colours and its default.

裏面と、通常および4色の表面をページに SVG として置くとき、カスタムプロパティを使えます。要素にはさらに、カードの幅、裏返す時間、フォーカスリングを決める3つのプロパティがあります。[docs/theming.md](docs/theming.md) に各プロパティと、どこに色が付くか、既定値を載せています。

## Limits / 制限

Players, game lengths, seeds, the deck, a save's format, the names and ids you register, and the addresses a back's picture may use each have a limit, and the constant that holds it. [docs/limits.md](docs/limits.md) lists all ten.

プレイヤー数、ゲームの長さ、シード、デッキ、保存形式、登録する名前と ID、裏面の画像に使えるアドレスには、それぞれ制限があり、定数で定めています。[docs/limits.md](docs/limits.md) に10項目すべてを載せています。

A very long game is a long save: a game of Hearts to 100 is about six hundred
moves and nine thousand characters of code.

長いゲームは保存データも長くなります。ハーツで終了点を100点にした場合、約600手でコードは約9,000文字です。

## Accessibility / アクセシビリティ

A card is named for a screen reader ("king of spades", "スペードのキング"), or
"a card, face down"; a card of your own is named by its design's `label`, or the
element's `label` attribute. A hand reads out all its cards, a pile its count
and its top card, and a table keeps a `polite` line saying whose turn it is. A
card with `flip` is a button: Tab reaches it, and Enter or Space turns it over,
with a ring in `--toranpu-focus`. Motion (the turn, a hand moving, a spin) is
skipped on a device that asks for less. The cards are pictures and never text,
so a drag or a long press cannot select a letter on one.

カードには「スペードのキング」や「裏向きのカード」のような、スクリーンリーダー用の名前が付きます。独自のカードでは、デザインの `label` か要素の `label` 属性が名前になります。手札では全カード、山では枚数と一番上のカードを読み上げ、テーブルは手番を知らせる `polite` の行を保ちます。`flip` 付きのカードはボタンです。Tab で移動し、Enter または Space で裏返せます。フォーカスリングには `--toranpu-focus` を使います。動きを減らす設定の端末では、裏返し、手札の移動、回転のアニメーションを省きます。カードは画像なので、ドラッグや長押しで文字を選択できません。

## Browser and runtime support / 対応ブラウザーと実行環境

Any browser with ES2020 modules: Chrome, Edge, Firefox and Safari from 2020
on, and Node 22 or later, Deno and Bun. Nothing is polyfilled because nothing
needs to be. The elements need custom elements and shadow DOM, which every
current browser has, and a hand shrinks to fit its room with container
queries (Chrome and Edge 105, Safari 16, Firefox 110, all from 2022); the
drawings and sounds work anywhere SVG and the Web Audio API do. The demo and
the elements are tested in Chromium and in WebKit, Safari's engine, at phone
size with touch.

ES2020 モジュールに対応するブラウザーなら動きます。Chrome、Edge、Firefox、Safari は2020年以降のものに対応し、Node 22 以降、Deno、Bun でも動きます。ポリフィルが必要な機能はありません。要素にはカスタム要素と Shadow DOM が必要ですが、現行のブラウザーはすべて対応しています。手札はコンテナークエリーで置き場所に合わせて縮みます（Chrome と Edge 105、Safari 16、Firefox 110 以降。いずれも2022年の版です）。SVG と Web Audio API が動くところなら、描画と音も使えます。デモと要素は Chromium と Safari のエンジンである WebKit で、スマートフォンの画面サイズとタッチ操作を使って検査しています。

## Languages / 対応言語

English, Japanese and French: the games' names, the cards, every move in words
and the command line (`--lang`, or the system's). The elements and the
builder's embeds take `lang="fr"`, or a page in any `fr-*` language. The demo
has a chooser of its own for English and Japanese, follows the browser's
language on a first visit, and takes `?lang=ja` or `?lang=en` in the address.
**Japanese and French: included; not yet reviewed by a native reader.
Corrections welcome.** Every Japanese string is listed beside its English in
[docs/strings-ja.md](./docs/strings-ja.md) and every French one in
[docs/strings-fr.md](./docs/strings-fr.md), and there is an
[issue template](https://github.com/johnmorrisdotca/toranpu/issues/new?template=fix-a-translation.md)
for fixing one. The rules in [docs/games.md](./docs/games.md) are in English
only so far.

ゲーム名、カード名、各手の表示文、コマンドラインは英語、日本語、フランス語に対応しています。コマンドラインでは `--lang` かシステムの設定で言語を選びます。要素とビルダーからの埋め込みは `lang="fr"`、または言語が `fr-*` のページに対応します。デモでは英語と日本語を切り替えられます。初回はブラウザーの言語に従い、アドレスに `?lang=ja` または `?lang=en` を指定することもできます。**日本語とフランス語は収録済みで、母語話者の確認はまだです。訂正を歓迎します。** [docs/strings-ja.md](./docs/strings-ja.md) に日本語の全表示文を英語と並べて載せ、[docs/strings-fr.md](./docs/strings-fr.md) ではフランス語も同じように載せています。訂正には[報告用テンプレート](https://github.com/johnmorrisdotca/toranpu/issues/new?template=fix-a-translation.md)が使えます。[docs/games.md](./docs/games.md) のルールは今のところ英語のみです。

## Roadmap / 今後の予定

- The solitaires on the demo site, and in the command line (`toranpu klondike --seed 7`).
  <br>デモサイトとコマンドラインでソリティアを遊べるようにします（`toranpu klondike --seed 7`）。
- Rummy 500, and Euchre's going alone.
  <br>ラミー500と、ユーカーでパートナー抜きでプレイするルールを追加します。
- A choice of computer strength for each game.
  <br>ゲームごとにコンピュータの強さを選べるようにします。
- The rules page in Japanese.
  <br>ルールのページを日本語にします。
- A whole card table as an element, built from the hand and pile elements,
  to go with the React hook.
  <br>React フックと組み合わせられるよう、手札と山の要素でテーブル全体の要素を作ります。
- More designed decks: one is here (the English pattern); others only where
  a set's licence is public domain or CC0, verified at its source.
  <br>絵柄を増やします。イングリッシュパターンは収録済みです。追加するのは、出典でパブリックドメインまたは CC0 と確認できた絵柄に限ります。

Left out on purpose: anything played for stakes (no betting, no chips, no
payouts: children use the site this was built for), and play over a network,
which needs a server. A game here is plain data, so your own server can carry
it.

賭けのある遊びと、サーバーが必要なネットワーク対戦は、意図して入れていません。このパッケージを作るきっかけになったサイトは子どもも使うので、賭け、チップ、配当は扱いません。ゲームは単純なデータなので、自分のサーバーでやり取りできます。

Ideas and requests are welcome in the
[issues](https://github.com/johnmorrisdotca/toranpu/issues).

[課題一覧](https://github.com/johnmorrisdotca/toranpu/issues)でアイデアや要望を受け付けています。

## Architecture / 構成

Each game is a folder of its own under `src/games/`: its rules as pure
functions, its types, its computer player, and the code that keeps a table as
text. The twelve card games and three solitaires share the deck, the saving and
the words. Drawing sits apart under `ui/`, so the rules run with no DOM, and
every game and every browser part is an entry point of its own, so a page
loads only what it uses. The file-by-file tree, with where the tests, scripts,
sounds and demo sit, is in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

各ゲームには `src/games/` の下に専用のフォルダーがあり、純粋関数で書いたルール、型、コンピュータの操作、場をテキストとして保存するコードが入っています。12種類のカードゲームと3種類のソリティアは、デッキ、保存、表示文を共有します。描画は `ui/` に分けてあるので、ルールは DOM なしで動きます。ゲームごと、ブラウザー向けの部分ごとにエントリーポイントがあり、ページは使うものだけを読み込みます。テスト、スクリプト、音、デモの場所も含めたファイル構成は [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) にあります。

<a name="the-name"></a>

## The name / 名前について

*Toranpu* (トランプ) is the everyday Japanese word for a deck of playing cards,
and for card games played with one. It comes from the English word "trump".
Say it in four beats: to-ra-n-pu.

「トランプ」は、プレイングカードの一組や、そのカードで遊ぶゲームを指すふだんの日本語です。英語の「trump」に由来し、ト・ラ・ン・プの4拍で発音します。

## Where it comes from, and where it is used / 作ったきっかけと利用先

Toranpu was built for [Itsutsu](https://itsutsu.com), a site for board games,
puzzles, card games and dice games played at your own pace. *Itsutsu* (五つ) is
Japanese for "five", after five in a row, the game the site began with. The
card tables there play their games through this package, exactly as published
here.

Toranpu は、ボードゲーム、パズル、カードゲーム、サイコロのゲームを自分のペースで遊べるサイト [Itsutsu](https://itsutsu.com) のために作りました。Itsutsu（五つ）は日本語で数の5を表し、サイトで最初に扱った五目並べにちなんでいます。サイトの対戦テーブルは、ここで公開しているパッケージをそのまま使ってカードゲームを進めています。

### Used by / 利用例

- [Itsutsu](https://itsutsu.com), for its card games.
  <br>[Itsutsu](https://itsutsu.com) のカードゲームで使われています。

That is the whole list so far. Using Toranpu in something? Open an
[*Add my project*](https://github.com/johnmorrisdotca/toranpu/issues/new?template=add-my-project.md)
issue and we will add you.

今のところ、利用例は以上です。Toranpu を使っているプロジェクトがあれば、[追加のリクエスト](https://github.com/johnmorrisdotca/toranpu/issues/new?template=add-my-project.md)を送ってください。一覧に加えます。

### The family / 関連パッケージ

<!-- family:start (made by scripts/family-readme.mjs from scripts/family-template.mjs; change those, not this) -->
Toranpu is one of thirty-two packages, each made for the same site, each at
[github.com/johnmorrisdotca](https://github.com/johnmorrisdotca) or [github.com/spxis](https://github.com/spxis). The code of every one is MIT.

**Games — board**

- [Domino](https://github.com/johnmorrisdotca/domino) (ドミノ): dominoes and Mexican Train. [Demo](https://johnmorrisdotca.github.io/domino/).
- [Gunjin](https://github.com/johnmorrisdotca/gunjin) (軍人): five hidden-rank strategy games with pass-the-device play. [Demo](https://johnmorrisdotca.github.io/gunjin/).
- [Narabe](https://github.com/johnmorrisdotca/narabe) (並べ): one rules engine for abstract board games, from gomoku and Reversi to Go and checkers. [Demo](https://johnmorrisdotca.github.io/narabe/).
- [Sugoroku](https://github.com/johnmorrisdotca/sugoroku) (双六): backgammon and its variants, with the doubling cube and match play. [Demo](https://johnmorrisdotca.github.io/sugoroku/).
- [Tenka](https://github.com/johnmorrisdotca/tenka) (天下): world conquest for two to six, on a map of the real world. [Demo](https://johnmorrisdotca.github.io/tenka/).

**Games — cards & tiles**

- [Hitotsu](https://github.com/johnmorrisdotca/hitotsu) (一つ): a colour-card shedding game for two to eight, with the house rules people play. [Demo](https://johnmorrisdotca.github.io/hitotsu/).
- [Jarajara](https://github.com/johnmorrisdotca/jarajara) (ジャラジャラ): mahjong tiles drawn as SVG, stacked layouts, and the matching solitaire Awase. [Demo](https://johnmorrisdotca.github.io/jarajara/).
- [Kumimoji](https://github.com/johnmorrisdotca/kumimoji) (組み文字): a crossword tile race, in English and Japanese kana. [Demo](https://johnmorrisdotca.github.io/kumimoji/).
- [Toranpu](https://github.com/johnmorrisdotca/toranpu) (トランプ): a deck of playing cards, card games with computer players, and solitaires. [Demo](https://johnmorrisdotca.github.io/toranpu/).

**Games — puzzles**

- [Houseki](https://github.com/johnmorrisdotca/houseki) (宝石): gem and stone matching puzzles: falling triplets, stone collapse, colour chains and gem swap. [Demo](https://johnmorrisdotca.github.io/houseki/).
- [Jirai](https://github.com/johnmorrisdotca/jirai) (地雷): minesweeper on shaped grids with verified no-guess boards. [Demo](https://johnmorrisdotca.github.io/jirai/).
- [Karakuri](https://github.com/johnmorrisdotca/karakuri) (からくり): eight hyper-casual puzzle games, some of them physics: draw a shield, pull pins, cut ropes, slide blocks, pour tubes. [Demo](https://johnmorrisdotca.github.io/karakuri/).
- [Kazu](https://github.com/johnmorrisdotca/kazu) (数): grid number puzzles: Sudoku and its variants, Futoshiki and Skyscrapers. [Demo](https://johnmorrisdotca.github.io/kazu/).
- [Kyuubu](https://github.com/johnmorrisdotca/kyuubu) (キューブ): a turning cube for the browser, 2×2 to 7×7, with record solves to replay. [Demo](https://johnmorrisdotca.github.io/kyuubu/).
- [Meikyuu](https://github.com/johnmorrisdotca/meikyuu) (迷宮): mazes on squares, hexagons, triangles and circles, made from a seed and drawn through with a finger or the mouse. [Demo](https://johnmorrisdotca.github.io/meikyuu/).
- [Suido](https://github.com/johnmorrisdotca/suido) (水道): a pipe puzzle: turn the pieces until the water reaches every drain. [Demo](https://johnmorrisdotca.github.io/suido/).
- [Tobiishi](https://github.com/johnmorrisdotca/tobiishi) (飛び石): peg solitaire with nine boards and seeded solvable challenges. [Demo](https://johnmorrisdotca.github.io/tobiishi/).
- [Tsunagi](https://github.com/johnmorrisdotca/tsunagi) (繋ぎ): a line-joining logic puzzle whose every level has exactly one answer. [Demo](https://johnmorrisdotca.github.io/tsunagi/).

**Games — dice & random**

- [Korokoro](https://github.com/johnmorrisdotca/korokoro) (コロコロ): dice, with notation, exact odds, real sounds and the dice of many games. [Demo](https://johnmorrisdotca.github.io/korokoro/).
- [Tane](https://github.com/johnmorrisdotca/tane) (種): seeded random numbers and daily seeds, the same in every browser and on every server. [Demo](https://johnmorrisdotca.github.io/tane/).

**Language**

- [Bushu](https://github.com/johnmorrisdotca/bushu) (部首): find a kanji by the parts it is made of. [Demo](https://johnmorrisdotca.github.io/bushu/).
- [Hikidashi](https://github.com/johnmorrisdotca/hikidashi) (引き出し): a drawer of small Japanese text tools: era dates, kanji numerals, readings and sentence difficulty. [Demo](https://johnmorrisdotca.github.io/hikidashi/).
- [Kotoba](https://github.com/johnmorrisdotca/kotoba) (言葉): word lists and word-game rules in English, French, German and Japanese. [Demo](https://johnmorrisdotca.github.io/kotoba/).

**Geography & data**

- [address-plus](https://github.com/johnmorrisdotca/address-plus) (アドレスプラス): parse and format addresses in the United States, Canada, Japan, Australia, France, Germany and the United Kingdom. [Demo](https://johnmorrisdotca.github.io/address-plus/).
- [Chizu](https://github.com/johnmorrisdotca/chizu) (地図): maps of the world and of countries' regions, in English and Japanese, with a quiz and callouts. [Demo](https://johnmorrisdotca.github.io/chizu/).
- [Hata](https://github.com/johnmorrisdotca/hata) (旗): country and regional flags as SVG, at their true proportions and keyed by ISO code. [Demo](https://johnmorrisdotca.github.io/hata/).
- [Kuni](https://github.com/johnmorrisdotca/kuni) (国): countries and their regions, with ISO codes and names in English and Japanese. [Demo](https://johnmorrisdotca.github.io/kuni/).

**Sports**

- [Dougu Sports](https://github.com/johnmorrisdotca/dougu-sports) (道具): sports emblems as SVG: trophies, medals, crests, and the ball and gear of every sport, with optional 3D turning. [Demo](https://johnmorrisdotca.github.io/dougu-sports/).
- [Kyogijo Stadiums](https://github.com/johnmorrisdotca/kyogijo-stadiums) (競技場): sports fields, rinks, courts and ballparks drawn to scale as SVG, with each team and the score on them. [Demo](https://johnmorrisdotca.github.io/kyogijo-stadiums/).
- [Senshu Jerseys](https://github.com/johnmorrisdotca/senshu-jerseys) (選手): sports jerseys, sweaters, kits, caps, helmets and retired-number banners as SVG, front and back, with optional 2.5D turning. [Demo](https://johnmorrisdotca.github.io/senshu-jerseys/).
- [Taisen Brackets](https://github.com/johnmorrisdotca/taisen-brackets) (対戦): a sport-agnostic tournament bracket, drawn as SVG, from a list of ties. [Demo](https://johnmorrisdotca.github.io/taisen-brackets/).

**Developer tools**

- [REST in Pieces](https://github.com/spxis/rest-in-pieces) (レスト・イン・ピーシーズ): seeded test data and REST APIs for frontend development, with latency and error drills. [Demo](https://spxis.github.io/rest-in-pieces/).


**This package is Toranpu.** The demos of all thirty-two share one header and footer, so each links the rest.
<!-- family:end -->

## Development / 開発

Biome checks formatting and lint using the published family configuration. The gate builds and tests the packed package and enforces Vitest's V8 coverage floors. Playwright checks the demo and docs in CI, including screenshot comparisons and axe accessibility scans.

Biome はファミリーの共通設定で整形とリントを検査します。`pnpm check` はビルド、配布パッケージの動作確認、Vitest の V8 カバレッジ下限の検証を行います。CI では Playwright がデモとドキュメントを開き、スクリーンショットの比較と axe によるアクセシビリティ検査も実行します。

```sh
pnpm install --frozen-lockfile
pnpm check             # lint, types, coverage, build, package and source size
pnpm lint              # Biome formatting and lint checks
pnpm test:coverage     # Vitest with its coverage floors
pnpm test:cli          # the command line, as a child process
pnpm test:package      # pack it as npm does, install it and import every entry
TORANPU_TEST_PORT=8951 pnpm test:demo # Playwright browser tests, screenshots and axe
pnpm test:frameworks   # the framework examples, built from the packed tarball and played
pnpm test:readme       # every TypeScript and JavaScript example in this README, type-checked and run
pnpm screenshots:readme  # retake the README's pictures into docs/images (builds the demo first)
```

The pictures are taken on the maintainer's Mac and are retaken only when the look changes; they are in `docs/images` and are not in the package that npm installs.

画像はメンテナーの Mac で撮影し、見た目が変わったときだけ撮り直します。`docs/images` にあり、npm でインストールするパッケージには入りません。

## Contributing / コントリビュート

See [CONTRIBUTING.md](./CONTRIBUTING.md). In short: run `pnpm check` before you push (see [Development](#development--開発)).

[CONTRIBUTING.md](./CONTRIBUTING.md) をご覧ください。要点は、プッシュする前に `pnpm check` を実行することです。[開発](#development--開発)もご覧ください。

Please follow the [code of conduct](./CODE_OF_CONDUCT.md).

[行動規範](./CODE_OF_CONDUCT.md)に従ってください。

## Changes / 変更履歴

See [CHANGELOG.md](./CHANGELOG.md).

[CHANGELOG.md](./CHANGELOG.md) をご覧ください。

The latest release, 2.18.0, adds French to the games, their words and the command line.

最新リリースの2.18.0で、ゲーム、ゲーム中の表示文、コマンドラインにフランス語を追加しました。

## Licence / ライセンス

[MIT](./LICENSE) © John Morris The card artwork and the sounds that ship are CC0 or public domain: the English pattern's court cards are by Dmitry Fomin, the realistic deck is Byron Knoll's, and the card sounds are from Kenney's Casino Audio. [docs/credits.md](docs/credits.md) says where each came from and when it was checked.

ライセンスは [MIT](./LICENSE) です。著作権者は上記のとおりです。同梱するカードの絵と音は CC0 またはパブリックドメインです。イングリッシュパターンの絵札と写実的な絵柄のデッキは、それぞれ上に記載した作者の作品です。カードの音は上記の Casino Audio から採っています。[docs/credits.md](docs/credits.md) にそれぞれの出典と確認日を載せています。
