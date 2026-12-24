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

Choose a card, hand or pile, preview it and copy the code, as a module, element, iframe, framework component or plain HTML. The builder stores the setup in its URL, and the iframe pages validate their parameters. Callbacks and custom renderers must be written in your own code. [Elements and events](../ELEMENTS.md) describes the properties and messages.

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
