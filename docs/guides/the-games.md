---
title: The games
section: explanation
order: 11
description: The twelve card games, their rules, the three solitaires and how to find a game by kind.
---

## The games

[docs/games.md](../games.md) has each game's rules in full, in our own
words, with a source. In short:

| Game | Players | `size` (how long a game lasts) | The computer |
| --- | --- | --- | --- |
| **Hearts** | 3–4 | 50 or 100: the score that ends it, lowest wins | Passes the queen of spades and the cards that catch her, ducks tricks, dumps the queen as soon as it is safe |
| **Spades** | 4, partners | 200, 300 or 500 to win | Bids what its hand is worth, nil only on a hand of nothing, ducks bags once the contract is made, covers its partner's nil |
| **Euchre** | 4, partners | 5 or 10 to win | Weighs the bowers, trump honours and outside aces before making trump, leads trump when its side made it |
| **Cribbage** | 2 | 61 or 121 to win | Keeps the four worth most over every possible starter, counting its throw for or against its crib; pegs for points and never leads a five |
| **Oh Hell** | 3–4 | 7 deals (one card up to seven) or 13 (and back down), highest score wins | Bids the tricks its high and long trumps and outside aces should take, the nearest it may; takes tricks as cheaply as it can until its bid is made, then sheds its dangerous cards |
| **Crazy Eights** | 2–7 | 50, 100 or 200 to win | Saves its eights, stays in its longest suit, sheds its points |
| **Go Fish** | 2–6 | 1: a single deal | Remembers everything asked and answered, and asks whoever it knows holds the rank |
| **Big Two** | 2–4 | 1, 3 or 5 deals, fewest points wins | Sheds low cards first, beats cheaply without breaking up pairs, holds its aces and twos for the end |
| **President** | 3–8 | 3, 5 or 7 rounds, most points wins | Hands back its lowest cards, leads low, keeps its twos and aces back |
| **Gin Rummy** | 2 | 50, 100 or 150 to win | Takes the discard only into a meld, throws the card that leaves least deadwood, never feeds the other player's melds, knocks as soon as it may |
| **War** | 2 | 25, 50, 100, 200 or 1000 turns, the most cards winning when they run out | Turns the cards over: there is nothing else to do, so a table of computers plays itself |
| **Stack Up** | 2–6 | A stock pile of 10, 15 or 20 cards: the first to play it all wins | Plays the stock card whenever it can, builds towards it, spends a wild only when it must, and discards downwards so the piles run in order |

Cards are two-letter ids in play: rank `A 2 3 4 5 6 7 8 9 T J Q K`, then suit
`S H D C`. `"QS"` is the queen of spades and `"TD"` the ten of diamonds. Stack
Up has a deck of its own: `"n01"` to `"n12"` and the wild `"nw"`.

Moves are small objects, one shape per kind of action:

| Game | Moves |
| --- | --- |
| Hearts | `{ pass: [a, b, c] }`, `{ play: card }` |
| Spades | `{ bid: n }` (0 is nil), `{ play: card }` |
| Euchre | `{ order: true }`, `{ pass: true }`, `{ call: suit }`, `{ discard: card }`, `{ play: card }` |
| Cribbage | `{ crib: [a, b] }`, `{ play: card }` |
| Oh Hell | `{ bid: n }`, `{ play: card }` |
| Crazy Eights | `{ play: card, suit? }` (the suit an eight calls), `{ draw: true }`, `{ pass: true }` |
| Go Fish | `{ ask: seat, rank }` |
| Big Two | `{ play: cards }`, `{ pass: true }` |
| President | `{ give: cards }`, `{ play: cards }`, `{ pass: true }` |
| Gin Rummy | `{ draw: "stock" }`, `{ draw: "discard" }`, `{ discard: card }`, `{ knock: card }` |
| War | `{ turn: true }` |
| Stack Up | `{ play: card, from: "hand" \| "stock", to: pile }`, `{ play: card, from: "discard", pile, to: pile }`, `{ discard: card, to: pile }`, `{ pass: true }` |

`rules.moves(game)` always lists every move the player to move may make, so a
table never needs to know the rules to offer them.

## Every game's rules

Every game answers the same questions through one `CardGameRules` type (`start`, `moves`, `play`, `toPlay`, `computer`, `over`, `winners`, and the keeping functions), so one table, one bot runner or one test harness plays any of them, and a board needs no rule of its own.

The options, the attributes, every example and the tables are in [docs/RULES-API.md](../RULES-API.md#every-games-rules).

## Solitaire: Klondike, FreeCell and Spider

Three games played alone, each its own entry point (`@johnmorrisdotca/toranpu/klondike`, `/freecell` and `/spider`): the table as plain data, the rules as pure functions, a seed that deals the same cards everywhere, its moves written as a short string, a solver, and what a tap on a card means.

The options, the attributes, every example and the tables are in [docs/RULES-API.md](../RULES-API.md#solitaire-klondike-freecell-and-spider).

## Find games by kind

`findGames("trick taking")` searches all fifteen games in English, Japanese
and French. From a terminal, try `toranpu games hand shedding`. Each result
carries tag IDs. See [the game catalogue](../API.md#the-game-catalogue) for
labels, filters and counts.
