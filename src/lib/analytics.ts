/**
 * La mesure d'audience, par GoatCounter, sans cookie ni script tiers : le site
 * envoie lui-même la requête de `count.js`, une image de 1 pixel dont l'adresse
 * porte la page vue (`/count?p=…`).
 *
 * Rien n'est compté hors du vrai domaine (dev, aperçu, tests), sous Global
 * Privacy Control ou Do Not Track, ni après un refus posé depuis les mentions
 * légales.
 */

/** Ici plutôt que dans `site.ts`, pour ne pas embarquer `site` côté visiteur. */
export const COUNT_DOMAIN = "damien-aravena.fr";
export const COUNT_ENDPOINT = "https://damien-aravena.goatcounter.com/count";

/** La clé du refus, celle de `count.js` : un refus posé chez GoatCounter vaut ici. */
export const SKIP_KEY = "skipgc";

export function hasOptedOut(): boolean {
  try {
    return localStorage.getItem(SKIP_KEY) === "t";
  } catch {
    return false;
  }
}

/** Mémorise le choix ; sans stockage (navigation privée stricte), rien ne tient. */
export function setOptedOut(out: boolean): void {
  try {
    if (out) localStorage.setItem(SKIP_KEY, "t");
    else localStorage.removeItem(SKIP_KEY);
  } catch {
    // Le stockage refuse : l'interrupteur relit l'état réel.
  }
}

export interface CountContext {
  hostname: string;
  optedOut: boolean;
  doNotTrack?: string | null;
  globalPrivacyControl?: boolean;
  /** Vrai sous un navigateur piloté (Playwright…). */
  webdriver?: boolean;
}

export function shouldCount(context: CountContext): boolean {
  return (
    context.hostname === COUNT_DOMAIN &&
    !context.optedOut &&
    context.doNotTrack !== "1" &&
    !context.globalPrivacyControl &&
    !context.webdriver
  );
}

/**
 * La page d'où vient le visiteur, si elle est hors du site, sans paramètres ni
 * ancre (minimisation, RGPD art. 5.1.c).
 */
export function externalReferrer(referrer: string, domain: string): string {
  try {
    const url = new URL(referrer);
    return url.hostname === domain ? "" : `${url.origin}${url.pathname}`;
  } catch {
    return "";
  }
}

/** L'adresse de l'image qui compte la page vue. */
export function countUrl(view: { path: string; title: string; referrer: string; width: number }): string {
  const params = new URLSearchParams({
    p: view.path,
    t: view.title,
    r: view.referrer,
    s: String(view.width),
    // Pour qu'aucun cache ne serve l'image deux fois.
    rnd: Math.random().toString(36).slice(2),
  });
  return `${COUNT_ENDPOINT}?${params}`;
}
