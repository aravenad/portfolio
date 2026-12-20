import { expect, it } from "vitest";

import { ariaCurrentFor, trailInBar } from "../../src/lib/nav";

it("distingue la page courante, sa rubrique et les liens sans rapport", () => {
  expect(ariaCurrentFor("/projects", "/projects/")).toBe("page");
  expect(ariaCurrentFor("/projects/", "/projects/a/")).toBe("true");
  for (const href of ["/", "/#projects", "/pro"]) {
    expect(ariaCurrentFor(href, "/projects/")).toBeUndefined();
  }
});

it("fait passer le fil dans la barre une fois celui de la page passé dessous", () => {
  expect(trailInBar(65, 64)).toBe(false);
  expect(trailInBar(64, 64)).toBe(true);
});
