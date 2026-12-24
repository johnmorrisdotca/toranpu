---
title: 通常の HTML と CDN
section: how-to
order: 18
description: jsDelivr か unpkg の script タグ1つで、ページに手札を表示します。
---

ビルドは要りません。CDN のモジュールの script 1つで `<toranpu-hand>` 要素が登録され、要素は属性に書いたカードを描きます。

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
- アドレスにはメジャーバージョン（`@2`）を入れます。使い方が変わるリリースは、自分で選んだときだけ入ります。
- カードは `AS KH 10D` のような記号で書きます（`TS` はスペードの10です）。
