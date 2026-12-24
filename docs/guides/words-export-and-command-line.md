---
title: Words, saving and the command line
section: how-to
order: 14
description: Displayed text, saving and loading games, and the command line.
---

## Words

```ts
import { cardShort, cardText, gameName, gameSays, moveText } from "@johnmorrisdotca/toranpu";

gameName("president");                       // "President"
gameName("president", "ja");                 // "大富豪"
cardText("QS");                              // "queen of spades"
cardText("QS", "ja");                        // "スペードのクイーン"
cardText("QS", "fr");                        // "dame de pique"
cardShort("TD");                             // "10♦"

moveText("hearts", { play: "QS" });                                       // "Play Q♠": a button's words
moveText("hearts", { play: "QS" }, { form: "did" });                      // "plays Q♠": a record's
moveText("hearts", { pass: ["QS", "AH", "KH"] }, { form: "hidden" });     // "passes cards: 3": what the table saw
moveText("spades", { bid: 0 });                                           // "Bid nil"
moveText("crazyEights", { play: "8S", suit: "D" }, { language: "ja" });   // "8♠を出してダイヤを指定する"
moveText("crazyEights", { play: "8S", suit: "D" }, { language: "fr" });   // "Jouer 8♠ et choisir carreau"
```

| Option of `moveText` | Means | Default |
| --- | --- | --- |
| `language` | `"en"`, `"ja"` or `"fr"` | `"en"` |
| `form` | `"offer"` for a button, `"did"` for a record, `"hidden"` for what another player saw | `"offer"` |
| `players` | names by seat, for moves that name a player | "Seat 2" |

## Export and import

The full reference and examples are in the linked guide. See [Export and import](../export-and-import.md).

## The command line

```sh
npm install -g @johnmorrisdotca/toranpu    # then `toranpu`, or use npx with nothing installed
```

```text
Usage: toranpu <command> [options]

A deck of playing cards and twelve card games, dealt from a seed.

  toranpu games                     twelve games; add words to search by kind
  toranpu deal --seed 42            four hands of thirteen from a seeded shuffle
  toranpu deal -n 2 -e 5 -s 42      two hands of five, and what is left
  toranpu deal hearts --seed 42     a game's own first deal, seat by seat
  toranpu play euchre --seed 42     computers play a whole game; who won
  toranpu play hearts -s 42 --text  the same, with every move in words
  toranpu check saved.json          is this a saved game? (or --stdin)

Options:
  -s, --seed <n>       a whole number from 1; the same seed deals the same cards
  -p, --players <n>    number of players (default: the game's usual number)
      --size <n>       length of the game, in the game's own unit (see games)
  -n, --hands <n>      deal: number of hands (default: 4)
  -e, --each <n>       deal: cards per hand (default: the whole deck)
      --text           play: print every move in words
  -j, --json           print JSON (format 1)
      --csv            print CSV
      --stdin          check: read the saved game from standard input
      --lang <code>    en, ja or fr (default: your system's)
      --no-color       no colour (NO_COLOR is honoured too)
  -h, --help           this help
  -v, --version        the version

Without --seed, a random seed is chosen and printed on standard error, so you
can repeat the run. Exit codes: 0 success, 1 the request failed (for example,
an invalid saved game), 2 the command line was wrong.
```

```sh
$ toranpu deal euchre --seed 42
Seat 1: 9♥ 10♥ Q♥ J♣ K♣
Seat 2: 9♠ K♠ A♠ 9♣ 10♣
Seat 3: Q♠ K♥ A♥ J♦ Q♦
Seat 4: J♠ A♣ 10♦ K♦ A♦
Turned up: 10♠
$ toranpu play euchre --seed 42
Euchre for 4, seed 42: 330 moves. Won by Seat 1, Seat 3.
Scores: 11 6
$ toranpu play euchre --seed 42 --json | toranpu check --stdin
Euchre for 4, seed 42, 330 moves. Over: won by Seat 1, Seat 3.
```

You can give a game by its key or its name in any of the three languages
(`crazyEights`, `crazy-eights`, `大富豪`, `huit américain`). The language comes from `--lang`, then `LC_ALL`, `LC_MESSAGES` and `LANG`, then
the system. Piped output is plain text. CI runs the command on Linux, macOS and
Windows.

In code, the whole command line is available as one pure function:

```ts
import { runCli } from "@johnmorrisdotca/toranpu";

runCli(["deal", "--hands", "2", "--each", "2", "--seed", "42"]).out.split("\n")[0];   // "Seat 1: 3♣ 2♥"
```
