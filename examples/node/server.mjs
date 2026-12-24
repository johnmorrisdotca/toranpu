// A server stores a game as saved text and accepts only legal moves. No DOM or browser globals.
import { fromJSON, newGame, rulesFor, toJSON } from "@johnmorrisdotca/toranpu";

const rules = rulesFor("hearts");
const start = newGame("hearts", { players: ["Aki", "Ben", "Cy", "Dev"], seed: 2026 });
const move = rules.moves(start)[0];
const saved = toJSON("hearts", rules.play(start, move));
const read = fromJSON(saved);
// The next seat does not have the cards for that move, so the same move is rejected.
console.log(read.kind, read.game.moves.length, rules.play(read.game, move) === null);
