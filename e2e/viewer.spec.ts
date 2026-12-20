import { expect, test } from "./helpers";

/**
 * La visionneuse des captures de Dauphinéo : un clic sur une figure l'agrandit
 * dans un `<dialog>` modal, où l'on zoome et d'où l'on revient à la miniature.
 */

const viewer = (page: import("@playwright/test").Page) => page.locator("[data-viewer]");

test("agrandit une capture, puis la rend à sa place et au clavier", async ({ page }) => {
  await page.goto("projects/dauphineo");
  const trigger = page.getByRole("button", { name: /^Page d’accueil de Dauphinéo.*Agrandir l'image$/ });
  const thumb = trigger.locator("img");

  await trigger.click();
  const dialog = page.getByRole("dialog", { name: "Capture agrandie" });
  await expect(dialog).toBeVisible();
  await expect(dialog).toContainText("L’accueil de la démonstration");
  const level = viewer(page).locator("[data-viewer-level]");
  await expect(level).toHaveText("100 %");
  await dialog.getByRole("button", { name: "Zoomer", exact: true }).click();
  await expect(level).not.toHaveText("100 %");

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
  await expect(thumb).toHaveCSS("opacity", "1");
});
