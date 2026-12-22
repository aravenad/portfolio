/**
 * Le bouton de retour en haut du téléphone (ui/BackToTop.astro), avec une
 * fenêtre passée en paramètre pour pouvoir être testé.
 */

/** Ce que le bouton utilise de la fenêtre. */
export type BackToTopWindow = Pick<Window, "scrollY" | "innerHeight" | "scrollTo" | "addEventListener">;

/** Ce que le bouton utilise de l'élément. */
export type BackToTopButton = Pick<HTMLElement, "dataset" | "addEventListener">;

/** Il n'apparaît qu'après deux écrans : plus haut, un geste suffit à remonter. */
export function backToTopVisible(scrollY: number, viewportHeight: number): boolean {
  return scrollY > 2 * viewportHeight;
}

export function wireBackToTop(button: BackToTopButton, win: BackToTopWindow): void {
  const update = () => {
    if (backToTopVisible(win.scrollY, win.innerHeight)) button.dataset.visible = "";
    else delete button.dataset.visible;
  };

  // Sans `behavior`, le défilement suit le `scroll-behavior` de la feuille de
  // style, qui respecte déjà `prefers-reduced-motion`.
  button.addEventListener("click", () => win.scrollTo({ top: 0 }));

  update();
  win.addEventListener("scroll", update, { passive: true });
  win.addEventListener("resize", update);
}
