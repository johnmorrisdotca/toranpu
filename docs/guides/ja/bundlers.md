---
title: Vite と webpack
section: how-to
order: 19
description: パッケージをインストールして、Vite か webpack のプロジェクトで手札を表示します。
---

まずインストールします。

```sh
npm install @johnmorrisdotca/toranpu
```

## Vite

ページです。

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Toranpu with Vite</title>
  </head>
  <body>
    <div id="toranpu"></div>
    <script type="module" src="./main.ts"></script>
  </body>
</html>
```

スクリプトです。Vite は設定なしでこの入口をビルドできます。

```ts no-check
import "@johnmorrisdotca/toranpu/element/define";

const hand = document.createElement("toranpu-hand");
for (const [name, value] of Object.entries({
  cards: "AS KH QD JC TS",
  size: "medium",
  lang: "en",
}))
  hand.setAttribute(name, value);
document.querySelector("#toranpu")!.append(hand);
```

## webpack

入口のファイルです。要素は DOM で作るので、HTML は要りません。

```js no-check
import "@johnmorrisdotca/toranpu/element/define";

const hand = document.createElement("toranpu-hand");
for (const [name, value] of Object.entries({
  cards: "AS KH QD JC TS",
  size: "medium",
  lang: "en",
}))
  hand.setAttribute(name, value);
document.body.append(hand);
```

設定ファイルです。

```js no-check
import { fileURLToPath } from "node:url";

export default {
  mode: "production",
  entry: "./src/index.js",
  output: { path: fileURLToPath(new URL("./dist", import.meta.url)), filename: "main.js" },
};
```
