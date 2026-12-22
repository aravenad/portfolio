import { devices } from "@playwright/test";
import { expect, navLink, test } from "./helpers";

// Seul le contexte change. Redéfinir defaultBrowserType relancerait le navigateur.
const { defaultBrowserType: _browser, ...pixel } = devices["Pixel 7"];
test.use({ ...pixel, viewport: { width: 360, height: 780 } });

test("le menu se ferme à Échap et mène à la section choisie", async ({ page }) => {
  await page.goto("");
  const toggle = page.getByRole("button", { name: /le menu/ });
  await toggle.tap();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(toggle).toBeFocused();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");

  await toggle.tap();
  await navLink(page, "Parcours").tap();
  await expect(page.locator("#nav-menu")).toBeHidden();
  await expect(page.locator("#career h2")).toBeInViewport();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
});

test("la liste mène à une fiche et à son sommaire", async ({ page }) => {
  await page.goto("projects/");
  const card = page.locator('[data-project-list] a[href$="/musigma/"]');
  await expect(card.locator("[data-card-teaser]")).toBeVisible();
  await card.tap();
  const details = page.locator("[data-toc-details]");
  await expect(page.locator('nav[data-toc="sidebar"]')).toBeHidden();

  await details.locator("summary").click();
  await expect(details).toHaveAttribute("open");

  const link = details.locator("a").nth(2);
  const target = (await link.getAttribute("href"))!;
  await link.click();

  await expect(details).not.toHaveAttribute("open");
  await expect(page.locator(target)).toBeInViewport();
});

test("la flèche descend dans le pied de page sans couvrir ses liens, et remonte en haut", async ({ page }) => {
  await page.goto("projects/dauphineo/");
  const arrow = page.getByRole("button", { name: "Revenir en haut de la page" });
  await expect(arrow).toBeHidden();

  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await expect(arrow).toBeVisible();
  // La position finale, pas celle du glissement d'apparition.
  await arrow.evaluate((button) => Promise.all(button.getAnimations().map(({ finished }) => finished)));
  const box = (await arrow.boundingBox())!;
  const footer = (await page.locator("footer").boundingBox())!;
  expect(box.y).toBeGreaterThanOrEqual(footer.y);
  expect(box.y + box.height).toBeLessThanOrEqual(footer.y + footer.height);
  for (const link of await page.locator("footer a").all()) {
    const { x, y, width, height } = (await link.boundingBox())!;
    const apart = x + width <= box.x || y + height <= box.y || y >= box.y + box.height;
    expect(apart, await link.innerText()).toBe(true);
  }

  await arrow.tap();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await expect(arrow).toBeHidden();
});
