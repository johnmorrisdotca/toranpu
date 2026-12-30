---
title: カードの埋め込み・React
section: how-to
order: 6
description: カードのタグを登録し、ビルダーを使い、Reactのフックでテーブルを動かします。
---

## タグを登録する

要素の定義用エントリーでカード、手札、山札を登録します。テーブルの定義は別です。基本エンジンだけでは登録されません。

```ts no-run
import "@johnmorrisdotca/toranpu/element/define";

const hand = document.createElement("toranpu-hand");
hand.setAttribute("cards", "AS KH TD");
hand.setAttribute("back", "classic-blue");
hand.setAttribute("design", "four-colour");
document.body.append(hand);
console.log(hand.getAttribute("cards"));
```

## ビルダーを使う

[カードビルダー](https://johnmorrisdotca.github.io/toranpu/builder.html?lang=ja)で手札、カード1枚、カードの山から選びます。大きさとデザインを選び、プレビューで確認します。**コード**では、カスタム要素、iframe、ESモジュール、React 19、Vue、Svelte、Angular、HTML、iframe URLから選べます。カード1枚を選ぶと、**画像**でSVG画像のタグも使えます。

**コードをコピー**で、選んだコードをコピーします。**埋め込みページを開く**を押すと、設定したカードが表示されます。**このカードへのリンクをコピー**で、設定と選んだタブをリンクに保存できます。**最初からやり直す**で、今選んでいる手札、カード1枚、カードの山の設定を初期値に戻します。

iframeのページはパラメーターを検証します。コールバックや独自の描画処理は、自分のコードに書きます。プロパティとメッセージは[要素とイベント（英語）](../../ELEMENTS.md)で説明しています。

## 状態のフックを使う

Reactフックはゲームとコンピューターの待ち時間を管理し、描画はコンポーネントが行います。設定を渡し、本来の可能な手を表示します。設定を変えて始め直す場合は明示的にrestartを使います。

```ts no-run
import { createElement } from "react";
import { moveText } from "@johnmorrisdotca/toranpu";
import { useCardGame } from "@johnmorrisdotca/toranpu/react";

const setup = { players: ["You", "Aki", "Ben", "Cy"], computers: [false, true, true, true], seed: 42 };
export function Table() {
  const table = useCardGame("hearts", setup);
  return createElement("div", null, ...table.moves.map((move, index) =>
    createElement("button", { key: index, onClick: () => table.play(move) }, moveText("hearts", move))));
}
```

## 音と片付け

音は必要になってから読み込み、切ったままにもできます。要素を外すと処理が片付けられ、Reactはアンマウント時に待機中の手を取り消します。自分で作った音のハンドルはcloseを呼んでください。
