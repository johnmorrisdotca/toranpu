---
title: HTML と CDN
section: how-to
order: 18
description: jsDelivr か unpkg の script タグ1つで、ページに手札を表示します。
---

ビルドは要りません。CDN からモジュールの script タグを1つ読み込むと `<toranpu-hand>` 要素が登録され、属性に書いたカードが描かれます。

## jsDelivr

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Toranpu from jsDelivr</title>
  </head>
  <body>
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/toranpu@2/dist/element-define.js"></script>
<toranpu-hand
  cards="AS KH QD JC TS"
  size="medium"
  lang="en"
></toranpu-hand>
  </body>
</html>
```

## unpkg

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Toranpu from unpkg</title>
  </head>
  <body>
<script type="module" src="https://unpkg.com/@johnmorrisdotca/toranpu@2/dist/element-define.js"></script>
<toranpu-hand
  cards="AS KH QD JC TS"
  size="medium"
  lang="en"
></toranpu-hand>
  </body>
</html>
```

## 注意

- `<script type="module">` を使います。この要素は ES モジュールです。
- アドレスにはメジャーバージョン（`@2`）を入れます。こうすると、使い方が変わる新しいメジャーバージョンは、番号を自分で変えるまで読み込まれません。
- カードは `AS KH 10D` のような記号で書きます（`TS` はスペードの10です）。
