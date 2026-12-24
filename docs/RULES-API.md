# The rules interface, and the solitaires

The interface that all the card games share, and the three solitaires with their solvers. See also [the README](../README.md).

## Every game's rules

Every game implements the same interface:

```ts
type CardGameRules<Game, Move> = {
  start(size: number, players: readonly string[], _reserved?: unknown, seed?: number, computers?: readonly boolean[]): Game | null;
  moves(game: Game): readonly Move[];          // every legal move for the current player
  play(game: Game, move: Move): Game | null;   // the next game, or null for an illegal move
  toPlay(game: Game): number | null;           // the seat whose turn it is; null when the game is over
  computer(game: Game): Move;                  // the computer's move for that seat
  over(game: Game): boolean;
  winners(game: Game): readonly number[];      // seats; two for a winning partnership
  seats(game: Game): { players: readonly string[]; computers: readonly boolean[] };
  encode(game: Game): string;
  decode(text: string | null): Game | null;
  sensible?(game: Game, random: () => number): Move;  // a random move that still ends the game, for simulations
};
```

| Option of `newGame` | Means | Default |
| --- | --- | --- |
| `players` | one name for each seat; this sets the number of players | required |
| `size` | the game length, measured as that game measures it | the game's usual length |
| `seed` | the seed for every shuffle, 1 to 2,147,483,647 | random |
| `computers` | one flag for each seat: `true` for a computer | all people |

`newGame` returns `null` for an unsupported setup: too many or too few players,
or an unsupported size. `CARD_GAME_TABLES` lists what each game supports.

## Solitaire: Klondike, FreeCell and Spider

Each solitaire has its own entry point: `@johnmorrisdotca/toranpu/klondike`,
`/freecell` and `/spider`. Each one has the layout as plain data, the rules as
pure functions, seeded deals, moves encoded as a short string, a solver, and
helpers that turn a tap on a card into a move.

```ts
import { dealKlondike, dealOfSeed, deckOf, klondikeWon, movesFrom, playKlondike, solveKlondike } from "@johnmorrisdotca/toranpu/klondike";

const table = dealKlondike(deckOf(dealOfSeed(2026))!, { draw: 1, passes: Infinity });
movesFrom(table);                       // every legal move from here
const next = playKlondike(table, { kind: "draw" });   // a new table, or null for an illegal move
const { moves } = solveKlondike(table); // a solution, or null if none is found within the budget
```

- **Klondike**: seven columns, turn one card or three, and a limit on passes
  through the stock if you want one (`{ draw: 3, passes: 3 }`).
- **FreeCell**: eight columns and one to four free cells. The longest run you
  can move depends on the number of free cells and empty columns.
- **Spider**: two decks, with one, two or four suits. A complete run from king
  to ace in one suit is removed automatically.
- **Seeds.** `dealOfSeed(seed)` (Klondike and FreeCell) and
  `spiderDealOfSeed(seed, suits)` write a deal as text you can store or send;
  `deckOf` and `spiderDeckOf` read it back, and return null for anything that
  is not a full deck.
- **Moves as text.** `encodeMoves` and `decodeMoves` convert a game to and from
  a string of short codes (`d` draws, `w1` moves the waste card to column 1).
  `replay`, `replayFreeCell` and `replaySpider` return every table state, or
  null if a move is illegal.
- **Solvers.** `solveKlondike`, `solveFreeCell` and `solveSpider` use a
  best-first search limited by the number of table states, not by time, so a
  deal gives the same result on a phone and on a server. This lets a site offer
  only winnable deals, or "the first winnable deal after this seed". For your
  own game, use `bestFirst`, the underlying search.
- **Taps.** `moveFor`, `homeMove`, `finishingMoves` and `stuck` (and their
  `freeCell…` and `spider…` versions) turn a tap on a card into the intended
  move, move cards to the foundations, and detect when no move is left.

These three came from [itsutsu.com](https://itsutsu.com). A seed deals the same
cards as it did there, and the solvers find the same solutions. The tests check
both against deals and solutions recorded on the site before the code moved.
