# The API in full

Tables of the exports of every entry point. See also [Toranpu's README](../README.md#api--api-の概要). The [API reference](https://johnmorrisdotca.github.io/toranpu/api.html), generated from the source, has every export.

## `@johnmorrisdotca/toranpu`

| Export | What it does |
| --- | --- |
| `newGame(kind, { players, size?, seed?, computers? })` | A new game, or `null` for an unsupported setup |
| `rulesFor(kind)` | That game's `CardGameRules`, typed with its own game and move |
| `playComputers(kind, game)` | Plays every computer move due; returns `{ game, moves }` |
| `randomSeed()` | A fresh seed, 1 to 2³¹ − 1 |
| `CARD_GAME_RULES` | Every game's rules, by kind |
| `CARD_GAME_TABLES` | Every game's setup options: minimum, maximum and usual players, the sizes and the default size |
| `CARD_GAME_LIST`, `CARD_GAME_KINDS` | The twelve kinds |
| `GAME_CATALOGUE`, `TAGS`, `findGames(text?, options?)`, `facets(games?)` | [Find the fifteen games by kind](#the-game-catalogue) |
| `HEARTS_SIZES`, `SPADES_SIZES`, `EUCHRE_SIZES`, `CRIBBAGE_SIZES`, `OH_HELL_DEALS`, `CRAZY_EIGHTS_SIZES`, `GO_FISH_SIZES`, `BIG_TWO_DEALS`, `PRESIDENT_ROUNDS`, `GIN_SIZES`, `WAR_ROUNDS`, `STACK_UP_SIZES` | The sizes each game offers |
| `hearts`, `spades`, `euchre`, `cribbage`, `ohHell`, `crazyEights`, `goFish`, `bigTwo`, `president`, `ginRummy`, `war`, `stackUp` | Each game's own exports, as a namespace |
| `toJSON`, `fromJSON`, `toCode`, `fromCode`, `toText`, `toCSV`, `savedGame`, `recordOf`, `SAVE_FORMAT`, `CSV_COLUMNS` | Save and load games: see [Export and import](guides/words-export-and-command-line.md#export-and-import) |
| `gameName`, `gameSays`, `cardText`, `cardShort`, `cardsShort`, `suitName`, `suitSymbol`, `rankName`, `namesList`, `moveText` | Names and descriptions of games, cards and moves: see [Words](guides/words-export-and-command-line.md#words) |
| `STRINGS`, `fillIn`, `languageOf` | All strings in English, Japanese and French, and two helpers for them |
| `cardGameCodec(name, start, play, isMove)`, `computerSeats`, `isCardList` | The save format, for your own game |
| Card ids: `FULL_DECK`, `RANK_LETTERS`, `isCard`, `rankOf`, `suitOf`, `cardOf`, `cardOfId`, `cardWords`, `rankWords`, `suitWords` | Reading and naming `"QS"`-style cards |
| Dealing: `shuffledDeck(seed, deal)`, `reshuffled`, `mixSeed`, `dealRound`, `without`, `allDifferent`, `choices`, `nextSeat` | Shared setup and dealing helpers |
| `seededRandom(seed)`, `shuffled(list, random)` | The seeded random generator used for every deal |
| `runCli(args, surroundings?)`, `cliLanguage` | The command line as a function |
| `VERSION` | This package's version |

Types: `CardGameKind`, `CardGameRules`, `CardGameTable`, `CardSeats`,
`CardId`, `CardSuit`, `CardRank`, `GameOf`, `MoveOf`, `NewGameOptions`,
`CardGamePlays`, `KeptCardGame`, `CardGameCodec`, `SavedGame`, `ReadGame`,
`RecordedMove`, `MoveTextOptions`, `Language`, `ToranpuStrings`,
`CliSurroundings`, `CliResult`, `Random`, `GameRecord`, `GameTag`.

### The game catalogue

`GAME_CATALOGUE` holds the twelve multiplayer games and three solitaires.
Each record has an ID, a name in each language and sorted tag IDs with their
parents included. Multiplayer records also carry their table options.
`TAGS` gives each tag's labels, reading, synonyms and any parent ID.

```ts
import { facets, findGames } from "@johnmorrisdotca/toranpu";

const games = findGames("trick taking", { players: 4 });
console.log(games.map((game) => game.names.en)); // Hearts, Spades, Euchre, Oh Hell
console.log(facets(games).tags.partnership); // 2
```

Search by ID, name, description or tag words in English, Japanese or French.
`findGames()` lists all games. The tag filter accepts one ID or a list that
matches any of its IDs. The player filter selects games for that many players.

`toranpu games` lists the twelve multiplayer tables. Add search words to
browse all fifteen, for example `toranpu games hand shedding` or
`toranpu games 一人用カードゲーム`. The JSON listing includes each game's tag IDs.

## `@johnmorrisdotca/toranpu/<game>`

Each game is also a separate entry point, so you can load only the game you
need. They follow the same naming pattern (shown for Hearts):

| Export | What it does |
| --- | --- |
| `startHearts`, `playHearts`, `heartsMoves`, `heartsWinners` | The rules as plain functions |
| `heartsComputer(game)`, `heartsView(game)` | The computer's move, and the part of the game its seat can see |
| `encodeHearts`, `decodeHearts` | The save format |
| `HEARTS_RULES` | All of the above as one `CardGameRules` |
| `HeartsGame`, `HeartsMove`, … | The game's types |
| Game helpers | Scoring and ordering: `heartsPoints`, `trickWinner`, `spadesTrickWinner`, `euchreHeight`, `showCount` (Cribbage), `bestLayout` and `deadwoodOf` (Gin), `bigTwoBeats`, `presidentTitle` and more |

Entry points, each a game's name in kebab case: `hearts`, `spades`, `euchre`,
`cribbage`, `oh-hell`, `crazy-eights`, `go-fish`, `big-two`, `president`,
`gin-rummy`, `war`, `stack-up`. Saved games still use the camelCase keys (`ohHell`), so games saved before
2.0 still load.

The solitaires, Klondike, FreeCell and Spider, are entry points too (by those names in lower case),
with their own naming pattern, because they have no seats or computer players. See
[Solitaire](guides/the-games.md#solitaire-klondike-freecell-and-spider).

## `@johnmorrisdotca/toranpu/deck`

| Export | What it does |
| --- | --- |
| `freshDeck()`, `shuffledDeck(seed)` | Fifty-two `{ suit, rank }` cards, sorted or shuffled from a seed |
| `dealRound(deck, hands, each)`, `dealAll(deck, hands)`, `take(deck, n)` | Deal one card at a time round the table |
| `cardCode`, `cardFromCode`, `writeCards`, `readCards`, `isWholeDeck` | One character per card: a deck is a 52-letter string, safe in a URL |
| `cardId`, `cardFromId` | The two-letter ids the games use |
| `cardName`, `cardShortName`, `colourOf`, `isRed`, `sameCard`, `cardIndex`, `cardAt`, `sortedHand` | Names, colour, index and sorting |
| `SUITS`, `RANKS`, `DECK_SIZE`, `SUIT_DISPLAY`, `RANK_DISPLAY`, `CARD_ALPHABET` | Constants |
| `seededRandom`, `shuffled` | The seeded stream, and the shuffle |

## `@johnmorrisdotca/toranpu/react`

`useCardGame(kind, options, computerDelay = 700)` returns
`{ game, toPlay, computerToPlay, moves, over, winners, play, restart }`.
Computers move by themselves, one move every `computerDelay` milliseconds.

## `@johnmorrisdotca/toranpu/card-sounds`

| Export | What it does |
| --- | --- |
| `createCardSounds(options?)` | A sound player: `play(kind, { count?, gap?, delay? })`, `load()`, `muted` and `setMuted`, `volume`, `close()` |
| `CARD_SOUND_KINDS` | The six kinds: `shuffle`, `deal`, `flip`, `play`, `gather`, `fan` |
| `soundTimes(count, gap?)` | When each of several sounds starts, at most `MOST_SOUNDS_AT_ONCE` (8) |

Types: `CardSoundKind`, `CardSounds`, `CardSoundsOptions`,
`PlayCardSoundOptions`, `CardSoundData`, `CardSoundWindow`.

## `@johnmorrisdotca/toranpu/sounds`

`CARD_SOUND_DATA`, the recordings as base64 AAC by name (`deal-2`), and their
type `CardSoundFile`. `createCardSounds` loads it by itself; import it only
to play the recordings your own way.

## `@johnmorrisdotca/toranpu/card-backs`

| Export | What it does |
| --- | --- |
| `cardBackSvg(name?, options?)` | A back as a whole SVG document |
| `cardBackUrl(name?, options?)` | The same as a data URL |
| `registerCardBack(name, back)` | Registers your own back under a name, for `back="…"` on any element |
| `unregisterCardBack(name)`, `registeredCardBacks()` | Removes one; lists the registered names |
| `cardBackNames()` | The names of the three built-in backs and the registered ones |
| `CARD_BACKS` | The three backs' names |
| `CARD_BACK_LOOK` | Each back's background, ink and paper colours |
| `CARD_BACK_PROPERTIES` | The CSS custom properties that colour an inline back |
| `CARD_BOX`, `SUIT_PATHS` | The card's 100 by 140 box, and the four suits drawn as paths in a box of 100 |

Types: `CardBackName`, `CardBackOptions`, `RegisteredCardBack`, `CardSuitLetter`.

## `@johnmorrisdotca/toranpu/card-faces`

| Export | What it does |
| --- | --- |
| `cardFaceSvg(card, options?)` | A face as a whole SVG document, or `null` for what is not a card |
| `cardFaceUrl(card, options?)` | The same as a data URL |
| `loadCardDesign(name)` | Loads a design by name (`"english"`, `"realistic"` or a registered name) on first use |
| `registerCardDesign(design)` | Registers your own design under its name, for `design="…"` on any element |
| `unregisterCardDesign(name)`, `registeredCardDesigns()` | Removes one; lists the registered names |
| `cardFaceFromArt(art, options?)` | One face from your own artwork, on the card paper, as an SVG document |
| `cleanMarkup(markup)`, `safeImageUrl(url)` | Markup with anything that could run or fetch removed; a safe image URL, or `null` |
| `CUSTOM_CARD_ID` | The pattern for the ids of your own cards |
| `CARD_DESIGNS` | The designs' names: plain, four colour, the English pattern and realistic |
| `JOKERS` | The jokers' ids, `RJ` and `BJ` |
| `EXTRA_CARDS` | Extra cards that no game deals: the jokers, the rules cards R1 (Hearts) and R2 (Spades), and the blank BL |
| `EXTRA_LIMITS` | The maximum of each in one hand: four jokers, two rules cards, two blanks |
| `isCardFace(text)` | Whether a face can be drawn for this id |
| `faceName(card, language?, design?)` | The name of a face, including jokers; for your own cards, the design's label |
| `pipPlaces(count)` | The positions of the pips on a number card, and which are upside down |
| `CARD_FACE_COLOURS`, `CARD_FACE_PROPERTIES` | The default face colours, and the CSS custom properties that change them |

Types: `CardDesign`, `CardDesignName`, `CardFaceOptions`.

## `@johnmorrisdotca/toranpu/card-faces/english`

`ENGLISH_PATTERN`, the English pattern as a `CardDesign`: all fifty-two cards
and both jokers in a box 360 by 540.

## `@johnmorrisdotca/toranpu/card-faces/realistic`

`REALISTIC`, the realistic design as a `CardDesign`: Byron Knoll's thirty-nine
number cards and aces, with `ENGLISH_PATTERN` as the fallback for every other
card.

## `@johnmorrisdotca/toranpu/element`

| Export | What it does |
| --- | --- |
| `defineToranpuElements()` | Registers the elements under their tags, once |
| `defineHand(tag?)` | Registers a hand under its standard or host-supplied tag |
| `ToranpuCard` | The `<toranpu-card>` element's class |
| `ToranpuHand` | The `<toranpu-hand>` element's class |
| `registerCardDesign(design)`, `registerCardBack(name, back)` | The same functions as in `card-faces` and `card-backs` |
| `ToranpuPile` | The `<toranpu-pile>` element's class |
| `BUNDLE_BACKS` | The number of backs a scrunched hand shows, whatever its size: 3 |
| `TORANPU_TAGS` | The elements' tags |
| `ELEMENT_SIZES` | The card widths `size` names: small 46, medium 70, large 104 |
| `handLayout(count, options?)` | The position of each card in a fanned or closed hand |
| `partedHandLayout(count, at, options?)` | The positions with the hand parted at the given index (from 0): that card raised, with a group on each side |
| `pileLayout(count, options?)` | The position of each card in a neat or messy pile, from a seed |
| `readHand(text)` | Parses a hand written as ids (`"AS KH 10D"`) or one-letter codes |
| `arrangeCards(cards, by)` | A sorted copy by `"rank"`, `"suit"`, `"face"` (number cards, then face cards) or `"dealt"`; extra cards last |
| `mixCards(cards, random?)` | The same cards in a different order |
| `tossCard(cards, card)` | The hand without that card |
| `replaceCard(cards, card, next, lands?)` | The hand with that card removed and the next card added at the `"front"` or the `"end"` |

Types: `CardFaceRenderer`, `CardFaceContext`, `CardPlace`, `HandLayoutOptions`, `PartOptions`, `PileLayoutOptions`, `HandTurnOptions`, `SpinOptions`, `CardOrder`, `CardLands`.

## `@johnmorrisdotca/toranpu/element/define`

The same exports. Importing it also registers the elements. It is listed in
`sideEffects`, so bundlers keep it.

## `@johnmorrisdotca/toranpu/table`

| Export | What it does |
| --- | --- |
| `defineToranpuTable()` | Registers `<toranpu-table>`, and the card, hand and pile elements it lays out, once |
| `ToranpuTable` | The `<toranpu-table>` element's class |
| `TABLE_CLOTHS` | The five table colours, each with a felt, edge and text colour |

Types: `TableCloth`.

## `@johnmorrisdotca/toranpu/table/define`

The same exports. Importing it also registers `<toranpu-table>`. Like
`element/define`, it is listed in `sideEffects`.
