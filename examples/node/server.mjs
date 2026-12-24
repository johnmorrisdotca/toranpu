// A server keeps a game as its saved text, and takes a move only if the rules allow it. No DOM, no browser globals.
import { fromJSON, newGame, rulesFor, toJSON } from "@johnmorrisdotca/toranpu";

const rules = rulesFor("hearts");
const start = newGame("hearts", { players: ["Aki", "Ben", "Cy", "Dev"], seed: 2026 });
const move = rules.moves(start)[0];
const saved = toJSON("hearts", rules.play(start, move));
const read = fromJSON(saved);
// The next seat does not hold the cards of that move, so the same move is refused.
console.log(read.kind, read.game.moves.length, rules.play(read.game, move) === null);
