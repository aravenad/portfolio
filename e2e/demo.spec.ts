import { afterNavigation, expect, test } from "./helpers";

/**
 * La démo jouable d'Arrow Block, sur sa fiche : rien n'est chargé avant le
 * clic, puis le jeu prend la place de l'image d'attente et reçoit le clavier.
 * La démo elle-même vient du dépôt du jeu (public/demos/arrow-block/).
 */

const demo = (page: import("@playwright/test").Page) => page.locator("[data-demo]");
const frame = (page: import("@playwright/test").Page) => page.frameLocator("[data-demo] iframe");

test("ne charge la démo qu'au clic, puis lui donne la place et le clavier", async ({ page }) => {
  const requests: string[] = [];
  page.on("request", (request) => requests.push(request.url()));
  await page.goto("");
  await afterNavigation(page, () => page.getByRole("link", { name: "Voir tous les projets" }).click());
  await afterNavigation(page, () => page.locator("[data-project-list] a[href$='/arrow-block/']").click());

  await expect(demo(page).locator("img")).toBeVisible();
  expect(requests.some((url) => url.includes("/demos/arrow-block/embed.js"))).toBe(false);

  await demo(page).getByRole("link", { name: "Jouer à la démo" }).click();
  await expect(demo(page)).toHaveAttribute("data-state", "ready");

  const iframe = demo(page).locator("iframe");
  await expect(iframe).toHaveAttribute("sandbox", "allow-scripts");
  await expect(iframe).toHaveAttribute("src", "/demos/arrow-block/?lang=fr&sound=1&theme=dark");
  await expect(frame(page).locator("canvas")).toBeVisible();
  // Le tutoriel se passe d'un clic et laisse place au premier niveau.
  await frame(page).getByRole("button", { name: "Passer le tutoriel" }).click();
  await expect(frame(page).locator("#lvl")).toHaveText("1/3");
  // Le clavier est dans le jeu : Échap y ouvre la pause.
  await expect.poll(() => page.evaluate(() => document.activeElement?.tagName)).toBe("IFRAME");
  await page.keyboard.press("Escape");
  await expect(frame(page).locator("#oResume")).toBeFocused();

  await demo(page).getByRole("button", { name: "Arrêter la démo" }).click();
  await expect(iframe).toHaveCount(0);
  await expect(demo(page).getByRole("link", { name: "Jouer à la démo" })).toBeFocused();
});
