---
title: Features and API overview
section: explanation
order: 15
description: Every feature, what a developer gets, the entry points and the calls to learn first.
---

## Features

- **Twelve complete games.** The rules that players often argue about are all there: Hearts'
  pass and shooting the moon, Spades' nil and bags, Euchre's bowers and stick
  the dealer, Cribbage's pegging and the show, Oh Hell's hook on the dealer's
  bid, Gin Rummy's layoffs and undercuts, President's card swaps, Big Two's
  five-card hands, and repeated wars in War. [The twelve games](../games.md)
  describes the rules of each game, with sources.
- **A computer for every seat.** Each game has its own player, which sees
  only what its seat could see: its hand, the table and everything public.
  Tests check that it cannot see other hands.
- **One interface for all of them.** Every game has the same functions
  (`moves`, `play`, `toPlay`, `computer`, `over`, `winners`), so one table,
  one bot runner or one test harness plays any of them.
- **Seeded deals.** The same seed always deals the same cards on every device.
- **Saved games.** A one-line code, JSON with a format number, a readable
  record or CSV. Loading replays every move under the rules, so a save with an
  illegal move is rejected.
- **Text for every move**, in English, Japanese and French: "Play Q♠",
  "愛子にクイーンを聞く", "Jouer Q♠".
- **The deck on its own.** Fifty-two card objects, a seeded shuffle, dealing,
  one-character codes (a whole deck is a 52-letter string) and card names.
- **A command line.** `toranpu deal`, `toranpu play hearts`, `toranpu check`.
- **Card sounds**, recorded from real cards: shuffle, deal, turn over, play,
  gather and fan. They are off until you turn them on.
- **A hand on any page**: `<toranpu-hand>`. Turn it face down all at once or
  one by one, gather it into a bundle that hides the cards, or start it closed
  and open it into a fan with a tap. See [Hand controls](cards-on-a-page.md#hand-controls) and
  [A closed hand](cards-on-a-page.md#a-closed-hand-that-opens-with-a-tap).
- **Embedding**: put a hand on any page with an iframe or one tag, in three
  sizes.
- **Messy piles**: `<toranpu-pile>`, a stock or discard pile from neat to very
  messy. The same seed gives the same layout.
- **One card on any page**: `<toranpu-card>`, which can turn over on a tap, or
  any card as an image.
- **Card designs**: plain, four colour, the traditional English pattern with
  illustrated kings, queens and jacks, and a realistic deck. Jokers included.
- **Card backs** in SVG: a classic red, a classic blue and ink with dots. You
  can recolour them or add your site's name.
- **Your own branding.** Card backs from your own colours, art, picture or
  logo; your own art for the standard cards; and new cards, such as a territory
  card with a place and a soldier, a horse or a cannon. Use a registered
  design, a slot or a function. See
  [Your own branding](deck-sounds-and-designs.md#your-own-branding).
- **An optional React hook**, `useCardGame`.

### What a developer gets

- **TypeScript types** for everything, including each game's state and moves,
  with a doc comment on every export. `rulesFor("hearts")` returns types for
  Hearts games and moves.
- **Pure and immutable.** The rules take plain data and return new plain data,
  with no classes, mutation, timers or DOM. They run in a browser, a worker,
  Node, Deno, Bun or a serverless function.
- **No dependencies**, ES modules, an entry point for each game, a `default`
  export condition for tools that resolve from CommonJS, and
  a `sideEffects` list, so a bundler can remove what you do not import.
- **Sizes.** The deck alone is about 3 kB minified (1.4 kB gzipped). A single
  game from its own entry point is 5 to 10 kB (Hearts is 9 kB, 3.6 kB
  gzipped). The main entry, with all twelve games, three languages and the
  command line, is about 148 kB (46 kB gzipped). The drawing code is separate:
  the card backs are about 3.5 kB gzipped, and the three elements with the
  plain faces and backs are about 116 kB (35 kB gzipped). The English pattern
  (164 kB gzipped) and the sounds (50 kB) are downloaded only by pages that use
  them.
- **Where it runs.** Current browsers, Node 22 and later, Deno and Bun.

Examples with their output are under [Examples](../../README.md#examples--使用例).

### Entry points

| Entry point | What it contains |
| --- | --- |
| `@johnmorrisdotca/toranpu` | The twelve games, their rules and computers, saving and export, words, and the command line as a function |
| `@johnmorrisdotca/toranpu/<game>` | One game on its own: Hearts, Spades, Euchre, Cribbage, Oh Hell, Crazy Eights, Go Fish, Big Two, President, Gin Rummy, War and Stack Up, and the solitaires Klondike, FreeCell and Spider |
| `@johnmorrisdotca/toranpu/deck` | Fifty-two cards, a seeded shuffle, dealing, one-letter codes and names |
| `@johnmorrisdotca/toranpu/react` | `useCardGame`, a hook over one game |
| `@johnmorrisdotca/toranpu/card-sounds`, `/sounds` | The card sound player, and the recordings |
| `@johnmorrisdotca/toranpu/card-backs` | The card backs as SVG, and `registerCardBack` |
| `@johnmorrisdotca/toranpu/card-faces`, `/card-faces/english`, `/card-faces/realistic` | The card faces as SVG, the designs, and `registerCardDesign` |
| `@johnmorrisdotca/toranpu/element`, `/element/define` | `<toranpu-card>`, `<toranpu-hand>` and `<toranpu-pile>` |
| `@johnmorrisdotca/toranpu/table`, `/table/define` | `<toranpu-table>`, a whole game in one tag |

### The calls to learn first

| Call | What it does |
| --- | --- |
| `newGame(kind, { players, seed, computers })` | A new game of any of the twelve, dealt from a seed |
| `rulesFor(kind)` | The game's rules: `moves`, `play`, `toPlay`, `over`, `winners`, and a computer's move |
| `playComputers(kind, game)` | Play computer turns until it is a person's turn or the game is over |
| `moveText(kind, move, options?)`, `cardText(card, language?)`, `gameName(kind, language?)` | The words, in English, Japanese or French |
| `toCode`, `toJSON`, `toText`, `toCSV` and `fromCode`, `fromJSON` | Save a game, and load it by replaying it |
| `shuffledDeck(seed)`, `dealRound(deck, hands, each)` | Shuffle and deal the deck |
| `cardFaceSvg(card, options?)`, `cardBackSvg(back, options?)` | A card as SVG text |
| `<toranpu-table>`, `<toranpu-hand>`, `<toranpu-card>` | The tags |
