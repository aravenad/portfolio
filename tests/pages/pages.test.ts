import { beforeEach, expect, it, vi } from "vitest";
import { site } from "../../src/data/site";
import { fixtureProjects } from "../helpers/content";
import { SITE_ORIGIN, meta, renderPage } from "../helpers/render";

import Home from "../../src/pages/index.astro";
import ProjectsIndex from "../../src/pages/projects/index.astro";
import ProjectsPage from "../../src/pages/projects/page/[page].astro";
import * as ProjectDetail from "../../src/pages/projects/[slug].astro";
import HomeEn from "../../src/pages/en/index.astro";
import ProjectsIndexEn from "../../src/pages/en/projects/index.astro";
import ProjectsPageEn from "../../src/pages/en/projects/page/[page].astro";
import * as ProjectDetailEn from "../../src/pages/en/projects/[slug].astro";
import Legal from "../../src/pages/legal.astro";
import LegalEn from "../../src/pages/en/legal.astro";
import Accessibility from "../../src/pages/accessibility.astro";
import AccessibilityEn from "../../src/pages/en/accessibility.astro";
import Colophon from "../../src/pages/colophon.astro";
import ColophonEn from "../../src/pages/en/colophon.astro";
import Sitemap from "../../src/pages/sitemap.astro";
import SitemapEn from "../../src/pages/en/sitemap.astro";
import NotFound from "../../src/pages/404.astro";
import NotFoundEn from "../../src/pages/en/404.astro";

vi.mock("astro:content", async () => (await import("../helpers/content")).contentModule);

beforeEach(() => {
  vi.stubEnv("BASE_URL", "/portfolio/");
});

// Une base non vide détecte les liens écrits en dur.
const request = (path: string) => new Request(SITE_ORIGIN + "/portfolio/" + path);

it.each([
  ["", Home], ["en/", HomeEn],
] as const)("l'accueil /%s présente le parcours, les projets et le contact", async (path, component) => {
  const { document } = await renderPage(component, { request: request(path) });
  expect(document.title).toContain(site.author);
  for (const id of ["about", "skills", "soft-skills", "career", "projects", "contact"]) {
    expect(document.getElementById(id), id).toBeTruthy();
  }
  expect(document.querySelectorAll("#projects h3")).toHaveLength(3);
  const links = [...document.querySelectorAll("#contact a")].map(link => link.getAttribute("href"));
  expect(links).toEqual(expect.arrayContaining(["mailto:" + site.email, site.github, site.linkedin]));
});

it.each([
  ["projects/", ProjectsIndex, 1], ["en/projects/", ProjectsIndexEn, 1],
  ["projects/page/2/", ProjectsPage, 2], ["en/projects/page/2/", ProjectsPageEn, 2],
] as const)("la liste /%s garde la pagination et toutes les cartes pour les filtres", async (path, component, page) => {
  const { document } = await renderPage(component, { request: request(path), params: { page: String(page) } });
  expect(document.querySelector('[data-page][aria-current="page"]')?.getAttribute("data-page")).toBe(String(page));
  const links = [...document.querySelectorAll("[data-project-list] a")];
  const base = path.startsWith("en/") ? "/portfolio/en/" : "/portfolio/";
  expect(links.map(a => a.getAttribute("href"))).toEqual(fixtureProjects.map(p => base + "projects/" + p.id + "/"));
});

it.each([
  ["", ProjectDetail, 2], ["en/", ProjectDetailEn, 0],
] as const)("la fiche /%s reprend le contenu, les liens et les rubriques disponibles", async (path, component, index) => {
  const paths = await component.getStaticPaths({ paginate: (() => []) as never });
  const project = fixtureProjects[index];
  const { document } = await renderPage(component.default, {
    request: request(path + "projects/" + project.id + "/"),
    props: paths[index].props,
  });
  expect(document.querySelector("h1")?.textContent?.trim()).toBe(project.data.title);
  expect(meta(document, "description")).toBe(project.data.summary);
  expect(document.querySelector(".prose")?.textContent).toContain("Contexte");
  if (project.data.demo) {
    expect(document.querySelector("[data-demo-play]")?.getAttribute("href")).toBe("/portfolio/demos/projet-1/?lang=en&sound=1");
  } else {
    expect(document.querySelector(".prose #mon-role + ul")?.textContent).toContain("Tests unitaires");
    expect(document.querySelectorAll(".pn-code")).toHaveLength(4);
    for (const href of Object.values(project.data.links)) {
      expect(document.querySelector('article a[href="' + href + '"]'), href).toBeTruthy();
    }
  }
});

it.each([
  ["legal/", Legal], ["en/legal/", LegalEn],
  ["accessibility/", Accessibility], ["en/accessibility/", AccessibilityEn],
  ["colophon/", Colophon], ["en/colophon/", ColophonEn],
  ["sitemap/", Sitemap], ["en/sitemap/", SitemapEn],
] as const)("les liens de /%s respectent la langue et la base", async (path, component) => {
  const { document } = await renderPage(component, { request: request(path) });
  const base = path.startsWith("en/") ? "/portfolio/en/" : "/portfolio/";
  const links = [...document.querySelectorAll('main a[href^="/"]')];
  expect(links.length).toBeGreaterThan(0);
  for (const link of links) {
    const href = link.getAttribute("href")!;
    if (href.endsWith(".pdf")) expect(href).toMatch(path.startsWith("en/") ? /-en\.pdf$/ : /-public\.pdf$/);
    else expect(href.startsWith(base), href).toBe(true);
  }
  expect(document.querySelector('a[href^="tel:"]')).toBeNull();
});

it.each([
  ["404/", NotFound], ["en/404/", NotFoundEn],
] as const)("la page /%s reste hors des moteurs", async (path, component) => {
  const { document } = await renderPage(component, { request: request(path) });
  expect(meta(document, "robots")).toContain("noindex");
  expect(document.querySelector('link[rel="canonical"]')).toBeNull();
});
