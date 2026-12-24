# Export and import

A saved game contains only the setup, the seed and the moves. There are four
output formats:

```ts
import { fromCode, fromJSON, newGame, rulesFor, toCSV, toCode, toJSON, toText } from "@johnmorrisdotca/toranpu";

const players = ["You", "Aiko", "Ben"];
const game = newGame("goFish", { players, seed: 2026, computers: [false, true, true] })!;

toCode("goFish", game);    // one line, the output of the game's own `encode`
toJSON("goFish", game);    // the JSON below
toText("goFish", game);    // a readable record, one line for each move
toCSV("goFish", game);     // one row for each move, for a spreadsheet

fromJSON(toJSON("goFish", game));   // { kind: "goFish", game }: the same game
fromCode(toCode("goFish", game));   // the same; each function reads both forms
fromJSON("not a game");             // null
```

The code:

```json
{"v":1,"g":"goFish","size":1,"players":["You","Aiko","Ben"],"computers":[false,true,true],"seed":2026,"moves":[]}
```

The JSON:

```json
{
  "format": 1,
  "generator": "toranpu 2.19.0",
  "game": "goFish",
  "size": 1,
  "players": [
    "You",
    "Aiko",
    "Ben"
  ],
  "computers": [
    false,
    true,
    true
  ],
  "seed": 2026,
  "moves": []
}
```

| Field of the JSON | Holds |
| --- | --- |
| `format` | 1. It changes only when an older reader would misread the new format |
| `generator` | the software that wrote the file, for information |
| `game` | which of the twelve |
| `size` | the game length, measured as that game measures it |
| `players` | one name for each seat |
| `computers` | one flag for each seat: `true` for a computer |
| `seed` | the seed for every shuffle |
| `moves` | every move so far, in order |

**Loading validates the data.** `fromJSON` starts the game from its setup and
seed and replays every move under the rules. It returns `null` for an illegal
move, an unsupported setup, a later format or an unknown game. Hands, piles and
scores are not saved; replaying the moves recreates them.

The text record names every card, including cards passed face down, so do not
show it to players during a game. The CSV's columns
are `move`, `seat`, `player`, `action`, `cards`, `detail` (the move as JSON)
and `text`; its lines end with CRLF, and it cannot be loaded.

