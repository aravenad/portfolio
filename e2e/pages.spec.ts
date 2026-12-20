import { expect, test } from "./helpers";

test("l'ancienne seconde page de la liste mène à la liste complète", async ({ page }) => {
  await page.goto("projects/page/2/");
  await expect(page).toHaveURL(/\/projects\/$/);
  await expect(page.locator("[data-project-list] h2", { hasText: "Musigma" })).toBeVisible();
});
