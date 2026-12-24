---
title: Card representations and layouts
section: explanation
order: 8
description: Know the three ways a card is written, and keep layout and spoken names apart from game state.
---

## Three representations

The deck entry uses `{ suit, rank }` objects: named suits and ranks 1–13. The twelve games use short card ids such as `AS`, `KH` and `TD`. The solitaires use numbers 0–51 in suit and rank order; Spider repeats the selected suits to make its 104-card deck. Use the package's conversion functions to convert between these forms.

```ts
import { cardFromId, cardId, cardIndex, dealRound, shuffledDeck } from "@johnmorrisdotca/toranpu/deck";
import { cardOfId } from "@johnmorrisdotca/toranpu";

const card = cardFromId("AS")!;
console.log(card, cardId(card), cardIndex(card));
console.log(cardOfId("AS"));
console.log(dealRound(shuffledDeck(42), 4, 5).hands.map((hand) => hand.length));
```

## Layout is not game state

A hand or pile layout is a set of drawing coordinates and rotations. Sorting, shuffling, parting and tossing cards on screen do not apply game rules. A card id from your own design can be drawn, but the game engines, which use the standard deck, do not accept it.

## Accessible descriptions

Use the card and move text for labels, and show suits by shape as well as colour, as the built-in designs do. The four-colour design changes only the display, not the suits. For a standard card, `faceName` (from the drawing entry) and `cardText` (from the game entry) both return its name.
