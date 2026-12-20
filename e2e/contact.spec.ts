import { expect, test } from "./helpers";

/**
 * La section de contact : le bouton qui copie l'adresse, que le lien `mailto:`
 * ne remplace pas sur un poste sans client mail, et le CV dans la langue de la
 * page.
 */

test.use({ reducedMotion: "no-preference" });

test("copie l'adresse du lien mail et confirme la copie", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("");
  const contact = page.locator("#contact");
  const mail = await contact.locator('a[href^="mailto:"]').getAttribute("href");
  await contact.getByRole("button", { name: "Copier l'adresse e-mail" }).click();
  await expect(contact.locator("[data-copy-status]")).toHaveText("Adresse copiée");
  await expect(contact.locator(".reveal").first()).toHaveCSS("opacity", "1");
  const email = await page.evaluate(() => navigator.clipboard.readText());
  expect("mailto:" + email).toBe(mail);
});

for (const [path, name, file] of [
  ["", "Télécharger mon CV", "cv-damien-aravena-bravo-public.pdf"],
  ["en/", "Download my résumé", "cv-damien-aravena-bravo-public-en.pdf"],
] as const) {
  test(`sert le CV dans la langue de la page (/${path})`, async ({ page }) => {
    await page.goto(path);

    const link = page.locator("#contact").getByRole("link", { name });
    const href = await link.getAttribute("href");
    expect(href).toBe("/" + file);

    const response = await page.request.get(href!);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("pdf");
  });
}
