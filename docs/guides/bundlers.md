---
title: Vite and webpack
section: how-to
order: 19
description: Install the package and show a hand in a Vite or webpack project.
---

Install it.

```sh
npm install @johnmorrisdotca/toranpu
```

## Vite

The page.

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

The script. Vite builds this entry with no configuration.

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

The entry script. It creates the element with the DOM API, so no HTML is needed.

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

The configuration.

```js no-check
import { fileURLToPath } from "node:url";

export default {
  mode: "production",
  entry: "./src/index.js",
  output: { path: fileURLToPath(new URL("./dist", import.meta.url)), filename: "main.js" },
};
```
