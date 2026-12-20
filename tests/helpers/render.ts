import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { parseHTML } from "linkedom";

/** Origine du site en production, pour les tests qui dépendent de l'URL. */
export const SITE_ORIGIN = "https://damien-aravena.fr";

/**
 * ⚠️ `site` et `base` doivent être redonnés au conteneur : il ne lit pas
 * astro.config.mjs. Sans `site`, `new URL(…, Astro.site)` lève « Invalid URL »
 * dans BaseLayout et toute page devient irrendable.
 *
 * La `base` est volontaire, alors que le site publié n'en a pas : avec « / »,
 * un `href="/projects"` écrit à la main, sans `url()`, passerait inaperçu. Les
 * tests qui forcent `BASE_URL` à « /portfolio/ » le font pour la même raison.
 */
const astroConfig = { site: SITE_ORIGIN, base: "/portfolio" } as const;

/** Un conteneur configuré comme le site déployé. */
function createContainer() {
  return AstroContainer.create({ astroConfig });
}

/**
 * Rend une page entière — `BaseLayout` émet un document complet, `<head>`
 * compris — et renvoie ce document tel quel.
 */
export async function renderPage(
  Component: unknown,
  options: Parameters<AstroContainer["renderToString"]>[1] = {},
) {
  // `partial: false` : sans lui le conteneur rend la page comme un fragment et
  // laisse tomber le doctype.
  const container = await createContainer();
  const html = await container.renderToString(Component as never, { partial: false, ...options });
  const { document } = parseHTML(html);

  return { html, document };
}

/** La valeur de `content` d'une balise meta, quel que soit son attribut de nom. */
export function meta(document: Document, name: string) {
  const node =
    document.querySelector(`meta[name="${name}"]`) ??
    document.querySelector(`meta[property="${name}"]`);

  return node?.getAttribute("content") ?? undefined;
}
