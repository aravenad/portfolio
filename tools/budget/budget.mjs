/**
 * Le budget de performance du site construit : des plafonds sur ce que le
 * visiteur télécharge, vérifiés en CI après le build (voir check.mjs). Les
 * gains de performance ne s'érodent ainsi pas sans qu'on le voie : un script
 * qui grossit, une feuille de style qui enfle ou une image réexportée sans
 * compression font échouer le déploiement.
 *
 * Les tailles compressées sont mesurées en gzip niveau 9, une estimation
 * proche de ce que sert GitHub Pages.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { gzipSync } from "node:zlib";

/**
 * Les plafonds, en octets, fixés avec une marge de 15 à 20 % sur la taille du
 * poste à ce moment-là ; entre parenthèses, les tailles de décembre 2026. Les
 * relever est permis, mais dans un commit qui dit pourquoi.
 */
export const LIMITS = {
  // Tout le JavaScript du site, toutes pages confondues (13,8 Ko, 6,6 Ko gzip),
  // hors des petits scripts qu'Astro met en ligne dans la page.
  js: 16 * 1024,
  jsGzip: 8 * 1024,
  // La feuille de style, la même pour toutes les pages (12,3 Ko gzip).
  cssGzip: 14.5 * 1024,
  // La page HTML la plus lourde, l'accueil, scripts en ligne compris (28,3 Ko gzip).
  htmlGzip: 33 * 1024,
  // La plus grosse image servie aux visiteurs : la matière du fond (417 Ko,
  // 5,2 Mo avant son passage en WebP q80).
  image: 500 * 1024,
  // L'image d'aperçu du site, la même pour toutes les pages (44 Ko).
  // LinkedIn et les messageries la téléchargent à chaque partage, et
  // certaines ignorent un aperçu de plus de 300 Ko : rendue en 2400 × 1260,
  // elle pesait 400 Ko.
  card: 52 * 1024,
  // Les démos jouables, tous fichiers confondus (1061 Ko). Chargées à la
  // demande, mais d'un seul bloc : le moteur de la démo pèse 824 Ko à lui seul.
  demos: 1250 * 1024,
  // Le plus lourd des CV publics, le français (69 Ko, comme l'anglais), une
  // fois sa structure compressée. Un export brut (85 Ko), ou avec une image
  // restée en PNG, dépasse le plafond.
  pdf: 70 * 1024,
  // Le plus lourd des dossiers de projet (4,4 Mo, 65 pages de schémas et de
  // maquettes), téléchargé seulement à la demande. L'export brut (9,5 Mo)
  // dépasse le plafond.
  dossier: 5.2 * 1024 * 1024,
};

/** Les images que les pages affichent ; les JPEG sont les cartes d'aperçu, lues par LinkedIn. */
const VISITOR_IMAGE = /\.(webp|avif|png|svg|gif)$/i;

/** L'image d'aperçu du site (public/og-v<n>.jpg) : le seul JPEG hors des démos. */
const CARD = /\.jpe?g$/i;

/** Les fichiers d'un dossier, sous-dossiers compris. */
function files(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? files(path) : [path];
  });
}

const gzip = (path) => gzipSync(readFileSync(path), { level: 9 }).length;

/** Le plus gros fichier d'une liste selon `size`, avec sa taille. */
function largest(paths, size, root) {
  let best = { file: "", bytes: 0 };
  for (const path of paths) {
    const bytes = size(path);
    if (bytes > best.bytes) best = { file: relative(root, path), bytes };
  }
  return best;
}

/** Mesure un site construit (`dist/`). */
export function measure(dist) {
  const all = files(dist);
  const assets = all.filter((path) => relative(dist, path).startsWith("_astro"));
  const js = assets.filter((path) => path.endsWith(".js"));
  const css = assets.filter((path) => path.endsWith(".css"));
  const sum = (paths, size) => paths.reduce((total, path) => total + size(path), 0);
  const raw = (path) => statSync(path).size;
  const inFolder = (name) => (path) => relative(dist, path).split(/[\\/]/)[0] === name;
  const inDemos = inFolder("demos");
  const inDossiers = inFolder("dossiers");
  const pdfs = all.filter((path) => path.toLowerCase().endsWith(".pdf"));

  return {
    js: sum(js, raw),
    jsGzip: sum(js, gzip),
    cssGzip: sum(css, gzip),
    htmlGzip: largest(all.filter((path) => path.endsWith(".html")), gzip, dist),
    image: largest(assets.filter((path) => VISITOR_IMAGE.test(path)), raw, dist),
    card: largest(all.filter((path) => CARD.test(path) && !inDemos(path)), raw, dist),
    demos: sum(all.filter(inDemos), raw),
    pdf: largest(pdfs.filter((path) => !inDossiers(path)), raw, dist),
    dossier: largest(pdfs.filter(inDossiers), raw, dist),
  };
}

/** Compare les mesures aux plafonds, une ligne par poste. */
export function check(measures, limits = LIMITS) {
  return Object.entries(limits).map(([key, limit]) => {
    const value = measures[key];
    const bytes = typeof value === "number" ? value : value.bytes;
    const file = typeof value === "number" ? undefined : value.file;
    return { key, bytes, limit, file, ok: bytes <= limit };
  });
}

const LABELS = {
  js: "JavaScript",
  jsGzip: "JavaScript (gzip)",
  cssGzip: "CSS (gzip)",
  htmlGzip: "Page HTML la plus lourde (gzip)",
  image: "Plus grosse image",
  card: "Image d'aperçu",
  demos: "Démos jouables",
  pdf: "CV en PDF, le plus lourd",
  dossier: "Dossier de projet en PDF, le plus lourd",
};

const kb = (bytes) => `${(bytes / 1024).toFixed(1).replace(".", ",")} Ko`;

/** Le rapport lisible, une ligne par poste. */
export function report(results) {
  return results
    .map(({ key, bytes, limit, file, ok }) => {
      const where = file ? ` (${file.replaceAll("\\", "/")})` : "";
      return `${ok ? "ok  " : "KO  "}${LABELS[key] ?? key} : ${kb(bytes)} / ${kb(limit)}${where}`;
    })
    .join("\n");
}
