import { describe, expect, it } from "vitest";

import {
  activeHeadingIndex,
  anchorFromHash,
  getTocEntries,
  groupByAnchor,
  readingLine,
} from "../../src/lib/toc";

/** Un titre de Markdown, réduit à ce dont le sommaire se sert. */
const heading = (depth: number, slug: string) => ({ depth, slug, text: slug });

describe("getTocEntries", () => {
  it("ne retient que les titres de niveau 2 et 3", async () => {
    const entries = getTocEntries([
      heading(1, "fiche"),
      heading(2, "contexte"),
      heading(3, "phase-1"),
      heading(4, "note"),
      heading(2, "resultats"),
    ]);

    expect(entries.map((entry) => entry.slug)).toEqual([
      "contexte",
      "phase-1",
      "resultats",
    ]);
  });
});

describe("le défilement d'une fiche, de bout en bout", () => {
  /*
   * Les deux fonctions prises ensemble, sur une fiche aux proportions réelles :
   * un long chapeau, des sections plus courtes que la fenêtre, un pied de page
   * ras. C'est le seul test qui voit ce que voit le lecteur, et le seul qui ait
   * attrapé les deux défauts de la première version : le sommaire éteint
   * pendant le cinquième du défilement, et les dernières entrées jamais
   * atteintes. Vérifié d'abord dans le navigateur sur une vraie fiche, puis
   * figé ici.
   */
  const VIEWPORT = 768;
  /** Titre, résumé et étiquettes, avant le premier titre du corps. */
  const LEAD = 615;
  const SECTION = 200;
  const COUNT = 8;
  /** Projets voisins et pied de page : de quoi ne pas sauver la fin. */
  const TAIL = 100;

  const starts = Array.from({ length: COUNT }, (_, index) => LEAD + index * SECTION);
  const maxScroll = LEAD + COUNT * SECTION + TAIL - VIEWPORT;

  /** L'entrée surlignée à cette position de défilement. */
  const activeAt = (scrollY: number) =>
    activeHeadingIndex(
      starts.map((start) => start - scrollY),
      readingLine(VIEWPORT, maxScroll - scrollY),
      VIEWPORT,
    );

  /** Le surlignage relevé tous les 5 px, du haut de la fiche jusqu'en bas. */
  const trace = Array.from({ length: Math.floor(maxScroll / 5) + 1 }, (_, step) =>
    activeAt(step * 5),
  );

  it("allume chaque section dans l'ordre, sans interruption", () => {
    const changes = trace.filter((entry, index) => entry !== trace[index - 1]);
    expect(changes).toEqual(starts.map((_, index) => index));
  });
});

it("réunit les liens du sommaire compact et de la barre latérale", () => {
  const links = ["#r%C3%B4le", "#suite", "#rôle"];
  const grouped = groupByAnchor(links, anchorFromHash);
  expect([...grouped.keys()]).toEqual(["rôle", "suite"]);
  expect(grouped.get("rôle")).toEqual(["#r%C3%B4le", "#rôle"]);
  expect(anchorFromHash("100%")).toBe("100%");
});
