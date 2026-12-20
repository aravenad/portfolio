/**
 * La visionneuse des captures d'écran légendées (ImageViewer.astro) : un clic
 * sur une figure l'agrandit en plein écran, dans un `<dialog>` modal. Le
 * navigateur fournit le reste : focus piégé, Échap, retour du focus au bouton.
 */

/**
 * Fait de chaque image de figure un bouton qui ouvre la visionneuse. Le bouton
 * est ajouté par le script : sans lui, il ne ferait rien. Son nom est le texte
 * alternatif de l'image, suivi de ce qu'il fait.
 */
export function enhanceFigures(images: Iterable<HTMLImageElement>, open: string): HTMLButtonElement[] {
  const buttons: HTMLButtonElement[] = [];

  for (const image of images) {
    const document = image.ownerDocument;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "figure-zoom";
    button.setAttribute("aria-haspopup", "dialog");

    const label = document.createElement("span");
    label.className = "sr-only";
    label.textContent = ` ${open}`;

    image.replaceWith(button);
    button.append(image, label);
    buttons.push(button);
  }

  return buttons;
}

export interface ViewerParts {
  dialog: HTMLDialogElement;
  image: HTMLImageElement;
  caption: HTMLElement;
  close: HTMLButtonElement;
}

/**
 * Câble la visionneuse : chaque bouton y montre son image, en grand, avec la
 * légende de sa figure. Le bouton de fermeture, Échap ou un clic à côté de
 * l'image la referment.
 *
 * ⚠️ Tous les écouteurs portent le `signal` d'`onEachPage`.
 */
export function wireViewer(
  { dialog, image, caption, close }: ViewerParts,
  triggers: HTMLButtonElement[],
  signal: AbortSignal,
): void {
  for (const trigger of triggers) {
    trigger.addEventListener(
      "click",
      () => {
        const thumb = trigger.querySelector("img");
        if (!thumb) return;

        // Le navigateur choisit dans le même `srcset` la version pour l'écran entier.
        image.alt = thumb.alt;
        image.sizes = "100vw";
        image.srcset = thumb.srcset;
        image.src = thumb.currentSrc || thumb.src;
        caption.textContent = trigger.closest("figure")?.querySelector("figcaption")?.textContent ?? "";
        dialog.showModal();
      },
      { signal },
    );
  }

  close.addEventListener("click", () => dialog.close(), { signal });

  // Un clic hors de l'image et de la légende : sur le voile ou le vide autour.
  dialog.addEventListener(
    "click",
    (event) => {
      const target = event.target as Element;
      if (target !== image && !caption.contains(target)) dialog.close();
    },
    { signal },
  );
}
