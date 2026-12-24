---
title: Engine, views and replay
section: explanation
order: 7
description: How the rules engines share one interface, how state and deals are reproduced, and how the entry points are divided.
---

## Each game has its own rules

`CARD_GAME_RULES` gives each engine the same interface, but each game has its own algorithms: its moves in each phase, scoring, computer player and replay. The types of the game and its moves follow from the key.

## New state and repeatable deals

Every legal move returns a new state. A numeric seed and a deal number make each shuffle repeatable. A saved game is loaded by replaying its moves, not by trusting a stored copy of the state. The view functions return only a seat’s own hand and public information. The full game object contains every hand, so in network play keep it on a trusted server.

## Separate entry points

Card designs, backs, elements, sound, React and the solitaires have their own entry points. If you only need the rules, you can import one game without any DOM code. The documentation tools are development dependencies only.

## Reference

See the [rules API](../RULES-API.md), [all games](../games.md) and [the API tables](../API.md) for details. The reference page of each namespace lists the exports of that game’s entry point.
