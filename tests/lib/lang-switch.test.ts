import { describe, expect, it } from "vitest";

import { readingPosition } from "../../src/lib/lang-switch";

const sections = (...tops: number[]) =>
  tops.map((top, index) => ({ id: `s${index + 1}`, top }));

describe("readingPosition", () => {
  it("retient la dernière section commencée et sa position dans la fenêtre", () => {
    // s2 a commencé 300 px plus haut ; s3 n'est pas encore arrivée en haut.
    expect(readingPosition(sections(-1200, -300, 250), 1500, 4000)).toEqual({
      id: "s2",
      offset: -300,
      ratio: 1500 / 4000,
    });
  });

  it("n'a pas de repère tant qu'aucune section n'a atteint le haut", () => {
    // Dans le hero de l'accueil, ou sur une page sans section.
    expect(readingPosition(sections(400, 900), 120, 3000).id).toBeNull();
    expect(readingPosition([], 120, 3000).id).toBeNull();
  });

  it("borne la part défilée, rebond élastique compris", () => {
    expect(readingPosition([], -40, 3000).ratio).toBe(0);
    expect(readingPosition([], 3100, 3000).ratio).toBe(1);
  });

  it("ne divise pas par zéro sur une page qui ne défile pas", () => {
    expect(readingPosition([], 0, 0).ratio).toBe(0);
  });
});
