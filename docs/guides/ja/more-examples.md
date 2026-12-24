---
title: その他の使用例
section: tutorial
order: 16
description: 最小限のページから見た目の変更まで、コピーして使える短い例です。
---

## API だけで使う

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

## HTML だけで使う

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

バンドラーは不要です。`dist` の各ファイルは ES モジュールで、パッケージの外からインポートするものはありません。

## 最小限のページ

ファイルに保存して開いてください。スクリプト1つとタグ1つで、テーブルを囲んでコンピューター相手にハーツを遊べます。配り方はシードで決まるので、誰がページを開いても同じカードが配られます。

```html
<!doctype html>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Hearts</title>
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/toranpu@2/dist/table-define.js"></script>
<toranpu-table game="hearts" players="4" seed="2026"></toranpu-table>
```

## カードを画像にする

カードはフォントを使わず SVG のテキストとして書き出します。ドラッグや長押しで文字を選択できず、スクリーンリーダー用の名前が付いています。

```ts
import { cardBackSvg } from "@johnmorrisdotca/toranpu/card-backs";
import { cardFaceSvg } from "@johnmorrisdotca/toranpu/card-faces";

const queen = cardFaceSvg("QS")!;
console.log(queen.startsWith("<svg"), queen.includes('aria-label="queen of spades"'));     // → true true
console.log(cardBackSvg("classic-blue", { width: 70 }).includes('width="70"'));          // → true
```

## ソリティアで一人遊び

クロンダイク、フリーセル、スパイダーにはそれぞれエントリーポイントがあります。場は単純なデータで表し、同じシードならどこでも同じカードが配られ、ソルバーも使えます。これはシード2026の最初の配りです。

```ts
import { dealKlondike, dealOfSeed, deckOf, movesFrom } from "@johnmorrisdotca/toranpu/klondike";

const table = dealKlondike(deckOf(dealOfSeed(2026))!, { draw: 1, passes: Infinity });
console.log(movesFrom(table).length);                        // → 2
```

## ターミナルで使う

```sh
npx @johnmorrisdotca/toranpu deal --hands 2 --each 5 --seed 42
```

```text
Seat 1: 3♣ 2♥ K♣ 7♠ 10♦
Seat 2: 9♣ K♥ 9♦ J♣ 5♣
Left: J♥ 3♠ A♥ 4♥ 2♣ Q♣ …
```

残りのカードの一覧は `…` で省略します。`toranpu games` は12種類のゲームを一覧にし、`toranpu play hearts --seed 42` はコンピューター同士で最後まで対戦させ、`toranpu check` は保存したゲームを確かめます。詳しくは[コマンドライン](words-export-and-command-line.md#コマンドライン)をご覧ください。

## 独自のカード

サイト独自の裏面や表面、まったく新しいカードも、標準のカードと同じ方法で描けます。[独自のブランド](deck-sounds-and-designs.md#独自のブランド)をご覧ください。

```ts no-run
import { registerCardDesign } from "@johnmorrisdotca/toranpu/card-faces";

registerCardDesign({
  name: "frontier",
  box: [100, 140],
  art: { KS: '<svg viewBox="0 0 100 140"><rect width="100" height="140" rx="8" fill="#f3e6c8"/></svg>' },   // a face for a standard card, as SVG
});
```

## 好みの見た目にする

デモの色はすべて CSS 変数で指定します。カードの裏面に使える変数は [docs/theming.md](../../theming.md) の表に載っています。

```css
toranpu-table { --toranpu-focus: #d4a017; }
```
