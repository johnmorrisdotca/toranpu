# Contributing

Thank you for helping. Bug reports, ideas, corrections to the Japanese and pull
requests are all welcome.

This first part is the same in every package of the family. It is the master
text kept in
[johnmorrisdotca/.github](https://github.com/johnmorrisdotca/.github/blob/main/CONTRIBUTING.md),
copied unchanged into `scripts/community/CONTRIBUTING.md`, and a test holds
this file to that copy. What is particular to the package follows it, under
the heading "Particular to" and the package's name.

## Before you start

Open an issue first for anything bigger than a typo, so that we can agree on the
shape before you spend time on it. Taking part follows the
[Code of Conduct](CODE_OF_CONDUCT.md); report a security concern privately, as
[SECURITY.md](SECURITY.md) says.

## Making a change

```sh
pnpm install
pnpm check          # format, lint, types, file sizes and tests: the same as CI
pnpm format         # format the code and apply the safe lint fixes
pnpm test:package   # pack it as npm does, install it in an empty project, import every entry
pnpm site           # build the demo into ./site, as GitHub Pages publishes it
```

The package's own further commands (its browser tests, its command line, its
data scripts) are listed under its own heading below.

## House rules, shared by every package of the family

How the code is written, formatted and checked, and why, is in
[CODE-STYLE.md](CODE-STYLE.md), the same text in every package.

- **No runtime dependencies.** Development dependencies are for tests, builds and
  documentation only.
- **The core is pure.** Every function in it returns new values and never
  changes what it was given.
- **Test what you change.** Tests sit beside the code they test. A rule you
  change has a test that would have caught it.
- **At most 500 lines of code a file** under `src/`, not counting blank lines,
  comments, tests or `*.data.ts` data. A file that reaches it is split by what
  it does, never squeezed.
- **Words a person reads come in English and Japanese.** If you cannot write the
  Japanese, say so in the pull request and someone will.
- **Option values and names are kebab case.**
- **Art and sound are CC0 or public domain only**, checked at the source and
  credited. Data and word lists may be under another licence that lets them be
  shipped, with its notice kept in `NOTICE.md`. No GPL or LGPL code.
- **Needs Node 22 or later.**
- **A README table, example or count that a test holds to the code** changes
  together with the code.
- **The page's header, footer and look, and the family's list in the README, come
  from [`@johnmorrisdotca/kazoku-ui`](https://github.com/johnmorrisdotca/kazoku-ui).**
  No copy is kept here. A change to one of them is made there, and reaches this
  package with its next kazoku-ui version. What is the package's own goes in its
  own stylesheet, `demo/<name>.css`, and its page builder, `scripts/site.mjs`.
- **The list of the family in the README is made, not written.**
  `pnpm family:readme` writes it between its markers.
- **The files the packages still share are the same in every one**:
  `scripts/release-notes.mjs`, the files in `scripts/community/`,
  `CODE-STYLE.md`, `scripts/check-size.mjs`, `src/embed-attributes.ts` where the
  package has an element, and `family.test.js` (in `src/`, or in `test/`). Do not
  edit one here. To change one, change it in every repository at once and record
  the new hash in `family.test.js`.
- **The workflows are the family's too.** `ci.yml` runs `pnpm check`, the demo's
  browser tests and the packed package on Linux, macOS and Windows; `pages.yml`
  is the same text in every package. A package adds jobs of its own after those.

## Pull requests

One change per pull request. Say what changed and how you checked it, and add a
line to `CHANGELOG.md` under **Unreleased**: for a change a user would notice,
and for one to the repository alone.

## Releasing

Maintainers bump the version in `package.json` (and in `src/version.ts`, where
the package has one), move *Unreleased* to the new version in `CHANGELOG.md`,
dated, push, wait for CI and tag `vX.Y.Z`, the same as `package.json`'s version.
The Release workflow (`.github/workflows/release.yml`) checks and builds the
package, attaches the tarball to a GitHub release and publishes it to npm by
trusted publishing, with provenance and no token. A version already on npm is
not published again.

## Particular to Toranpu

### Reporting a bug

Open an issue with the game, the number of players, the seed and what
happened. A seed and the moves reproduce any game exactly, so the quickest
report is the demo's URL (it contains the game, the players and the seed)
or the text from `encode`, plus a line describing what you expected.

### Commands and rules

```sh
pnpm check            # Biome, types, Vitest coverage, the packed package and source size
TORANPU_TEST_PORT=8951 pnpm test:demo # Playwright, screenshots and axe
pnpm test:cli         # the command line, run as a child process
pnpm test:package     # npm pack, install the tarball, import every entry, run the command
pnpm test:frameworks  # React, Vue, Svelte, Angular and a plain page, built from the tarball
pnpm site             # builds the demo and the API reference into ./site
```

Toranpu extends the published `@johnmorrisdotca/kazoku-ui/biome.json` in `biome.json`.
To update screenshots, use the Linux arm64 Playwright image pinned in CI and review the changed PNGs.

```sh
TORANPU_TEST_PORT=8951 pnpm test:demo e2e/site-quality.demo.mjs --project=chromium-desk --update-snapshots
```

トランプの `biome.json` は公開済みの共通設定を継承します。スクリーンショットを更新する場合は、CI と同じ Linux arm64 の Playwright イメージで比較用の PNG を再生成し、変更を確認してください。

Some files are built from third-party material. Run these scripts by hand when
needed; CI does not run them. `node scripts/sounds-cut.mjs <Audio folder>` and
then `pnpm sounds` rebuild the card sounds from Kenney's Casino Audio pack
(macOS only, because it uses `afconvert`). `node scripts/designs.mjs <folder>`
rebuilds the English pattern from Dmitry Fomin's files on Wikimedia Commons,
and `node scripts/designs-realistic.mjs <folder>` rebuilds the realistic design
from Byron Knoll's files. Both need svgo, installed temporarily. New
third-party material must be CC0 or public domain, checked at its source and
listed in [docs/credits.md](./docs/credits.md) with the date; a test checks
each file against that page. No GPL or LGPL material.

- **Keep the rules pure.** Every function takes plain data and returns new
  plain data without modifying its input. No classes, no mutation, no
  timers, no DOM, no dependencies.
- **Test the rule you change.** Tests sit beside their source as `*.test.ts`.
  A rule change needs a test that sets up the relevant position.
- **Check the rule against a source, and cite it.** `docs/games.md` describes
  the rules of each game in our own words, with a link. A change to a
  rule changes that page in the same pull request, and `src/docs.test.js`
  checks its numbers against the code. Do not copy a rulebook's text.
- **Never break a seed.** A saved game is its seed and its moves, so
  `seededRandom`, `shuffled` and each game's dealing must deal the same cards
  for the same seed, permanently. `random.test.ts` pins the stream, and
  [Tane's specification](https://github.com/johnmorrisdotca/tane/blob/main/docs/spec.md)
  has the test vectors that the output must match.
- **Never break a save.** A game saved by an older version must still load. A
  new save structure needs a new `format` number, and the old one stays
  supported.
- **A computer sees only its seat.** Each computer reads a view of the game
  built for it (`heartsView` and so on). Never give one another player's hand.
- **A new game** implements `CardGameRules`, is added to `CARD_GAME_RULES`,
  `CARD_GAME_TABLES` and the entry points, and passes the simulation in
  `cardGames.simulation.test.ts`: computers alone finish every table, every
  seat can win, the computer beats random play, and a saved game loads. It
  also needs its name and its line in `src/strings.data.ts`, its moves in
  `moveText`, and its section in `docs/games.md`.
- **No gambling.** No bets, chips or payouts: children use the site that
  Toranpu was built for.
- **Words go in `src/strings.data.ts`**, in English and Japanese, then
  `pnpm docs:make` to bring `docs/strings-ja.md` up to date. Japanese is plain
  and polite, and uses the words Japanese card players use: トリック, 切り札,
  ビッド, 手札, 山札, 捨て札.
- **`src/docs.test.js` runs the README examples.** If a number changes in the
  code, update the README too. The framework examples are the components
  `scripts/check-frameworks.mjs` builds, character for character.
- **Every export gets a doc comment.** A test fails without one, and the API
  reference on the demo site is made from them (`scripts/api.mjs`).
- **The demo is tested by playing it.** `e2e/*.demo.mjs` are Playwright tests
  that open the built demo in Chromium and WebKit, at phone width with touch
  and at desktop width with a mouse, and play each game. After every flow
  they check that nothing is wider than the screen, no tap target is
  smaller than 44px, and the page logged no errors. Before the first run,
  install the browsers with `pnpm exec playwright install chromium webkit`.

## Documentation site

`pnpm docs:check` checks public examples and guide links. `pnpm docs:site` builds the bilingual reference and local Pagefind search. Keep summaries, parameters, return/refusal meanings and standalone examples with public exports; browser and solver examples use `ts no-run` when appropriate. Update paired guides in `docs/guides/` and `docs/guides/ja/`, and mark new Japanese for review before release. The generator and shared tests are unchanged pilot copies. Namespace pages list their named-entry members under the pilot’s namespace exemption.
