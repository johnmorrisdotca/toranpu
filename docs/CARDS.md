# Card sounds, backs, designs and your own branding

How the cards sound and look, and how to customise them. See also [the README](../README.md).

## Card sounds

Recordings of real cards: shuffling, dealing, turning over, laying down,
gathering a trick and fanning a hand. No sound plays unless you ask for it,
and nothing is downloaded until the first sound.

```ts
import { createCardSounds } from "@johnmorrisdotca/toranpu/card-sounds";

const sounds = createCardSounds();                 // nothing is downloaded yet
sounds.play("shuffle");
sounds.play("deal", { count: 13, delay: 900 });     // thirteen cards, one after another, after the shuffle
sounds.play("play");                               // a card laid on the table
muteButton.onclick = () => sounds.setMuted(!sounds.muted);
```

| Kind | What it is |
| --- | --- |
| `shuffle` | the deck shuffled |
| `deal` | a card slid to a hand; `{ count }` deals several, one every `gap` milliseconds |
| `flip` | a card turned over |
| `play` | a card laid on the table |
| `gather` | a trick or a pile swept in |
| `fan` | a hand spread open |

| Option of `createCardSounds` | Means | Unless said |
| --- | --- | --- |
| `muted` | start muted. Nothing plays or downloads until `setMuted(false)` | `false` |
| `volume` | from 0 to 1. Also a property that you can change later | `0.6` |
| `load` | where to load the recordings from | the package's `/sounds` |
| `window` | the window that plays the sound; `null` for silence | the page's |

- **Size.** The player is about 3 kB. The 13 recordings are 50 kB of AAC
  (68 kB as a module) and are downloaded when the first sound plays. A muted
  table never downloads them. Dealing 13 cards plays at most 8 slide sounds.
- **Browsers block sound until the user has interacted with the page**, so a
  sound played before the first tap is silent. Call `load()` to download and
  decode the recordings in advance.
- If the recordings cannot be downloaded or decoded, a short sound generated in
  the browser is used instead. Where there is no audio, such as on a server or
  in a test, nothing throws.

The demo table has a **Sound** switch next to the Deal button, off by default,
and a panel that plays each sound. Card sounds from Kenney's
[Casino Audio](https://kenney.nl/assets/casino-audio), CC0;
[docs/credits.md](./credits.md) names the files and what was done to them.

## Card backs

Card backs shared by this package's tables,
[Hitotsu](https://github.com/johnmorrisdotca/hitotsu) and
[itsutsu.com](https://itsutsu.com). There are three, drawn for Toranpu as SVG in
the same 100 by 140 box as the faces: a classic red and a classic blue in the
style of casino backs, and ink with dots.

```ts
import { cardBackSvg, cardBackUrl } from "@johnmorrisdotca/toranpu/card-backs";

cardBackSvg("classic-blue", { width: 70 });                    // '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 140" width="70" height="98" …'
cardBackUrl("ink-dots", { colour: "#8f2826", mark: "五つ" });  // "data:image/svg+xml;charset=utf-8,…": for an <img>, a CSS background or a canvas
```

| Back | Looks like |
| --- | --- |
| `classic-red` | a fine lattice on red inside a white border, with a rosette in the middle |
| `classic-blue` | the same on blue |
| `ink-dots` | ivory dots on ink, the four suits in the middle |

| Option of `cardBackSvg` and `cardBackUrl` | Means | Default |
| --- | --- | --- |
| `colour` | the background colour: a hex colour, a name, or `rgb()`, `hsl()`, `oklch()` | the back's own |
| `ink` | the colour of the lines and dots | the back's own |
| `paper` | the colour of the border | the back's own |
| `mark` | up to 12 characters in the middle, such as a site's name, instead of the ornament | none |
| `width` | pixels wide; the height is 1.4 times the width | none: fills its container |
| `title` | the accessible name | none: treated as decoration |
| `art` | your own artwork for the whole back: SVG markup in the 100 by 140 box, in place of the lattice and the ornament | none |
| `image` | your own picture for the whole back: a `data:image/` address, an `https:` address or one on your own site | none |
| `logo` | your logo in the middle: SVG markup in a 100 by 100 box, or a picture's address; on a plate over the lattice, as it is over your own `art` or `image` | none |
| `logoSize` | logo width, where the card is 100 wide: at most 80 | `34` |

Invalid colours are ignored, and the mark is escaped, so neither can inject
markup into the page. Inline in a page, with no colour option, a back uses the
CSS custom properties `--toranpu-back`, `--toranpu-back-ink` and
`--toranpu-back-paper` if they are set, so a theme can recolour every back at
once. As an image, it keeps its own colours. Each back is under 5 kB of SVG.

You can register your own back under a name and then use `back="frontier"` on
any card, hand, pile or table on the page. See
[Your own branding](#your-own-branding).

## Card designs

Card faces are SVG, in the same 100 by 140 box as the backs. The default is
plain; four colour, the English pattern and realistic are also included. Cards
are drawn so that a drag or a long press cannot select their letters.

```ts
import { cardFaceSvg, cardFaceUrl, loadCardDesign } from "@johnmorrisdotca/toranpu/card-faces";

cardFaceSvg("QS");                                    // '<svg … role="img" aria-label="queen of spades" …>…': the plain queen of spades
cardFaceUrl("TD", { design: "four-colour" });         // "data:image/svg+xml;charset=utf-8,…": a blue ten of diamonds
const english = await loadCardDesign("english");      // the English pattern, fetched now and not before
cardFaceSvg("KS", { design: english, width: 120 });   // the traditional king of spades, 120 pixels wide
cardFaceSvg("RJ", { language: "ja" });                // the red joker, ジョーカー down its corners
cardFaceSvg("R1");                                    // a rules card: the rules of Hearts in five lines
```

| Design | What it is | Size |
| --- | --- | --- |
| `plain` | drawn for Toranpu: large corner indices, pips arranged as in a real deck, a framed letter for kings, queens and jacks, and a jester's cap on the jokers | in the package's 35 kB (11 kB gzipped) with the cards' names |
| `four-colour` | plain, with blue diamonds and green clubs, which many poker players prefer | the same |
| `english` | the traditional English pattern, with illustrated kings, queens, jacks and jokers, by Dmitry Fomin, released to the public domain (CC0) | 695 kB (164 kB gzipped); a separate entry point, fetched only when used |
| `realistic` | Byron Knoll's public-domain deck, with round pips and shaded aces, plus Fomin's kings, queens, jacks, ace of spades and jokers | 86 kB, plus the English pattern; a separate entry point, fetched only when used |

| Option of `cardFaceSvg` and `cardFaceUrl` | Means | Default |
| --- | --- | --- |
| `design` | `"plain"`, `"four-colour"`, a design object (`ENGLISH_PATTERN`, or the result of `loadCardDesign`), or a registered name | `"plain"` |
| `width` | pixels wide; the height is 1.4 times the width | none: fills its container |
| `title` | the accessible name; `""` for none | the card's name in `language` |
| `language` | `"en"`, `"ja"` or `"fr"`, for the card's name and the word in a joker's corner | `"en"` |

- **Extra cards.** A card is identified by its id, as everywhere in Toranpu
  (`"QS"`, `"TD"`). The extra cards of a real pack are also included, although
  no game deals them: the jokers `"RJ"` and `"BJ"`, two
  rules cards, `"R1"` (the rules of Hearts) and `"R2"` (of Spades), and the
  blank `"BL"`. Every design can draw them, and they have names in all three
  languages. Any other id returns `null`. Your own games can use them, for
  example as wild cards.
- **In a hand, you can also write them as words.** `JOKER` adds the next joker
  (red, then black), `RULES` the next rules card and `BLANK` the blank. A hand
  can have at most four jokers, two rules cards and two blanks
  (`EXTRA_LIMITS`).

  ```html
  <toranpu-hand cards="AS KH QD JC JOKER"></toranpu-hand>
  <toranpu-hand cards="JOKER JOKER RULES BLANK"></toranpu-hand>
  ```
- **Import the English pattern** to include it in your bundle:
  `import { ENGLISH_PATTERN } from "@johnmorrisdotca/toranpu/card-faces/english"`.
  **Load it by name** to fetch it only when it is chosen:
  `await loadCardDesign("english")`. The realistic design works the same way:
  `REALISTIC` from `@johnmorrisdotca/toranpu/card-faces/realistic`, or
  `await loadCardDesign("realistic")`.
- **Your own design** is `{ name, box: [width, height], art: { KS: "<path …/>", … } }`:
  each entry in `art` is one card's drawing, inside an `<svg>` of size `box`. A
  missing card is drawn by the `fallback` design, if there is one (the
  realistic design falls back to the English pattern), and otherwise plain. A
  design can also draw cards that no deck has, and can be registered by name.
  See [Your own branding](#your-own-branding).
- Inline in a page, the plain and four-colour designs use the CSS custom
  properties under [The drawings](theming.md). The English pattern keeps its own
  colours.

The English pattern's 54 files, their licence and what was done to them are
listed in [docs/credits.md](./credits.md). The plain and four-colour
faces were drawn for Toranpu.

## Your own branding

You can use your own backs, your own faces for the standard cards, and cards
that no deck has. Toranpu draws them, turns them over and lays them out in
hands, piles and tables like the standard cards. The demo shows this with
invented territory cards, each with a place and a soldier, a horse or a cannon.
All of those pictures were drawn for the demo.

Toranpu includes no trademarks or branded designs. Only use artwork that you
have the right to use. The included artwork was drawn for Toranpu or is CC0 or
public domain ([credits](./credits.md)).

**Your own back.** Use colours and a logo, your own art, or a picture:

```ts
import { cardBackSvg, registerCardBack } from "@johnmorrisdotca/toranpu/card-backs";

registerCardBack("frontier", { base: "classic-blue", colour: "#2f4a3a", ink: "#e7d9a8", logo: shield });   // a logo on the lattice
registerCardBack("frontier-art", { art: ridges, logo: shield });                                          // art of your own, the logo on it
cardBackSvg("frontier", { width: 70 });                                                                    // or draw it straight away
```

```html
<toranpu-card back="frontier" card="KS" face-down flip></toranpu-card>
<toranpu-hand cards="AS KH" back="frontier-art" face-down></toranpu-hand>
<toranpu-card back-image="/art/back.jpg" back-logo="/art/logo.svg" card="KS" face-down></toranpu-card>
```

A registered back is a set of options on top of a built-in back (`base`,
`classic-red` by default). Options that you pass later override them. Without
registering anything, you can set `back-image` and `back-logo` on an element to
the URLs of a picture and a logo.

**Your own faces, for standard cards or new ones.** A design is
`{ name, box, art, draw?, label?, frame?, fallback? }`. A card id can contain
letters, digits, `-`, `_`, `.` or `:` (up to 40 characters), and hands and
piles written as text accept these ids along with the standard ones.

```ts
import { registerCardDesign } from "@johnmorrisdotca/toranpu/card-faces";

registerCardDesign({
  name: "frontier",
  box: [100, 140],
  art: { KS: kingOfSpades },                                  // a face for a standard card, as SVG
  draw: (card, { language }) => territory(card, language),    // cards no deck has; null for a card that is not one
  label: (card, language) => nameOf(card, language),          // what a screen reader says; null leaves the usual name
});
```

```html
<toranpu-card card="ridgeway-horse" design="frontier" flip></toranpu-card>
<toranpu-hand cards="AS KS ridgeway-horse wild" design="frontier"></toranpu-hand>
<toranpu-table game="hearts" design="frontier" back="frontier"></toranpu-table>
```

| Field of a design | Means | Default |
| --- | --- | --- |
| `name` | kebab case, up to 40 characters, not a built-in name (`plain`, `four-colour`, `english`, `realistic`) | required |
| `box` | the width and height of the drawings, which are scaled to the card's height and centred | required |
| `art` | SVG for each card id (`KS`, or your own), inside an `<svg>` of size `box` | required; may be empty if `draw` draws every card |
| `draw(card, { language })` | returns the drawing for a card id in `"en"`, `"ja"` or `"fr"`, or `null` if the design has no such card | none |
| `label(card, language)` | returns the accessible name; `null` uses the card's usual name, or its id | the usual name, or the id |
| `frame` | `"paper"` draws the card paper and edge under the art. Use `"none"` for art that fills the card and draws its own edge | `"paper"` |
| `fallback` | the design for cards that this one does not include | plain |

A standard card that the design does not include is drawn plain. Any other
unknown id shows as an empty card with no name. Registering a design or a back
under an existing name replaces it, and all elements on the page redraw,
including those added before the registration. `registerCardDesign` and
`registerCardBack` are also exported from `@johnmorrisdotca/toranpu/element`,
for pages that only load the elements. `registeredCardDesigns()` and
`registeredCardBacks()` list the names, and `unregisterCardDesign(name)` and
`unregisterCardBack(name)` remove them.

**Your own element as a side.** An element inside the card with `slot="face"`
(or `slot="back"`) replaces that side, on the card paper. Like the built-in
face, it is in the page only while that side shows. Set the card's `label`
attribute to give it an accessible name. Style it with
`::part(face)` and `::part(back)`.

```html
<toranpu-card label="Harbour, soldier" flip>
  <svg slot="face" viewBox="0 0 100 140">…</svg>
  <img slot="back" src="/art/back.svg" alt="">
</toranpu-card>
```

**A face drawn by a function.** Set the card's `face` property to a function of
the card id and `{ language, design }`. Return SVG markup (drawn on the card
paper in a 100 by 140 box, or a complete `<svg>`), an element, or `null` to use
the design:

```js
card.face = (id, { language }) => `<text x="50" y="70" text-anchor="middle">${id}</text>`;
```

To draw one picture without registering a design, use
`cardFaceFromArt(art, options?)`. It returns an SVG document with your art on the
card paper.

**Markup is cleaned.** Because your markup is inserted into the page as a
string, anything that could run code or fetch a resource is removed first: `<script>`, `<foreignObject>`, frames, animation
elements and `<style>`, every `on…` handler, and any `href` that is not a
picture or a `#fragment` of the drawing (`cleanMarkup`). A picture's address is
a `data:image/`, `https:` or `http:` URL, a path on your own site, or a file
name. `javascript:` and every other scheme are rejected (`safeImageUrl`). This
protects your own code; it is not a sanitiser for untrusted files, so never pass
it text that a visitor typed. When a drawing is used as an image
(`cardBackUrl`, `cardFaceUrl`), browsers only let it load `data:image/`
pictures.
