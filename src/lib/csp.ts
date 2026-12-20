import { createHash } from "node:crypto";

import { COUNT_ENDPOINT } from "./analytics";

/**
 * La politique de sécurité du contenu (CSP). GitHub Pages ne permet aucun
 * en-tête : elle passe par une balise `<meta>`. La page rendue porte
 * `BASE_POLICY` ; après le build, l'intégration `contentSecurityPolicy`
 * d'astro.config.mjs la remplace par `sitePolicy()`, qui autorise chaque
 * script en ligne par son empreinte. (La CSP intégrée d'Astro ne hache pas les
 * scripts `is:inline`.)
 */
export const BASE_POLICY = "base-uri 'self'; object-src 'none'; form-action 'none'";

const META = /<meta http-equiv="content-security-policy" content="[^"]*"\s*\/?>/;

/** Le code des scripts en ligne exécutés : ni `src`, ni bloc de données (JSON-LD). */
export function inlineScripts(html: string): string[] {
  const scripts: string[] = [];
  for (const [, attributes, body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (/\ssrc=/.test(attributes)) continue;
    const type = attributes.match(/\stype="([^"]*)"/)?.[1].trim().toLowerCase();
    if (type && type !== "module" && type !== "text/javascript") continue;
    scripts.push(body);
  }
  return scripts;
}

export function scriptHash(code: string): string {
  return `'sha256-${createHash("sha256").update(code, "utf8").digest("base64")}'`;
}

/**
 * La politique commune à toutes ces pages. Les styles gardent `'unsafe-inline'`
 * : des centaines d'attributs `style` portent les variables CSS des composants.
 * `img-src` ouvre les SVG en `data:` et le pixel de GoatCounter.
 */
export function sitePolicy(pages: Iterable<string>): string {
  const hashes = new Set<string>();
  for (const html of pages) for (const code of inlineScripts(html)) hashes.add(scriptHash(code));

  return [
    "default-src 'self'",
    ["script-src 'self'", ...[...hashes].sort()].join(" "),
    "style-src 'self' 'unsafe-inline'",
    `img-src 'self' data: ${new URL(COUNT_ENDPOINT).origin}`,
    BASE_POLICY,
  ].join("; ");
}

/** La page avec cette politique, ou `null` si elle n'en déclare pas (démo, `public/`). */
export function withPolicy(html: string, policy: string): string | null {
  if (!META.test(html)) return null;
  return html.replace(META, `<meta http-equiv="content-security-policy" content="${policy}">`);
}
