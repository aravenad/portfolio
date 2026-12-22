/**
 * Accès aux fiches projet pour les pages et les sections.
 *
 * Tout passe par `getProjects()`, qui fixe l'ordre une fois pour toutes : la
 * liste, l'accueil et les liens « précédent / suivant » d'une fiche suivent
 * ainsi le même `order`. Les fiches « à venir » ont leur page, mais restent
 * hors de la liste, de l'accueil et du « précédent / suivant » (`isListed`).
 *
 * Chaque fonction prend la langue en dernier paramètre, français par défaut :
 * elle choisit la collection lue et le préfixe des URL.
 */
import { getCollection, type CollectionEntry } from "astro:content";

import { defaultLang, localizedUrl, type Lang } from "./i18n";
import { url } from "./url";

/** Une fiche, quelle que soit sa langue : les deux collections ont le même schéma. */
export type Project = CollectionEntry<"projects"> | CollectionEntry<"projectsEn">;

/** URL d'une fiche. */
export function getProjectHref(project: Project, lang: Lang = defaultLang): string {
  return localizedUrl(`/projects/${project.id}`, lang);
}

/** L'image d'une carte : la capture de la fiche, ou l'image d'attente de sa démo. */
export function projectImage({ data: { screenshot, demo } }: Project) {
  return screenshot?.src ?? (demo && `${url(demo.src)}poster.webp`);
}

/** Tous les projets, triés par `order` croissant, fiches à venir comprises. */
export async function getProjects(lang: Lang = defaultLang): Promise<Project[]> {
  const projects: Project[] = await getCollection(lang === "en" ? "projectsEn" : "projects");

  return projects.sort((a, b) => a.data.order - b.data.order);
}

/**
 * Une fiche « à venir » n'a pas encore de contenu (le stage, avant qu'il
 * commence) : en tête de liste, elle passait avant les vrais projets. Elle
 * garde sa page, liée depuis le parcours, et entre dans la liste dès que son
 * statut change.
 */
export function isListed(project: Project): boolean {
  return project.data.status !== "a-venir";
}

/** Les projets de la liste et de l'accueil, dans l'ordre. */
export async function getListedProjects(lang: Lang = defaultLang): Promise<Project[]> {
  return (await getProjects(lang)).filter(isListed);
}

/**
 * Les projets mis en avant sur la page d'accueil. Sans aucun `featured`, les
 * premiers projets prennent leur place : la section n'est jamais vide.
 */
export async function getFeaturedProjects(
  limit = 4,
  lang: Lang = defaultLang,
): Promise<Project[]> {
  const projects = await getListedProjects(lang);
  const featured = projects.filter((project) => project.data.featured);

  return (featured.length > 0 ? featured : projects).slice(0, limit);
}

/**
 * Les routes des fiches d'une langue, pour `getStaticPaths`. Les voisins
 * viennent de la liste déjà triée : « précédent » et « suivant » suivent
 * l'ordre de la page des projets. Une fiche hors liste a sa page, sans voisins.
 */
export async function getProjectPaths(lang: Lang = defaultLang) {
  const projects = await getProjects(lang);
  const listed = projects.filter(isListed);

  return projects.map((project) => {
    const index = listed.indexOf(project);

    return {
      params: { slug: project.id },
      props: {
        project,
        previous: index > 0 ? listed[index - 1] : undefined,
        next: index >= 0 ? listed[index + 1] : undefined,
      },
    };
  });
}

/** L'année d'un projet, et celle de sa reprise s'il en a une. */
export function projectYears(
  { year, reworked }: { year?: number; reworked?: number },
  phrase: (year: number, reworked: number) => string,
): string | undefined {
  return year && reworked ? phrase(year, reworked) : year?.toString();
}

/**
 * Combien de cartes, en tête de la liste, passent à deux par rangée au lieu de
 * trois : les projets principaux, plus grands, et assez pour que les autres
 * remplissent leurs rangées de trois, sans carte seule à la fin.
 */
export function wideCount(total: number): number {
  return [4, 2, 6, 0].find((wide) => wide <= total && (total - wide) % 3 === 0) ?? 0;
}
