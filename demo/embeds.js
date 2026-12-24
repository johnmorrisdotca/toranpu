// "Put it in your page": kazoku-ui's embed panel, filled with a hand written in the card codes, a size, and the
// design and back chosen on the page.
import "@johnmorrisdotca/kazoku-ui/embed-panel/define";
import "./dist/element-define.js";
import { readHand } from "./dist/element.js";
import { look, onLook } from "./look.js";
import { embedAddress, handAttributes, snippet, USUAL } from "./snippets.js";

const $ = (id) => document.getElementById(id);
const lang = () => (document.documentElement.lang === "ja" ? "ja" : "en");
const state = { text: "AS KH QD JC 10S", cards: USUAL.cards, size: USUAL.size, faceDown: false, flip: false };

function now() {
  const { cards, size, faceDown, flip } = state;
  const { design, back, colour, mark } = look;
  return { cards, size, faceDown, flip, design, back, colour, mark, lang: lang() };
}

/** `words` gives the page's table of words. */
export function wire(words) {
  const panel = $("embed-code");
  const draw = () => {
    const cards = readHand(state.text);
    const good = cards !== null && cards.length > 0;
    $("embed-cards").setAttribute("aria-invalid", String(!good));
    $("embed-error").textContent = good ? "" : words().embedBad;
    // What is not a hand leaves the code of the last one that was.
    if (good) state.cards = cards;
    for (const button of document.querySelectorAll("[data-embed-size]"))
      button.setAttribute("aria-pressed", String(button.dataset.embedSize === state.size));
    for (const button of document.querySelectorAll("[data-embed-toggle]"))
      button.setAttribute("aria-pressed", String(state[button.dataset.embedToggle]));
    panel.setAttribute("lang", lang());
    panel.openHref = embedAddress(now(), "");
    panel.update();
  };
  panel.generate = ({ kind, preview }) => snippet(kind, now(), preview ? "" : undefined);
  panel.preview = ({ kind }) => {
    if (kind === "iframe") return undefined;
    const hand = document.createElement("toranpu-hand");
    for (const [name, value] of Object.entries(handAttributes(now()))) hand.setAttribute(name, value);
    return hand;
  };
  panel.credits = () =>
    lang() === "ja"
      ? "Toranpu は MIT ライセンスのオープンソースです。"
      : "Toranpu is open source under the MIT licence.";
  $("embed-cards").value = state.text;
  $("embed-cards").addEventListener("input", () => {
    state.text = $("embed-cards").value;
    draw();
  });
  for (const button of document.querySelectorAll("[data-embed-size]"))
    button.addEventListener("click", () => {
      state.size = button.dataset.embedSize;
      draw();
    });
  for (const button of document.querySelectorAll("[data-embed-toggle]"))
    button.addEventListener("click", () => {
      state[button.dataset.embedToggle] = !state[button.dataset.embedToggle];
      draw();
    });
  onLook(draw);
  draw();
  return draw;
}
