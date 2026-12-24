import { type GameOf, newGame, rulesFor } from "@johnmorrisdotca/toranpu";

const start = newGame("hearts", { players: ["Aki", "Ben", "Cy", "Dev"], seed: 2026 });
if (start === null) throw new Error("Unsupported setup");
const game: GameOf<"hearts"> = start;
const rules = rulesFor("hearts");
console.log(rules.moves(game).length > 0, game.seed);

// @ts-expect-error a seed is a number, not a string
const wrong: string = game.seed;
console.log(typeof wrong);
