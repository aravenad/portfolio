import { expect, test } from "./helpers";

/**
 * La visionneuse des captures de Dauphinéo : un clic sur une figure l'agrandit
 * dans un `<dialog>` modal, d'où l'on revient à la miniature.
 */

const viewer = (page: import("@playwright/test").Page) => page.locator("[data-viewer]");

test("agrandit une capture, puis la rend à sa place et au clavier", async ({ page }) => {
  await page.goto("projects/dauphineo");
  const trigger = page.getByRole("button", { name: /^Page d’accueil de Dauphinéo.*Agrandir l’image$/ });

  await trigger.click();
  const dialog = page.getByRole("dialog", { name: "Capture agrandie" });
  await expect(dialog).toBeVisible();
  await expect(dialog).toContainText("L’accueil de la démonstration");
  await expect(viewer(page).locator("[data-viewer-image]")).toHaveJSProperty("complete", true);

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();

  // Un clic à côté de l'image la referme aussi.
  await trigger.click();
  await expect(dialog).toBeVisible();
  await page.mouse.click(5, 300);
  await expect(dialog).toBeHidden();
});
