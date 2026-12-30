# Changelog

All notable changes to this project are written here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses
[Semantic Versioning](https://semver.org/).

## [Unreleased]

## [2.21.0] - 2026-12-29

- The card builder now uses the shared embed panel. Open the embed page with your card settings or read the docs beside the code. / カードビルダーで共通の埋め込みパネルを使うようにしました。コードの横から、カードの設定を反映した埋め込みページやドキュメントを開けます。

## [2.20.1] - 2026-12-28

- The demo and the docs site have the family's new header, tabs, buttons and footer, from Kazoku UI 2.1. / デモとドキュメントサイトのヘッダー、タブ、ボタン、フッターを、Kazoku UI 2.1 の新しいものにしました。

## [2.20.0] - 2026-12-24

### Added

- The demo has a page header and credits, and a "Put it in your page" panel with the code for a script tag, a module, React, Vue, Angular, Svelte and an iframe. Each embed page has a credit line. デモに、ページ上部の説明とクレジット、「自分のページに入れる」パネルを加えました。パネルでは、script タグ、モジュール、React、Vue、Angular、Svelte、iframe のコードを選べます。各埋め込みページにもクレジットを加えました。
- Guides for a plain page, bundlers, frameworks, an iframe and TypeScript, whose examples are built and run from the packed package. HTML だけのページ、バンドラー、フレームワーク、iframe、TypeScript のガイドを加えました。例は、npm で配るのと同じ形にまとめたパッケージを使って、ビルドして実行しています。

### Changed

- Japanese writes "computer" as コンピューター everywhere, with the long mark, as the sister packages do. 日本語の「コンピューター」の書き方をそろえました。
- The README, the guides, the reference pages, the demo, the command line help and the package description are in plainer English. Some command line and page messages are worded differently, so update any code that matches on their text. README やガイド、デモなどの英語を、わかりやすく書き直しました。コマンドラインとデモのメッセージは、日本語も一部変えています。メッセージの文字列を比べているコードは、直してください。

### Fixed

- Statements in the docs that did not match the code: the sizes of the bundles and the card designs, the twelve games of the table element, the realistic design missing from several lists, and the browsers the package is built for (ES2022). ドキュメントで、コードと合っていなかった数字や一覧などを直しました。
- The docs say what loading a saved game checks: it replays every move and rejects an illegal one, but it cannot detect every change. 保存データを読み込むときに何を確かめるかについて、説明を直しました。読み込むときは、すべての手をルールどおりに進め直し、ルール上できない手を含むデータは受け付けません。ただし、書き換えをすべて見つけられるわけではありません。

## [2.19.0] - 2026-12-22

### Added

- Find the fifteen built-in games by kind in English, Japanese or French with `findGames` or `toranpu games <query>`. `TAGS` gives the labels and `facets` counts games by tag.

### Changed

- The README is in English and Japanese, with the longer explanations moved into guides under `docs/guides/`, and the package keywords are trimmed.
- The credits in the README and the card guides say which artwork ships and who made it.

## [2.18.0] - 2026-12-15

### Added

- French: the games' names, the cards, every move in words, the command line and the words of the table, hand and pile elements (`STRINGS.fr`, in `src/strings-fr.data.ts`), chosen by `language: "fr"`, `lang="fr"` on an element, `--lang fr`, or a page, a locale or an environment in any `fr` language. `Language` and the `language` of a card design's `draw` and `label` are now `"en" | "ja" | "fr"`, and `languageOf`, `cliLanguage` and the elements read `fr` tags as French where they gave English. A game is also found by its French name on the command line, and `toranpu games --json` and `--csv` carry `nameFr` (and, in JSON, `saysFr`) after the Japanese; the CSV column is the last, so the others keep their places. The builder and the embed pages offer French. Every French string is listed beside its English in `docs/strings-fr.md`, made and held by a test like `docs/strings-ja.md`.

## [2.17.0] - 2026-11-03

### Added

- The README opens with the package's thumbnail, and the demo carries it as its link preview (og:image) and publishes the card, a dark card and an icon on Pages at `thumbnail.png`, `thumbnail-dark.png` and `icon.png`.
- The README's gallery shows Stack Up (`pnpm screenshots:readme` takes its picture, in light and dark).

### Changed

- Docs: the README's table of the demo's colours and sizes moved to `docs/theming.md`, and its table of limits to `docs/limits.md`, to leave the README room under npm's 64,000 characters; the README keeps a summary and a link to each.

## [2.16.0] - 2026-11-02

### Added

- **Stack Up, the twelfth game**, for two to six players: lay the numbers 1 to 12 in order on four shared building piles, from your hand, the top of your stock pile or the top of one of your own four discard piles, and end each turn by putting a card on a discard pile; the first to play their whole stock wins. Its own deck of 162 cards (`n01` to `n12`, twelve of each, and eighteen wilds `nw`), stock piles of 10, 15 or 20, a computer player that plays its stock card whenever it can, saved games, and the words in English and Japanese. `@johnmorrisdotca/toranpu/stack-up`, `newGame("stackUp", …)` and `CARD_GAME_TABLES.stackUp`. The table element does not draw it yet: the rules, the computer and the saved game are what ships.

### Fixed

- The demo keeps the table and its controls in place when the language changes, and the Builder's code is tested against its options.

## [2.15.1] - 2026-10-31

### Changed

- Biome replaces ESLint as the formatter and linter, with the family's shared settings in `scripts/biome-family.json`; `pnpm lint` checks formatting too, and `pnpm format` applies it. The code is formatted once to 120 columns. Nothing a user of the package sees has changed.
- TypeScript targets ES2022 and refuses switch fallthrough and unmarked overrides.
- `pnpm check` also holds every source file to at most 500 lines of code (`scripts/check-size.mjs`; blank lines, comments, tests and data files are not counted). The word table lives in `strings.data.ts`. The hand's reflected attributes live in `hand-attributes.ts`, and its stylesheet and where the cards lie in `hand-draw.ts`.

## [2.15.0] - 2026-10-14

The hand, card and pile elements take the family's standard embed attributes and have a shared builder, and the package has an English and Japanese documentation site with a checked example for every export. The rules, deals, saved games and the 2.x entry points are unchanged.

### Added

- Add the bilingual documentation site, checked public examples, paired guides, local search and machine-readable pages.
- Add the shared hand/card/pile builder, validated iframe pages and reflected display attributes, preserving card methods and structured getters.
- Share a package-independent embed builder for option controls, preview adapters, code tabs and shareable links.

### Changed

- The API link in the demo's header reads "API" in English (`pageApi` in `STRINGS`), so that the header takes the same number of rows in English and in Japanese on a phone, as the demo's test of a language change asks.
- Synchronize documentation tooling for repository layouts, generated type references, Node entry points and repository-specific README links.
- Keep large documentation resource catalogues on the entry index and the active resource beside core navigation, preserving every reference page; render valid default imports in HTML and Markdown.
- The tables of the drawings' custom properties moved from the README to `docs/theming.md`, so that the README, which now lists the sports packages too, stays under npm's 65,536 characters; the README keeps a summary and a link.
- Group the package family by kind, alphabetize each group, and include the geography packages and REST in Pieces in the shared footer and README.
- Repository only: `e2e/shots.mjs` no longer takes the README's pictures (`pnpm screenshots:readme` does, since the last release) and keeps its general pictures.
- Update the shared family description for addresses in all seven supported countries, including France and Germany.

## [2.14.2] - 2026-10-06

Nothing that was exported has changed.

### Changed

- The README takes the family's one layout, fully: a hero picture of the demo on a desk and on a phone in light and dark, a picture of the three card games on the table and of each part of the demo (the designs, the backs, your own branding, one card, a hand, the piles, a whole table and the sounds), an Install section, an Examples section of twelve examples whose output is what they print, and a short list of the calls to learn first. Its pictures are in `docs/images` (WebP, light and dark) and are retaken with `pnpm screenshots:readme` (it replaces `pnpm pictures`, `docs/desktop.jpg` and `docs/phone.jpg`; `e2e/shots.mjs` keeps its general pictures); they are not in the tarball, and `pnpm test:package` fails if one is.
- To keep the README under the 64,000 characters npm can show, the long sections moved to pages under `docs/`, each with its heading and a summary left in the README: the rules interface and the solitaires to `docs/RULES-API.md`; card sounds, backs, designs and your own branding to `docs/CARDS.md`; the card, hand, pile, embed and table elements to `docs/ELEMENTS.md`; the tables of every export to `docs/API.md`; the source tree to `docs/ARCHITECTURE.md`. Nothing was removed, and the tests that hold these to the code read the README and these pages together.
- `docs/games.md`, `docs/strings-ja.md` and `docs/credits.md` are no longer in the tarball: the family's standard keeps `docs/` out of what npm installs, and the README links them on GitHub, where they are read. The card artwork and sounds that ship are CC0 or public domain, and the README's Licence section now says which and where each came from.
- The command line's help in the README names its language (`text`).
- Repository only: the package and everything it exports are unchanged. `CONTRIBUTING.md` is the family's one text with a section of its own for Toranpu, held to the master in johnmorrisdotca/.github by `src/family.test.js`; `ci.yml` and `pages.yml` are the family's one text (`pnpm check`, the demo, and the package on Linux, macOS and Windows), and any jobs of the package's own after them.
- Source files are named in kebab-case, and a lint rule keeps them so.
- The demo's page titles read `Toranpu · pitch`, like the rest of the family's.
- The demo's own stylesheet is `demo/toranpu.css`, named for the package like the family's.

### Fixed

- The API reference page wraps a long entry path instead of running about 2 px wider than a 360 px screen. Nothing the package exports has changed.

## [2.14.1] - 2026-10-05

Nothing that was exported has changed.

### Added

- A test holds every `@johnmorrisdotca/toranpu@N` version pin in the README to this package's major version.

### Changed

- The family's list, in the README and in the demo's footer, names all twenty-four packages, Karakuri and Houseki included.
- The npm description is one sentence of 250 characters or fewer, so npm and its search show it whole; it is also the repository's About text. `homepage` is the demo site and `author` is `"John Morris"`, the same in every package.
- The GitHub Actions workflows use the current versions of the actions (checkout 7, setup-node 7, pnpm/action-setup 6; configure-pages 6, upload-pages-artifact 5 and deploy-pages 5 for Pages), which clears GitHub's Node 20 deprecation warning.

## [2.14.0] - 2026-10-01

### Added

- **Your own branding.** A page's own card backs, faces and cards no deck has.
  `registerCardBack(name, options)` and `registerCardDesign(design)` keep them by
  name, so `back="frontier"` and `design="frontier"` work on every card, hand,
  pile and table of the page, and an element already on the page draws again with
  what is registered after it. A back takes `art` (SVG of your own for the whole
  back), `image` (a picture), `logo` (in the middle, on a plate over the lattice
  or bare over your own art) and `logoSize`; an element takes `back-image` and
  `back-logo`. A design draws standard cards in your own art, and cards no deck
  has (a territory card, any id of letters, digits, `-`, `_`, `.` or `:`), from
  `art` or from `draw(card, { language })`, named for a screen reader by
  `label`, with `frame: "none"` for art that fills the card. A hand or pile
  written as text reads those ids beside the usual ones.
- **A face or a back put into a card.** An element with `slot="face"` or
  `slot="back"` inside `<toranpu-card>` is drawn as that side, and a `face`
  property that is a function draws the face from the card's id. A `label`
  attribute names a card of your own. `cardFaceFromArt(art, options?)` draws one
  face from artwork alone.
- `cleanMarkup` and `safeImageUrl`: everything a page hands in is cleaned first,
  so scripts, handlers, foreign objects and addresses that are not pictures never
  reach the page.
- **War**, the eleventh game: two players, a turn of the cards, wars three cards
  deep inside wars, a player who cannot finish a war losing, and a limit of 25,
  50, 100, 200 or 1000 turns so that a game can end, the player holding more
  cards winning. Its rules, a computer player (War has no choices, so it turns the
  cards over), seeded deals, saved games as text, its words in English and
  Japanese, the `/war` entry point, the command line, `<toranpu-table game="war">`
  and a place in the demo.
- An Accessibility section in the README, and the sixteen packages of the
  family listed.
- A Help switch in the demo, beside the language chooser in the family header, shared by every demo. Off (the default) the page is as it was; on, each option row says in one plain line what it does, in English or Japanese, and every button in it has the same words as its hover text. Kept on the device.

### Changed

- React 19, Vue 3 and Svelte 5 set a property, not an attribute, on a custom
  element that has a property of that name. `flip` on a card and `mark` on a hand
  are methods as well as attributes, `cards` on a hand or pile took only a list,
  and `count` on a pile and `game` on a table could not be set at all. Each now
  sets its attribute, the methods go on working, and a list or text is taken for
  `cards`.
- Node 22 or later (`engines`), as the CI matrix has always tested. Node 20 is
  end of life.
- The family's SECURITY.md and CODE_OF_CONDUCT.md, with a copy of the master text
  kept in `scripts/community` and held by a test; CONTRIBUTING.md carries the
  family's house rules.
- The GitHub release's notes are the version's section of this changelog.
- Nothing that was exported before has changed: every deal, rule, saved game and
  drawing of the ten games and the three solitaires is as it was.

## [2.13.2] - 2026-10-01

### Fixed

- **The realistic design's number cards look like a printed deck's.** Byron
  Knoll draws his large pips about a fifth of the card's height, so from the
  seven up they crowded each other and ran into the corners. Each is now drawn
  at a printed deck's size about its own centre, every suit alike, with the
  field of pips drawn a little in from the corners.

## [2.13.1] - 2026-10-01

Nothing that was exported has changed.

### Added

- **An Architecture section in the README**: how the source is split and what each file is for, held to the real files by a test.
- A test that holds the API reference to the source it is made from: every entry point has a section, and every name an entry point exports is listed.

### Changed

- The family's footer lists Jarajara.

## [2.13.0] - 2026-10-01

### Added

- **Turn any card over.** `hand.toggle(cards?)` turns the cards named, or
  every card, each to its other side, so a hand can lie half face up; the
  `turned` attribute names the cards showing the other side from the rest.
- **Part a hand at a card.** `hand.partAt(card)` lifts that card out, upright
  and wholly in view, and draws the cards either side away into a group on
  each side; `unpart()` closes it up. The groups close up to keep the hand's
  room wherever they can (`partedHandLayout`). The `parted` attribute.
- **Mark a card** to follow it while it is face down: `hand.mark(cards)` and
  `unmark(cards?)`, the `marked` attribute on a hand and on `<toranpu-card>`,
  a dot on the corner seen face up and face down, and heard as "marked".
- **Spin a card** like a real one, fast then slowing to a stop where it lay:
  `hand.spin(cards?, { direction, turns })` and `card.spin(options?)`,
  clockwise or anticlockwise, one card or several.
- **Number cards and face cards.** `group("face")` and `order="face"` put the
  ace to ten before the jack, queen and king.
- The `toranpu-hand` event's detail also says `turned` and `parted`.
- The demo's hand panel is now "Hand controls": a row for each kind of thing a
  hand does (turn, gather, order, change, mark and spin), acting on the card
  chosen.

### Changed

- **`scrunch()` only gathers the cards**, each keeping its side; it no longer
  turns the hand face down. `hide()` then `scrunch()` does what it did.

### Fixed

- A browser test of a tossed card read the lift after the tap had returned,
  which WebKit could already be past; it now watches from before the tap.

## [2.12.1] - 2026-10-01

### Fixed

- **The realistic design's diamonds no longer collide.** Knoll's large
  diamond pips are drawn about a sixth taller than his other suits', so from
  the seven of diamonds up they touched and overlapped. Each is now drawn at
  heart size about its own centre; no pip moves and no other card changes.

## [2.12.0] - 2026-10-01

### Added

- **A whole table on a page.** `<toranpu-table game="crazy-eights">`, from
  `@johnmorrisdotca/toranpu/table` (or `table/define`): any of the ten games
  ready to play, with the seats, the trick and the piles (the stock and the
  discard as `<toranpu-pile>`), the hand of whoever is to play, the moves they
  may make and computers in the other seats. The felt's `cloth` (green, blue,
  red, black or wood, the family's five), the piles' `messiness`, the
  players, people, names, seed and the computers' delay are attributes, for
  every game alike; `deal()` deals again, and each move is a `toranpu-table`
  event. Its own entry point, since it carries every game's rules.
- The demo has a panel for it, its cloth following the header's patches, and
  the family's cloth patches in its header.

## [2.11.0] - 2026-10-01

### Added

- **A realistic design.** Byron Knoll's public-domain deck, round pips and a
  shaded ace, for its 39 number cards and aces; his ace of spades and his
  courts are left out (one based on another artist's work, the others traced
  from a printed pack) and drawn from Fomin's CC0 English pattern instead.
  `@johnmorrisdotca/toranpu/card-faces/realistic`, or
  `loadCardDesign("realistic")`, or `design="realistic"` on an element. Every
  file and its licence, read at its source, is in docs/credits.md.
- A design may name a `fallback`: the set that draws any card it has none for.
- The demo's deck lays the rest of the deck beside its seats, face down and a
  little untidy, as many cards as are left.

### Fixed

- The demo took its lists of designs and backs from the package, so a new one
  is chosen from the address and has its pictures on the site.

## [2.10.0] - 2026-10-01

### Added

- **Sort, group, mix up.** A hand sorts by rank (`sort()`, ace high), groups
  by suit (`group()`: spades, hearts, clubs, diamonds, each in rank order),
  goes back to the order dealt (`unsort()`), or mixes up (`mixUp()`), each
  card sliding from where it lay to its new place. The `order` attribute
  holds it; `arrangeCards` and `mixCards` do the same to any list.
- **Toss a card, replace a card.** `toss(card)` lifts a card away and the
  rest close up; `replace(card, next, lands?)` takes another in its stead,
  dropped in at the front or the end (`receive` on the hand, the end unless
  said). `tossCard` and `replaceCard` do the same to any list.

### Changed

- **A scrunched hand turned face up stays squared**, its top card showing and
  still no count; `spread()` lays it out face up again if the scrunch had
  turned it down. `scrunch()` now sets `face-down` as well as `scrunched`,
  so the attribute `scrunched` alone is a squared hand face up.
- A method that sets several attributes is drawn, and told to the page, once.

## [2.9.0] - 2026-10-01

### Added

- **The extras of a real deck.** The jokers, two rules cards (`R1`, the
  rules of Hearts; `R2`, of Spades) and a blank (`BL`), drawn in every
  design and named in English and Japanese, though no game deals them. A
  hand writes them as words too: `JOKER` (the next of red and black),
  `RULES`, `BLANK`, at most four jokers, two rules cards and two blanks to a
  hand (`EXTRA_CARDS`, `EXTRA_LIMITS`). `AS KH QD JC JOKER` is a hand.
- **A new deal is seen.** A `<toranpu-hand>` given other cards gathers its
  old cards into a stack where it lies and opens on the new ones, in the
  same room, with the shuffle's sound where `sound` is on. `deal-after`
  makes a hand wait its turn, so a table deals seat after seat; the demo's
  deck does, 150 ms a seat unless chosen otherwise.
- A hand's drawn faces carry their card's id (`data-card`); a face-down
  hand's do not, having no faces in the page.

## [2.8.1] - 2026-10-01

### Fixed

- **A card's letters can no longer be selected.** A drag across a hand, or a
  long press on a phone, highlighted the corner letters and pips as if they
  were text. Every face and back now carries `user-select: none` on its
  `<svg>`, and the card, hand and pile elements on their host.
- **A hand closes back where it lies.** Squared up, scrunched or closed, a
  hand gathered its cards at its left edge, then shrank to fit them once
  still, so a centred hand jumped sideways as each effect ended. A hand now
  keeps the room its whole fan takes in every state, and gathers and spreads
  about its own middle: nothing moves when an effect ends.
- **A pile is one box whatever its messiness.** A pile sized itself by how
  messy it was, so moving the messiness grew and shrank the table round it.
  It now keeps the room its messiest form takes, at any messiness and count,
  with the cards in the middle.

## [2.8.0] - 2026-09-30

### Added

- **Embed a hand**: any hand of cards on any web page, written in the card
  codes. An iframe of the demo site's new `embed/` page, for a page that
  allows no scripts (`embed/?hand=AS+KH+10D&size=medium`), or one tag, the
  `<toranpu-hand>` element from a CDN. Three sizes: small (the hand alone),
  medium, and large (the cards named in words, and a button that turns the
  hand face down one card at a time and back). The address also takes one
  `card`, `lang`, `design`, `back` and its colour and words, `felt` and `ink`
  colours, `face-down`, `closed` and `sound`; anything that is not a hand is
  answered in words, and only what looks like a colour is taken as one. The
  page tells the page that frames it its height and each change by
  `postMessage`, tracks nothing and keeps nothing.
- The demo has an Embed a hand panel that writes both for any hand typed
  into it, at the size chosen, and shows the iframe as it will be framed.

Nothing that was exported has changed.

## [2.7.0] - 2026-09-30

### Added

- **Messy piles**: `<toranpu-pile>`, a stock to draw from (`count="24"
  face-down`, with no need to say which cards) or a discard pile (`cards`,
  its top card last), the cards under the top one showing as a stack from
  neatly squared (`messiness="0"`) to very messy (`1`). Each pile is laid out
  from its own `seed`, so it always looks the same and a card put on top
  moves none of those under it; `depth` caps how many cards are drawn; and a
  pile keeps its size as cards come and go.
- The demo's table draws its stock and discard pile this way, in the look
  chosen on the page, and a Messy piles panel has a slider, a seed and a card
  to draw.

### Changed

- The elements redraw when the page changes its language, so their names
  for screen readers follow a language chooser.
- A count in the elements' words is written as the package writes counts
  elsewhere ("a hand face down, cards: 5"), so one card reads right too.

## [2.6.0] - 2026-09-30

### Added

- **A closed hand that opens with a tap**: `<toranpu-hand closed="0.9"
  reveal>` lies squared up, only its top card showing and the rest partly
  hidden, and a tap, Enter or Space opens it into a clear fan, the cards
  sliding apart, and closes it again as far as it was. `closed` says how
  closed it lies, from 0 (a fan) to 1 (squared up), and can be set at any
  time; `open()` and `close(closed?)` do the same from code. It is a button
  to a screen reader, with `aria-expanded`. A device that asks for less
  motion gets the end at once.
- The demo has a closed-hand panel with a slider for how closed it starts.

Nothing that was exported has changed.

## [2.5.0] - 2026-09-30

### Added

- **Hide a hand**: `<toranpu-hand cards="AS KH QD">`, a hand of cards on any
  page, fanned, in any design and with any back. `hide()` turns it face down
  where it lies, all at once or one card after another (`{ oneByOne: true,
  gap }`), and `show()` turns it back; `scrunch()` squares it into one
  face-down bundle of three backs whatever its size, so neither the cards nor
  how many there are can be read, and `spread()` lays it out again. The same
  as attributes: `face-down` and `scrunched`. The cards turn over and slide
  together, and a device that asks for less motion gets the end at once. Once
  the cards are still, a face-down card's face and a bundle's cards are not
  in the page, and a screen reader hears only "a hand of 5 cards, face down"
  or "a hand of cards, squared up face down". A hand never grows wider than
  the room it is given; its cards are drawn smaller instead.
- The demo has a Hide a hand panel with a button for each, and the code.
- The README's HTML examples for the elements are run as written in Chromium
  and WebKit by the browser tests.

Nothing that was exported has changed.

## [2.4.0] - 2026-09-30

### Added

- **One card on any page**: `<toranpu-card card="KS">`, a custom element in
  any design and with any back, from the new
  `@johnmorrisdotca/toranpu/element` entry point (`defineToranpuElements()`)
  or registered by importing `@johnmorrisdotca/toranpu/element/define`, one
  script tag from a CDN. With `flip`, a tap, Enter or Space turns it over,
  with a turn that a device asking for less motion skips, a `toranpu-flip`
  event and, with `sound`, the sound of it. While a card lies face down its
  face is not in the page. It takes `size` (small, medium, large) or
  `width`, `lang`, and the back's colour and words.
- Every card in each design, and every back, is on the demo site as an SVG
  file of its own, for an `<img>` on any page:
  `cards/<design>/<card>.svg` and `backs/<back>.svg`.
- `handLayout`, `pileLayout` and `readHand`: where the cards of a hand or a
  pile lie, and a hand written as text, for the elements to come and for a
  table of your own.
- The demo has a One card panel: the card in the look chosen above, turned
  over by a tap, and its picture, with the code for each.

Nothing that was exported has changed. `package.json` now names
`dist/element-define.js` in `sideEffects`, the one module that registers
something when it is imported.

## [2.3.0] - 2026-09-30

### Added

- **Card designs**: the faces of the cards drawn as SVG in the same 100 by
  140 box as the backs, from the new `@johnmorrisdotca/toranpu/card-faces`
  entry point. `cardFaceSvg` and `cardFaceUrl` draw any card, and the two
  jokers (`RJ`, `BJ`), in one of three designs:
  - **plain**, the default, drawn for Toranpu: big corners, the pips laid out
    as a real deck lays them, kings, queens and jacks as their letter in a
    frame, jokers in a jester's cap;
  - **four colour**, plain with diamonds blue and clubs green;
  - **the English pattern**, the traditional deck with its drawn kings,
    queens and jacks, by Dmitry Fomin, who dedicated it to the public domain
    (CC0) on Wikimedia Commons, with his jokers. At 715 kB it is its own entry
    point, `@johnmorrisdotca/toranpu/card-faces/english`, and
    `loadCardDesign("english")` fetches it only when asked.
  A design of your own is a set of drawings by card id. Every face is named
  for screen readers in English or Japanese, and the plain faces take the
  CSS custom properties `--toranpu-card`, `--toranpu-card-ink`,
  `--toranpu-card-red`, `--toranpu-card-blue` and `--toranpu-card-green`.
- [docs/credits.md](./docs/credits.md) names each of the English pattern's 54
  files, its licence and what was done to it.
- The demo has a Card designs panel showing a spread of cards in each design,
  with the code that draws them.

Nothing that was exported has changed.

## [2.2.0] - 2026-09-30

### Added

- **Card backs**, one home for every card game in the family: the new
  `@johnmorrisdotca/toranpu/card-backs` entry point draws three backs as SVG
  in the same 100 by 140 box as every card, a classic red and a classic blue
  in the manner of a casino back and ink with dots, all drawn for Toranpu.
  `cardBackSvg` gives an SVG document and `cardBackUrl` a data URL; either can
  take another colour, words in the middle (a site's name or mark), a width
  and a name for screen readers. Drawn into a page, a back takes the CSS
  custom properties `--toranpu-back`, `--toranpu-back-ink` and
  `--toranpu-back-paper`.
- `CARD_BOX` and `SUIT_PATHS`: the card's box, and the four suits drawn as
  paths, for drawings of your own.
- The demo has a Card backs panel: choose a back, colour it, write in its
  middle, and see the code that draws it. The choice is kept in the address.

Nothing that was exported has changed.

## [2.1.0] - 2026-09-30

### Added

- **Card sounds**, recorded from real cards: the deck shuffled, a card dealt,
  turned over or played, a trick gathered in, a hand fanned.
  `createCardSounds()` from the new `@johnmorrisdotca/toranpu/card-sounds`
  entry point plays them when a table asks, with a mute and a volume, and
  thirteen cards dealt are heard as eight slides. Nothing sounds and nothing
  is fetched until the first sound; the recordings (50 kB) are their own entry
  point, `@johnmorrisdotca/toranpu/sounds`. They come from Kenney's Casino
  Audio pack, CC0, and [docs/credits.md](./docs/credits.md) names each file,
  its source and what was done to it.
- The demo's table has a Sound switch by its Deal button, off until pressed
  and remembered on the device, and a panel that plays each sound.

Nothing that was exported has changed.

## [2.0.0] - 2026-09-30

### Changed

- **Entry points are in kebab case**, as addresses are written:
  `@johnmorrisdotca/toranpu/oh-hell`, `/crazy-eights`, `/go-fish`, `/big-two`
  and `/gin-rummy` (they were `ohHell`, `crazyEights`, `goFish`, `bigTwo` and
  `ginRummy`). The other entry points were one word already. This is the only
  change, and the reason for the new major version.
- The demo writes a game in its address the same way: `?game=crazy-eights`.

A game's key in a saved game is unchanged (`"g": "crazyEights"`), so every
game saved by 1.x reads back and replays as it did.

## [1.3.0] - 2026-09-30

### Added

- **Solitaire: Klondike, FreeCell and Spider**, each its own entry point
  (`@johnmorrisdotca/toranpu/klondike`, `/freecell`, `/spider`): the table as
  plain data, the rules as pure functions, deals from a seed, moves written
  as text and played back, a solver for each, and what a tap on a card
  means. They came from itsutsu.com, and deal and solve exactly as they did
  there: the tests hold them to deals and solving lines written down on the
  site before the move.
- `bestFirst`, the best-first search the three solvers share, exported for a
  game of your own.

Nothing that was exported has changed.

## [1.2.0] - 2026-09-30

Nothing that was exported has changed: every game deals, plays and reads back
as it did, and a game saved by 1.1.0 is read by 1.2.0.

### Added

- **A game written out and read back, whichever of the ten it is.** `toJSON`
  and `fromJSON` (JSON with a `format` number, naming its game), `toCode` and
  `fromCode` (the one line each game's `encode` writes), `toText` (a record in
  words, a line a move) and `toCSV` (a row a move). `fromJSON` reads either
  form, tells you which game it is, and plays every move through the rules
  again, so a changed save gives `null`. Also `savedGame`, `recordOf`,
  `SAVE_FORMAT` and `CSV_COLUMNS`.
- **Every move in words, in English and Japanese.** `moveText` for a button
  ("Play Q♠"), a record ("plays Q♠") and what the rest of the table saw
  ("passes cards: 3"); `gameName`, `gameSays`, `cardText`, `cardShort`,
  `cardsShort`, `suitName`, `suitSymbol`, `rankName` and `namesList`. Every
  string is in `STRINGS`, listed side by side in `docs/strings-ja.md`. The
  Japanese has not yet been reviewed by a native reader.
- **A command line.** `toranpu games`, `toranpu deal` (a seeded deck, or a
  game's own first deal), `toranpu play <game>` (computers play a whole game)
  and `toranpu check` (is this a saved game?), with `--json`, `--csv`,
  `--text`, `--stdin` and `--lang`, on Linux, macOS and Windows. `runCli` is
  the same thing as a pure function.
- **The rules, written down.** [docs/games.md](./docs/games.md) says which
  rules each of the ten games is played by, in our own words, with a source
  for each and a note of where tables differ. A test holds its figures to the
  code.
- **An API reference**, on the demo site: every export of every entry point
  with its signature and its doc comment, made from the source. Every export
  now has a doc comment, and a test fails without one.
- `VERSION`, `fillIn`, `languageOf`, and the types `SavedGame`, `ReadGame`,
  `RecordedMove`, `MoveTextOptions`, `Language`, `ToranpuStrings`,
  `CliSurroundings` and `CliResult`.
- The demo wears the family's look, in English and Japanese, and gains the
  deck on its own (a seeded shuffle dealt into fans) and a panel that keeps
  the game four ways and reads one back. A game's link is now
  `?game=hearts&players=4&seed=123`; the older `#hearts/4/123` still opens.
- Checks: the package is packed with npm, installed into an empty project and
  used by `import`, by `require` and as a command, on Linux, macOS and Windows;
  the README's examples are run by the tests; React, Vue, Svelte, Angular and a
  plain page each build a table from the packed tarball and play a game to its
  end in Chromium and WebKit; and the demo is played by taps in both.

### Changed

- The README follows the family's order, with a full reference, and the
  package's description and keywords say more of what it does.

### Fixed

- The README's deck example named the wrong first card for seed 42: it is the
  three of clubs. The example is now run by a test.

## [1.1.0] - 2026-09-30

### Added

- Oh Hell, for three or four: exact bids, the dealer barred from making them
  add up, deals from one card up to seven (and back down in the long game),
  with its computer player and save format (`@johnmorrisdotca/toranpu/ohHell`).

## [1.0.0] - 2026-09-30

### Added

- The deck: fifty-two cards as objects, a seeded shuffle, dealing, one-character
  and two-character codes, and card names (`@johnmorrisdotca/toranpu/deck`).
- Nine games, each with its rules, its computer player and its save format:
  Hearts, Spades, Euchre, Cribbage, Crazy Eights, Go Fish, Big Two, President
  and Gin Rummy, each also its own entry point.
- `CardGameRules`, the one interface every game answers, and
  `CARD_GAME_RULES` and `CARD_GAME_TABLES` for all nine.
- `newGame`, `rulesFor` and `playComputers`, to start and run any game by name.
- Saved games as text (the table, the seed and the moves), read back by
  playing the moves through the rules again.
- Every entry point also answers `require` through a `default` export
  condition, so test runners that load ES modules through CommonJS find it.
- `useCardGame`, a React hook (`@johnmorrisdotca/toranpu/react`).
- A demo where a hand of any game can be played against the computer,
  published to GitHub Pages.

[Unreleased]: https://github.com/johnmorrisdotca/toranpu/compare/v2.21.0...HEAD
[2.21.0]: https://github.com/johnmorrisdotca/toranpu/compare/v2.20.1...v2.21.0
[2.20.1]: https://github.com/johnmorrisdotca/toranpu/compare/v2.20.0...v2.20.1
[2.20.0]: https://github.com/johnmorrisdotca/toranpu/compare/v2.19.0...v2.20.0
[2.18.0]: https://github.com/johnmorrisdotca/toranpu/compare/v2.17.0...v2.18.0
[2.17.0]: https://github.com/johnmorrisdotca/toranpu/compare/v2.16.0...v2.17.0
[2.16.0]: https://github.com/johnmorrisdotca/toranpu/compare/v2.15.1...v2.16.0
[2.15.0]: https://github.com/johnmorrisdotca/toranpu/compare/v2.14.2...v2.15.0
[2.14.1]: https://github.com/johnmorrisdotca/toranpu/compare/v2.14.0...v2.14.1
[2.12.1]: https://github.com/johnmorrisdotca/toranpu/compare/v2.12.0...v2.12.1
[2.12.0]: https://github.com/johnmorrisdotca/toranpu/compare/v2.11.0...v2.12.0
[2.11.0]: https://github.com/johnmorrisdotca/toranpu/compare/v2.10.0...v2.11.0
[2.10.0]: https://github.com/johnmorrisdotca/toranpu/compare/v2.9.0...v2.10.0
[2.9.0]: https://github.com/johnmorrisdotca/toranpu/compare/v2.8.1...v2.9.0
[2.8.1]: https://github.com/johnmorrisdotca/toranpu/compare/v2.8.0...v2.8.1
[2.8.0]: https://github.com/johnmorrisdotca/toranpu/compare/v2.7.0...v2.8.0
[2.7.0]: https://github.com/johnmorrisdotca/toranpu/compare/v2.6.0...v2.7.0
[2.6.0]: https://github.com/johnmorrisdotca/toranpu/compare/v2.5.0...v2.6.0
[2.5.0]: https://github.com/johnmorrisdotca/toranpu/compare/v2.4.0...v2.5.0
[2.4.0]: https://github.com/johnmorrisdotca/toranpu/compare/v2.3.0...v2.4.0
[2.3.0]: https://github.com/johnmorrisdotca/toranpu/compare/v2.2.0...v2.3.0
[2.2.0]: https://github.com/johnmorrisdotca/toranpu/compare/v2.1.0...v2.2.0
[2.1.0]: https://github.com/johnmorrisdotca/toranpu/compare/v2.0.0...v2.1.0
[2.0.0]: https://github.com/johnmorrisdotca/toranpu/compare/v1.3.0...v2.0.0
[1.3.0]: https://github.com/johnmorrisdotca/toranpu/compare/v1.2.0...v1.3.0
[1.2.0]: https://github.com/johnmorrisdotca/toranpu/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/johnmorrisdotca/toranpu/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/johnmorrisdotca/toranpu/releases/tag/v1.0.0
