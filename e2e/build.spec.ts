import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { parseHTML } from "linkedom";
import { expect, test } from "@playwright/test";

// Une seule lecture du HTML publié, sans lancer Chromium pour chaque adresse.
test("les pages publiées ont leur traduction, leurs métadonnées et des liens valides", () => {
  const origin = "https://damien-aravena.fr";
  const pages = new Map<string, Document>();
  const redirects = new Map<string, string>();
  const files = readdirSync("dist", { recursive: true, encoding: "utf8" });
  for (const file of files) {
    const path = "/" + file.replaceAll("\\", "/");
    if (!path.endsWith("/index.html") || path.startsWith("/demos/")) continue;
    const { document } = parseHTML(readFileSync(join("dist", file), "utf8"));
    const redirect = document.querySelector('meta[http-equiv="refresh"]');
    if (redirect) {
      const target = redirect.getAttribute("content")!.split("url=")[1];
      redirects.set(path.replace(/index\.html$/, ""), target.replace(/\/?$/, "/"));
      continue;
    }
    pages.set(path.replace(/index\.html$/, ""), document);
  }

  expect(redirects.get("/projects/sae-3-01-2026/")).toBe("/projects/passe/");
  expect(redirects.get("/en/projects/developpement-application/")).toBe("/en/projects/musigma/");
  for (const [from, to] of redirects) expect(pages.has(to), from).toBe(true);

  for (const route of ["/", "/projects/", "/legal/", "/accessibility/", "/sitemap/"]) {
    expect(pages.has(route), route).toBe(true);
  }
  const targets = new Set<string>();
  for (const [path, doc] of pages) {
    targets.add(path);
    for (const el of doc.querySelectorAll("[id]")) targets.add(path + "#" + el.id);
  }

  const broken: string[] = [];
  const wrongTab: string[] = [];
  for (const [path, doc] of pages) {
    if (path === "/en/404/") continue;
    const en = path.startsWith("/en/");
    const other = en ? path.slice(3) : "/en" + path;
    expect(pages.has(other), path).toBe(true);
    expect(doc.documentElement.lang, path).toBe(en ? "en" : "fr");
    expect(doc.querySelector("[data-lang-switch]")?.getAttribute("href"), path).toBe(other);
    expect(doc.querySelectorAll("h1"), path).toHaveLength(1);
    expect(doc.title.trim(), path).toBeTruthy();
    expect(doc.querySelector('meta[name="description"]')?.getAttribute("content"), path).toBeTruthy();
    expect(doc.querySelector('link[rel="canonical"]')?.getAttribute("href"), path).toBe(origin + path);
    const alternate = doc.querySelector(en ? 'link[hreflang="fr"]' : 'link[hreflang="en"]');
    expect(alternate?.getAttribute("href"), path).toBe(origin + other);
    const image = doc.querySelector('meta[property="og:image"]')?.getAttribute("content");
    expect(image, path).toBeTruthy();
    expect(existsSync(join("dist", new URL(image!).pathname)), path).toBe(true);
    const policy = doc.querySelector('meta[http-equiv="content-security-policy"]')?.getAttribute("content");
    const scripts = policy?.split(";").find(rule => rule.trim().startsWith("script-src "));
    expect(scripts, path).toContain("'sha256-");
    expect(scripts, path).not.toMatch(/unsafe-inline|unsafe-eval/);

    for (const link of doc.querySelectorAll("a[href]")) {
      const url = new URL(link.getAttribute("href")!, origin + path);

      // Un autre site ou un PDF à lire ouvre un nouvel onglet, annoncé et fléché ;
      // une page du portfolio, un e-mail ou un CV à télécharger, non.
      const leaves = url.protocol.startsWith("http") && (url.origin !== origin
        || (url.pathname.endsWith(".pdf") && !link.hasAttribute("download")));
      const signs = [
        link.getAttribute("target") === "_blank",
        /nouvel onglet|new tab/.test(link.getAttribute("aria-label") ?? link.textContent ?? ""),
        link.querySelector('svg[class*="-rotate-45"]') !== null,
      ];
      if (signs.some((sign) => sign !== leaves)) wrongTab.push(path + " → " + url.href);

      if (url.origin !== origin) continue;
      if (url.pathname.startsWith("/demos/")) {
        if (!existsSync(join("dist", url.pathname, "index.html"))) broken.push(path + " → " + url.href);
        continue;
      }
      const valid = url.pathname.endsWith(".pdf")
        ? existsSync(join("dist", url.pathname))
        : targets.has(url.pathname + decodeURIComponent(url.hash));
      if (!valid) broken.push(path + " → " + url.href);
    }
  }
  expect(broken).toEqual([]);
  expect(wrongTab).toEqual([]);
});
