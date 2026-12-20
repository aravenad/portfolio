import { afterNavigation, expect, openSettings, scrollToId, test, topOf } from "./helpers";

test("la langue suit la lecture et le thème survit à la navigation et au rechargement", async ({ page }) => {
  await page.goto("");
  const html = page.locator("html");
  const switchLanguage = page.locator("a[data-lang-switch]");
  await expect(html).toHaveAttribute("data-theme", "dark");
  await expect(html).toHaveAttribute("data-glyph", "off");
  await openSettings(page);
  await page.locator("#settings-panel [data-theme-toggle]").click();
  await expect(html).toHaveAttribute("data-theme", "light");
  // Pendant le fondu du thème, les clics vont à `<html>` : on le laisse finir.
  await expect(html).not.toHaveAttribute("data-theme-switching");
  await page.keyboard.press("Escape");
  await expect(page.locator("[data-settings-toggle]")).toBeFocused();

  await scrollToId(page, "career", 300);
  const before = await topOf(page, "career");
  await afterNavigation(page, () => switchLanguage.click());
  await expect(page).toHaveURL(/\/en\/$/);
  await expect(html).toHaveAttribute("lang", "en");
  expect(Math.abs((await topOf(page, "career")) - before)).toBeLessThanOrEqual(2);
  await expect(html).toHaveAttribute("data-theme", "light");
  await page.reload();
  await expect(html).toHaveAttribute("data-theme", "light");
});
