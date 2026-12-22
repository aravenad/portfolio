import type { Skill } from "../types";
import { withTypography } from "../lib/typography";

/*
 * Langages et outils en tuiles. `color`, la couleur de la marque, allume le
 * logo au survol : elle doit tenir 3:1 sur la tuile (WCAG 1.4.11, vérifié par
 * les tests), d'où quelques couleurs adaptées. `colorLight` remplace celles qui
 * disparaîtraient en thème clair.
 */
export const technicalSkills: Skill[] = [
  { label: "HTML", icon: "simple-icons:html5", color: "#E34F26" },
  // Le violet officiel du logo CSS (rebeccapurple, #663399) ne tient que 2,2:1
  // sur la tuile : éclairci de 25 % vers le blanc, teinte inchangée.
  { label: "CSS", icon: "simple-icons:css", color: "#8C66B3" },
  // Le cyan officiel (#06B6D4) ne tient que 1,57:1 sur la tuile claire. En
  // thème clair, il est assombri de 30 % vers le noir, teinte inchangée : 3,05:1.
  {
    label: "Tailwind CSS",
    short: "TW",
    icon: "simple-icons:tailwindcss",
    color: "#06B6D4",
    colorLight: "#047F94",
  },
  // Le jaune officiel ne tient que 1,14:1 sur la tuile claire. En thème clair,
  // il passe à un jaune assombri (OKLCH 69 %, chroma 0,15, teinte 99° au lieu
  // de 90 %, 0,18 et 101°) : 1,79:1. C'est la seule couleur sous les 3:1 des
  // autres logos, par choix : les versions à 3:1 viraient à l'or foncé et ne
  // se lisaient plus comme le jaune de JavaScript. Le test lui fixe un plancher
  // à part.
  {
    label: "JavaScript",
    short: "JS",
    icon: "simple-icons:javascript",
    color: "#F7DF1E",
    colorLight: "#B39B00",
  },
  { label: "TypeScript", short: "TS", icon: "simple-icons:typescript", color: "#3178C6" },
  { label: "Astro", icon: "simple-icons:astro", color: "#BC52EE" },
  { label: "PHP", icon: "simple-icons:php", color: "#777BB4" },
  // Symfony publie un logo noir : même traitement que GitHub, blanc sur fond
  // sombre, noir officiel en thème clair.
  {
    label: "Symfony",
    icon: "simple-icons:symfony",
    color: "#FFFFFF",
    colorLight: "#000000",
  },
  // Le cyan officiel tomberait à 1,2:1 sur la tuile claire : en thème clair, le
  // bleu que react.dev emploie pour ses liens, assombri d'autant qu'il faut.
  { label: "React", icon: "simple-icons:react", color: "#61DAFB", colorLight: "#087EA4" },
  // Un cube en fil de fer : sans `lineArt`, sa trame restait pâle à côté des autres.
  { label: "Laravel", icon: "simple-icons:laravel", color: "#FF2D20", lineArt: true },
  // Même correction que CSS pour le bleu ISO C++ (#00599C), à 2,6:1.
  { label: "C++", icon: "simple-icons:cplusplus", color: "#4083B5" },
  // Logo local (src/icons/java.svg) : simple-icons ne publie pas de logo Java,
  // la marque étant déposée. Celui-ci vient de devicon, sous licence MIT — voir
  // l'en-tête du fichier. Comme toutes les tasses Java, c'est un dessin au
  // trait qui ne couvre que 12 % de sa boîte contre 33 à 64 % pour ses
  // voisins : d'où `lineArt`, qui le remonte à 18 %.
  //
  // Seule tuile bicolore de la grille, parce que le logo officiel l'est. Les
  // deux valeurs viennent des « Java Branding and Licensing Guidelines »
  // d'Oracle : Java Blue = Pantone 633 C / 314 U = #007396, Java Orange =
  // Pantone 144 C / 130 U = #ED8B00. Ce sont les équivalents sRGB publiés par
  // Oracle elle-même, pas une conversion maison. L'ancien #E76F00 était
  // l'orange approché de devicon, pas celui de la marque.
  {
    label: "Java",
    icon: "java",
    color: "#007396",
    color2: "#ED8B00",
    lineArt: true,
  },
  { label: "Python", icon: "simple-icons:python", color: "#3776AB" },
  // Le logo Flutter mêle deux bleus officiels. Le marine (#02569B) ne tient que
  // 2,5:1 sur la tuile sombre : on y prend le bleu clair, et le marine en thème
  // clair, où le bleu clair disparaîtrait.
  {
    label: "Flutter",
    icon: "simple-icons:flutter",
    color: "#54C5F8",
    colorLight: "#02569B",
  },
  // SQL n'a pas de logo — c'est une norme ISO. Le cylindre générique
  // (src/icons/database.svg) est le seul pictogramme non-marque de la grille,
  // posé pour que cette tuile ne soit plus la seule sans glyphe. Pas de `color`
  // non plus : sans marque, pas de couleur de marque, la tuile ne se teinte donc
  // pas au survol — `--skill-color` retombe sur `currentColor`.
  { label: "SQL", icon: "database" },
  // L'éléphant est un dessin au trait, comme la tasse Java : 19 % d'encre là où
  // le Git et le GitHub de la même rangée en peignent 43 à 46 %. `lineArt` le
  // remonte à 28 %. Il vient de simple-icons, donc déjà en viewBox 24 : la règle
  // de SkillTile s'applique sans renormalisation.
  {
    label: "PostgreSQL",
    short: "PSQL",
    icon: "simple-icons:postgresql",
    color: "#4169E1",
    lineArt: true,
  },
  { label: "R", icon: "simple-icons:r", color: "#276DC3" },
  // Le jaune de Tux disparaît sur la tuile claire : en thème clair, il reprend
  // le noir du manchot, comme Symfony. Tux est un dessin au trait : `lineArt`.
  {
    label: "Linux",
    icon: "simple-icons:linux",
    color: "#FCC624",
    colorLight: "#000000",
    lineArt: true,
  },
  { label: "JUnit", icon: "simple-icons:junit5", color: "#25A162" },
  { label: "Git", icon: "simple-icons:git", color: "#F05032" },
  // GitHub s'affiche en blanc sur fond sombre, son noir serait invisible ; en
  // thème clair, c'est l'inverse : il reprend le noir officiel de la marque.
  {
    label: "GitHub",
    icon: "simple-icons:github",
    color: "#FFFFFF",
    colorLight: "#181717",
  },
  // Le développement avec une IA de code, comme sur Arrow Block. Les rayons fins
  // du logo s'effaçaient à côté de leurs voisins : `lineArt` les épaissit.
  { label: "Claude", icon: "simple-icons:claude", color: "#D97757", lineArt: true },
];

const byLabel = (label: string): Skill => {
  const skill = technicalSkills.find((candidate) => candidate.label === label);
  if (!skill) throw new Error(`Compétence inconnue : ${label}`);
  return skill;
};

/** Les grandes tuiles : le web, par rangées pleines de quatre. */
export const mainSkills: Skill[] = [
  "HTML", "CSS", "JavaScript", "TypeScript",
  "PHP", "Symfony", "React", "Laravel",
].map(byLabel);

/**
 * Les autres, en listes compactes, chacune sous son intitulé
 * (`skills.technical.groups` dans ui.ts, même ordre).
 */
export const otherGroups: Skill[][] = [
  ["Java", "C++", "Python", "Flutter"],
  ["PostgreSQL", "SQL", "R", "Linux"],
  ["Astro", "Tailwind CSS", "JUnit", "Git", "GitHub", "Claude"],
].map((labels) => labels.map(byLabel));

/** Cinq compétences au plus, chacune prouvée par un projet (`project`). */
export const softSkills: Skill[] = withTypography([
  {
    label: "Gestion de projet",
    detail: "J'ai dirigé quatre équipes, de quatre à sept personnes.",
    project: "passe",
  },
  {
    label: "Recueil de besoins",
    detail: "Mon équipe a traduit la demande d'un client en personas et en cas d'utilisation.",
    project: "dauphineo",
  },
  {
    label: "Reprise de code",
    detail: "Je reproduis chaque défaut par un test avant de le corriger.",
    project: "musigma",
  },
  {
    label: "Vulgarisation",
    detail: "J'ai expliqué une entreprise du numérique à des élèves de troisième.",
    project: "site-capgemini",
  },
  {
    label: "Anglais, niveau B2",
    detail: "J'ai rédigé le guide d'installation d'un serveur.",
    project: "serveur-web-debian",
  },
]);

/** Les mêmes compétences en anglais, dans le même ordre. */
export const softSkillsEn: Skill[] = withTypography([
  {
    label: "Project management",
    detail: "I have led four teams of four to seven people.",
    project: "passe",
  },
  {
    label: "Requirements gathering",
    detail: "My team turned a client's request into personas and use cases.",
    project: "dauphineo",
  },
  {
    label: "Taking over code",
    detail: "I reproduce each bug with a test before I fix it.",
    project: "musigma",
  },
  {
    label: "Explaining tech",
    detail: "I explained a digital company to middle school students.",
    project: "site-capgemini",
  },
  {
    label: "English, B2 level",
    detail: "I wrote the installation guide for a server.",
    project: "serveur-web-debian",
  },
]);
