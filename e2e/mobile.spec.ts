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

test("le texte de présentation se déplie et se replie", async ({ page }) => {
  await page.goto("");
  const button = page.locator("#about [data-read-more] > button");
  const paragraphs = page.locator("#about .read-more-text > p:visible");
  await expect(paragraphs).toHaveCount(1);
  await button.tap();
  await expect(button).toHaveAttribute("aria-expanded", "true");
  await expect(paragraphs.nth(1)).toBeVisible();
  await button.tap();
  await expect(paragraphs).toHaveCount(1);
});

test("les filtres repliés permettent de trouver une fiche et son sommaire", async ({ page }) => {
  await page.goto("projects/");
  await expect(page.getByLabel("Statut")).toBeHidden();
  await page.getByRole("button", { name: "Filtrer", exact: true }).tap();
  await page.getByLabel("Technologie").selectOption("Java");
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

test("l'adresse affichée quand la copie est refusée tient dans l'écran", async ({ page }) => {
  await page.goto("");
  // Le bouton touche le bord droit : la bulle s'ouvre donc vers la gauche.
  await page.evaluate(() => {
    navigator.clipboard.writeText = () => Promise.reject(new DOMException("", "NotAllowedError"));
  });

  await page.getByRole("button", { name: "Copier l'adresse e-mail" }).click();

  const status = page.locator("#contact [data-copy-status]");
  await expect(status).toContainText("@");
  await expect(status).toBeInViewport({ ratio: 1 });
});
