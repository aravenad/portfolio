<div align="center">

<a href="https://damien-aravena.fr/"><img src="public/og-v6.jpg" alt="Damien Aravena Bravo, étudiant en BUT Informatique à Grenoble" width="720"></a>

# Portfolio

**[damien-aravena.fr](https://damien-aravena.fr/)** · [English version](https://damien-aravena.fr/en/)

[![Publication](https://github.com/aravenad/portfolio/actions/workflows/deploy.yml/badge.svg)](https://github.com/aravenad/portfolio/actions/workflows/deploy.yml)
![Astro](https://img.shields.io/badge/Astro-BC52EE?logo=astro&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)

</div>

Portfolio personnel : profil, compétences du BUT, parcours et fiches de projets,
en français et en anglais.

- **Statique et léger** : HTML généré par Astro, servi par GitHub Pages, très peu
  de JavaScript. Sans JavaScript, tout reste lisible.
- **Projets filtrables** par statut, type, compétence et technologie ; un lien
  filtré s'ouvre filtré.
- **Thème sombre par défaut**, clair au choix, mémorisé.
- **Respect du visiteur** : aucun cookie, mesure d'audience anonyme et refusable.

## Démarrer

Node.js 22.12 ou plus récent.

```sh
npm ci
npm run dev      # http://localhost:4321
```

| Commande | Rôle |
| :--- | :--- |
| `npm run build` | Génère le site dans `dist/` |
| `npm run preview` | Sert le build en local |
| `npm test` | Tests Vitest |
| `npm run test:e2e` | Parcours Playwright sur le site construit |
| `npm run budget` | Tailles du build face à leurs plafonds |

Chaque push sur `main` est vérifié puis publié par
[`deploy.yml`](.github/workflows/deploy.yml).

## Organisation

```text
src/
├── content/projects/   une fiche Markdown par projet (en/ : anglais)
├── data/               textes, compétences et parcours
├── components/         pages, sections et primitives d'interface
├── lib/                logique pure, testée
└── pages/              routes (en/ : anglais)
tests/  e2e/            Vitest et Playwright
```

## Documentation

| Document | Contenu |
| :--- | :--- |
| [Architecture](docs/ARCHITECTURE.md) | Fonctionnement, modifier le contenu, ajouter un projet, publication |
| [Tests](docs/TESTS.md) | Parcours prioritaires, commandes et vérifications manuelles |
