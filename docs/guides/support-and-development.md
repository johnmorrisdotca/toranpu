---
title: Theming, support and development
section: explanation
order: 17
description: Theming, accessibility, the browsers and runtimes supported, languages, plans and development.
---

## Theming

The games draw nothing: the table looks however you draw it. What Toranpu
does draw, the card backs, takes the custom properties under
[The drawings](#the-drawings) below.

The demo's table is themed, and is the worked example: it wears the family's one stylesheet, from [Kazoku UI](https://www.npmjs.com/package/@johnmorrisdotca/kazoku-ui), and one of its own, [`demo/toranpu.css`](../../demo/toranpu.css), and every colour and size in both is a CSS custom property on `:root`. [The demo's table](../theming.md#the-demos-table) lists each one with its light and dark value, and shows how to give a copy of the table another look.

### The drawings

The backs and the plain and four-colour faces take custom properties when they are put into a page as SVG, and the elements take three more: a card's width, how long a card takes to turn, and the focus ring. [docs/theming.md](../theming.md) lists each property, what it colours and its default.

## Accessibility

A card is named for a screen reader ("king of spades", "スペードのキング"), or
"a card, face down"; a card of your own is named by its design's `label`, or the
element's `label` attribute. A hand reads out all its cards, a pile its count
and its top card, and a table keeps a `polite` line saying whose turn it is. A
card with `flip` is a button: Tab reaches it, and Enter or Space turns it over,
with a ring in `--toranpu-focus`. Motion (the turn, a hand moving, a spin) is
skipped on a device that asks for less. The cards are pictures and never text,
so a drag or a long press cannot select a letter on one.

## Browser and runtime support

Any browser with ES2020 modules: Chrome, Edge, Firefox and Safari from 2020
on, and Node 22 or later, Deno and Bun. Nothing is polyfilled because nothing
needs to be. The elements need custom elements and shadow DOM, which every
current browser has, and a hand shrinks to fit its room with container
queries (Chrome and Edge 105, Safari 16, Firefox 110, all from 2022); the
drawings and sounds work anywhere SVG and the Web Audio API do. The demo and
the elements are tested in Chromium and in WebKit, Safari's engine, at phone
size with touch.

## Languages

English, Japanese and French: the games' names, the cards, every move in words
and the command line (`--lang`, or the system's). The elements and the
builder's embeds take `lang="fr"`, or a page in any `fr-*` language. The demo
has a chooser of its own for English and Japanese, follows the browser's
language on a first visit, and takes `?lang=ja` or `?lang=en` in the address.
**Japanese and French: included; not yet reviewed by a native reader.
Corrections welcome.** Every Japanese string is listed beside its English in
[docs/strings-ja.md](../strings-ja.md) and every French one in
[docs/strings-fr.md](../strings-fr.md), and there is an
[issue template](https://github.com/johnmorrisdotca/toranpu/issues/new?template=fix-a-translation.md)
for fixing one. The rules in [docs/games.md](../games.md) are in English
only so far.

## Roadmap

- The solitaires on the demo site, and in the command line (`toranpu klondike --seed 7`).
- Rummy 500, and Euchre's going alone.
- A choice of computer strength for each game.
- The rules page in Japanese.
- A whole card table as an element, built from the hand and pile elements,
  to go with the React hook.
- More designed decks: one is here (the English pattern); others only where
  a set's licence is public domain or CC0, verified at its source.

Left out on purpose: anything played for stakes (no betting, no chips, no
payouts: children use the site this was built for), and play over a network,
which needs a server. A game here is plain data, so your own server can carry
it.

Ideas and requests are welcome in the
[issues](https://github.com/johnmorrisdotca/toranpu/issues).

## Development

Biome checks formatting and lint using the published family configuration. The gate builds and tests the packed package and enforces Vitest's V8 coverage floors. Playwright checks the demo and docs in CI, including screenshot comparisons and axe accessibility scans.

```sh
pnpm install --frozen-lockfile
pnpm check             # lint, types, coverage, build, package and source size
pnpm lint              # Biome formatting and lint checks
pnpm test:coverage     # Vitest with its coverage floors
pnpm test:cli          # the command line, as a child process
pnpm test:package      # pack it as npm does, install it and import every entry
TORANPU_TEST_PORT=8951 pnpm test:demo # Playwright browser tests, screenshots and axe
pnpm test:frameworks   # the framework examples, built from the packed tarball and played
pnpm test:readme       # every TypeScript and JavaScript example in the README and guides, type-checked and run
pnpm screenshots:readme  # retake the README's pictures into docs/images (builds the demo first)
```

The pictures are taken on the maintainer's Mac and are retaken only when the look changes; they are in `docs/images` and are not in the package that npm installs.
