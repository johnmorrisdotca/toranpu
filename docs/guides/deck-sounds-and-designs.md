---
title: Deck, sounds and card designs
section: how-to
order: 12
description: Use the deck, play card sounds, and choose or make card backs and faces.
---

## The deck

```ts
import { cardName, cardShortName, dealRound, shuffledDeck, writeCards } from "@johnmorrisdotca/toranpu/deck";

const deck = shuffledDeck(42);                  // [{ suit: "clubs", rank: 3 }, …]: the same order for seed 42, always
const { hands, rest } = dealRound(deck, 4, 5);  // four hands of five, dealt one card at a time round the table
cardName(hands[0][0]);                          // "three of clubs"
hands[0].map(cardShortName).join(" ");          // "3♣ K♣ 10♦ A♥ 2♦"
rest.length;                                    // 32
writeCards(deck);                               // "pvOZziGxjrXCNQoybFwJnDstTEelhRBaPAVuSHLdkKUmcMYIgqWf": a letter a card
```

A card is `{ suit, rank }`, with the ace as rank 1 and the king as 13. A deck
is written as fifty-two letters, `A`–`Z` then `a`–`z`, in the order of a fresh
pack (spades, hearts, diamonds, clubs, each ace to king), so a deal is safe in
an address, a JSON body and a file name.

## Card sounds

Recordings of real cards for a table to play: the deck shuffled, a card dealt, turned over or laid down, a trick gathered in, a hand fanned. Nothing sounds unless a table asks, and nothing is fetched until the first sound (`@johnmorrisdotca/toranpu/card-sounds`).

The options, the attributes, every example and the tables are in [docs/CARDS.md](../CARDS.md#card-sounds).

## Card backs

One home for the backs of the cards, for every card game in the family: three backs drawn as SVG in the same 100 by 140 box as every card (a classic red, a classic blue and ink with dots), recoloured, marked with a site's name, or made from your own art (`@johnmorrisdotca/toranpu/card-backs`).

The options, the attributes, every example and the tables are in [docs/CARDS.md](../CARDS.md#card-backs).

## Card designs

The faces of the cards, drawn as SVG in the same box as the backs: plain (the default), four colour, the traditional English pattern with drawn kings, queens and jacks, and a realistic deck. A card is a picture, never text: its letters cannot be selected by a drag or a long press (`@johnmorrisdotca/toranpu/card-faces`).

The options, the attributes, every example and the tables are in [docs/CARDS.md](../CARDS.md#card-designs).

## Your own branding

A site's own cards: its own backs, its own faces for the standard cards, and cards no deck has, drawn, turned over and laid out in hands, piles and tables like the standard ones. No maker's trademark or branded design ships with Toranpu. The artwork that does ship is drawn for it, or is CC0 or public domain; [docs/credits.md](../credits.md) names each artist.

The options, the attributes, every example and the tables are in [docs/CARDS.md](../CARDS.md#your-own-branding).
