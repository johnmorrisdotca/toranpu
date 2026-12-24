# The elements: card, hand, pile, embed and table

The HTML tags that show cards on a page. See also [the README](../README.md).

## One card on any page

`<toranpu-card>` shows one card, in any design and with any back, and can turn
it over on a tap. You need one script tag and one element, with nothing to install:

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/toranpu@2/dist/element-define.js"></script>
<toranpu-card card="KS" design="english" back="classic-blue" flip></toranpu-card>
```

Or import it into your own bundle and choose when to register the elements:

```ts
import { defineToranpuElements } from "@johnmorrisdotca/toranpu/element";

defineToranpuElements();
document.addEventListener("toranpu-flip", (event) => console.log(event.detail));   // { card: "KS", faceDown: true }
```

| Attribute of `<toranpu-card>` | What it does |
| --- | --- |
| `card` | the card: `QS`, `TD`, `RJ`, `BJ`; or the id of a card of a design the page registered |
| `design` | `plain` (default), `four-colour`, `english` or `realistic` (the last two are fetched on first use), or the name of a registered design |
| `back` | `classic-red` (default), `classic-blue`, `ink-dots`, or the name of a registered back |
| `back-colour`, `back-image`, `back-logo`, `mark` | the back's colour, a picture for the whole back, a logo and text for the middle, as in `cardBackSvg` |
| `label` | the accessible name of a card of your own, which no deck names |
| `face-down` | shows the back. The face of a face-down card is not in the page |
| `flip` | a tap, Enter or Space turns it over, and the card becomes a button. The animation is skipped for reduced motion |
| `marked` | a dot in its corner, visible face up and face down, so you can follow the card |
| `size` | `small` (46 pixels wide), `medium` (70, the default) or `large` (104) |
| `width` | its width in pixels, in place of `size` |
| `sound` | plays a sound when the card turns (see [Card sounds](guides/deck-sounds-and-designs.md#card-sounds)) |
| `lang` | `ja` or `fr` for the card's name in Japanese or French; default: the page's language |
| `theme` | Light, dark or auto colour-scheme preference; artwork keeps its own colours |

- To replace a side with your own element, use `slot="face"` or `slot="back"`.
  A `face` property that is a function draws the face from the card's id. See
  [Your own branding](guides/deck-sounds-and-designs.md#your-own-branding).
- React 19, Vue 3 and Svelte 5 set a property instead of an attribute when the
  element has a property with that name, and the elements support this.
  `flip` is both a method and an attribute: `card.flip = true` sets the
  attribute, and `card.flip()` still turns the card. The same applies to
  `mark` on a hand, `cards` on a hand or pile, `count` on a pile and `game` on
  a table.
- `faceDown` is also a property. `flip()` turns the card, as a tap does, and
  `spin(options?)` spins it, as on a hand. Each turn fires a bubbling
  `toranpu-flip` event with `{ card, faceDown }` as its `detail`.
- A screen reader reads the card's name ("king of spades", "スペードのキング")
  or "a card, face down".
- It is drawn in its own shadow DOM, so the page's styles do not affect it.
  The custom properties under [The drawings](theming.md) still apply, so the
  page's theme can colour it. You can import the elements on a server, where
  they do nothing.

**As a picture.** The demo site has each card and back as a separate SVG
file, which you can use in an `<img>`:
`https://johnmorrisdotca.github.io/toranpu/cards/<design>/<card>.svg` (such
as [`cards/english/KS.svg`](https://johnmorrisdotca.github.io/toranpu/cards/english/KS.svg))
and `https://johnmorrisdotca.github.io/toranpu/backs/<back>.svg`. You can also
generate a data URL in the page with `cardFaceUrl` and `cardBackUrl`, without
any request.

## Hand controls

`<toranpu-hand>` shows a fanned hand of cards, in any design and with any
back. You can:

- turn all or some of the cards face down, together or one at a time;
- gather the hand into a bundle that hides the number of cards;
- part it at one card to bring that card out;
- sort, group or shuffle it, and remove or replace a card;
- mark a card to follow it while it is face down, and spin a card.

```html
<toranpu-hand id="mine" cards="AS KH QD JC 10S" design="english"></toranpu-hand>
<script type="module">
  import "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/toranpu@2/dist/element-define.js";

  const hand = document.getElementById("mine");
  await hand.hide({ oneByOne: true });   // face down, one card after another; resolves when all are down
  await hand.show();                     // face up again, all at once
  await hand.scrunch();                  // one bundle: no faces and no card count in the page
  await hand.spread();                   // laid out again as it was
  await hand.show();                     // face up
  await hand.toggle(["KH", "QD"]);       // just those two turned over
  await hand.partAt("QD");               // lifts the queen out and moves the other cards apart
  hand.mark("KH");                       // a dot in the king's corner, face up or face down
  await hand.spin("KH", { direction: "anticlockwise" });
</script>
```

| Attribute of `<toranpu-hand>` | What it does |
| --- | --- |
| `cards` | card ids separated by spaces or commas (`AS KH 10D`), or the deck's one-letter codes |
| `face-down` | every card shows its back, and no face is in the page |
| `turned` | cards that show the opposite side from the rest |
| `scrunched` | gathered into one bundle. It always shows three cards, so it does not reveal the hand's size. Face down, no faces are in the page; face up, the top card shows |
| `parted` | the card to part the hand at: it is raised and fully visible, and the cards on each side move away |
| `marked` | cards with a dot in the corner, visible face up and face down (colour: `--toranpu-marker`) |
| `order` | `rank`: low to high, ace high. `suit`: by suit (spades, hearts, clubs, diamonds), then rank. `face`: number cards (ace to ten) before face cards. Without it, the cards stay as dealt |
| `receive` | where `replace()` puts the new card: `front` or `end` (default) |
| `closed` | from `0` (open fan) to `1` (closed, only the top card showing). See [A closed hand that opens with a tap](#a-closed-hand-that-opens-with-a-tap) |
| `reveal` | a tap, Enter or Space opens and closes a closed hand |
| `deal-after` | milliseconds to wait before showing new cards. Give each seat a slightly longer delay to deal the hands in turn |
| `design`, `back`, `back-colour`, `back-image`, `back-logo`, `mark`, `size`, `width`, `lang`, `sound` | as on `<toranpu-card>` |
| `theme` | Light, dark or auto colour-scheme preference; artwork keeps its own colours |
| `label` | An optional accessible name |

| Method | What it does |
| --- | --- |
| `hide({ oneByOne?, gap? })` | turns every card face down, at once or one by one, `gap` milliseconds apart (default 110) |
| `show({ oneByOne?, gap? })` | turns them face up again |
| `toggle(cards?, { oneByOne?, gap? })` | turns the named cards (one id or a list) over, or every card if none are named |
| `scrunch()`, `spread()` | gathers the hand into a bundle, each card keeping its side, and spreads it again |
| `partAt(card)`, `unpart()` | parts the hand at a card, with a group on each side (one group if it is at an end), and closes it again |
| `open()`, `close(closed?)` | opens a closed hand into a fan, and closes it again (fully by default) |
| `sort()`, `group(by?)`, `unsort()` | sorts by rank; groups by suit (or, with `"face"`, number cards then face cards); restores the dealt order. Cards slide to their new positions |
| `mixUp()` | shuffles the hand into a different order |
| `toss(card)` | removes a card: it lifts away and the others close the gap |
| `replace(card, next, lands?)` | removes a card and adds another at the front or end (`lands`, otherwise `receive`, otherwise the end) |
| `mark(cards)`, `unmark(cards?)` | marks the named cards; removes their marks, or all marks |
| `spin(cards?, { direction?, turns?, ms? })` | spins the named cards, or all of them, fast and then slowing to a stop. `turns` defaults to 3 and `direction` to `clockwise` (or `anticlockwise`) |

- Each method returns a promise that resolves when the cards stop moving. Each
  change fires a bubbling `toranpu-hand` event with
  `{ faceDown, scrunched, open, turned, parted }` as its `detail`. The `cards`
  property gets and sets the hand as a list.
- With reduced motion, changes happen at once, without animation.
- **New deals are animated.** When a hand on the page gets different cards
  (after a shuffle or a new seed), it gathers the old cards into a stack and
  then opens with the new ones, in the same space, with a shuffle sound if
  `sound` is on. To deal the seats in turn, use `deal-after`:

  ```js
  seats.forEach((hand, seat) => {
    hand.setAttribute("deal-after", String(seat * 150)); // seat 1 at once, seat 2 after 150 ms, …
    hand.cards = newHands[seat];
  });
  ```
- **Scrunch only gathers.** `scrunch()` gathers the hand and keeps each card's
  side. A face-down bundle shows only backs, and a face-up bundle shows its top
  card. Neither shows the number of cards. Before 2.13, `scrunch()` also turned
  the hand face down. Now use `hide()` and then `scrunch()`.
- **Turn over, part, mark, spin.** `toggle()` can turn any of the cards over,
  so a hand can be partly face up. `partAt()` raises one card and moves the
  cards on each side into groups. Where possible, the hand keeps the same
  width. A mark is a dot in a card's corner, visible face up and face down, so
  you can follow the card; a screen reader reads "king of hearts, marked". A
  spin rotates a card about its centre and slows it to a stop.
- **Sort, group, mix, toss, replace.** The changes are animated. Sorted or
  shuffled cards slide to their new positions, a removed card lifts away, and a
  new card drops in.

  ```js
  await hand.group();                    // spades, hearts, clubs, diamonds, each in rank order
  await hand.toss("QH");                 // the queen of hearts lifts away
  await hand.replace("2C", "AS", "front"); // the two of clubs out, the ace of spades in at the front
  ```
- **The size does not change.** Open, closed, gathered or face down, a hand
  takes up the space of its full fan and is centred in it, so the page layout
  does not move.
- When the animation ends, the faces of face-down cards, and the cards of a
  bundle, are removed from the drawing. A screen reader reads "a hand face
  down, cards: 5", or for a bundle "a hand of cards, squared up face down". The
  `cards` attribute still contains the ids, so do not put an opponent's cards
  in the page at all.
- The hand is as wide as its full fan, but no wider than its container. In a
  narrow container, such as a phone screen, the cards are drawn smaller.

## A closed hand that opens with a tap

A hand can start closed, with only its top card fully visible, and open into a
fan when tapped. `closed` sets how far it is closed, from `0` (open) to `1`
(closed).

```html
<toranpu-hand id="yours" cards="KS 7C 4C QH 10H" closed="0.9" reveal></toranpu-hand>
<script type="module">
  import "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/toranpu@2/dist/element-define.js";

  document.getElementById("yours").addEventListener("toranpu-hand", (event) => console.log(event.detail.open));   // 1 once it is open
</script>
```

- A tap, Enter or Space opens the hand into a fan, and the next one closes it
  to where it was. With reduced motion, it changes at once.
- `open()` and `close(closed?)` do the same from code. You can set `closed` at
  any time; `0.5` leaves the hand half open.
- Screen readers treat it as a button, with `aria-expanded` for its state, and
  read the cards.
- For your own table, `handLayout(count, { open })` calculates the card
  positions that the element uses.

## Messy piles

`<toranpu-pile>` shows a stock or a discard pile: the top card, with the cards
under it as a stack, from neat to very messy. Each pile has a seed for its
layout, so it always looks the same, and adding a card does not move the
others.

```html
<toranpu-pile count="24" face-down messiness="0.4" seed="7"></toranpu-pile>
<toranpu-pile cards="3C 9D QS 7H" messiness="0.6" seed="7"></toranpu-pile>
```

| Attribute of `<toranpu-pile>` | What it does |
| --- | --- |
| `cards` | the pile from the bottom up, its top card last: ids or one-letter codes |
| `count` | the number of cards in a face-down pile, instead of naming them |
| `face-down` | every card shows its back, and no face is in the page |
| `messiness` | from `0` (neat, with each card's edge showing) to `1` (very messy). Default `0.3` |
| `seed` | the layout seed, a whole number. Default `1` |
| `depth` | the maximum number of cards drawn under the top one, so large piles stay cheap to draw. Default `10` |
| `design`, `back`, `back-colour`, `back-image`, `back-logo`, `mark`, `size`, `width`, `lang` | as on `<toranpu-card>` |
| `theme` | Light, dark or auto colour-scheme preference; artwork keeps its own colours |
| `label` | An optional accessible name |

- A pile's size depends on its messiness and depth, not on the number of
  cards, so the page layout does not move when a card is drawn.
- A screen reader reads "a pile face down, cards: 24" or "a pile, queen of
  spades on top, cards: 4"; an empty pile is drawn as a dashed outline.
- For your own pile, `pileLayout(count, { messiness, seed, depth })` calculates
  the card positions that the element uses.
- The demo table draws its stock and discard pile with this element, in the
  design and messiness chosen on the page.

## Embed a hand

You can embed a hand on any web page. Write it with card ids (`AS KH 10D`) or
the deck's one-letter codes. There are two methods and three sizes.

Use an iframe on pages that do not allow scripts (some blogs, wikis and forums):

```html
<iframe src="https://johnmorrisdotca.github.io/toranpu/embed/?hand=AS+KH+QD+JC+10S&size=medium" title="A hand of cards" width="360" height="200" style="border:0;max-width:100%" loading="lazy"></iframe>
```

Use the element on pages that allow scripts. There is nothing to install:

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/toranpu@2/dist/element-define.js"></script>
<toranpu-hand cards="AS KH QD JC 10S" size="medium"></toranpu-hand>
```

| Size | The iframe shows | Its height, for five cards at 360 pixels wide |
| --- | --- | --- |
| `small` | the hand alone, its cards 46 pixels wide | 160 |
| `medium` | the hand, its cards 70 pixels wide | 200 |
| `large` | the hand, its cards 104 pixels wide, named in words, with a button that turns it face down one card at a time and back | 360 |

The iframe's address takes `hand` (or `card` for one card, which turns over
on a tap), `size`, `lang` (`en`, `ja` or `fr`), `design`, `back`, `back-colour` and
`felt` and `ink` as `rrggbb`, `mark`, `face-down`, `closed` (a closed hand
that opens on a tap), `flip`, `reveal`, `marked`, `turned`, `parted`,
`order`, `scrunched`, `theme`, `width`, `label` and `sound`. Invalid input shows a message that explains how to write a hand, and colour
values that are not valid colours are ignored. The page does no tracking,
loads nothing from other sites and stores nothing on the device. It uses
`postMessage` to send the parent page its height,
`{ toranpu: "height", height }`, so you can size the frame, and each change, `{ toranpu: "hand", faceDown, scrunched, open, turned, parted }` or
`{ toranpu: "flip", card, faceDown }`.

The tag is the element described in [Hand controls](#hand-controls), so it has
the same attributes. [The demo](https://johnmorrisdotca.github.io/toranpu/#embed-panel)
generates code for any hand you type, in the chosen design and back, for a script tag,
a module, React, Vue, Angular, Svelte or an iframe, and previews the hand.

## A whole table on a page

`<toranpu-table>` is any of the twelve games, ready to play, in one tag. It
shows the seats, the cards on the table (the trick, the pile to beat, the stock
and the discard pile), the current player's hand and their legal moves.
Computers play the other seats after a short pause.

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/toranpu@2/dist/table-define.js"></script>
<toranpu-table game="crazy-eights" players="3" cloth="blue" messiness="0.4"></toranpu-table>
```

| Attribute of `<toranpu-table>` | What it does |
| --- | --- |
| `game` | a game's key or kebab-case name: `hearts` (default), `spades`, `euchre`, `cribbage`, `oh-hell`, `crazy-eights`, `go-fish`, `big-two`, `president`, `gin-rummy`, `war`, `stack-up` |
| `players` | the number of players, within the game's range. Default: the game's usual number |
| `people` | how many seats, from the first, belong to people. The rest are computers. Default 1 |
| `names` | player names, separated by commas. The first defaults to "You" |
| `seed` | the deal: the same seed deals the same cards |
| `cloth` | the table colour: `green` (default), `blue`, `red`, `black` or `wood` |
| `messiness` | how messy the stock and discard pile look, from 0 to 1. Default 0.3 |
| `delay` | milliseconds a computer waits before it plays. Default 550 |
| `design`, `back`, `back-colour`, `back-image`, `back-logo`, `mark`, `size`, `width`, `lang`, `sound` | as on `<toranpu-card>` |

- `deal(seed?)` starts a new deal. The `game` property is the current game, in
  that game's own type, which you can save with `toCode` or `toJSON`.
- Each move fires a bubbling `toranpu-table` event with
  `{ seat, move, over, winners }` as its `detail`.
- The table includes the rules of all twelve games, so it has a separate entry
  point. If you only need a card or a hand, import `element`.


## The shared builder and standard iframe pages

[Build your cards](https://johnmorrisdotca.github.io/toranpu/builder.html) to arrange a hand, card or pile, preview it and copy custom-element, iframe, ES-module, React 19, Vue, Svelte, Angular, plain-HTML or URL-only code. A card also has a static SVG image fallback. The URL hash shares the complete setup and selected code format. The element script uses the current npm major.

The standard routes are embed/ for a hand, embed/card/ for one card, and embed/pile/ for a pile. The older hand and card parameters on embed/ still work. Inputs use attribute names and are validated: card ids use the package parser, enums use their declared choices, numbers are finite and bounded, colours are hex, and labels stay text. Invalid card input shows a status message. The pages have a transparent background, are marked noindex, do not scroll, use locally built files, and save no preferences or history.

Every observed attribute has a reflected property, with camel-case aliases for hyphenated names. Structured cards/count getters and existing methods retain their behaviour. Boolean attributes also accept off, false, no and 0 as false. A host can register a hand under another tag with defineHand(tag).

The elements' hand and flip events bubble and are composed. The iframe forwards the same JSON-safe detail in `{ type, detail }`. It contains card state, not personal or session information. Check both event.origin and event.source before using a message:

```js
const frame = document.querySelector("iframe");
window.addEventListener("message", (event) => {
  if (event.origin !== "https://johnmorrisdotca.github.io") return;
  if (event.source !== frame.contentWindow) return;
  if (event.data?.type === "toranpu-hand") console.log(event.data.detail);
});
```
