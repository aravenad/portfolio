import { expect, it, vi } from "vitest";
import { TEINTES } from "../../src/lib/glyph";
import {
  BORDURE, bordure, front, imagesDuMasque, peindreFront, positionsDuMasque,
} from "../../src/lib/theme-front";

it.each(["monte", "descend"] as const)("le masque découvre toute la page quand le front %s", sens => {
  const grille = front(300, 200, sens, 4);
  const frames = imagesDuMasque(grille);
  expect(frames[0].maskPosition).toBe(positionsDuMasque(grille, 0));
  expect(frames.at(-1)?.maskPosition).toBe(positionsDuMasque(grille, grille.fin));
  expect(decodeURIComponent(bordure(grille))).toContain("<svg");
  const tops = (position: string) => position.split(", ").map(p => parseFloat(p.split(" ")[1]));
  const [start] = tops(String(frames[0].maskPosition));
  const [end, fill] = tops(String(frames.at(-1)?.maskPosition));
  if (sens === "descend") {
    expect(start + BORDURE).toBeLessThanOrEqual(0);
    expect(fill + grille.fin).toBeGreaterThanOrEqual(200);
  } else {
    expect(start).toBeGreaterThanOrEqual(200);
    expect(end + BORDURE).toBeLessThanOrEqual(0);
  }
  expect(fill).toBeLessThanOrEqual(0);
});

it("le changement de thème peint des glyphes puis libère la toile", () => {
  const toile = { globalAlpha: 1, clearRect: vi.fn(), drawImage: vi.fn() };
  const tuiles = { height: 18 * TEINTES.length * 2 } as CanvasImageSource;
  const grille = front(300, 200);
  const count = peindreFront(toile, tuiles, 18, grille, 150);
  expect(count).toBeGreaterThan(0);
  expect(toile.drawImage).toHaveBeenCalledTimes(count);
  expect(peindreFront(toile, tuiles, 18, grille, grille.fin)).toBe(0);
  expect(toile.clearRect).toHaveBeenCalledTimes(2);
  expect(toile.globalAlpha).toBe(1);
});
