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
