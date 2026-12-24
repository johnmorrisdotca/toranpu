// Builds the static demo for GitHub Pages into ./site: the table's page and the API reference,
// each put together from the family's shared header and footer and this package's own body,
// the two stylesheets, and the compiled library.
import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import process from "node:process";

import { familyCssPath } from "@johnmorrisdotca/kazoku-ui/family-style";
import {
  FAMILY_EMBED_BUILDER_WORDS,
  FAMILY_SCRIPT,
  familyEmbedBuilder,
  familyFooter,
  familyHead,
  familyHeader,
  familyUnreviewed,
} from "@johnmorrisdotca/kazoku-ui/family-template";
import { pageCreditsHtml, pageHeaderHtml } from "@johnmorrisdotca/kazoku-ui/page-frame";
import { build } from "esbuild";

import { apiBody } from "./api.mjs";
import { publishThumbnails, thumbnailHead } from "./family-thumbnail.mjs";

const id = "toranpu";
const ALT = "Toranpu: a fanned hand of the package's own playing cards, from a red back to the ace of spades.";
const icon = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect x='14' y='6' width='72' height='88' rx='12' fill='%23fffdf8' stroke='%232f5d4a' stroke-width='8'/%3E%3Cpath d='M50 26 C 66 44, 74 52, 74 62 C 74 74, 58 76, 54 66 L 58 80 L 42 80 L 46 66 C 42 76, 26 74, 26 62 C 26 52, 34 44, 50 26 Z' fill='%231f2320'/%3E%3C/svg%3E`;
const HEADER = {
  en: {
    name: "Toranpu トランプ",
    what: "Card games",
    description: "A deck of cards and twelve card games, each with a computer player.",
  },
  ja: {
    name: "トランプ Toranpu",
    what: "カードゲーム",
    description: "トランプ1組と、コンピューターと遊べる12種類のカードゲームです。",
  },
};
const BUILDER_HEADER = {
  en: {
    name: "Toranpu トランプ",
    what: "Embed builder",
    description: "Arrange a hand, card or pile, preview it, and copy the code for your page.",
  },
  ja: {
    name: "トランプ Toranpu",
    what: "埋め込みコードの作成",
    description: "手札、カード、山札を選んで表示を確認し、ページに埋め込むコードをコピーできます。",
  },
};
const API_HEADER = {
  en: {
    name: "Toranpu トランプ",
    what: "API reference",
    description: "Every export of the Toranpu package, with its signature and its documentation.",
  },
  ja: {
    name: "トランプ Toranpu",
    what: "API リファレンス（英語）",
    description: "Toranpu パッケージのすべてのエクスポートを、シグネチャとドキュメントつきで載せています。",
  },
};
const credits = () =>
  pageCreditsHtml(
    {
      en: ["The cards are drawn for Toranpu (MIT) or come from public domain decks. The sounds are Kenney's (CC0)."],
      ja: [
        "カードの絵は、Toranpu のために描いたもの（MIT）か、パブリックドメインのデッキのものです。音は Kenney の作品（CC0）です。",
      ],
    },
    { href: "https://github.com/johnmorrisdotca/toranpu/blob/main/docs/credits.md" },
  );
const frame = ({ title, description, links, body, scripts }) => `<!doctype html>
<html lang="en">
  <head>
    ${familyHead({ id, title, description, ogTitle: "Toranpu トランプ — Playing cards, card games and solitaire", ogDescription: "A deck of playing cards and twelve card games, each with a computer player." })}
    <link rel="icon" href="${icon}" />
    <link rel="stylesheet" href="family.css" />
    <link rel="stylesheet" href="toranpu.css" />
  </head>
  <body>
    <main>
      ${familyHeader({ id, links })}
      ${pageHeaderHtml(API_HEADER)}
${body}
      ${credits()}
      ${familyFooter({ id })}
    </main>
    <script>${FAMILY_SCRIPT}</script>
    <script type="module" src="kazoku-parts.js"></script>
    <script type="module" src="page-frame.js"></script>
    ${scripts}
  </body>
</html>
`;

rmSync("site", { recursive: true, force: true });
mkdirSync("site", { recursive: true });
for (const file of readdirSync("demo").filter((name) => /\.(css|js)$/.test(name)))
  cpSync(`demo/${file}`, `site/${file}`);
// The table, builder and docs share this copy. Keep small text above 4.5:1 against the light page.
writeFileSync("site/family.css", `${readFileSync(familyCssPath(), "utf8").trimEnd()}\n\n:root { --muted: #61655e; }\n`);
// The page another site frames: a hand of cards and nothing else, at embed/?hand=AS+KH+10D.
mkdirSync("site/embed", { recursive: true });
cpSync("demo/embed.html", "site/embed/index.html");
cpSync("dist", "site/dist", { recursive: true });

// The pages are demo/index.html, demo/builder.html and the embed pages; each <!-- family:key --> and <!--frame:key-->
// in them is replaced by the text below.
const filled = (file, parts, frameParts) =>
  readFileSync(`demo/${file}`, "utf8")
    .replace(/<!-- ?family:([A-Za-z]+) ?-->/g, (_match, key) => parts[key])
    .replace(/<!--frame:([a-z]+)-->/g, (_match, key) => frameParts[key]);
const parts = {
  head: familyHead({
    id,
    title: "Toranpu トランプ — Playing cards, card games and solitaire",
    description:
      "Play a hand of Hearts, Spades, Euchre, Cribbage, Oh Hell, Crazy Eights, Go Fish, Big Two, President, Gin Rummy or War against computer players, all run by the Toranpu TypeScript package. Free and open source.",
    ogTitle: "Toranpu トランプ — Playing cards, card games and solitaire",
    ogDescription: "A deck of playing cards and twelve card games, each with a computer player.",
  }),
  thumbnail: thumbnailHead(JSON.parse(readFileSync("package.json", "utf8")), { alt: ALT }),
  icon,
  header: familyHeader({
    id,
    links: [
      { href: "docs/index.html", say: "pageDocs" },
      { href: "api.html", say: "pageApi" },
    ],
  }),
  unreviewed: familyUnreviewed({ id }),
  footer: familyFooter({ id }),
  script: `<script>${FAMILY_SCRIPT}</script>
    <script type="module" src="kazoku-parts.js"></script>
    <script type="module" src="page-frame.js"></script>`,
};
writeFileSync("site/index.html", filled("index.html", parts, { header: pageHeaderHtml(HEADER), credits: credits() }));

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
  head: familyHead({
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
  script: `<script>${FAMILY_SCRIPT}</script>
    <script type="module" src="kazoku-parts.js"></script>
    <script type="module" src="page-frame.js"></script>`,
};
writeFileSync(
  "site/builder.html",
  filled("builder.html", builderParts, { header: pageHeaderHtml(BUILDER_HEADER), credits: credits() }),
);

// Each embed page carries the small credit line.
const embedCredits = pageCreditsHtml(
  { en: ["Cards from the Toranpu package."], ja: ["Toranpu パッケージのカードです。"] },
  { href: "https://johnmorrisdotca.github.io/toranpu/", embed: true },
);
for (const page of ["index.html", "card/index.html", "pile/index.html"]) {
  const file = `site/embed/${page}`;
  writeFileSync(file, readFileSync(file, "utf8").replace("<!--frame:credits-->", embedCredits));
}

const bundle = (options) => build({ bundle: true, format: "esm", minify: true, logLevel: "silent", ...options });
await bundle({
  stdin: { contents: 'import "@johnmorrisdotca/kazoku-ui/page-frame/define";\n', resolveDir: process.cwd() },
  outfile: "site/page-frame.js",
});
// The demo's "Put it in your page": kazoku-ui's embed panel, filled with this package's choices and code.
// The look chosen on the page is shared with it, so look.js stays a module of its own.
await bundle({
  entryPoints: ["demo/embeds.js"],
  outfile: "site/embeds.js",
  external: ["./dist/*", "./look.js"],
});
