---
title: Run computer turns
section: how-to
order: 2
description: Choose which seats are computers, play their turns, and show their moves in order.
---

## Choose the computer seats

`computers` has one boolean for each seat; a seat that is left out belongs to a person. `playComputers` plays computer turns until it is a person’s turn or the game ends. It returns the moves and the new game, so you can show the moves one at a time.

```ts
import { moveText, newGame, playComputers, rulesFor } from "@johnmorrisdotca/toranpu";

const game = newGame("hearts", { players: ["You", "Aki", "Ben", "Cy"], computers: [false, true, true, true], seed: 42 })!;
const rules = rulesFor("hearts");
const afterYou = rules.play(game, rules.moves(game)[0]!)!;
const result = playComputers("hearts", afterYou);
console.log(result.moves.map((move) => moveText("hearts", move)));
console.log(rules.toPlay(result.game));
```

## Drive a game yourself

The rules have `toPlay`, `moves`, `computer`, `play`, `over` and `winners`. Check `over` before choosing the next move. In a simulation, set a limit on your loop. Each game’s computer player uses only its own hand and public information.

## Draw the sequence

In a browser, you can animate the returned moves or use the computer delay of the React hook. The engine itself starts no timers and makes no network requests. [The game rules](../games.md) describe the phases and winning conditions of each game.
