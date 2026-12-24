---
title: Upgrading from 1.x and other card libraries
section: upgrading
order: 10
description: Move from 1.x to 2.x, stay on 2.x, and come from another card library.
---

## From 1.x to 2.x

Version 2 changed the multiword entry points from camelCase to kebab case: `/oh-hell`, `/crazy-eights`, `/go-fish`, `/big-two` and `/gin-rummy`. Saved-game keys such as `crazyEights` did not change. Update your imports and any `game` values in demo URLs; do not rewrite saved games. The [2.0.0 changelog](../../CHANGELOG.md#200---2026-09-30) records the migration.

## Within 2.x

Your named imports, `define` entry points and saved games keep working. `defineHand` registers `toranpu-hand` unless you give another tag.

## Coming from another card library

Toranpu has three card forms: card objects, short ids in the games and numbers in the solitaires. Use the conversion functions to move a deck between them. Each engine defines its own setup, legal moves and scoring. Registering artwork changes only how cards look.
