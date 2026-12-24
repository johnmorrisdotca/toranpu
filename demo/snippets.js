// The code of "Put it in your page" for the choices made, one text for each way a page is made. No imports: the
// panel and a test read it, and the files in examples/ hold the same text at the usual choices.
const SITE = "https://johnmorrisdotca.github.io/toranpu/";
const CDN = "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/toranpu@2/dist/element-define.js";
const DEFINE = "@johnmorrisdotca/toranpu/element/define";

/** How tall each size's frame is, room enough for five cards at 360 pixels wide. */
export const FRAME_HEIGHTS = { small: 160, medium: 200, large: 360 };

export const USUAL = {
  cards: ["AS", "KH", "QD", "JC", "TS"],
  size: "medium",
  faceDown: false,
  flip: false,
  design: "plain",
  back: "classic-red",
  colour: null,
  mark: "",
  lang: "en",
};

/** The hand's attributes for these choices: only what differs from the element's own behaviour is written. */
export function handAttributes({ cards, size, faceDown, flip, design, back, colour, mark, lang }) {
  return {
    cards: cards.join(" "),
    size,
    ...(faceDown ? { "face-down": "true" } : {}),
    ...(flip ? { flip: "true" } : {}),
    ...(design === "plain" ? {} : { design }),
    ...(back === "classic-red" ? {} : { back }),
    ...(colour === null ? {} : { "back-colour": colour }),
    ...(mark.trim() === "" ? {} : { mark: mark.trim() }),
    lang,
  };
}

/** The embed page's address for these choices: `base` is "" for this site's own copy. */
export function embedAddress(choices, base = SITE) {
  const { cards, "back-colour": colour, ...rest } = handAttributes(choices);
  const query = new URLSearchParams({ hand: cards, ...rest });
  if (colour !== undefined) query.set("back-colour", colour.replace("#", ""));
  return `${base}embed/?${query}`;
}

const escaped = (text) => text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const tag = (choices) => {
  const attributes = Object.entries(handAttributes(choices)).map(([name, value]) => `  ${name}="${escaped(value)}"`);
  return `<toranpu-hand\n${attributes.join("\n")}\n></toranpu-hand>`;
};

/** The attributes as the lines of an object in code. */
const object = (choices, pad) =>
  Object.entries(handAttributes(choices))
    .map(([name, value]) => `${pad}${name.includes("-") ? `"${name}"` : name}: ${JSON.stringify(value)},`)
    .join("\n");

const html = (choices) => `<script type="module" src="${CDN}"></script>
${tag(choices)}`;

const module = (choices) => `import "${DEFINE}";

const hand = document.createElement("toranpu-hand");
for (const [name, value] of Object.entries({
${object(choices, "  ")}
}))
  hand.setAttribute(name, value);
document.querySelector("#toranpu")!.append(hand);`;

const react = (choices) => `import "${DEFINE}";
import { createElement } from "react";

export function Hand() {
  return createElement("toranpu-hand", {
${object(choices, "    ")}
  });
}`;

const vue = (choices) => `<script setup lang="ts">
import "${DEFINE}";

const hand = {
${object(choices, "  ")}
};
</script>

<template>
  <toranpu-hand v-bind="hand"></toranpu-hand>
</template>`;

const svelte = (choices) => `<script lang="ts">
  import "${DEFINE}";

  const hand = {
${object(choices, "    ")}
  };
</script>

<toranpu-hand {...hand}></toranpu-hand>`;

const angular = (choices) => `import { Component, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import "${DEFINE}";

@Component({
  selector: "app-hand",
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: \`<toranpu-hand
${Object.keys(handAttributes(choices))
  .map((name) => `    [attr.${name}]="hand['${name}']"`)
  .join("\n")}
  ></toranpu-hand>\`,
})
export class HandComponent {
  hand = {
${object(choices, "    ")}
  };
}`;

const iframe = (choices, base) => `<iframe
  src="${escaped(embedAddress(choices, base))}"
  title="A hand of cards"
  width="360"
  height="${FRAME_HEIGHTS[choices.size]}"
  loading="lazy"
  style="border: 0; max-width: 100%"
></iframe>`;

const WRITERS = { html, module, react, vue, angular, svelte, iframe };

export const snippet = (kind, choices, base = SITE) => WRITERS[kind](choices, base);
