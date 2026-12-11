// Builds the static demo for GitHub Pages into ./site: the table's page and the API reference,
// each put together from the family's shared header and footer and this package's own body,
// the two stylesheets, and the compiled library.
import { appendFileSync, cpSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

import { apiBody } from "./api.mjs";
import {
  FAMILY_EMBED_BUILDER_WORDS,
  FAMILY_SCRIPT,
  familyEmbedBuilder,
  familyFooter,
  familyHead,
  familyHeader,
  familyUnreviewed,
} from "./family-template.mjs";
import { publishThumbnails, thumbnailHead } from "./family-thumbnail.mjs";

const id = "toranpu";
const ALT = "Toranpu: a fanned hand of the package's own playing cards, from a red back to the ace of spades.";
const icon = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect x='14' y='6' width='72' height='88' rx='12' fill='%23fffdf8' stroke='%232f5d4a' stroke-width='8'/%3E%3Cpath d='M50 26 C 66 44, 74 52, 74 62 C 74 74, 58 76, 54 66 L 58 80 L 42 80 L 46 66 C 42 76, 26 74, 26 62 C 26 52, 34 44, 50 26 Z' fill='%231f2320'/%3E%3C/svg%3E`;
const frame = ({ title, description, links, body, scripts, head = "" }) => `<!doctype html>
<html lang="en">
  <head>
    ${familyHead({ id, title, description, ogTitle: "Toranpu トランプ — Playing cards, card games and solitaire", ogDescription: "A deck of playing cards and eleven card games, each with a computer player." })}
    ${head}<link rel="icon" href="${icon}" />
    <link rel="stylesheet" href="family.css" />
    <link rel="stylesheet" href="toranpu.css" />
  </head>
  <body>
    <main>
      ${familyHeader({ id, links })}
${body}
      ${familyFooter({ id })}
    </main>
    <script>${FAMILY_SCRIPT}</script>
    ${scripts}
  </body>
</html>
`;

rmSync("site", { recursive: true, force: true });
mkdirSync("site", { recursive: true });
for (const file of readdirSync("demo").filter((name) => /\.(css|js)$/.test(name)))
  cpSync(`demo/${file}`, `site/${file}`);
// The table, builder and docs share this copy. Keep small text above 4.5:1 against the light page.
appendFileSync("site/family.css", "\n:root { --muted: #61655e; }\n");
// The page another site frames: a hand of cards and nothing else, at embed/?hand=AS+KH+10D.
mkdirSync("site/embed", { recursive: true });
cpSync("demo/embed.html", "site/embed/index.html");
cpSync("dist", "site/dist", { recursive: true });

writeFileSync(
  "site/index.html",
  frame({
    title: "Toranpu トランプ — Playing cards, card games and solitaire",
    head: `${thumbnailHead(JSON.parse(readFileSync("package.json", "utf8")), { alt: ALT })}\n    `,
    description:
      "Play a hand of Hearts, Spades, Euchre, Cribbage, Oh Hell, Crazy Eights, Go Fish, Big Two, President, Gin Rummy or War against computer players, all run by the Toranpu TypeScript package. Free and open source.",
    links: [
      { href: "docs/index.html", say: "pageDocs" },
      { href: "api.html", say: "pageApi" },
    ],
    body: readFileSync("demo/body.html", "utf8").replace("__UNREVIEWED__", familyUnreviewed({ id })).trimEnd(),
    scripts: `<script type="module" src="page.js"></script>`,
  }),
);

const api = apiBody();
writeFileSync(
  "site/api.html",
  frame({
    title: "Toranpu トランプ — Playing cards, card games and solitaire",
    description:
      "The API reference of the Toranpu card game package: every export of every entry point, with its signature and its documentation, made from the source.",
    links: [{ href: "./", say: "pageBack" }],
    body: `      ${api.html}\n      ${familyUnreviewed({ id })}`,
    scripts: `<script type="module">
      import { STRINGS } from "./dist/index.js";
      const words = (lang) => ({ pitch: STRINGS[lang].pageApiIntro, name: STRINGS[lang].pageName, nameLink: STRINGS[lang].pageNameLink, foot: STRINGS[lang].pageFoot, pageBack: STRINGS[lang].pageBack });
      familyLanguage({ id: "toranpu", words: { en: words("en"), ja: words("ja") } });
    </script>`,
  }),
);
// Every card and back as a picture of its own, for an <img> on any page: cards/<design>/<id>.svg and backs/<name>.svg.
const faces = await import("../dist/card-faces.js");
const backs = await import("../dist/card-backs.js");
const { FULL_DECK } = await import("../dist/index.js");
let pictures = 0;
// Every design the package lists, and every card it draws: the deck and its extras.
for (const name of faces.CARD_DESIGNS) {
  const design = (await faces.loadCardDesign(name)) ?? name;
  mkdirSync(`site/cards/${name}`, { recursive: true });
  for (const card of [...FULL_DECK, ...faces.EXTRA_CARDS]) {
    writeFileSync(`site/cards/${name}/${card}.svg`, faces.cardFaceSvg(card, { design }));
    pictures += 1;
  }
}
mkdirSync("site/backs", { recursive: true });
for (const name of backs.CARD_BACKS) {
  writeFileSync(`site/backs/${name}.svg`, backs.cardBackSvg(name));
  pictures += 1;
}
console.log(
  `site/ is ready (${api.total} exports in api.html, ${pictures} pictures of cards and backs): serve it, or let the Pages workflow publish it.`,
);

cpSync("demo/embed", "site/embed", { recursive: true });
// The family's card, dark card and icon, at <site>/thumbnail.png, thumbnail-dark.png and icon.png.
publishThumbnails(".", "site");
for (const file of ["builder.js", "builder.css"]) cpSync(`demo/${file}`, `site/${file}`);
writeFileSync(
  "site/family-embed-builder.js",
  `export const FAMILY_EMBED_BUILDER_WORDS = ${JSON.stringify(FAMILY_EMBED_BUILDER_WORDS)};\nexport ${familyEmbedBuilder.toString()};\n`,
);
const builderParts = {
  builderHead: familyHead({
    id,
    title: "Toranpu トランプ — Playing cards, card games and solitaire",
    description: "Arrange cards, preview them and copy the embed code.",
  }),
  builderHeader: familyHeader({
    id,
    links: [
      { href: "./", say: "toGallery" },
      { href: "docs/index.html", say: "pageDocs" },
      { href: "api.html", say: "pageApi" },
    ],
  }),
  unreviewed: familyUnreviewed({ id }),
  footer: familyFooter({ id }),
  script: `<script>${FAMILY_SCRIPT}</script>`,
};
writeFileSync(
  "site/builder.html",
  readFileSync("demo/builder.html", "utf8").replace(/<!-- family:([A-Za-z]+) -->/g, (_match, key) => builderParts[key]),
);
