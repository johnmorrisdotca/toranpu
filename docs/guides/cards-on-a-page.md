---
title: Cards and hands on a page
section: how-to
order: 13
description: Put a card, a hand, a pile, an embedded hand or a whole table on a page.
---

## One card on any page

`<toranpu-card>` shows one card, in any design and with any back, and can turn over on a tap. It needs one script tag and one element, with nothing to install. You can also show any card as a plain image.

The options, the attributes, every example and the tables are in [docs/ELEMENTS.md](../ELEMENTS.md#one-card-on-any-page).

## Hand controls

`<toranpu-hand>` shows a fanned hand, in any design and with any back. You can turn it face down (all at once or one by one), gather it into a bundle, part it, sort, group or shuffle it, remove or replace a card, and spin a card.

The options, the attributes, every example and the tables are in [docs/ELEMENTS.md](../ELEMENTS.md#hand-controls).

## A closed hand that opens with a tap

A hand can start closed, with only its top card showing, and open into a fan when tapped. `closed` sets how far it is closed, from `0` (open) to `1` (closed).

The options, the attributes, every example and the tables are in [docs/ELEMENTS.md](../ELEMENTS.md#a-closed-hand-that-opens-with-a-tap).

## Messy piles

`<toranpu-pile>` shows a stock or discard pile: the top card, with the cards under it as a stack, from neat to very messy. A seed sets the layout, so the pile always looks the same.

The options, the attributes, every example and the tables are in [docs/ELEMENTS.md](../ELEMENTS.md#messy-piles).

## Embed a hand

Put a hand on any web page, written with card ids (`AS KH 10D`): as an iframe if the page does not allow scripts, or as one tag if it does. There are three sizes.

The options, the attributes, every example and the tables are in [docs/ELEMENTS.md](../ELEMENTS.md#embed-a-hand).

## A whole table on a page

`<toranpu-table>` is any of the twelve games, ready to play, in one tag. It shows the seats, the cards on the table, the current player's hand and legal moves, with computers in the other seats.

The options, the attributes, every example and the tables are in [docs/ELEMENTS.md](../ELEMENTS.md#a-whole-table-on-a-page).
