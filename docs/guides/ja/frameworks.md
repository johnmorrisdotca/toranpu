---
title: React、Vue、Svelte、Angular
section: how-to
order: 21
description: React、Vue、Svelte、Angular で、パッケージの要素を使って手札を表示します。
---

`<toranpu-hand>` は普通のカスタム要素なので、どのフレームワークでも表示できます。`element/define` を読み込むと登録されます。React の状態管理を使ってゲームを遊ぶ方法は、[カードの埋め込み・React](embed-and-react.md)をご覧ください。

## React

`Hand.tsx`

```tsx
import "@johnmorrisdotca/toranpu/element/define";
import { createElement } from "react";

export function Hand() {
  return createElement("toranpu-hand", {
    cards: "AS KH QD JC TS",
    size: "medium",
    lang: "en",
  });
}
```

いつもどおりマウントします。

```tsx
import { createRoot } from "react-dom/client";
import { Hand } from "./Hand";

createRoot(document.getElementById("app")!).render(<Hand />);
```

## Vue

`Hand.vue`

```vue
<script setup lang="ts">
import "@johnmorrisdotca/toranpu/element/define";

const hand = {
  cards: "AS KH QD JC TS",
  size: "medium",
  lang: "en",
};
</script>

<template>
  <toranpu-hand v-bind="hand"></toranpu-hand>
</template>
```

```ts no-check
import { createApp } from "vue";
import Hand from "./Hand.vue";

createApp(Hand).mount("#app");
```

このタグが Vue のコンポーネントではないことを、設定で Vue に伝えます。

```js no-check
import vue from "@vitejs/plugin-vue";

// `toranpu-hand` is the package's element, not a Vue component.
export default {
  plugins: [vue({ template: { compilerOptions: { isCustomElement: (tag) => tag === "toranpu-hand" } } })],
};
```

## Svelte

`Hand.svelte` (Svelte 5)

```svelte
<script lang="ts">
  import "@johnmorrisdotca/toranpu/element/define";

  const hand = {
    cards: "AS KH QD JC TS",
    size: "medium",
    lang: "en",
  };
</script>

<toranpu-hand {...hand}></toranpu-hand>
```

```ts no-check
import { mount } from "svelte";
import Hand from "./Hand.svelte";

mount(Hand, { target: document.getElementById("app")! });
```

## Angular

`hand.component.ts`

```ts no-check
import { Component, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import "@johnmorrisdotca/toranpu/element/define";

@Component({
  selector: "app-hand",
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `<toranpu-hand
    [attr.cards]="hand['cards']"
    [attr.size]="hand['size']"
    [attr.lang]="hand['lang']"
  ></toranpu-hand>`,
})
export class HandComponent {
  hand = {
    cards: "AS KH QD JC TS",
    size: "medium",
    lang: "en",
  };
}
```

```ts no-check
import "@angular/compiler";
import { provideZonelessChangeDetection } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";
import { HandComponent } from "./hand.component";

void bootstrapApplication(HandComponent, { providers: [provideZonelessChangeDetection()] });
```

## Next.js, Nuxt, SvelteKit

ページがない環境で読み込んでもこのパッケージは何もしないので、これらのコンポーネントはサーバーでも描画できます。Next.js の App Router では、コンポーネントのファイルの先頭に `"use client"` を書きます。
