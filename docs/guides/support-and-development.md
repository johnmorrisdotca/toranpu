---
title: Theming, support and development
section: explanation
order: 17
description: Theming, accessibility, the browsers and runtimes supported, languages, plans and development.
---

## Theming

The games draw nothing, so your table can look however you like. The cards that
Toranpu does draw use the custom properties described under
[The drawings](#the-drawings).

The demo table is a worked example of theming. It uses the shared stylesheet from [Kazoku UI](https://www.npmjs.com/package/@johnmorrisdotca/kazoku-ui), and its own, [`demo/toranpu.css`](../../demo/toranpu.css). Every colour and size in both is a CSS custom property on `:root`. [The demo's table](../theming.md#the-demos-table) lists each one with its light and dark value, and shows how to give a copy of the table another look.

### The drawings

The backs and the plain and four-colour faces take custom properties when they are put into a page as SVG, and the elements take three more: a card's width, how long a card takes to turn, and the focus ring. [docs/theming.md](../theming.md) lists each property, what it colours and its default.

## Accessibility

Screen readers read each card's name ("king of spades", "スペードのキング") or
"a card, face down". Your own cards are named by the design's `label` or the
element's `label` attribute. A hand reads all its cards, a pile reads its count
and top card, and a table announces whose turn it is in a `polite` live region.
A card with `flip` is a button: Tab focuses it, Enter or Space turns it over,
and the focus ring uses `--toranpu-focus`. Animations are skipped for reduced
motion. A drag or long press cannot select the letters on a card.

## Browser and runtime support

The package is compiled to ES2022 and supports current Chrome, Edge, Firefox
and Safari, plus Node 22 or later, Deno and Bun. It uses no polyfills. The
elements need custom elements and shadow DOM, and a hand uses container queries
to fit its container (Chrome and Edge 105, Safari 16, Firefox 110, all from
2022). The drawings need SVG, and the sounds need the Web Audio API. The demo
and the elements are tested in Chromium and WebKit (Safari's engine) at phone
size with touch.

## Languages

English, Japanese and French are supported for game names, cards, move text and
the command line (`--lang`, or the system language). The elements and the
builder's embeds accept `lang="fr"`, or follow a page in any `fr-*` language.
The demo has an English and Japanese switch, uses the browser's language on the
first visit, and accepts `?lang=ja` or `?lang=en` in the URL.
**Japanese and French: included; not yet reviewed by a native reader.
Corrections welcome.** Every Japanese string is listed beside its English in
[docs/strings-ja.md](../strings-ja.md) and every French one in
[docs/strings-fr.md](../strings-fr.md), and there is an
[issue template](https://github.com/johnmorrisdotca/toranpu/issues/new?template=fix-a-translation.md)
for corrections. The rules in [docs/games.md](../games.md) are only in English
so far.

## Roadmap

- The solitaires on the demo site, and in the command line (`toranpu klondike --seed 7`).
- Rummy 500, and Euchre's going alone.
- A choice of computer strength for each game.
- The rules page in Japanese.
- More card designs, in addition to the English pattern and realistic decks,
  only where a set is public domain or CC0, verified at its source.

Deliberately left out: betting, chips and payouts, because children use the
site that Toranpu was built for; and network play, which needs a server. A game
is plain data, so you can send it through your own server.

Ideas and requests are welcome in the
[issues](https://github.com/johnmorrisdotca/toranpu/issues).

## Development

Biome checks formatting and lint with the shared configuration. `pnpm check` builds and tests the packed package and enforces the Vitest (V8) coverage thresholds. CI runs Playwright tests on the demo and docs, including screenshot comparisons and axe accessibility scans.

```sh
pnpm install --frozen-lockfile
pnpm check             # lint, types, coverage, build, package and source size
pnpm lint              # Biome formatting and lint checks
pnpm test:coverage     # Vitest with its coverage thresholds
pnpm test:cli          # the command line, as a child process
pnpm test:package      # pack it as npm does, install it and import every entry
TORANPU_TEST_PORT=8951 pnpm test:demo # Playwright browser tests, screenshots and axe
pnpm test:frameworks   # the framework examples, built from the packed tarball and played
pnpm test:readme       # every TypeScript and JavaScript example in the README and guides, type-checked and run
pnpm screenshots:readme  # retake the README's pictures into docs/images (builds the demo first)
```

The pictures are taken on the maintainer's Mac and are retaken only when the look changes; they are in `docs/images` and are not in the package that npm installs.
