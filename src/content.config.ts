import { glob } from "astro/loaders";
import { defineCollection, z, type SchemaContext } from "astro:content";

import { AC_CODES, SAE_CODES } from "./data/pn";
import { typographic } from "./lib/typography";
import { COVERS, KINDS } from "./types";

/**
 * Les fiches projet, en français dans src/content/projects/, en anglais dans
 * en/, sous le même nom de fichier : il fait l'URL, le renommer casse les liens
 * partagés. Un champ ajouté au schéma l'est aussi à `FixtureProject`
 * (tests/helpers/content.ts).
 */
/**
 * Un texte affiché tel quel : l'espace devant « ; : ? ! » y devient insécable,
 * comme dans le corps Markdown (voir src/lib/typography.ts). Sans effet sur
 * l'anglais, qui n'en met pas.
 */
const text = () => z.string().transform(typographic);

const schema = ({ image }: SchemaContext) => z.object({
  title: text(),
  /** Résumé affiché sur les cartes. */
  summary: text(),
  /**
   * Résumé court, à la place du résumé sur les cartes en téléphone : trois
   * lignes au plus à 360 px, sans points de suspension. Coupé en CSS, le
   * résumé finissait souvent sur « musique,… ». Sans lui, la carte coupe le
   * résumé à trois lignes.
   */
  teaser: text().optional(),
  /**
   * Les technologies du projet, et elles seules : langages, frameworks,
   * bibliothèques, outils. Ce qu'est le projet va dans `kind`, ce qu'il a
   * appris (gestion de projet, RGPD…) dans `role` et `learned`.
   */
  tags: z.array(z.string()).default([]),
  /** Ce qu'est le projet (voir `KINDS`), identique dans les deux langues. */
  kind: z.enum(KINDS),
  status: z.enum(["termine", "en-cours", "a-venir"]),
  /** Contexte de réalisation : seul, en binôme, en équipe. */
  team: text().optional(),
  year: z.number().optional(),
  /** L'année où j'ai repris seul un projet terminé, à côté de `year`. */
  reworked: z.number().optional(),
  /** Ordre d'affichage (croissant). */
  order: z.number().default(99),
  featured: z.boolean().default(false),
  /** Motif de la couverture sur la carte, identique dans les deux langues. */
  cover: z.enum(COVERS).optional(),
  /**
   * La capture qui montre le mieux le projet : elle ouvre la fiche, légendée,
   * et remplace le motif sur la carte. `alt` la décrit, `caption` s'affiche.
   */
  screenshot: z.object({ src: image(), alt: text(), caption: text() }).optional(),
  /**
   * Liens publics du projet, en boutons sous l'en-tête de la fiche : le site
   * en ligne et le dépôt du code. Chacun n'est rendu que s'il est renseigné.
   */
  links: z
    .object({
      site: z.url().optional(),
      repo: z.url().optional(),
    })
    .default({}),
  /**
   * Démo jouable, sous l'en-tête de la fiche (ProjectDemo.astro). `src` est son
   * dossier dans public/, qui contient la page de la démo (`index.html`) et son
   * image d'attente (`poster.webp`) ; `caption`, affiché dessous, dit le but et
   * les commandes, pour que la fiche reste complète sans la démo.
   */
  demo: z
    .object({
      src: z.string().regex(/^\/demos\/[a-z0-9-]+\/$/),
      caption: text(),
    })
    .optional(),
  /*
   * Les rubriques attendues par la grille du PPP, en plus du corps Markdown.
   * Chacune n'apparaît sur la fiche, et dans son sommaire, qu'une fois
   * renseignée : une fiche peut donc être publiée avant d'être complète.
   */
  /** Ce que j'ai fait moi-même, dans un projet d'équipe. */
  role: z.array(text()).default([]),
  /**
   * Compétences mobilisées, au sens du Programme National (src/data/pn.ts) :
   * la ou les SAÉ dont le projet relève, s'il en relève, et les apprentissages
   * critiques qu'il prouve : ceux dont la fiche montre la trace, pas la liste
   * que le PN fixe pour la SAÉ. Un AC que la fiche ne prouve pas encore n'y
   * figure pas. Les compétences et les niveaux se lisent dans les
   * codes des AC (src/lib/competences.ts) : la fiche ne les répète pas.
   */
  sae: z.array(z.enum(SAE_CODES)).default([]),
  ac: z.array(z.enum(AC_CODES)).default([]),
  /** Techniques et savoir-faire acquis. */
  learned: z.array(text()).default([]),
});

// `*.md` et non `**/*.md` : le sous-dossier `en/` appartient à l'autre collection.
const projects = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/projects" }),
  schema,
});

const projectsEn = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/projects/en" }),
  schema,
});

export const collections = { projects, projectsEn };
