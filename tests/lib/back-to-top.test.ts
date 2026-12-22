import { describe, expect, it, vi } from "vitest";

import { backToTopVisible, wireBackToTop } from "../../src/lib/back-to-top";

function setup(scrollY: number) {
  const button = Object.assign(new EventTarget(), { dataset: {} as DOMStringMap });
  const win = Object.assign(new EventTarget(), { scrollY, innerHeight: 800, scrollTo: vi.fn() });
  wireBackToTop(button as never, win as never);
  return { button, win };
}

describe("retour en haut", () => {
  it("n'apparaît qu'après deux écrans", () => {
    expect(backToTopVisible(1600, 800)).toBe(false);
    expect(backToTopVisible(1601, 800)).toBe(true);
  });

  it("est visible d'emblée si la page s'ouvre plus bas", () => {
    expect(setup(3000).button.dataset).toHaveProperty("visible");
  });

  it("suit le défilement dans les deux sens", () => {
    const { button, win } = setup(0);
    expect(button.dataset).not.toHaveProperty("visible");
    win.scrollY = 2000;
    win.dispatchEvent(new Event("scroll"));
    expect(button.dataset).toHaveProperty("visible");
    win.scrollY = 0;
    win.dispatchEvent(new Event("scroll"));
    expect(button.dataset).not.toHaveProperty("visible");
  });

  it("remonte au clic", () => {
    const { button, win } = setup(3000);
    button.dispatchEvent(new Event("click"));
    expect(win.scrollTo).toHaveBeenCalledWith({ top: 0 });
  });
});
