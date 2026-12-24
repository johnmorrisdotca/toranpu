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
is written as 52 letters, `A`–`Z` then `a`–`z`, in new-pack order (spades,
hearts, diamonds, clubs, each ace to king), so a deal is safe to use in a URL,
a JSON body or a file name.

## Card sounds

Recordings of real cards: shuffling, dealing, turning over, laying down, gathering a trick and fanning a hand. No sound plays unless you ask for it, and nothing is downloaded until the first sound (`@johnmorrisdotca/toranpu/card-sounds`).

The options, the attributes, every example and the tables are in [docs/CARDS.md](../CARDS.md#card-sounds).

## Card backs

Three card backs in SVG, shared by every card game in the family: a classic red, a classic blue and ink with dots. You can recolour them, add your site's name or use your own art (`@johnmorrisdotca/toranpu/card-backs`).

The options, the attributes, every example and the tables are in [docs/CARDS.md](../CARDS.md#card-backs).

## Card designs

Card faces in SVG, the same size as the backs: plain (the default), four colour, the traditional English pattern with illustrated kings, queens and jacks, and a realistic deck. A drag or long press cannot select the letters on a card (`@johnmorrisdotca/toranpu/card-faces`).

The options, the attributes, every example and the tables are in [docs/CARDS.md](../CARDS.md#card-designs).

## Your own branding

Use your own backs, your own faces for the standard cards, and cards that no deck has. They are drawn, turned over and laid out in hands, piles and tables like the standard cards. Toranpu includes no trademarks or branded designs. The included artwork was drawn for it or is CC0 or public domain; [docs/credits.md](../credits.md) names each artist.

The options, the attributes, every example and the tables are in [docs/CARDS.md](../CARDS.md#your-own-branding).
