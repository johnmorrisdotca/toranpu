// @vitest-environment jsdom

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import "../element-define.ts";
import "../table-define.ts";
import type { ToranpuCard, ToranpuHand, ToranpuPile } from "../element.ts";
import type { ToranpuTable } from "../table.ts";

beforeEach(() => {
  vi.stubGlobal("matchMedia", () => ({ matches: true }));
});

afterEach(() => {
  document.body.replaceChildren();
  vi.unstubAllGlobals();
});

describe("registered Toranpu elements", () => {
  it("flips a card with Enter, bubbles the turn, and removes the concealed drawing", () => {
    const card = document.createElement("toranpu-card") as ToranpuCard;
    card.card = "QS";
    card.setAttribute("flip", "");
    const holder = document.createElement("div");
    const flipped = vi.fn();
    holder.addEventListener("toranpu-flip", flipped);
    holder.append(card);
    document.body.append(holder);

    expect(card.getAttribute("role")).toBe("button");
    expect(card.getAttribute("aria-label")).toBe("queen of spades");
    expect(card.shadowRoot?.querySelector("[part=face] svg")).not.toBeNull();
    card.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true, cancelable: true }));
    expect(card.faceDown).toBe(true);
    expect(card.getAttribute("aria-label")).toBe("a card, face down");
    expect(card.shadowRoot?.querySelector("[part=face] svg")).toBeNull();
    expect(flipped).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({ detail: { card: "QS", faceDown: true } }),
    );
  });

  it("opens and closes a partly closed hand with the keyboard", () => {
    const hand = document.createElement("toranpu-hand") as ToranpuHand;
    hand.cards = ["AS", "KH", "QD"];
    hand.setAttribute("closed", "0.8");
    hand.setAttribute("reveal", "");
    document.body.append(hand);

    expect(hand.getAttribute("aria-expanded")).toBe("false");
    hand.dispatchEvent(new KeyboardEvent("keydown", { key: " ", bubbles: true, cancelable: true }));
    expect(hand.getAttribute("aria-expanded")).toBe("true");
    hand.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true, cancelable: true }));
    expect(hand.getAttribute("aria-expanded")).toBe("false");
    expect(Number(hand.getAttribute("closed"))).toBeCloseTo(0.8);
    expect(hand.cards).toEqual(["AS", "KH", "QD"]);
  });

  it("names a pile without revealing the top card when it is face down", () => {
    const pile = document.createElement("toranpu-pile") as ToranpuPile;
    document.body.append(pile);
    expect(pile.getAttribute("aria-label")).toBe("an empty pile");
    pile.cards = ["AS", "KH"];
    expect(pile.getAttribute("aria-label")).toBe("a pile, king of hearts on top, cards: 2");
    pile.faceDown = true;
    expect(pile.getAttribute("aria-label")).toBe("a pile face down, cards: 2");
    pile.label = "Draw pile";
    expect(pile.getAttribute("aria-label")).toBe("Draw pile");
  });

  it("applies a Stack Up move after selecting a legal card and preserves the game when changing cloth", () => {
    const table = document.createElement("toranpu-table") as ToranpuTable;
    table.game = "stack-up";
    table.setAttribute("players", "2");
    table.setAttribute("people", "2");
    table.setAttribute("seed", "42");
    const moved = vi.fn();
    table.addEventListener("toranpu-table", moved);
    document.body.append(table);

    expect(table.getAttribute("data-game")).toBe("stackUp");
    expect(table.shadowRoot?.querySelectorAll('[data-testid="table-seat"]')).toHaveLength(2);
    expect(table.shadowRoot?.querySelectorAll('[data-testid="table-move"]')).toHaveLength(0);
    expect(table.shadowRoot?.querySelector('button[data-card="n01"]')?.getAttribute("aria-label")).toBe("1");
    table.shadowRoot?.querySelector<HTMLButtonElement>('button[data-card="n01"]')?.click();
    expect(table.shadowRoot?.querySelector('button[data-card="n01"]')?.getAttribute("aria-pressed")).toBe("true");
    table.shadowRoot?.querySelector<HTMLButtonElement>('[data-testid="table-move"]')?.click();
    const move = { play: "n01", from: "hand", to: 0 };
    expect(moved).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({ detail: { seat: 0, move, over: false, winners: [] } }),
    );
    expect(table.game).toMatchObject({ seed: 42, moves: [move] });

    const played = table.game;
    table.setAttribute("cloth", "blue");
    expect(table.shadowRoot?.querySelector('[part="felt"]')?.getAttribute("data-cloth")).toBe("blue");
    expect(table.game).toBe(played);
    table.deal(42);
    expect(table.game).toMatchObject({ seed: 42, moves: [] });
  });
});
