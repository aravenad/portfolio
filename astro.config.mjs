// @ts-check
import { existsSync } from 'node:fs';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { defineConfig } from 'astro/config';

import icon from 'astro-icon';

import sitemap from '@astrojs/sitemap';

import tailwindcss from '@tailwindcss/vite';

import { satteri } from '@astrojs/markdown-satteri';

import { satteriFrenchSpacing } from './src/lib/typography.ts';

import { satteriExternalLinks } from './src/lib/external-links.ts';

import { satteriFigures } from './src/lib/figures.ts';

import { collectHashes, sitePolicy, withPolicy } from './src/lib/csp.ts';

// https://astro.build/config
export default defineConfig({
  // Publié par GitHub Pages sous un domaine à soi : le site vit à la racine,
  // sans `base`. `site` sert aux URL absolues (canonique, image d'aperçu). Tout
  // lien interne passe quand même par `url()` (src/lib/url.ts), qui suivrait
  // une `base` si le site retournait dans un sous-dossier.
  site: 'https://damien-aravena.fr',

  // Les anciennes adresses des fiches, du temps où elles portaient le nom de
  // la SAÉ : un lien déjà partagé (CV, LinkedIn, moteur de recherche) mène
  // toujours à la fiche. GitHub Pages ne sait pas rediriger : Astro publie à
  // chaque ancienne adresse une page qui renvoie aussitôt à la nouvelle.
  redirects: {
    // La liste tenait sur deux pages : un lien vers la seconde mène à la liste.
    '/projects/page/2': '/projects',
    '/en/projects/page/2': '/en/projects',
    ...projectRedirects({
      'sae-3-01-2026': 'passe',
      'developpement-application': 'musigma',
      'creation-base-de-donnees': 'titanic',
      'exploitation-base-de-donnees': 'open-food-facts',
      'comparaison-algorithmique': 'classement-depeches',
      'mise-en-oeuvre-site-web': 'site-capgemini',
      'installation-poste-de-travail': 'poste-debian',
      'installation-services-reseau': 'serveur-web-debian',
    }),
  },

  integrations: [
    icon(),
    ogCards(),
    contentSecurityPolicy(),
    // Plan du site pour les moteurs de recherche, publié en
    // /sitemap-index.xml et annoncé par /robots.txt (src/pages/robots.txt.ts).
    // Chaque page y renvoie à sa version dans l'autre langue, comme les
    // `hreflang` de BaseLayout : le français à la racine, l'anglais sous /en.
    // Mêmes codes que les pages (`fr`, `en`, src/lib/i18n.ts) : un `fr-FR` ici
    // et un `fr` dans la page sont deux signaux différents pour la même URL.
    sitemap({
      i18n: {
        defaultLocale: 'fr',
        locales: { fr: 'fr', en: 'en' },
      },
    }),
  ],

  // Espace insécable devant « ; : ? ! » dans le corps des fiches, comme dans
  // les données (src/lib/typography.ts) : un signe ne part plus seul à la ligne.
  // Les liens vers un autre site s'y ouvrent dans un nouvel onglet, flèche à
  // l'appui (src/lib/external-links.ts). Une image seule et titrée devient une
  // figure légendée (src/lib/figures.ts).
  markdown: {
    processor: satteri({
      mdastPlugins: [satteriFrenchSpacing],
      hastPlugins: [satteriExternalLinks, satteriFigures],
    }),
  },

  // Le même en-tête que GitHub Pages, sur toutes ses réponses. La démo
  // jouable tourne dans une iframe en bac à sable, d'origine « null » : sans
  // lui, `astro dev` et `astro preview` lui refuseraient ses polices.
  server: {
    headers: { 'Access-Control-Allow-Origin': '*' },
  },

  vite: {
    plugins: [tailwindcss(), publicDirectoryIndex()]
  }
});

/**
 * Les redirections d'anciennes adresses de fiches, en français et en anglais.
 *
 * @param {Record<string, string>} renamed ancienne adresse → nouvelle
 * @returns {Record<string, string>}
 */
function projectRedirects(renamed) {
  return Object.fromEntries(
    Object.entries(renamed).flatMap(([from, to]) =>
      ['', '/en'].map((prefix) => [`${prefix}/projects/${from}`, `${prefix}/projects/${to}`]),
    ),
  );
}

/**
 * Les cartes d'aperçu des projets (tools/og-projects/Card.astro), servies sous
 * `/__og/<langue>/<fiche>/` par `astro dev` seulement : render.mjs les capture
 * en JPEG, et le site publié n'en garde que les images.
 *
 * @returns {import('astro').AstroIntegration}
 */
function ogCards() {
  return {
    name: 'og-cards',
    hooks: {
      'astro:config:setup': ({ command, injectRoute }) => {
        if (command !== 'dev') return;
        injectRoute({
          pattern: '/__og/[lang]/[slug]',
          entrypoint: './tools/og-projects/Card.astro',
        });
      },
    },
  };
}

/**
 * Complète la politique de sécurité du contenu de chaque page construite :
 * scripts du site seulement, et les scripts en ligne autorisés par leur
 * empreinte (src/lib/csp.ts). Une seule politique pour tout le site : le
 * routeur garde celle du premier document chargé.
 *
 * @returns {import('astro').AstroIntegration}
 */
function contentSecurityPolicy() {
  return {
    name: 'content-security-policy',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const files = (await readdir(root, { recursive: true }))
          .filter((file) => file.endsWith('.html'))
          .map((file) => join(root, file));
        const pages = await Promise.all(files.map(async (file) => ({ file, html: await readFile(file, 'utf8') })));

        const hashes = collectHashes(pages.map(({ html }) => html));
        const policy = sitePolicy(hashes);

        let count = 0;
        for (const { file, html } of pages) {
          const updated = withPolicy(html, policy);
          if (updated === null) continue;
          await writeFile(file, updated);
          count++;
        }
        logger.info(`${count} pages, ${hashes.size} scripts en ligne autorisés par empreinte`);
      },
    },
  };
}

/**
 * Sert `public/` sous `astro dev` comme GitHub Pages et `astro preview` :
 *
 * - l'`index.html` d'un dossier sous l'adresse du dossier (`/demos/arrow-block/`
 *   tombait sur une 404) ;
 * - ses fichiers à l'iframe en bac à sable de la démo, d'origine « null » :
 *   Astro refuse en dev toute requête d'une autre origine (en-tête
 *   `Sec-Fetch-Site`), ce qui privait la démo de son script et de sa feuille de
 *   style. Un fichier de `public/` part tel quel, sans rien du code source : on
 *   retire l'en-tête pour lui seul.
 *
 * @returns {import('vite').Plugin}
 */
function publicDirectoryIndex() {
  return {
    name: 'public-directory-index',
    apply: 'serve',
    configureServer(server) {
      /** @param {string} path */
      const inPublic = (path) => existsSync(join(server.config.publicDir, decodeURIComponent(path)));

      // Après les intergiciels d'Astro, et placé devant eux.
      return () => {
        server.middlewares.stack.unshift({
          route: '',
          handle(req, _res, next) {
            const [path, query] = (req.url ?? '').split(/(?=\?)/);
            if (path.endsWith('/') && inPublic(join(path, 'index.html'))) {
              req.url = `${path}index.html${query ?? ''}`;
            }
            if (!path.endsWith('/') && inPublic(path)) {
              delete req.headers['sec-fetch-site'];
            }
            next();
          },
        });
      };
    },
  };
}
