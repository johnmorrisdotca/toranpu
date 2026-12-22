---
title: Features and API overview
section: explanation
order: 15
description: Every feature, what a developer gets, the entry points and the calls to learn first.
---

## Features

- **Twelve games, complete.** Every rule a table argues about is in: Hearts'
  pass and shooting the moon, Spades' nil and bags, Euchre's bowers and stick
  the dealer, Cribbage's pegging and the show, Oh Hell's hook on the dealer's
  bid, Gin Rummy's layoffs and undercuts, President's card swaps, Big Two's
  five-card hands, and War down to the wars inside wars. [The twelve
  games](../games.md) says which rules are played, with a source for each.
- **A computer for every seat.** Each game has its own player, which sees
  only what its seat could see: its hand, the table and everything said
  aloud. It never peeks, and the tests hold it to that.
- **One interface for all of them.** Every game answers the same questions
  (`moves`, `play`, `toPlay`, `computer`, `over`, `winners`), so one table,
  one bot runner or one test harness plays any of them.
- **Seeded deals.** A game is its seed and its moves. The same seed deals the
  same cards on every device, for ever.
- **Saved games.** As a one-line code, as JSON with a format number, as a
  record in words and as CSV. What is read back is played through the rules
  again, so a tampered save is refused rather than trusted.
- **Every move in words**, in English, Japanese and French: "Play Q♠",
  "愛子にクイーンを聞く", "Jouer Q♠".
- **The deck on its own.** Fifty-two card objects, a seeded shuffle, dealing,
  one-character codes (a whole deck is a 52-letter string) and card names.
- **A command line.** `toranpu deal`, `toranpu play hearts`, `toranpu check`.
- **Card sounds**, recorded from real cards: shuffle, deal, turn over, play,
  gather and fan, off until a table asks.
- **A hand on any page**: `<toranpu-hand>`, turned face down all at once or
  one by one, or scrunched into a bundle that shows nothing, or held closed
  to open into a fan on a tap. See [Hand controls](cards-on-a-page.md#hand-controls) and
  [A closed hand](cards-on-a-page.md#a-closed-hand-that-opens-with-a-tap).
- **Embedding**: any hand on any page, as an iframe or one tag, at three
  sizes.
- **Messy piles**: `<toranpu-pile>`, a stock or a discard pile from neatly
  squared to very messy, the same every time for the same seed.
- **One card on any page**: `<toranpu-card>`, turned over by a tap, or any
  card as a picture.
- **Card designs**: plain, four colour and the traditional English pattern
  with drawn kings, queens and jacks, jokers included.
- **Card backs**, drawn as SVG: a classic red, a classic blue and ink with
  dots, recoloured or marked with a site's name.
- **Your own branding.** Card backs from your own colours, art, picture or
  logo; faces for the standard cards in your own art; and wholly new cards,
  such as a territory card with a place and a soldier, a horse or a cannon,
  by a design you register, a slot or a function. See
  [Your own branding](deck-sounds-and-designs.md#your-own-branding).
- **An optional React hook**, `useCardGame`.

### What a developer gets

- **Typed results.** TypeScript types for everything, each game's state and
  moves included, with a doc comment on every export. `rulesFor("hearts")` is
  typed with Hearts' own game and move.
- **Pure and immutable.** Plain data in, new plain data out. No classes, no
  mutation, no timers, no DOM. It runs in a browser, a worker, Node, Deno,
  Bun or a serverless function.
- **No dependencies**, ES modules, an entry point for each game, a `default`
  export condition for tools that resolve from CommonJS, and
  `sideEffects: false`, so a bundler drops what you do not import.
- **Sizes.** The deck alone is about 3 kB minified (1.4 kB gzipped). One game
  from its own entry point is 7 to 12 kB (Hearts is 9 kB, 3.5 kB gzipped).
  All twelve, with the words in three languages and the command line, are about
  95 kB (30 kB gzipped). What is drawn is apart from the games: the backs
  alone are about 2 kB gzipped, the three elements with the plain faces and
  the backs about 68 kB (21 kB gzipped), and the English pattern (166 kB
  gzipped) and the sounds (50 kB) are fetched only by a page that uses them.
- **Where it runs.** Every current browser, Node 22 and later, Deno and Bun.

The cookbook, with the output of each example, is under [Examples](../../README.md#examples--使用例).

### Entry points

| Entry point | What it holds |
| --- | --- |
| `@johnmorrisdotca/toranpu` | The twelve games, their rules and computers, saving and export, words, and the command line as a function |
| `@johnmorrisdotca/toranpu/<game>` | One game on its own: Hearts, Spades, Euchre, Cribbage, Oh Hell, Crazy Eights, Go Fish, Big Two, President, Gin Rummy, War and Stack Up, and the solitaires Klondike, FreeCell and Spider |
| `@johnmorrisdotca/toranpu/deck` | Fifty-two cards, a seeded shuffle, dealing, one-letter codes and names |
| `@johnmorrisdotca/toranpu/react` | `useCardGame`, a hook over one game |
| `@johnmorrisdotca/toranpu/card-sounds`, `/sounds` | The recorded card sounds, and their data |
| `@johnmorrisdotca/toranpu/card-backs` | The card backs as SVG, and `registerCardBack` |
| `@johnmorrisdotca/toranpu/card-faces`, `/card-faces/english`, `/card-faces/realistic` | The card faces as SVG, the designs, and `registerCardDesign` |
| `@johnmorrisdotca/toranpu/element`, `/element/define` | `<toranpu-card>`, `<toranpu-hand>` and `<toranpu-pile>` |
| `@johnmorrisdotca/toranpu/table`, `/table/define` | `<toranpu-table>`, a whole game in one tag |

### The calls to learn first

| Call | What it does |
| --- | --- |
| `newGame(kind, { players, seed, computers })` | A new game of any of the twelve, dealt from a seed |
| `rulesFor(kind)` | The game's rules: `moves`, `play`, `toPlay`, `over`, `winners`, and a computer's move |
| `playComputers(kind, game)` | Let the computers play until a person is to move, or the game is over |
| `moveText(kind, move, options?)`, `cardText(card, language?)`, `gameName(kind, language?)` | The words, in English, Japanese or French |
| `toCode`, `toJSON`, `toText`, `toCSV` and `fromCode`, `fromJSON` | A game kept, and read back by replaying it |
| `shuffledDeck(seed)`, `dealRound(deck, hands, each)` | The deck on its own |
| `cardFaceSvg(card, options?)`, `cardBackSvg(back, options?)` | A card as SVG text |
| `<toranpu-table>`, `<toranpu-hand>`, `<toranpu-card>` | The tags |
