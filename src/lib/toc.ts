import type { MarkdownHeading } from "astro";

/**
 * Règles du sommaire des fiches projet, isolées du composant qui les affiche.
 *
 * Elles vivent ici pour être vérifiables : la moitié d'entre elles ne s'exécute
 * que dans le navigateur, au défilement, où rien ne signale une erreur — le
 * mauvais titre est simplement surligné. Le surlignage de la navigation
 * principale, resté dans le `<script>` du header, a déjà coûté deux bugs pour
 * cette raison, et celui-ci en a coûté deux de plus, mesurés seulement une fois
 * le défilement rejoué de bout en bout (voir tests/lib/toc.test.ts).
 */

/** Hauteur du header collant, en pixels (`h-16`). */
export const HEADER_HEIGHT = 64;

/** Position de la ligne de lecture dans l'espace laissé sous le header. */
const READING_LINE = 0.3;

/**
 * Les titres que le sommaire reprend.
 *
 * Le `h1` est le titre de la fiche, affiché juste au-dessus : le reprendre
 * n'ajouterait qu'un lien vers l'écran courant. Au-delà du `h3`, les entrées
 * deviennent trop nombreuses et trop longues pour une colonne de 15 rem — un
 * sommaire qui déborde ne se lit plus d'un coup d'œil, et c'est tout ce qu'on
 * lui demande.
 */
export function getTocEntries(headings: MarkdownHeading[]): MarkdownHeading[] {
  return headings.filter(({ depth }) => depth === 2 || depth === 3);
}

/**
 * Hauteur à laquelle un titre est atteint, depuis le haut de la fenêtre, sous
 * le header. ⚠️ Elle descend en fin de page : les dernières sections ne
 * peuvent plus remonter jusqu'à une ligne fixe, et chacune la franchit ainsi à
 * son tour jusqu'à la dernière, atteinte en fin de course.
 */
export function readingLine(viewportHeight: number, remainingScroll: number): number {
  const line = HEADER_HEIGHT + (viewportHeight - HEADER_HEIGHT) * READING_LINE;

  // Ce qui sépare la ligne du bas de la fenêtre : la course qu'il lui reste.
  const slack = viewportHeight - line;

  // `max(…, 0)` : un défilement élastique peut dépasser le bas du document.
  return remainingScroll >= slack ? line : viewportHeight - Math.max(remainingScroll, 0);
}

/**
 * Index du titre à surligner, ou -1 : le dernier dont le haut a franchi la
 * ligne, pour qu'entre deux titres l'entrée précédente reste allumée. La
 * première section s'allume dès que son titre est visible : le chapeau d'une
 * fiche dépasse 600 px. (« La plus visible » laissait trois entrées sur huit
 * toujours éteintes.)
 */
export function activeHeadingIndex(
  tops: number[],
  line: number,
  viewportHeight: number,
): number {
  let active = -1;

  for (const [index, top] of tops.entries()) {
    if (top <= line) active = index;
  }

  if (active === -1 && tops.length > 0 && tops[0] <= viewportHeight) return 0;

  return active;
}

/**
 * Regroupe des liens par ancre visée, dans l'ordre de leur première
 * apparition : le sommaire est rendu deux fois, et le surlignage raisonne par
 * section.
 */
export function groupByAnchor<T>(
  links: T[],
  anchorOf: (link: T) => string,
): Map<string, T[]> {
  const groups = new Map<string, T[]>();

  for (const link of links) {
    const anchor = anchorOf(link);
    const group = groups.get(anchor);

    if (group) group.push(link);
    else groups.set(anchor, [link]);
  }

  return groups;
}

/**
 * Ancre visée par un lien du sommaire, à partir de son `hash`.
 *
 * ⚠️ Le navigateur percent-encode le `hash`, alors que les ancres d'Astro
 * gardent les accents des titres français : sans décodage, « #présentation »
 * devient « #pr%C3%A9sentation » et ne correspond plus à aucun titre.
 */
export function anchorFromHash(hash: string): string {
  const raw = hash.startsWith("#") ? hash.slice(1) : hash;

  try {
    return decodeURIComponent(raw);
  } catch {
    // Un « % » isolé dans une ancre écrite à la main : on la garde telle quelle.
    return raw;
  }
}
