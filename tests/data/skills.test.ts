import { describe, expect, it } from "vitest";
import { mainSkills, otherGroups, technicalSkills } from "../../src/data/skills";
import { useTranslations } from "../../src/data/ui";

/** Luminance relative sRGB, définition WCAG. */
function luminance(hex: string) {
  const value = Number.parseInt(hex.slice(1), 16);
  const channel = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };

  return (
    0.2126 * channel((value >> 16) & 255) +
    0.7152 * channel((value >> 8) & 255) +
    0.0722 * channel(value & 255)
  );
}

function contrast(a: string, b: string) {
  const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
}

/**
 * Le fond réel d'une tuile : zinc-800 à 50 % puis zinc-900 à 60 %, sur la page
 * noire. Le haut du dégradé est le cas le plus défavorable pour une couleur
 * sombre, c'est donc lui qu'on mesure.
 */
const TILE_BACKGROUND = "#141415";

/**
 * Le fond d'une tuile survolée en thème clair : `zinc-800` à 80 % sur le fond,
 * avec la palette claire de global.css. C'est là que la couleur de marque
 * apparaît.
 */
const LIGHT_TILE_BACKGROUND = "#D7CFC4";

/**
 * Seuil propre à une marque en thème clair, là où le 3:1 général trahirait sa
 * couleur. JavaScript : à 3:1, son jaune devient un or foncé méconnaissable ;
 * le plancher empêche seulement de retomber vers le jaune officiel (1,14:1).
 */
const LIGHT_CONTRAST_EXCEPTIONS: Record<string, number> = { JavaScript: 1.7 };

describe("compétences techniques", () => {
  it("n'affiche jamais deux fois le même libellé", () => {
    const labels = technicalSkills.map((skill) => skill.label);
    expect(new Set(labels).size).toBe(labels.length);
  });

  it("range chaque compétence une fois, les tuiles par rangées pleines de quatre", () => {
    // Une tuile de plus ou de moins laisse une rangée à trous.
    expect(mainSkills.length % 4).toBe(0);
    const grouped = [...mainSkills, ...otherGroups.flat()].map((skill) => skill.label);
    expect(grouped.toSorted()).toEqual(technicalSkills.map((skill) => skill.label).toSorted());
    for (const lang of ["fr", "en"] as const) {
      expect(useTranslations(lang).skills.technical.groups).toHaveLength(otherGroups.length);
    }
  });

  it("garde le logo lisible sur la tuile une fois teinté", () => {
    // WCAG 1.4.11 : 3:1 pour un objet graphique. Un hex de marque très sombre —
    // le cas d'OpenJDK, de GitHub ou du marine de Flutter — doit être adapté avant
    // d'entrer ici, sinon le survol efface le logo au lieu de le révéler.
    for (const skill of technicalSkills) {
      for (const color of [skill.color, skill.color2]) {
        if (!color) continue;

        expect(
          contrast(color, TILE_BACKGROUND),
          `${skill.label} : ${color} sur ${TILE_BACKGROUND}`,
        ).toBeGreaterThanOrEqual(3);
      }
    }
  });

  it("donne une couleur de thème clair à tout logo blanc ou presque", () => {
    // En clair, les logos gardent leurs couleurs vives du thème sombre. Seul
    // un logo quasi blanc disparaîtrait sur la tuile : il lui faut `colorLight`.
    for (const skill of technicalSkills) {
      if (skill.color && luminance(skill.color) > 0.85) {
        expect(skill.colorLight, `${skill.label} : ${skill.color}`).toBeTruthy();
      }
    }
  });

  it("garde la couleur de thème clair lisible sur la tuile claire", () => {
    for (const skill of technicalSkills) {
      if (!skill.colorLight) continue;

      expect(
        contrast(skill.colorLight, LIGHT_TILE_BACKGROUND),
        `${skill.label} : ${skill.colorLight} sur ${LIGHT_TILE_BACKGROUND}`,
      ).toBeGreaterThanOrEqual(LIGHT_CONTRAST_EXCEPTIONS[skill.label] ?? 3);
    }
  });
});
