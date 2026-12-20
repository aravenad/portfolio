import { expect, it } from "vitest";

import {
  BAR,
  activeSectionIndex,
  ariaCurrentFor,
  barReturnThreshold,
  initialBarScrolled,
  nextBarScrolled,
  readingLine,
  trailInBar,
} from "../../src/lib/nav";

it("distingue la page courante, sa rubrique et les liens sans rapport", () => {
  expect(ariaCurrentFor("/projects", "/projects/")).toBe("page");
  expect(ariaCurrentFor("/projects/", "/projects/a/")).toBe("true");
  for (const href of ["/", "/#projects", "/pro"]) {
    expect(ariaCurrentFor(href, "/projects/")).toBeUndefined();
  }
});

it("la barre se replie en descendant et se détend en remontant", () => {
  const returnAt = barReturnThreshold(350);
  const step = (scrolled: boolean, lastY: number, y: number) =>
    nextBarScrolled({ scrolled, lastY, y, returnAt });
  expect(initialBarScrolled(0)).toBe(false);
  expect(step(false, 0, BAR.down + 1)).toBe(true);
  expect(step(true, 400, returnAt + 1)).toBe(true);
  expect(step(true, 400, returnAt - 1)).toBe(false);
  expect(step(false, 120, 120)).toBe(false);
  expect(trailInBar(65, 64)).toBe(false);
  expect(trailInBar(64, 64)).toBe(true);
});

it("suit la section lue jusqu'au contact en bas de page", () => {
  const line = readingLine(800);
  expect(activeSectionIndex([], line, true)).toBe(-1);
  expect(activeSectionIndex([400, 900], line, false)).toBe(-1);
  expect(activeSectionIndex([-400, line, 600], line, false)).toBe(1);
  expect(activeSectionIndex([-400, line, 600], line, true)).toBe(2);
});
