import { test as base, expect, type Page } from "@playwright/test";

declare global {
  interface Window {
    /** La fin de la transition qui a montré la page, s'il y en a une. */
    __transition?: Promise<unknown>;
  }
}

/**
 * `test` de Playwright, avec deux ajouts sur chaque page :
 *
 * - la fin de la transition entre pages, que `afterNavigation()` attend ;
 * - un test qui échoue si la page a écrit une erreur dans la console ou levé
 *   une exception, même quand toutes les assertions passent. Seules sont
 *   tolérées celles qu'un fichier déclare par `test.use({ expectedErrors })`,
 *   comme le 404 du document que charge la page introuvable.
 */
export const test = base.extend<{ expectedErrors: RegExp[] }>({
  expectedErrors: [[], { option: true }],
  page: async ({ page, expectedErrors }, use) => {
    const errors: string[] = [];
    page.on("console", (message) => {
      const text = message.text();
      if (message.type() === "error" && !expectedErrors.some((pattern) => pattern.test(text))) {
        errors.push(text);
      }
    });
    page.on("pageerror", (error) => errors.push(error.message));

    await page.addInitScript(() => {
      window.addEventListener("pagereveal", (event) => {
        const transition = (event as Event & { viewTransition?: { finished: Promise<unknown> } }).viewTransition;
        window.__transition = transition?.finished.catch(() => {});
      });
    });

    await use(page);

    expect(errors, "erreurs dans la console").toEqual([]);
  },
});

export { expect };

/**
 * Lance `action`, puis attend que la page suivante soit chargée, ses scripts
 * compris, et que sa transition soit finie.
 *
 * Pendant la transition, le navigateur envoie les clics à `<html>` et non aux
 * éléments de la page : un clic à la souris y serait perdu.
 */
export async function afterNavigation(page: Page, action: () => Promise<unknown>): Promise<void> {
  await Promise.all([page.waitForEvent("load"), action()]);
  await page.evaluate(() => window.__transition);
}

/**
 * Amène le haut d'un élément en haut de la fenêtre, sans défilement doux : le
 * test mesure une position d'arrivée, pas une trajectoire.
 */
export async function scrollToId(page: Page, id: string, offset = 0): Promise<void> {
  await page.evaluate(
    ([target, shift]) => {
      const element = document.getElementById(target as string)!;
      const top = element.getBoundingClientRect().top + window.scrollY + (shift as number);
      window.scrollTo({ top, behavior: "instant" });
    },
    [id, offset],
  );
}

/** Position du haut d'un élément dans la fenêtre. */
export const topOf = (page: Page, id: string) =>
  page.evaluate((target) => document.getElementById(target)!.getBoundingClientRect().top, id);

/**
 * Le lien de navigation affiché qui porte ce libellé : celui de la barre large
 * sur bureau, celui du menu replié sur téléphone. Le header en a un de chaque,
 * et `getByRole` ignore celui qui est en `display: none`. `[data-nav-link]`
 * écarte le « Projets » du fil d'Ariane, recopié dans la barre.
 */
export const navLink = (page: Page, name: string) =>
  page.getByRole("link", { name, exact: true }).and(page.locator("[data-nav-link]"));

/**
 * Ouvre le panneau des réglages d'affichage (thème, reflet des titres) et
 * attend qu'il soit affiché.
 */
export async function openSettings(page: Page): Promise<void> {
  await page.locator("[data-settings-toggle]").click();
  await expect(page.locator("#settings-panel")).toBeVisible();
}
