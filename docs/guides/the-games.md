---
title: The games
section: explanation
order: 11
description: The twelve card games, their rules, the three solitaires and how to find a game by kind.
---

## The games

[docs/games.md](../games.md) has the full rules of each game, with sources.
In summary:

| Game | Players | `size` (how long a game lasts) | The computer |
| --- | --- | --- | --- |
| **Hearts** | 3–4 | 50 or 100: the score that ends it, lowest wins | Passes the queen of spades and the high cards that could force it to take her, avoids taking tricks, and discards the queen as soon as it is safe |
| **Spades** | 4, partners | 200, 300 or 500 to win | Bids what its hand is worth, bids nil only with a very weak hand, avoids bags once the contract is made, and protects its partner's nil |
| **Euchre** | 4, partners | 5 or 10 to win | Counts the bowers, high trumps and off-suit aces before choosing trumps, and leads trumps when its side chose them |
| **Cribbage** | 2 | 61 or 121 to win | Keeps the four cards with the best average score over all possible starters, allowing for whose crib gets the other two; pegs for points and never leads a five |
| **Oh Hell** | 3–4 | 7 deals (one card up to seven) or 13 (and back down), highest score wins | Estimates tricks from high and long trumps and off-suit aces, and bids as close as the rules allow; wins tricks as cheaply as it can until it makes its bid, then discards dangerous cards |
| **Crazy Eights** | 2–7 | 50, 100 or 200 to win | Saves its eights, keeps play in its longest suit, and gets rid of high-scoring cards |
| **Go Fish** | 2–6 | 1: a single deal | Remembers every question and answer, and asks a player it knows has the rank |
| **Big Two** | 2–4 | 1, 3 or 5 deals, fewest points wins | Plays low cards first, beats as cheaply as possible without breaking up pairs, and saves aces and twos for the end |
| **President** | 3–8 | 3, 5 or 7 rounds, most points wins | Returns its lowest cards, leads low, and saves twos and aces |
| **Gin Rummy** | 2 | 50, 100 or 150 to win | Takes the discard only if it completes a meld, discards to leave the least deadwood, avoids cards the opponent is collecting, and knocks as soon as it can |
| **War** | 2 | 25, 50, 100, 200 or 1000 turns; most cards wins when they run out | Turns the cards over, which is the only move, so a table of computers plays itself |
| **Stack Up** | 2–6 | A stock pile of 10, 15 or 20 cards; first to empty it wins | Plays the stock card whenever it can, builds towards it, uses a wild only when necessary, and stacks discards in descending order |

In games, a card is a two-letter id: rank `A 2 3 4 5 6 7 8 9 T J Q K`, then suit
`S H D C`. `"QS"` is the queen of spades and `"TD"` the ten of diamonds. Stack
Up has its own deck: `"n01"` to `"n12"` and the wild `"nw"`.

Moves are small objects, one shape per kind of action:

| Game | Moves |
| --- | --- |
| Hearts | `{ pass: [a, b, c] }`, `{ play: card }` |
| Spades | `{ bid: n }` (0 is nil), `{ play: card }` |
| Euchre | `{ order: true }`, `{ pass: true }`, `{ call: suit }`, `{ discard: card }`, `{ play: card }` |
| Cribbage | `{ crib: [a, b] }`, `{ play: card }` |
| Oh Hell | `{ bid: n }`, `{ play: card }` |
| Crazy Eights | `{ play: card, suit? }` (the suit named with an eight), `{ draw: true }`, `{ pass: true }` |
| Go Fish | `{ ask: seat, rank }` |
| Big Two | `{ play: cards }`, `{ pass: true }` |
| President | `{ give: cards }`, `{ play: cards }`, `{ pass: true }` |
| Gin Rummy | `{ draw: "stock" }`, `{ draw: "discard" }`, `{ discard: card }`, `{ knock: card }` |
| War | `{ turn: true }` |
| Stack Up | `{ play: card, from: "hand" \| "stock", to: pile }`, `{ play: card, from: "discard", pile, to: pile }`, `{ discard: card, to: pile }`, `{ pass: true }` |

`rules.moves(game)` lists every legal move for the current player, so your
interface does not need to know the rules.

## Every game's rules

All games implement the `CardGameRules` type (`start`, `moves`, `play`, `toPlay`, `computer`, `over`, `winners`, `encode` and `decode`). One table, bot runner or test harness can therefore play any of them.

The options, the attributes, every example and the tables are in [docs/RULES-API.md](../RULES-API.md#every-games-rules).

## Solitaire: Klondike, FreeCell and Spider

Each solitaire has its own entry point (`@johnmorrisdotca/toranpu/klondike`, `/freecell` and `/spider`), with the layout as plain data, the rules as pure functions, seeded deals, moves encoded as a short string, a solver and tap handling.

The options, the attributes, every example and the tables are in [docs/RULES-API.md](../RULES-API.md#solitaire-klondike-freecell-and-spider).

## Find games by kind

`findGames("trick taking")` searches all fifteen games in English, Japanese
and French. From a terminal, try `toranpu games hand shedding`. Each result
includes tag IDs. See [the game catalogue](../API.md#the-game-catalogue) for
labels, filters and counts.
