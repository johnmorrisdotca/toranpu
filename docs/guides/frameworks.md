---
title: React, Vue, Svelte and Angular
section: how-to
order: 21
description: Show a hand with the package's element in React, Vue, Svelte or Angular.
---

`<toranpu-hand>` is an ordinary custom element, so every framework can render it. Importing `element/define` registers it. To play a game from React state, see [Embed cards or use React](embed-and-react.md).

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

Mount it as usual.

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

Tell Vue that the tag is not one of its components.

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

The package touches nothing in the page when it is imported where there is no page, so these components render on a server too. In Next.js's App Router the component file starts with `"use client"`.
