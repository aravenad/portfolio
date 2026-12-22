import type { MdastPluginDefinition } from "satteri";

/**
 * Espace insécable (U+00A0). La même que celle des dates du parcours
 * (src/data/career.ts), pour que la police n'ait qu'une seule espace fixe à
 * dessiner.
 */
const NBSP = " ";

/**
 * La typographie des textes du site, en deux règles.
 *
 * Les espaces : le français en met une avant « ; : ? ! » et après « « »,
 * avant « » ». Une espace ordinaire laisse la ligne se couper là : sur un
 * écran étroit, le signe part seul en début de ligne (« respectifs / ; ils »).
 * Elle devient ici insécable, et le signe reste collé au mot qui le précède.
 *
 * `\s` et non la seule espace : dans une fiche, le Markdown va à la ligne au
 * milieu d'une phrase, parfois juste avant le signe.
 *
 * L'apostrophe : droite dans le code, elle s'affiche courbe partout, comme le
 * moteur Markdown l'écrit déjà dans le corps des fiches.
 *
 * Le texte s'écrit donc au clavier, dans les données comme dans les fiches :
 * c'est le build qui le met en forme. En anglais, seule l'apostrophe change.
 */
export function typographic(text: string): string {
  return text
    .replace(/\s+(?=[;:?!»])/g, NBSP)
    .replace(/«\s+/g, `«${NBSP}`)
    .replace(/(?<=\p{L})'/gu, "’");
}

/**
 * Applique `typographic` à toutes les chaînes d'une structure de données :
 * objets, tableaux, et textes à trous (fonctions), dont le résultat est corrigé
 * à chaque appel. Le reste (nombres, booléens) passe tel quel.
 */
export function withTypography<T>(value: T): T {
  if (typeof value === "string") return typographic(value) as T;
  if (typeof value === "function") {
    const fn = value as (...args: unknown[]) => unknown;
    return ((...args: unknown[]) => withTypography(fn(...args))) as T;
  }
  if (Array.isArray(value)) return value.map(withTypography) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, child]) => [key, withTypography(child)]),
    ) as T;
  }
  return value;
}

/**
 * La même règle pour le corps Markdown des fiches, branchée dans
 * astro.config.mjs sur Sätteri, le moteur Markdown d'Astro 7. Seuls les nœuds
 * de texte sont touchés : le code (`inline` comme en bloc) et les URL des liens
 * restent intacts.
 */
export const satteriTypography: MdastPluginDefinition = {
  name: "typography",
  text(node, ctx) {
    const value = typographic(node.value);
    if (value !== node.value) ctx.setProperty(node, "value", value);
  },
};
