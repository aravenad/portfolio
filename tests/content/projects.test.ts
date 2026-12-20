import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { load } from "js-yaml";
import { expect, it } from "vitest";

// Astro valide le schéma au build. Ici on compare les deux collections.
const root = "src/content/projects";
const files = (folder: string) => readdirSync(folder).filter(name => name.endsWith(".md")).sort();

function read(file: string) {
  const raw = readFileSync(join(root, file), "utf8");
  const header = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!header) throw new Error("En-tête YAML absent dans " + file);
  return load(header[1]) as Record<string, unknown> & {
    demo?: { src: string };
    role?: string[];
    learned?: string[];
    teaser?: string;
  };
}

const projects = files(root).map(file => ({ file, fr: read(file) }));

it("les fiches sont traduites et classées sans ambiguïté", () => {
  expect(projects.length).toBeGreaterThan(0);
  expect(files(join(root, "en"))).toEqual(projects.map(p => p.file));
  const orders = projects.map(({ fr }) => fr.order ?? 99);
  expect(new Set(orders).size).toBe(projects.length);
});

it.each(projects)("$file garde ses caractéristiques dans les deux langues", ({ file, fr }) => {
  const en = read("en/" + file);
  for (const key of ["order", "status", "kind", "year", "featured", "cover", "sae", "ac", "tags"]) {
    expect(en[key], key).toEqual(fr[key]);
  }
  for (const key of ["role", "learned"] as const) {
    expect(en[key]?.length, key).toBe(fr[key]?.length);
  }
  if (fr.status !== "a-venir") {
    for (const data of [fr, en]) expect(data.teaser).toMatch(/^.{1,70}$/);
  }
  expect(en.demo?.src).toBe(fr.demo?.src);
  if (fr.demo) {
    for (const asset of ["index.html", "poster.webp"]) {
      expect(existsSync(join("public", fr.demo.src, asset)), asset).toBe(true);
    }
  }
});
