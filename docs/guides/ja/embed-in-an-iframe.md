---
title: iframe で埋め込む
section: how-to
order: 20
description: 自分のスクリプトを動かせないページにも、埋め込みページの iframe 1つで手札を表示できます。
---

埋め込みページの iframe を使えば、自分でコードを書く必要はありません。手札が1つ表示され、ページのスタイルの影響も受けません。

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Toranpu in an iframe</title>
  </head>
  <body>
<iframe
  src="https://johnmorrisdotca.github.io/toranpu/embed/?hand=AS+KH+QD+JC+TS&amp;size=medium&amp;lang=en"
  title="A hand of cards"
  width="360"
  height="200"
  loading="lazy"
  style="border: 0; max-width: 100%"
></iframe>
  </body>
</html>
```

## アドレス

| キー | 値 | 指定しない場合 |
| --- | --- | --- |
| `hand` | カードの記号（`AS+KH+10D` など） | 5枚 |
| `card` | `hand` の代わりに、カード1枚の記号 | なし |
| `size` | `small`, `medium`, `large` | `medium` |
| `lang` | `en`, `ja`, `fr` | 見る人の言語 |
| `design`, `back`, `back-colour`, `mark` | カードの見た目 | 要素の既定値 |
| `face-down`, `flip` | `true`, `false` | `false` |

すべてのキーと、iframe が送るメッセージは、[要素の説明（英語）](../../ELEMENTS.md#embed-a-hand)にあります。

## 注意

- iframe には `title` を付け、大きさを指定します。幅360ピクセルの枠に5枚を表示するなら、高さは `small` が160、`medium` が200、`large` が360で、クレジットの行も収まります。
- この iframe は何も保存せず、ほかのサイトから何も読み込みません。
