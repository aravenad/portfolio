import { expect, it } from "vitest";
import { education, educationEn, experiences, experiencesEn } from "../../src/data/career";
import { softSkills, softSkillsEn } from "../../src/data/skills";
import { ui } from "../../src/data/ui";

/**
 * Les chemins de toutes les feuilles d'un dictionnaire : « header.navLabel »…
 * Les fonctions (textes à trous) comptent comme des feuilles.
 */
function leaves(value: unknown, path = ""): string[] {
  if (value && typeof value === "object" && !Array.isArray(value)) {
    return Object.entries(value).flatMap(([key, child]) =>
      leaves(child, path ? `${path}.${key}` : key),
    );
  }

  return [path];
}

it("les deux langues couvrent les mêmes textes et compétences", () => {
  expect(leaves(ui.en).sort()).toEqual(leaves(ui.fr).sort());
  expect(softSkillsEn).toHaveLength(softSkills.length);
});

it("le parcours traduit garde les mêmes étapes, années et fiches", () => {
  const steps = (entries: typeof experiences) => entries.map(entry => ({
    logo: entry.logo,
    project: entry.project,
    years: entry.period.match(/\d{4}/g),
    roles: entry.roles?.map(role => role.period.match(/\d{4}/g)),
  }));
  expect(steps(experiencesEn)).toEqual(steps(experiences));
  expect(steps(educationEn)).toEqual(steps(education));
});
