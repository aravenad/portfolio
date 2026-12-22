import { describe, expect, it } from "vitest";

import { typographic, satteriTypography, withTypography } from "../../src/lib/typography";

const NBSP = " ";

describe("typographic", () => {
  it("rend insécable l'espace devant ; : ? !", () => {
    expect(typographic("Une question ? Écris-moi ! Voici : un ; deux")).toBe(
      `Une question${NBSP}? Écris-moi${NBSP}! Voici${NBSP}: un${NBSP}; deux`,
    );
  });

  it("colle les guillemets français à leur contenu", () => {
    expect(typographic("« Lire la suite »")).toBe(`«${NBSP}Lire la suite${NBSP}»`);
  });

  it("couvre une espace en tête de texte, celle qui suit un **gras** en Markdown", () => {
    // « **Apache** : installation » : le nœud de texte commence par l'espace.
    expect(typographic(" : installation")).toBe(`${NBSP}: installation`);
  });

  it("suit une phrase que le Markdown coupe juste avant le signe", () => {
    expect(typographic("sur le téléphone\n; puis «\nprécarité\n»")).toBe(
      `sur le téléphone${NBSP}; puis «${NBSP}précarité${NBSP}»`,
    );
  });

  it("courbe les apostrophes, pas les guillemets droits du code", () => {
    expect(typographic("Aujourd'hui, l'IUT; I'm")).toBe("Aujourd’hui, l’IUT; I’m");
    expect(typographic("lang='fr'")).toBe("lang='fr’");
  });

  it("laisse intacts l'anglais, les URL et les heures", () => {
    for (const text of ["Hi: see https://example.com/?a=1", "12:30", "Why? Because!"]) {
      expect(typographic(text)).toBe(text);
    }
  });

  it("ne change rien à un texte déjà corrigé", () => {
    const once = typographic("Recherche : stage ?");
    expect(typographic(once)).toBe(once);
  });
});

describe("withTypography", () => {
  it("corrige toutes les chaînes d'une structure, à toute profondeur", () => {
    const data = withTypography({ a: "un : deux", list: ["trois ?", { b: "quatre !" }] });

    expect(data).toEqual({
      a: `un${NBSP}: deux`,
      list: [`trois${NBSP}?`, { b: `quatre${NBSP}!` }],
    });
  });

  it("corrige le résultat des textes à trous, à chaque appel", () => {
    const pageOf = withTypography((page: number, total: number) => `Page ${page} : ${total}`);
    expect(pageOf(2, 3)).toBe(`Page 2${NBSP}: 3`);
  });

  it("laisse passer ce qui n'est pas du texte", () => {
    expect(withTypography({ n: 2, ok: true, none: undefined })).toEqual({
      n: 2,
      ok: true,
      none: undefined,
    });
  });
});

describe("satteriTypography", () => {
  /** Un contexte Sätteri réduit à ce que le plugin appelle. */
  function visit(value: string) {
    const calls: unknown[][] = [];
    const ctx = { setProperty: (...args: unknown[]) => calls.push(args) };
    const node = { type: "text", value };

    satteriTypography.text!(node as never, ctx as never);
    return { node, calls };
  }

  it("réécrit un nœud de texte qui en a besoin", () => {
    const { node, calls } = visit("Phase 1 : analyse");
    expect(calls).toEqual([[node, "value", `Phase 1${NBSP}: analyse`]]);
  });

  it("ne touche pas un nœud déjà correct", () => {
    // Chaque réécriture passe par le moteur natif : autant ne rien envoyer.
    expect(visit("Phase one: analysis").calls).toEqual([]);
  });
});
