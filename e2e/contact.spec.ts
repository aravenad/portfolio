import { expect, test } from "./helpers";

/**
 * La section de contact : l'adresse lisible sur le lien mail, pour qui n'a pas
 * de client mail, et le CV dans la langue de la page.
 */

test("affiche l'adresse sur le lien mail", async ({ page }) => {
  await page.goto("");
  const mail = page.locator('#contact a[href^="mailto:"]');
  const href = await mail.getAttribute("href");
  await expect(mail).toHaveText(href!.replace("mailto:", ""));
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
