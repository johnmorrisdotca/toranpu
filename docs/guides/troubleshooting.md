---
title: Troubleshooting & FAQ
section: troubleshooting
order: 9
description: Find out why a game or move is null, a card or design will not read, a save fails, or a tag or hook does not work.
---

## A game or move returns null

Each game supports its own player counts and lengths; see `CARD_GAME_TABLES`. `newGame` and the `start…` functions return null for an unsupported setup. The `play…` functions return null for an illegal move or a move in the wrong phase. A type check does not prove that a move is legal now, so choose from the engine’s list of moves and check the result.

## A card or design returns null

`cardFromCode`, `cardFromId` and `readCards` return null for input that is not a standard card. `readHand` returns null for an invalid hand. `cardFaceSvg` and `cardFaceUrl` return null when the face cannot be drawn, and `loadCardDesign` returns null when there is no design to load. `safeImageUrl` returns null for an unsafe URL. A card id from your own design is not a card in the games.

## A save or replay returns null

The `decode…` functions, `fromJSON`, `fromCode`, `recordOf` and the solitaire move, deal and replay functions return null for an invalid format or move sequence. `without` and `laid` return null if the hand does not have the cards. A Spades contract is null until the bids are complete, and `nextRound` (in Big Two and President) returns null when no seat matches.

## A solitaire function returns no move

There may be no legal move between two piles, to a foundation or from the stock. `countOnto` returns null when there is no single legal number of cards, for example onto an empty column, where the player must choose. Spider cannot deal while a column is empty or after the stock is used up. The finishing functions return null when the game cannot be finished from that position, and a solver returns null moves when it finds no solution within the budget. `topOf` returns undefined for an empty FreeCell cell.

## The element or hook does nothing

Check that you imported the right `define` entry point, that the card ids are valid and that the element has a sensible size. The hook returns no moves while a computer is playing or if the setup failed. Call it inside a React component. Audio needs a user action first and may be muted. [Elements](../ELEMENTS.md) lists the attributes, properties and events.
