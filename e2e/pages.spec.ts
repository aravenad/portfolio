import { afterNavigation, expect, test } from "./helpers";

test.describe("sans JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("la pagination reste utilisable", async ({ page }) => {
    await page.goto("projects/");
    await expect(page.locator("[data-project-filters]")).toBeHidden();
    await page.locator('[data-pagination] a[data-page="2"]').click();
    await expect(page).toHaveURL(/\/projects\/page\/2\/$/);
    await expect(page.locator("[data-project-list] > li:visible").first()).toBeVisible();
  });
});

test("les filtres cherchent dans toutes les pages et se gardent dans l'adresse", async ({ page }) => {
  await page.goto("projects/");
  const list = page.locator("[data-project-list]");
  const cards = list.locator(":scope > li:visible");
  const pagination = page.locator("[data-pagination]");
  await afterNavigation(page, () => pagination.locator('a[data-page="2"]').click());
  await expect(pagination.locator('[aria-current="page"]')).toHaveAttribute("data-page", "2");
  const initial = await cards.locator("h2").allTextContents();
  const completed = await list.locator('li[data-status="termine"] h2').allTextContents();
  expect(completed.some(title => !initial.includes(title))).toBe(true);

  await page.getByLabel("Statut").selectOption("termine");
  await expect(cards.locator("h2")).toHaveText(completed);
  await expect(pagination).toBeHidden();
  await page.getByLabel("Technologie").selectOption("Java");
  await expect(page).toHaveURL(/\?status=termine&tag=Java$/);
  await page.reload();
  await expect(page.getByLabel("Technologie")).toHaveValue("Java");
  await expect(cards.filter({ hasText: "Musigma" })).toHaveCount(1);
  const java = await list.locator('li[data-status="termine"]').evaluateAll(items =>
    items.filter(item => item.getAttribute("data-tags")?.split("|").includes("Java"))
      .map(item => item.querySelector("h2")!.textContent!),
  );
  await expect(cards.locator("h2")).toHaveText(java);

  await page.getByRole("button", { name: "Effacer les filtres" }).click();
  await expect(cards.locator("h2")).toHaveText(initial);
  await expect(page).toHaveURL(/\/projects\/page\/2\/$/);
  await expect(page.getByLabel("Statut")).toBeFocused();
});
