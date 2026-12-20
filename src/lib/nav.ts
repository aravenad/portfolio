/** Les décisions de la barre de navigation, sans DOM, testées. */

/** Comparaison insensible au slash final ("/projects" et "/projects/"). */
export function normalizePath(path: string): string {
  return path.replace(/\/+$/, "") || "/";
}

/**
 * Valeur d'`aria-current` d'un lien de navigation : « page » pour la page
 * elle-même, « true » pour la rubrique d'une sous-page (la fiche d'un projet
 * allume « Projets »). Un lien à ancre n'est jamais parent.
 */
export function ariaCurrentFor(
  href: string,
  currentPath: string,
): "page" | "true" | undefined {
  const path = normalizePath(href);
  const current = normalizePath(currentPath);

  if (path === current) return "page";
  if (current.startsWith(`${path}/`)) return "true";
  return undefined;
}

/**
 * Le fil d'Ariane passe-t-il dans la barre ? Dès que celui de la page a glissé
 * entièrement sous elle, pour ne jamais se lire deux fois. Les deux bas sont
 * mesurés dans la fenêtre.
 */
export function trailInBar(breadcrumbBottom: number, barBottom: number): boolean {
  return breadcrumbBottom <= barBottom;
}
