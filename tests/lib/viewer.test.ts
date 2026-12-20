import { parseHTML } from "linkedom";
import { describe, expect, it } from "vitest";

import { enhanceFigures } from "../../src/lib/viewer";

describe("enhanceFigures", () => {
  it("fait de chaque image un bouton nommé par son texte alternatif et son action", () => {
    const { document } = parseHTML(
      `<div class="prose">
        <figure><img alt="Page d'accueil." src="a.webp"><figcaption>L'accueil.</figcaption></figure>
        <figure><img alt="Exploration." src="b.webp"><figcaption>Les sites.</figcaption></figure>
      </div>`,
    );
    const images = [...document.querySelectorAll("figure > img")] as HTMLImageElement[];

    const buttons = enhanceFigures(images, "Agrandir l'image");

    expect(buttons).toHaveLength(2);
    const [first] = buttons;
    expect(first.tagName).toBe("BUTTON");
    expect(first.getAttribute("type")).toBe("button");
    expect(first.getAttribute("aria-haspopup")).toBe("dialog");
    expect(first.parentElement?.tagName).toBe("FIGURE");
    expect(first.firstElementChild).toBe(images[0]);
    expect(first.querySelector(".sr-only")?.textContent).toBe(" Agrandir l'image");
    // La légende reste à sa place, sous le bouton.
    expect(first.nextElementSibling?.tagName).toBe("FIGCAPTION");
  });
});
