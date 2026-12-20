import { afterNavigation, expect, navLink, test } from "./helpers";

test("la barre mène au contact depuis les projets et le contenu apparaît", async ({ page }) => {
  await page.goto("projects/");
  await page.keyboard.press("Tab");
  await expect(page.locator('a[href="#main"]')).toBeFocused();
  await expect(navLink(page, "Projets")).toHaveAttribute("aria-current", "page");
  await afterNavigation(page, () => navLink(page, "Contact").click());
  await expect(page).toHaveURL(/\/#contact$/);
  await expect(page.locator("#contact")).toBeInViewport();
  await expect(page.locator("#contact .reveal").first()).toHaveCSS("opacity", "1");
});
