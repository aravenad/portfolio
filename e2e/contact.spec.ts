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

/*
 * Les boutons entrent en cascade au défilement, tout en bas de l'accueil. Sur un
 * très grand écran, ils sont près du bord une fois la page défilée à fond : la
 * marge de déclenchement ne doit pas les laisser invisibles.
 */
test("les boutons apparaissent en bas de page, même sur un très grand écran", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 2560, height: 2160 });
  await page.goto("");

  const mail = page.locator('#contact a[href^="mailto:"]');
  await expect(mail).toHaveCSS("opacity", "0");
  await page.evaluate(() => scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }));
  await expect(mail).toHaveCSS("opacity", "1");
});
