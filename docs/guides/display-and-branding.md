---
title: Display and brand cards
section: how-to
order: 4
description: Draw cards and backs as SVG, register your own designs, and show them with elements.
---

## Draw SVG

The [card-faces entry](entry:card-faces) draws cards as SVG or data URLs, in plain and four-colour designs. The English pattern and realistic artwork have separate entry points and can also be loaded with `loadCardDesign`. The [card-backs entry](entry:card-backs) has built-in and registered backs.

```ts
import { cardFaceSvg } from "@johnmorrisdotca/toranpu/card-faces";
import { cardBackSvg, registerCardBack, unregisterCardBack } from "@johnmorrisdotca/toranpu/card-backs";

registerCardBack("club-back", { base: "classic-blue", mark: "JM" });
console.log(cardBackSvg("club-back", { width: 80 }).slice(0, 140));
console.log(cardFaceSvg("AS", { design: "four-colour", width: 80 })?.slice(0, 140));
unregisterCardBack("club-back");
```

## Register your own design

A `CardDesign` has a name, box dimensions and artwork for each card id, and optionally a draw function, labels and a fallback. Your own card ids can be drawn, but the twelve game engines do not accept them. The drawing functions sanitise the markup and image URLs that you give them, so use these functions instead of inserting raw markup yourself.

## Put it in an element

`toranpu-card`, `toranpu-hand` and `toranpu-pile` use the same registered designs and backs. The builder previews the elements and copies the code for your page or an iframe. See [cards](../CARDS.md), [branding](../CARDS.md#your-own-branding) and [elements](../ELEMENTS.md) for all the options and methods.
