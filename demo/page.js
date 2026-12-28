// The Toranpu demo: every game is driven through the same few calls (newGame, rulesFor, and
// each rule's moves, play and computer), and the page knows nothing of any game's rules.
// Moves are matched to the cards you pick. Every word comes from the package's own table.

import { wire as wireBacks } from "./backs.js";
import { wire as wireBranding } from "./branding.js";
import { wire as wireDesigns } from "./designs.js";
import { cardId, shuffledDeck, writeCards } from "./dist/deck.js";
import {
  CARD_GAME_LIST,
  CARD_GAME_TABLES,
  cardShort,
  cardText,
  fillIn,
  fromJSON,
  gameName,
  gameSays,
  isCard,
  moveText,
  namesList,
  newGame,
  randomSeed,
  rulesFor,
  STRINGS,
  suitSymbol,
  toCode,
  toCSV,
  toJSON,
  toText,
} from "./dist/index.js";
import { wire as wireEmbeds } from "./embeds.js";
import { wire as wireHands } from "./hands.js";
import { look, lookQuery, onLook, wear } from "./look.js";
import { wire as wireOneCard } from "./onecard.js";
import { wire as wirePiles } from "./piles.js";
import { RULES as SHORT_RULES } from "./rules.js";
import { dealt, moved, table as soundTable, wire as wireSound } from "./sound.js";
import { wire as wireTable } from "./table.js";

const $ = (id) => document.getElementById(id);
const NAMES = ["You", "Aiko", "Ben", "Chloé", "Dev", "Emi", "Finn", "Grace"];
const RULES = "https://github.com/johnmorrisdotca/toranpu/blob/main/docs/games.md";
const ANCHORS = {
  hearts: "hearts",
  spades: "spades",
  euchre: "euchre",
  cribbage: "cribbage",
  ohHell: "oh-hell",
  crazyEights: "crazy-eights",
  goFish: "go-fish",
  bigTwo: "big-two",
  president: "president",
  ginRummy: "gin-rummy",
  war: "war",
  stackUp: "stack-up",
};
const SEED_MOST = 2147483647;

// The page's words are the package's own table, under the names the shared header and footer ask for.
// The words of this page alone, beside the package's own table.
const PAGE = {
  en: {
    pitch: "Pick a card game and play a hand against the computer.",
    pageEmbed: "Put it in your page",
    pageEmbedNote:
      "Write a hand in the card codes and take the code for your page: a script tag, your own code, or an iframe. It uses the design and back chosen under Cards.",
    pageBuilder: "Build an embed",
    panelsLabel: "What to show",
    panelDesigns: "Designs",
    panelBacks: "Backs",
    panelOneCard: "One card",
    panelHand: "A hand",
    panelClosed: "Closed hand",
    panelPiles: "Piles",
    panelTable: "Table",
    panelDeck: "The deck",
    panelSounds: "Sounds",
    panelOwn: "Your own cards",
    ruleAim: "Aim",
    ruleTurn: "On your turn",
    ruleKnow: "Good to know",
    ruleEnd: "Score and end",
    ruleFull: "The full rules",
    embedShow: "Show",
    embedFaceDown: "Face down",
    embedFlip: "Tap to turn over",
    pageApi: "API",
  },
  ja: {
    pitch: "カードゲームを選んで、コンピューターと勝負してみましょう。",
    pageEmbed: "自分のページに入れる",
    pageEmbedNote:
      "カードの記号で手札を入力すると、ページに入れるコードをコピーできます。script タグ、自分のコード、iframe から選べます。デザインと裏面は、「カード」で選んだものを使います。",
    pageBuilder: "埋め込みコードの作成",
    panelsLabel: "表示するもの",
    panelDesigns: "デザイン",
    panelBacks: "裏面",
    panelOneCard: "1枚のカード",
    panelHand: "手札",
    panelClosed: "閉じた手札",
    panelPiles: "山",
    panelTable: "テーブル",
    panelDeck: "1組のカード",
    panelSounds: "音",
    panelOwn: "独自のカード",
    ruleAim: "目的",
    ruleTurn: "自分の番にすること",
    ruleKnow: "知っておくこと",
    ruleEnd: "点数と終わり方",
    ruleFull: "くわしいルール（英語）",
    embedShow: "表示",
    embedFaceDown: "裏向き",
    embedFlip: "タップで裏返す",
    pageApi: "API",
  },
};
const words = (lang) => ({
  ...STRINGS[lang],
  pageDocs: lang === "ja" ? "ドキュメント" : "Docs",
  ...PAGE[lang],
  name: STRINGS[lang].pageName,
  nameLink: STRINGS[lang].pageNameLink,
  foot: STRINGS[lang].pageFoot,
});
/** What else redraws when the language changes: the panels whose drawings carry words. */
const afterLanguage = [];
const language = familyLanguage({
  id: "toranpu",
  words: { en: words("en"), ja: words("ja") },
  onChange: () => {
    drawAll();
    for (const redraw of afterLanguage) redraw();
  },
});
const t = () => ({ ...STRINGS[language.lang], ...PAGE[language.lang] });

const asked = new URLSearchParams(location.search);
const whole = (text, least, most) =>
  /^\d{1,10}$/.test(text ?? "") && Number(text) >= least && Number(text) <= most ? Number(text) : null;
// An older link carried the game after a hash: #hearts/4/123.
const [hashKind, hashCount, hashSeed] = location.hash.slice(1).split("/");

// A game is written in an address in kebab case, as its entry point is (crazy-eights), whatever its key in a saved game.
const inAddress = (kind) => kind.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
const fromAddress = (text) => CARD_GAME_LIST.find((one) => inAddress(one) === text) ?? null;
let kind = fromAddress(asked.get("game")) ?? fromAddress(hashKind) ?? "hearts";
/** The game whose rules are read under How to play: the one on the table, until another is chosen there. */
let read = kind;
let game = null;
let picked = [];
let timer = null;
let log = [];
let form = "code";
const deck = { seed: whole(asked.get("deck"), 1, SEED_MOST) ?? 42, hands: 4, each: 5, gap: 150 };
/** How long each seat waits after the one before, when the hands are dealt again: none, or a little. */
const DEAL_GAPS = [0, 75, 150, 300, 500];

const rules = () => rulesFor(kind);
const el = (tag, text = "", attributes = {}) => {
  const made = document.createElement(tag);
  made.textContent = text;
  for (const [name, value] of Object.entries(attributes)) made.setAttribute(name, value);
  return made;
};
/** The language not being shown. */
const other = () => (language.lang === "ja" ? "en" : "ja");
/**
 * The same words in the other language, laid exactly under the shown ones and never seen or read out: whatever
 * holds both is as big as the larger of the two in the font this device has, so changing language moves nothing.
 */
// Each copy carries its own language, so that it is drawn in the font that language is drawn in when it is the one shown.
const ghost = (text) => el("span", text, { class: "ghost", "aria-hidden": "true", lang: other() });
/** The names as the table shows them: a person's first seat is "You" in the page's language. */
const shown = (players) => players.map((name, seat) => (seat === 0 && name === NAMES[0] ? t().pageYou : name));

/** A card of Stack Up's own deck: a number 1 to 12 on a field coloured by its third, or the wild. */
const isStackUpCard = (card) => /^n(0[1-9]|1[0-2]|w)$/.test(card);

function cardEl(card, { small = false, button = false } = {}) {
  if (isStackUpCard(card)) {
    const number = card === "nw" ? "★" : String(Number(card.slice(1)));
    const made = el(button ? "button" : "div", number, {
      class: "card",
      "data-red": "false",
      "data-small": String(small),
      "data-stack-up":
        card === "nw" ? "wild" : Number(card.slice(1)) <= 4 ? "low" : Number(card.slice(1)) <= 8 ? "mid" : "high",
      "aria-label": card === "nw" ? t().cardStackUpWild : number,
      "data-card": card,
    });
    if (button) made.type = "button";
    else made.setAttribute("role", "img");
    return made;
  }
  const made = el(button ? "button" : "div", "", {
    class: "card",
    "data-red": String(card[1] === "H" || card[1] === "D"),
    "data-small": String(small),
    "aria-label": cardText(card, language.lang),
    "data-card": card,
  });
  if (button) made.type = "button";
  else made.setAttribute("role", "img");
  made.append(el("span", cardShort(card).slice(0, -1)), el("span", suitSymbol(card[1]), { class: "pip" }));
  return made;
}

/** Every card a move names, in any field. */
const tableCard = (value) => isCard(value) || (typeof value === "string" && isStackUpCard(value));
const cardsOf = (move) =>
  move.from !== undefined && move.from !== "hand"
    ? []
    : Object.values(move).flatMap((value) =>
        Array.isArray(value) ? value.filter(tableCard) : tableCard(value) ? [value] : [],
      );

/** The seat whose hand is shown: the person to play, or else the first seat a person holds. */
function viewer(toPlay, computers) {
  if (toPlay !== null && !computers[toPlay]) return toPlay;
  const person = computers.findIndex((computer) => !computer);
  return Math.max(person, 0);
}

function makeMove(move) {
  const seat = rules().toPlay(game);
  const next = rules().play(game, move);
  if (next === null) return;
  log.push({ seat, move, mine: !rules().seats(game).computers[seat] });
  moved(game, next, move);
  game = next;
  picked = [];
  drawAll();
}

function pile(label, cards, small = true) {
  const box = el("div", "", { class: "pile" });
  const row = el("div", "", { class: "cards" });
  row.append(...cards.map((card) => cardEl(card, { small })));
  box.append(el("span", label, { class: "label" }), row);
  return box;
}
/** A pile on the table, as <toranpu-pile>: the stock face down, a discard pile face up, in the page's look. */
function heap(label, attributes) {
  const box = el("div", "", { class: "pile" });
  const made = document.createElement("toranpu-pile");
  for (const [name, value] of Object.entries(attributes))
    if (value !== false) made.setAttribute(name, value === true ? "" : String(value));
  made.setAttribute("messiness", String(look.messiness));
  // The table's own seed, so a pile looks the same all game.
  made.setAttribute("seed", String(game.seed));
  made.setAttribute("depth", "6");
  wear(made);
  box.append(el("span", label, { class: "label" }), made);
  return box;
}
const sign = (label, text) => {
  const box = el("div", "", { class: "pile" });
  box.append(el("span", label, { class: "label" }), el("span", text, { class: "big" }));
  return box;
};

function drawPiles(names) {
  const g = game;
  const plays = (list) => list.map((play) => play.card);
  const piles = [];
  if (g.trick?.length)
    piles.push(
      pile(
        `${t().pageTrick}: ${namesList(
          g.trick.map((play) => names[play.seat]),
          language.lang,
        )}`,
        plays(g.trick),
        false,
      ),
    );
  else if (g.lastTrick?.plays?.length)
    piles.push(pile(fillIn(t().pageLastTrick, { player: names[g.lastTrick.winner] }), plays(g.lastTrick.plays)));
  if (g.pile?.cards) piles.push(pile(fillIn(t().pageToBeat, { player: names[g.pile.seat] }), g.pile.cards, false));
  if (g.run?.length) piles.push(pile(fillIn(t().pageCount, { n: g.count }), plays(g.run), false));
  if (g.discard?.length)
    piles.push(heap(t().pageDiscard, { cards: g.discard.join(" "), "data-testid": "discard-pile" }));
  if (g.suit && kind === "crazyEights") piles.push(sign(t().pageSuitToFollow, suitSymbol(g.suit)));
  if (g.upcard && g.phase !== "playing" && g.trump === null) piles.push(pile(t().pageTurnedUp, [g.upcard], false));
  if (g.turned && kind === "ohHell") piles.push(pile(t().pageTurnedUp, [g.turned]));
  if (g.trump) piles.push(sign(t().pageTrump, suitSymbol(g.trump)));
  if (g.starter) piles.push(pile(t().pageStarter, [g.starter], false));
  if (g.stock)
    piles.push(
      heap(fillIn(t().pageStock, { n: g.stock.length }), {
        count: g.stock.length,
        "face-down": true,
        "data-testid": "stock-pile",
      }),
    );
  // War: each player's pile face down, the turn the game is at, and the last turn's cards turned up, with who took them.
  if (kind === "war") {
    g.hands.forEach((cards, seat) => {
      if (cards.length > 0) {
        piles.push(
          heap(`${names[seat]}: ${cards.length}`, {
            count: cards.length,
            "face-down": true,
            "data-testid": `war-pile-${seat}`,
          }),
        );
      }
    });
    piles.push(sign(t().pageWarTurn, `${g.moves.length} / ${g.size}`));
    if (g.last !== null) {
      const took =
        g.last.winner === null
          ? t().pageWarDraw
          : fillIn(t().pageWarTook, { player: names[g.last.winner], n: g.last.laid.length });
      piles.push(
        pile(
          took + (g.last.wars > 0 ? fillIn(t().pageWarWars, { n: g.last.wars }) : ""),
          g.last.laid.filter((one) => !one.down).map((one) => one.card),
          false,
        ),
      );
    }
  }
  if (kind === "stackUp" && g.building) {
    const { computers } = rules().seats(game);
    const me = viewer(rules().toPlay(game), computers);
    const top = (cards) => cards[cards.length - 1];
    g.building.forEach((cards, at) => {
      const label = `${fillIn(t().pageStackUpPile, { n: at + 1 })} · ${cards.length}`;
      piles.push(cards.length === 0 ? sign(label, "–") : pile(label, [top(cards)], false));
    });
    piles.push(sign(fillIn(t().pageStackUpDraw, { n: g.draw.length }), ""));
    (g.discards[me] ?? []).forEach((cards, at) => {
      const label = `${t().pageStackUpDiscards} ${at + 1} · ${cards.length}`;
      piles.push(cards.length === 0 ? sign(label, "–") : pile(label, [top(cards)], false));
    });
    const stock = g.stocks[me] ?? [];
    if (stock.length > 0) piles.push(pile(fillIn(t().pageStackUpStock, { n: stock.length }), [top(stock)], false));
  }
  $("piles").replaceChildren(...piles);
}

function drawTable() {
  clearTimeout(timer);
  const r = rules();
  const { players, computers } = r.seats(game);
  const names = shown(players);
  const toPlay = r.toPlay(game);
  const over = r.over(game);
  const me = viewer(toPlay, computers);

  $("seats").replaceChildren(
    ...names.map((name, seat) => {
      const box = el("div", "", { class: "seat", "data-turn": String(seat === toPlay) });
      const held = game.hands?.[seat]?.length;
      const score = (game.scores ?? game.penalties)?.[
        (game.scores ?? game.penalties).length === 2 && names.length === 4 ? seat % 2 : seat
      ];
      const extra = [
        computers[seat] ? t().pageComputer : "",
        held !== undefined ? fillIn(t().pageCards, { n: held }) : "",
        game.stocks?.[seat] ? fillIn(t().pageStackUpStock, { n: game.stocks[seat].length }) : "",
        score !== undefined ? fillIn(t().pageScore, { n: score }) : "",
        game.bids?.[seat] != null ? fillIn(t().pageBid, { n: game.bids[seat] }) : "",
        game.tricks && game.phase === "playing" ? fillIn(t().pageTricks, { n: game.tricks[seat] }) : "",
        game.books ? fillIn(t().pageBooks, { n: game.books[seat].length }) : "",
      ].filter(Boolean);
      box.append(el("div", name, { class: "who" }), el("div", extra.join(" · "), { class: "meta" }));
      return box;
    }),
  );
  drawPiles(names);

  const mine = !over && toPlay !== null && !computers[toPlay];
  const offered = mine ? r.moves(game) : [];
  // At War nobody holds a hand to choose from: each pile is turned a card at a time.
  const hand = kind === "war" ? [] : (game.hands?.[me] ?? []);
  const usable = new Set(offered.flatMap(cardsOf));
  $("hand").replaceChildren(
    ...hand.map((card) => {
      const button = cardEl(card, { button: true });
      // Dimmed only while some cards may be played and this is not one of them.
      button.disabled = !usable.has(card);
      if (usable.size === 0) button.dataset.idle = "true";
      button.setAttribute("aria-pressed", String(picked.includes(card)));
      button.addEventListener("click", () => {
        picked = picked.includes(card) ? picked.filter((one) => one !== card) : [...picked, card];
        drawTable();
      });
      return button;
    }),
  );

  const same = (a, b) => a.length === b.length && a.every((card) => b.includes(card));
  const fitting = offered.filter((move) => cardsOf(move).length === 0 || same(cardsOf(move), picked));
  $("moves").replaceChildren(
    ...fitting.map((move) => {
      const button = el("button", moveText(kind, move, { language: language.lang, players: names }), {
        type: "button",
        class: "fam-button",
        "data-testid": "move",
        "data-move": JSON.stringify(move),
      });
      if (cardsOf(move).length > 0) button.dataset.primary = "true";
      button.addEventListener("click", () => makeMove(move));
      return button;
    }),
  );

  if (over || toPlay === null) {
    $("status").textContent = fillIn(t().pageOver, {
      players: namesList(
        r.winners(game).map((seat) => names[seat]),
        language.lang,
      ),
    });
    return;
  }
  if (computers[toPlay]) {
    $("status").textContent = fillIn(t().pageThinking, { player: names[toPlay] });
    timer = setTimeout(() => makeMove(r.computer(game)), window.toranpuDelay ?? 550);
    return;
  }
  const first = offered[0] ?? {};
  const yours = toPlay === 0 ? "" : `${fillIn(t().pageToPlay, { player: names[toPlay] })} `;
  $("status").textContent =
    yours +
    (Array.isArray(first.pass)
      ? fillIn(t().pageYourTurnPass, { n: first.pass.length })
      : "crib" in first
        ? t().pageYourTurnCrib
        : "give" in first
          ? fillIn(t().pageYourTurnGive, { n: first.give.length })
          : offered.some((move) => cardsOf(move).length > 0)
            ? t().pageYourTurnPick
            : t().pageYourTurn);
}

function drawLog() {
  const { players } = rules().seats(game);
  const names = shown(players);
  const seed = game.seed;
  $("log").replaceChildren(
    el("li", fillIn(t().pageLogStart, { game: gameName(kind, language.lang), n: players.length, seed })),
    ...log.map(({ seat, move, mine }) =>
      el(
        "li",
        `${names[seat]}: ${moveText(kind, move, { language: language.lang, form: mine ? "did" : "hidden", players: names })}`,
      ),
    ),
  );
  $("log").scrollTop = $("log").scrollHeight;
}

function drawKeep() {
  for (const tab of document.querySelectorAll("[data-form]"))
    tab.setAttribute("aria-selected", String(tab.dataset.form === form));
  $("kept").dataset.wrap = String(form === "code");
  $("kept").textContent =
    form === "code"
      ? toCode(kind, game)
      : form === "json"
        ? toJSON(kind, game)
        : form === "text"
          ? toText(kind, game, language.lang)
          : toCSV(kind, game).replaceAll("\r\n", "\n");
}

function drawChooser() {
  const table = CARD_GAME_TABLES[kind];
  const count = rules().seats(game).players.length;
  $("games").replaceChildren(
    ...CARD_GAME_LIST.map((one) => {
      const button = el("button", "", {
        type: "button",
        class: "fam-button both",
        "aria-pressed": String(one === kind),
        "data-testid": `game-${one}`,
      });
      button.append(el("span", gameName(one, language.lang), { lang: language.lang }), ghost(gameName(one, other())));
      button.addEventListener("click", () => deal(one));
      return button;
    }),
  );
  $("players").replaceChildren(
    ...Array.from({ length: table.mostPlayers - table.fewestPlayers + 1 }, (_, at) =>
      el("option", String(table.fewestPlayers + at), { value: String(table.fewestPlayers + at) }),
    ),
  );
  $("players").value = String(count);
  $("seed").value = String(game.seed);
  $("blurb").textContent = gameSays(kind, language.lang);
  $("blurb-ghost").replaceChildren(el("span", `${gameSays(kind, other())} ${STRINGS[other()].pageRules}`));
  $("blurb-ghost").lang = other();
  for (const unseen of document.querySelectorAll("[data-ghost-say]")) {
    unseen.textContent = STRINGS[other()][unseen.dataset.ghostSay];
    unseen.lang = other();
  }
  $("rules-link").href = `${RULES}#${ANCHORS[kind]}`;
}

/** How to play: the chosen game's rules in short, and the way to the full ones. */
function drawRules() {
  $("rule-games").replaceChildren(
    ...CARD_GAME_LIST.map((one) => {
      const button = el("button", gameName(one, language.lang), {
        type: "button",
        class: "fam-button",
        "aria-pressed": String(one === read),
        "data-testid": `rules-${one}`,
      });
      button.addEventListener("click", () => {
        read = one;
        drawRules();
        $("rule-games").querySelector('[aria-pressed="true"]').focus();
      });
      return button;
    }),
  );
  $("rule-name").textContent = gameName(read, language.lang);
  for (const said of document.querySelectorAll("[data-rule]"))
    said.textContent = SHORT_RULES[language.lang][read][said.dataset.rule];
  $("rule-full").href = `${RULES}#${ANCHORS[read]}`;
}

function drawDeck() {
  const cards = shuffledDeck(deck.seed).map(cardId);
  deck.each = Math.min(deck.each, Math.floor(52 / deck.hands));
  $("deck-seed").value = String(deck.seed);
  $("deck-hands").replaceChildren(
    ...Array.from({ length: 8 }, (_, at) => el("option", String(at + 1), { value: String(at + 1) })),
  );
  $("deck-hands").value = String(deck.hands);
  $("deck-each").replaceChildren(
    ...Array.from({ length: Math.floor(52 / deck.hands) }, (_, at) =>
      el("option", String(at + 1), { value: String(at + 1) }),
    ),
  );
  $("deck-each").value = String(deck.each);
  $("deck-gap").replaceChildren(
    ...DEAL_GAPS.map((gap) => el("option", fillIn(t().pageMs, { n: gap }), { value: String(gap) })),
  );
  $("deck-gap").value = String(deck.gap);
  const hands = Array.from({ length: deck.hands }, (_, seat) =>
    cards.slice(0, deck.hands * deck.each).filter((_, at) => at % deck.hands === seat),
  );
  // Each seat is a <toranpu-hand>, kept from one deal to the next: given new cards, it gathers the old ones in and opens on
  // the new, so a shuffle is seen happening.
  const fans = $("fans");
  const seats = [...fans.querySelectorAll(".fan-box")];
  if (seats.length !== hands.length) {
    fans.replaceChildren(
      ...hands.map(() => {
        const box = el("div", "", { class: "fan-box" });
        box.append(
          el("span", "", { class: "fam-label" }),
          el("toranpu-hand", "", { "data-testid": "fan", size: "small", closed: "0.55" }),
        );
        return box;
      }),
    );
  }
  [...fans.querySelectorAll(".fan-box")].forEach((box, seat) => {
    box.querySelector(".fam-label").textContent = fillIn(t().seatName, { n: seat + 1 });
    const hand = box.querySelector("toranpu-hand");
    // Seat after seat, as a dealer goes round the table; and, taking turns, each seat's shuffle can be heard.
    hand.setAttribute("deal-after", String(seat * deck.gap));
    hand.toggleAttribute("sound", soundTable.on);
    hand.setAttribute("cards", hands[seat].join(" "));
  });
  $("deck-left").textContent = fillIn(t().pageLeft, { n: 52 - deck.hands * deck.each });
  // What is left of the deck lies beside it, face down and a little untidy, the same each time for a seed.
  $("deck-stock").setAttribute("count", String(52 - deck.hands * deck.each));
  $("deck-stock").setAttribute("seed", String(deck.seed % 100000));
  $("deck-code").textContent = writeCards(shuffledDeck(deck.seed));
}

function drawAll() {
  for (const link of document.querySelectorAll('header [data-say="pageDocs"]'))
    link.setAttribute("href", language.lang === "ja" ? "docs/ja/index.html" : "docs/index.html");
  drawChooser();
  drawRules();
  drawTable();
  drawLog();
  drawKeep();
  drawDeck();
  writeAddress();
}

/** The address is the link: the game, the table, the seed, and the look the cards are shown in. */
function writeAddress() {
  const query = new URLSearchParams();
  if (language.asked !== null) query.set("lang", language.asked);
  query.set("game", inAddress(kind));
  query.set("players", String(rules().seats(game).players.length));
  query.set("seed", String(game.seed));
  if (deck.seed !== 42) query.set("deck", String(deck.seed));
  lookQuery(query);
  // The tab or panel being read stays in the address; an older link's game after the hash does not.
  const at = document.getElementById(location.hash.slice(1)) === null ? "" : location.hash;
  history.replaceState(null, "", `?${query}${at}`);
}

/** A new game: the kind given (or the one on the table), the players chosen, and the seed typed or a new one. */
function deal(next = kind, { count, seed } = {}) {
  const table = CARD_GAME_TABLES[next];
  const chosen =
    count ??
    (next === kind ? whole($("players").value, table.fewestPlayers, table.mostPlayers) : null) ??
    table.defaultPlayers;
  const players = NAMES.slice(0, chosen);
  kind = next;
  read = next;
  game = newGame(kind, { players, seed: seed ?? randomSeed(), computers: players.map((_, seat) => seat > 0) });
  picked = [];
  log = [];
  drawAll();
  dealt(game);
}

/** Cards: one panel at a time, chosen by its button or by an address inside it. */
function showPanel(name) {
  for (const button of document.querySelectorAll("[data-panel]")) {
    button.setAttribute("aria-pressed", String(button.dataset.panel === name));
    $(button.dataset.panel).hidden = button.dataset.panel !== name;
  }
}
const panelAsked = () => {
  const asked = document.getElementById(location.hash.slice(1))?.closest(".under.one > section");
  if (asked) showPanel(asked.id);
};
for (const button of document.querySelectorAll("[data-panel]"))
  button.addEventListener("click", () => {
    showPanel(button.dataset.panel);
    history.replaceState(null, "", `${location.search}#${button.dataset.panel}`);
  });
showPanel("designs");
panelAsked();
window.addEventListener("hashchange", panelAsked);

$("deal").addEventListener("click", () => deal());
wireSound((key) => t()[key]);
wireBacks((key) => t()[key]);
afterLanguage.push(
  wireDesigns(
    (key) => t()[key],
    () => language.lang,
  ),
);
afterLanguage.push(wireOneCard(() => language.lang));
afterLanguage.push(wireHands());
wirePiles();
wireBranding();
afterLanguage.push(wireTable(() => language.lang));
afterLanguage.push(wireEmbeds(() => t()));
onLook(writeAddress);
onLook(() => drawPiles(shown(rules().seats(game).players)));
$("players").addEventListener("change", () => deal(kind, { seed: game.seed }));
$("seed").addEventListener("change", () => {
  const seed = whole($("seed").value.trim(), 1, SEED_MOST);
  if (seed === null) $("seed").value = String(game.seed);
  else deal(kind, { count: rules().seats(game).players.length, seed });
});
for (const tab of document.querySelectorAll("[data-form]")) {
  tab.addEventListener("click", () => {
    form = tab.dataset.form;
    drawKeep();
  });
}
$("copy").addEventListener("click", async () => {
  let said = t().pageCopied;
  try {
    await navigator.clipboard.writeText($("kept").textContent);
  } catch {
    said = t().pageCopyFailed;
  }
  $("copy").textContent = said;
  setTimeout(() => ($("copy").textContent = t().pageCopy), 1500);
});
const readBack = () => {
  const back = fromJSON($("paste").value);
  $("read-error").textContent = back === null ? t().pageReadBad : "";
  $("paste").setAttribute("aria-invalid", String(back === null));
  if (back === null) return;
  clearTimeout(timer);
  kind = back.kind;
  read = kind;
  game = back.game;
  picked = [];
  // The moves read back are shown as the table saw them: a computer's hidden cards stay hidden.
  const r = rules();
  const { size, players, computers, seed, moves } = game;
  let now = r.start(size, players, undefined, seed, computers);
  log = moves.map((move) => {
    const seat = r.toPlay(now);
    now = r.play(now, move);
    return { seat, move, mine: !computers[seat] };
  });
  $("paste").value = "";
  drawAll();
};
$("read").addEventListener("click", readBack);
$("paste").addEventListener("keydown", (event) => event.key === "Enter" && readBack());
$("shuffle").addEventListener("click", () => {
  deck.seed = randomSeed();
  drawAll();
});
$("deck-seed").addEventListener("change", () => {
  deck.seed = whole($("deck-seed").value.trim(), 1, SEED_MOST) ?? deck.seed;
  drawAll();
});
$("deck-hands").addEventListener("change", () => {
  deck.hands = Number($("deck-hands").value);
  drawAll();
});
$("deck-gap").addEventListener("change", () => {
  deck.gap = Number($("deck-gap").value);
});
$("deck-each").addEventListener("change", () => {
  deck.each = Number($("deck-each").value);
  drawAll();
});

const table = CARD_GAME_TABLES[kind];
deal(kind, {
  count: whole(asked.get("players") ?? hashCount, table.fewestPlayers, table.mostPlayers) ?? table.defaultPlayers,
  seed: whole(asked.get("seed") ?? hashSeed, 1, SEED_MOST) ?? undefined,
});
