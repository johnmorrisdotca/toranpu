---
title: Embed cards or use React
section: how-to
order: 6
description: Register the card elements, use the builder, and run a game from a React hook.
---

## Register the elements

Importing `element/define` registers the card, hand and pile elements. The table has a separate entry point. Importing a game engine registers nothing.

```ts no-run
import "@johnmorrisdotca/toranpu/element/define";

const hand = document.createElement("toranpu-hand");
hand.setAttribute("cards", "AS KH TD");
hand.setAttribute("back", "classic-blue");
hand.setAttribute("design", "four-colour");
document.body.append(hand);
console.log(hand.getAttribute("cards"));
```

## Use the builder

In the [card builder](https://johnmorrisdotca.github.io/toranpu/builder.html), choose a hand, one card or a pile. Set the size and design and check the preview. Under **The code**, choose Custom element, iframe, ES module, React 19, Vue, Svelte, Angular, Plain HTML or iframe URL. For one card, **Image** gives you an SVG image tag.

**Copy code** copies the selected example. **Open the embed page** shows the cards with your settings. **Copy a link to these cards** saves the settings and the selected tab in the link. **Start again** resets the settings for the current hand, card or pile.

The iframe pages validate their parameters. Write callbacks and custom renderers in your own code. [Elements and events](../ELEMENTS.md) describes the properties and messages.

## Use the state hook

The React hook holds the game and times the computer turns; your component draws it. Pass it the game setup and render the legal moves that it returns. To apply a new setup, restart the game.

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

## Sound and disposal

Sounds are loaded only when first requested. Removed elements clean up after themselves, and the hook cancels a pending computer turn on unmount. If you create a sound player yourself, call `close()` when you are done.
