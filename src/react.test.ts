// @vitest-environment jsdom

import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useCardGame } from "./react.ts";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe("useCardGame", () => {
  it("rejects a move from a card the player does not hold and plays a legal move", () => {
    const { result } = renderHook(() => useCardGame("crazyEights", { players: ["Aiko", "Ben"], seed: 42 }));
    const before = result.current.game;
    expect(result.current.moves).toEqual([{ draw: true }]);
    act(() => {
      expect(result.current.play({ play: "AS" })).toBe(false);
    });
    expect(result.current.game).toBe(before);

    act(() => {
      expect(result.current.play({ draw: true })).toBe(true);
    });
    expect(result.current.game?.moves).toEqual([{ draw: true }]);
    expect(before?.moves).toEqual([]);
  });

  it("waits for the computer and reveals the next player's moves after the delay", () => {
    vi.useFakeTimers();
    const { result } = renderHook(() =>
      useCardGame("hearts", { players: ["Aiko", "Ben", "Cora", "Dev"], seed: 42, computers: [true] }, 50),
    );
    expect(result.current.computerToPlay).toBe(true);
    expect(result.current.moves).toEqual([]);
    act(() => {
      expect(result.current.play({ pass: ["QS", "AS", "KH"] })).toBe(false);
      vi.advanceTimersByTime(49);
    });
    expect(result.current.game?.moves).toEqual([]);

    act(() => vi.advanceTimersByTime(1));
    expect(result.current.game?.moves).toEqual([{ pass: ["QS", "AS", "KH"] }]);
    expect(result.current.toPlay).toBe(1);
    expect(result.current.computerToPlay).toBe(false);
    expect(result.current.moves.length).toBeGreaterThan(0);
  });

  it("restarts with the requested seed and cancels the old computer turn", () => {
    vi.useFakeTimers();
    const { result } = renderHook(() =>
      useCardGame("war", { players: ["Aiko", "Ben"], seed: 42, computers: [true, true] }, 50),
    );
    expect(result.current.computerToPlay).toBe(true);
    act(() => result.current.restart({ seed: 43, computers: [false, false] }));
    const restarted = result.current.game;

    expect(restarted).toMatchObject({ seed: 43, players: ["Aiko", "Ben"], moves: [] });
    expect(result.current.moves).toEqual([{ turn: true }]);
    act(() => vi.advanceTimersByTime(50));
    expect(result.current.game).toBe(restarted);
  });

  it("can restart after an invalid table and reports winners when play ends", () => {
    const { result } = renderHook(() => useCardGame("war", { players: ["Aiko"], seed: 42 }));
    expect(result.current.game).toBeNull();
    expect(result.current.toPlay).toBeNull();
    expect(result.current.play({ turn: true })).toBe(false);
    act(() => result.current.restart({ players: ["Aiko", "Ben"], seed: 42 }));

    for (let turn = 0; turn < 100 && !result.current.over; turn += 1) {
      act(() => {
        expect(result.current.play({ turn: true })).toBe(true);
      });
    }
    expect(result.current.over).toBe(true);
    expect(result.current.winners).not.toHaveLength(0);
    expect(result.current.toPlay).toBeNull();
    expect(result.current.moves).toEqual([]);
  });
});
