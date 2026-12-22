import { beforeEach, describe, expect, it, vi } from "vitest";

/**
 * `astro:content` est un module virtuel construit au build : hors d'un rendu
 * Astro, il n'a pas de collection à lire. On le remplace par un jeu de projets
 * maîtrisé — ce qui est de toute façon préférable, puisque les tests portent ici
 * sur le tri et la sélection, pas sur le contenu réel du dossier.
 */
const entries = vi.hoisted(() => ({ value: [] as unknown[], collection: "" }));

vi.mock("astro:content", () => ({
  getCollection: async (name: string) => {
    entries.collection = name;
    return entries.value;
  },
}));

const { getFeaturedProjects, getListedProjects, getProjects, getProjectHref, getProjectPaths, projectYears, wideCount } = await import("../../src/lib/projects");

/** Projet minimal : seuls `order` et `featured` comptent pour ces fonctions. */
function project(id: string, order: number, featured = false) {
  return { id, data: { title: id, summary: "", tags: [], kind: "web-app", status: "termine", order, featured } };
}

/** Une fiche « à venir », comme le stage avant qu'il commence. */
function upcoming(id: string, order: number) {
  const entry = project(id, order, true);
  return { ...entry, data: { ...entry.data, status: "a-venir" } };
}

/** `n` projets d'ordre croissant, nommés p1, p2… */
function projects(n: number, featured: number[] = []) {
  return Array.from({ length: n }, (_, i) =>
    project(`p${i + 1}`, i + 1, featured.includes(i + 1)),
  );
}

beforeEach(() => {
  entries.value = [];
  vi.stubEnv("BASE_URL", "/portfolio/");
});

describe("getProjects", () => {
  it("trie par ordre croissant, quel que soit l'ordre du dossier", async () => {
    entries.value = [project("c", 3), project("a", 1), project("b", 2)];
    expect((await getProjects()).map((p) => p.id)).toEqual(["a", "b", "c"]);
  });

  it("renvoie une liste vide sans projet", async () => {
    expect(await getProjects()).toEqual([]);
  });
});

describe("fiches à venir", () => {
  it("les garde hors de la liste, sans changer l'ordre du reste", async () => {
    entries.value = [upcoming("stage", 1), project("a", 2), project("b", 3)];

    expect((await getListedProjects()).map((p) => p.id)).toEqual(["a", "b"]);
    // Toujours connue de getProjects : le plan du site et les cartes OG la lisent.
    expect((await getProjects()).map((p) => p.id)).toEqual(["stage", "a", "b"]);
  });

  it("les garde hors de l'accueil, même mises en avant", async () => {
    entries.value = [upcoming("stage", 1), project("a", 2, true)];
    expect((await getFeaturedProjects()).map((p) => p.id)).toEqual(["a"]);
  });

  it("leur donne une page, mais sans voisines ni place dans celles des autres", async () => {
    entries.value = [project("a", 1), upcoming("stage", 2), project("b", 3)];
    const paths = await getProjectPaths();
    const stage = paths.find((path) => path.params.slug === "stage");

    expect(stage?.props.previous).toBeUndefined();
    expect(stage?.props.next).toBeUndefined();
    expect(paths.find((path) => path.params.slug === "a")?.props.next?.id).toBe("b");
    expect(paths.find((path) => path.params.slug === "b")?.props.previous?.id).toBe("a");
  });
});

describe("getFeaturedProjects", () => {
  it("ne retient que les projets mis en avant", async () => {
    entries.value = projects(6, [2, 4]);
    expect((await getFeaturedProjects()).map((p) => p.id)).toEqual(["p2", "p4"]);
  });

  it("se rabat sur les premiers projets quand aucun n'est mis en avant", async () => {
    // L'accueil ne doit jamais afficher une section « Projets » vide.
    entries.value = projects(6);
    expect((await getFeaturedProjects()).map((p) => p.id)).toEqual(["p1", "p2", "p3", "p4"]);
  });

  it("respecte la limite demandée", async () => {
    entries.value = projects(6, [1, 2, 3, 4, 5]);
    expect(await getFeaturedProjects(2)).toHaveLength(2);
  });
});

describe("langue", () => {
  it("lit la collection française par défaut, l'anglaise sur demande", async () => {
    await getProjects();
    expect(entries.collection).toBe("projects");

    await getProjects("en");
    expect(entries.collection).toBe("projectsEn");
  });

  it("préfixe les URL anglaises", () => {
    entries.value = projects(1);

    expect(getProjectHref(project("p1", 1) as never, "en")).toBe("/portfolio/en/projects/p1/");
    expect(getProjectHref(project("p1", 1) as never)).toBe("/portfolio/projects/p1/");
  });
});

describe("getProjectPaths", () => {
  it("donne à chaque fiche ses voisines, dans l'ordre de la liste", async () => {
    entries.value = [project("b", 2), project("a", 1), project("c", 3)];
    const paths = await getProjectPaths();

    expect(paths.map((path) => path.params.slug)).toEqual(["a", "b", "c"]);
    expect(paths[1].props.previous?.id).toBe("a");
    expect(paths[1].props.next?.id).toBe("c");
    expect(paths[0].props.previous).toBeUndefined();
    expect(paths[2].props.next).toBeUndefined();
  });
});

describe("wideCount", () => {
  it("remplit les rangées de trois après les grandes cartes", () => {
    for (let total = 0; total <= 15; total++) {
      const wide = wideCount(total);
      expect(wide % 2, `${total} projets`).toBe(0);
      if (total !== 1) expect((total - wide) % 3, `${total} projets`).toBe(0);
    }
    expect(wideCount(10)).toBe(4);
  });
});

it("projectYears ajoute l'année de la reprise", () => {
  const phrase = (year: number, reworked: number) => `${year}, repris en ${reworked}`;
  expect(projectYears({ year: 2024, reworked: 2026 }, phrase)).toBe("2024, repris en 2026");
  expect(projectYears({ year: 2025 }, phrase)).toBe("2025");
  expect(projectYears({}, phrase)).toBeUndefined();
});
