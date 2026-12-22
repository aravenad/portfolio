# Architecture

Ce document explique **comment le site est construit et comment le faire
évoluer**. Le détail d'un choix vit en commentaire, à côté du code qu'il
justifie : ce document n'en donne que la carte.

## 1. En bref

- **Site statique.** Astro génère 34 pages HTML au build, 17 par langue, page 404 comprise.
  Aucun serveur, aucune base de données : GitHub Pages sert le dossier `dist/`.
- **Deux langues, deux thèmes.** Français par défaut, anglais sous `/en/` ;
  thème sombre par défaut, clair sur choix du visiteur (§3 et §4).
- **Le contenu est séparé du code.** Textes, compétences, parcours et projets
  vivent dans `src/data/` et `src/content/`. Les modifier ne demande pas de
  toucher aux composants.
- **Le moins de JavaScript possible.** La trame de glyphes du fond et
  quelques comportements : environ 14 Ko de fichiers pour tout le site, 7 Ko
  compressé, plus de petits scripts en ligne (`npm run budget` donne le
  chiffre à jour). Sans JavaScript, tout le contenu reste lisible et tous les liens fonctionnent.
- **Toute décision est testable hors navigateur.** Les scripts des composants
  mesurent le DOM et appliquent un résultat ; la règle qui décide est dans
  `src/lib/`, en TypeScript pur, et testée.

## 2. Où est quoi

| Dossier | Rôle | Règle |
| :--- | :--- | :--- |
| `src/pages/` | Routes : un fichier par page et par langue (`en/` pour l'anglais) | Simple point d'entrée : rend un composant de `components/pages/` |
| `src/components/pages/` | Le contenu de chaque page, commun aux deux langues | Lit la langue dans l'URL |
| `src/layouts/BaseLayout.astro` | Le document HTML commun : `<head>`, header, footer, scripts globaux | Toute page passe par lui |
| `src/components/sections/` | Blocs de page (hero, compétences, parcours…) | Lisent les données, composent des `ui/` |
| `src/components/ui/` | Primitives réutilisables ; `button-styles.ts` : les surfaces cliquables partagées par les boutons | Ne lisent aucune donnée : tout arrive par les props |
| `src/components/layout/` | Header et footer ; le footer ouvre le plan du site par-dessus la page (`popover`) | Animation d'entrée à l'arrivée sur le site seulement |
| `src/data/` | Contenu éditable en TypeScript ; `ui.ts` : tous les textes de l'interface | Chaque contenu a sa version anglaise à côté (`…En`), vérifiée par `tests/data/` |
| `src/content/projects/` | Une fiche Markdown par projet ; `en/` : les mêmes en anglais | Schéma dans `src/content.config.ts`, vérifié au build |
| `src/lib/` | Logique pure : URL, langues, thème, projets, navigation, sommaire, CV public, données structurées, mesure d'audience | Règles testées avec Vitest |
| `src/styles/global.css` | Thème Tailwind, calques du fond, utilitaires, rendu Markdown | Seule feuille de style globale |
| `src/assets/` | Images traitées par Vite (URL empreintée) | Celles que le CSS, le code ou les fiches importent |
| `public/` | Fichiers servis tels quels (CV, favicon, images d'aperçu) ; `demos/` : les démos jouables, construites dans le dépôt de chaque projet | Nom stable : c'est lui qui fait l'URL. Ne jamais retoucher `demos/` à la main |
| `tests/` | Vitest, rangé comme `src/` | Voir §5 |
| `e2e/` | Playwright : le site construit, dans Chromium | Voir §5 |
| `tools/` | Sources des images générées | Jamais compilé ni servi |

## 3. Du contenu à la page

```text
src/data/*.ts ─────────────┐
src/content/projects/*.md ─┴─> src/lib/projects.ts ─> sections/ ─> components/pages/ ─> pages/ ─> dist/*.html
     (schéma : content.config.ts)    (tri, sélection)      (ui/)          (BaseLayout)
```

| URL (français) | Composant | Contenu |
| :--- | :--- | :--- |
| `/` | `Home.astro` | Hero, à propos, projets mis en avant, compétences ×2, parcours, contact |
| `/projects` | `ProjectsListPage.astro` | Tous les projets, les principaux en plus grand |
| `/projects/<fichier>` | `ProjectDetail.astro` | Une fiche, son sommaire, les projets voisins (`ProjectNeighbors.astro`) |

La version anglaise a les mêmes routes, préfixées par `/en` :
`/en/`, `/en/projects/<fichier>`…

- **L'ordre des projets** est donné par `order` (croissant), partout : liste,
  accueil, projets précédent et suivant.
- **L'accueil** montre les trois premiers projets `featured: true`, ou les trois
  premiers tout court s'il n'y en a aucun.
- **Chaque carte projet a une couverture** (`ProjectCover.astro`) : un cadrage
  de la matière du haut de page, sous un motif au trait choisi par `cover`. Les
  captures (`screenshot`) ne paraissent que sur les fiches, pour que toutes les
  cartes gardent le même style.
- **La liste met en avant ses premières cartes**, à deux par rangée au lieu de
  trois. `wideCount` (`src/lib/projects.ts`) en choisit le nombre pour que la
  dernière rangée soit toujours pleine.
- **Une fiche suit la grille du PPP** : `role` en tête, pour qu'un recruteur le
  lise d'abord, puis le corps Markdown (contexte, objectifs, réalisation,
  résultats), les compétences du PN et `learned`, rendus par
  `ProjectDetail.astro` seulement s'ils sont renseignés. Le corps reste court :
  décisions et résultats, sans le détail des comptes. La fiche
  n'écrit que ses codes de SAÉ et d'AC ; `src/data/pn.ts` en donne les
  intitulés, `src/lib/competences.ts` range les AC par compétence et niveau, et
  `ProjectCompetences.astro` les affiche, le détail des niveaux et des AC
  replié. `screenshot` ouvre la fiche avant « Mon rôle », et `reworked` ajoute
  à l'année celle où le projet a été repris.
- **Une fiche peut avoir une démo jouable** (`demo`, voir plus bas), montrée
  sous l'en-tête de la fiche par `ProjectDemo.astro`.
- **Le site vit à la racine de son domaine** (`damien-aravena.fr`, sans
  `base`). Tout lien interne passe quand même par `localizedUrl(chemin, langue)`
  (`src/lib/i18n.ts`), qui ajoute la base s'il y en a une et, en anglais, `/en`.
  Il termine aussi chaque page par `/` (pas les fichiers) : GitHub Pages
  redirige sinon chaque clic d'une 301.
  Un `href="/…"` écrit à la main ferait changer de langue, et casserait tout
  retour dans un sous-dossier : les tests unitaires rendent donc les pages sous
  une base `/portfolio` fictive, pour qu'un tel lien y échoue.

### Langues

- **La langue se lit dans l'URL** (`getLang`) : aucun composant ne la reçoit en
  prop. Chaque fichier de `src/pages/` et de `src/pages/en/` rend le même
  composant de `components/pages/`, qui s'adapte.
- **Les textes de l'interface** sont dans `src/data/ui.ts`, un dictionnaire par
  langue de forme identique : un texte oublié dans une langue arrête le build.
- **La typographie se règle au build** (`src/lib/typography.ts`) : apostrophes
  courbes et espaces insécables du français. Les textes s'écrivent donc avec
  l'apostrophe et l'espace du clavier, dans les données comme dans les fiches.
- **Les textes sont en langue simple** : 25 mots par phrase au plus, une idée
  par phrase, la voix active, un seul mot par notion, ni slogan ni morale.
- **Les contenus longs** ont leur version anglaise à côté de la française :
  `navLinksEn`, `softSkillsEn`, `experiencesEn`, `educationEn`, et les fiches de
  `src/content/projects/en/`, sous le même nom de fichier. Les tests vérifient
  que les deux versions restent alignées (même nombre, même ordre, mêmes dates).
- **Le sélecteur de langue** (header) mène à la même page dans l'autre langue
  (`switchLangPath`), **au même endroit** : la section en cours est replacée au
  même pixel, ou, sur une fiche projet dont les ancres sont traduites, la même
  proportion de la page (`lib/lang-switch.ts`). Notée au clic dans
  `sessionStorage`, la position est rétablie par un script en ligne de fin de
  page, avant le premier rendu, et la page arrive sans animation d'entrée.
- **Pour les moteurs de recherche**, chaque page déclare ses deux versions
  (`<link rel="alternate" hreflang>`), le français servant de défaut. Le plan
  du site (`@astrojs/sitemap`, `/sitemap-index.xml`) fait de même pour chaque
  URL, avec les mêmes codes de langue (`fr`, `en`), et `/robots.txt`
  (`src/pages/robots.txt.ts`) l'annonce. Le titre et la description de
  l'accueil (`meta` de `src/data/ui.ts`) portent le nom complet, celui qu'on
  tape pour trouver le site, et la recherche de stage tant qu'elle est ouverte
  (`src/data/internship.ts`) : année dans le titre, dates dans la description.
  Les données structurées (JSON-LD, `src/lib/structured-data.ts`, rendues par
  `JsonLd.astro`) sont tirées des données du site : l'accueil décrit la
  personne (`Person` : nom, études, ville, profils GitHub et LinkedIn) ; chaque
  page intérieure, son fil d'Ariane (`BreadcrumbList`, émis par
  `Breadcrumb.astro`, donc identique au fil affiché) ; chaque fiche listée, son
  projet (`SoftwareSourceCode` s'il a un dépôt, `CreativeWork` sinon : titre,
  résumé, année, technologies, dépôt, et l'auteur relié à la
  `Person` par son `@id`). La politique de sécurité ne compte pas ces blocs :
  ils ne s'exécutent pas.
- **L'aperçu d'un lien** (LinkedIn, messageries) montre `public/og-v6.jpg`
  sur toutes les pages, fiches comprises.
- **La page 404** (`NotFoundPage.astro`) existe dans les deux langues, mais
  GitHub Pages ne sert que `404.html`, à la racine. Celle-ci rejoint donc la
  version anglaise (`/en/404/`), avant d'être peinte, pour une adresse sous
  `/en/` ; l'anglaise remet l'adresse demandée dans la barre
  (`history.replaceState`). Les deux sont en `noindex` (prop du gabarit), sans
  canonique ni `hreflang`, et hors du sitemap.
- Le CV existe dans les deux langues : `publicCv(lang)` (`src/lib/cv.ts`) donne
  le fichier et le nom de téléchargement de chacune (« CV » / « Resume »). C'est
  la seule source des liens, et elle ne sert que la version publique, sans
  téléphone ni adresse mail.

## 4. Dans le navigateur

**Navigation.** Chaque page est un vrai document, sans routeur : le
navigateur enchaîne les pages dans un fondu natif (`@view-transition`, déclaré
en ligne dans `BaseLayout.astro` ; sans ce support, comme dans Firefox, la
page change simplement). Le `<script>` d'un composant s'exécute donc une fois
par page, sans écouteur à détacher. Un script en ligne du
`<head>` note si l'on vient d'une autre page du site (`data-from-site`) : le
header et le footer ne rejouent alors pas leur entrée.

Les parcours principaux sont vérifiés dans `e2e/`.

| Comportement | Script | Règle testée |
| :--- | :--- | :--- |
| Menu mobile, lien de la page courante, fil d'Ariane dans la barre | `layout/Header.astro` | `lib/nav.ts` |
| Sommaire des fiches et curseur de lecture | `ui/TableOfContents.astro` | `lib/toc.ts` |
| Liens vers un autre site ou un PDF : nouvel onglet annoncé, flèche oblique. Les pages du portfolio, les e-mails et le CV restent dans l'onglet | `ui/ExternalLink.astro`, `sections/Contact.astro` | `lib/external-links.ts` (corps des fiches), `e2e/build.spec.ts` |
| Retour en haut, sur téléphone seulement, après deux écrans, jusque dans le pied de page | `ui/BackToTop.astro` | `lib/back-to-top.ts`, `e2e/mobile.spec.ts` |
| Bouton de thème, changement en fondu | `layout/Header.astro` | `lib/theme.ts` |
| Position de lecture gardée en changeant de langue | `layout/Header.astro`, `layouts/BaseLayout.astro` | `lib/lang-switch.ts`, `e2e/language.spec.ts` |
| Apparition au défilement | `layouts/BaseLayout.astro` | `e2e/header.spec.ts` |
| Page vue comptée par GoatCounter, sur le vrai domaine seulement | `layouts/BaseLayout.astro` | `lib/analytics.ts`, `e2e/analytics.spec.ts` |
| Refus d'être compté, depuis les mentions légales | `pages/LegalPage.astro` | `lib/analytics.ts`, `e2e/analytics.spec.ts` |
| Liens du plan du site | `layout/Footer.astro` | `e2e/build.spec.ts` |
| Démo jouable chargée au clic, arrêtable, hauteur et niveaux réussis suivis par messages | `ProjectDemo.astro` | `lib/demo.ts`, `e2e/demo.spec.ts` |
| Captures agrandies au clic, dans un `<dialog>` modal | `ImageViewer.astro` | `lib/viewer.ts`, `e2e/viewer.spec.ts` |
| Trame de glyphes du fond, des couvertures, des logos et du survol des boutons | `ui/GlyphField.astro`, `ui/GlyphLogo.astro`, `ui/Button.astro` | `lib/glyph.ts` |

**Mesure d'audience.** GoatCounter, sans cookie ni script tiers : à chaque
page, BaseLayout demande lui-même l'image de 1 pixel de son API `/count`
(adresse, titre, provenance externe sans ses paramètres, largeur d'écran). Rien ne part hors de
`damien-aravena.fr` (dev, aperçu, tests), sous Do Not Track ou Global Privacy
Control, ni après un refus, posé par l'interrupteur des mentions légales
(`localStorage`, clé `skipgc`, celle de GoatCounter).
Le code du compte est dans `COUNT_ENDPOINT` (`src/lib/analytics.ts`).
Les mentions légales en donnent ce que demande l'article 13 du RGPD : base
légale, destinataire, hébergement dans l'UE, conservation de 25 mois au plus.

**Politique de sécurité du contenu.** En balise `<meta>`, GitHub Pages ne
permettant aucun en-tête HTTP (donc pas de `frame-ancestors`). BaseLayout n'en
pose que la base ; une fois le site construit, l'intégration
`contentSecurityPolicy` d'`astro.config.mjs` la remplace dans chaque page par
la politique complète (`src/lib/csp.ts`) : tout vient du site, les scripts en
ligne de toutes les pages sont autorisés par leur empreinte SHA-256, et les
images acceptent en plus le pixel de GoatCounter. (La CSP intégrée d'Astro ne
hache pas les scripts `is:inline`.) Les styles
gardent `'unsafe-inline'`, que des centaines d'attributs `style` réclament.
`astro dev` n'a que la base : Vite y injecte ses propres scripts.
`e2e/build.spec.ts` contrôle la directive des scripts dans le HTML produit.
Une empreinte manquante provoque aussi une erreur de console dans Chromium.

**Liste des projets.** Une seule page, sans filtre ni pagination : une
douzaine de fiches se parcourt d'un coup d'œil. L'ancienne `/projects/page/2`
redirige vers la liste (`astro.config.mjs`). Le type (`kind`, une valeur de
`KINDS`) dit ce qu'est le projet ; `tags` ne liste que des technologies.

**Démo jouable.** Le champ `demo` d'une fiche (`src`, dossier sous
`/demos/`, et `caption`, but du jeu et commandes) affiche sous l'en-tête une
image d'attente (`poster.webp`) et un lien « Jouer à la démo ». Rien de la démo
n'est chargé avant le clic : il crée une iframe en bac à sable
(`sandbox="allow-scripts"`, sans `allow-same-origin`), qui reçoit la langue,
le thème et `sound=1` dans l'URL (sans lui, le menu Pause affiche 0 % alors que
le son joue). Un bouton « Arrêter la démo », à droite de la légende, retire
l'iframe (et son son) et remet l'image ; le lien « Jouer » reprend le focus.
Sans JavaScript, ou au clic du milieu, le lien ouvre la
démo seule. La démo ne parle à la page que par `postMessage`, version `v: 1` ;
la page ne lit que les messages de sa propre iframe :

| Message | Champs | Effet |
| :--- | :--- | :--- |
| `ab:ready` | `level` | La démo remplace l'image et reçoit le focus (au plus tard 8 s après le clic) |
| `ab:size` | `height` | Hauteur conseillée, bornée entre 360 et 800 px |
| `ab:solved` | `level`, `time`, `errors` | Annoncé aux lecteurs d'écran (`role="status"`) |

Une iframe sans `allow-same-origin` a l'origine `null` : ses polices ne se
chargent qu'avec `Access-Control-Allow-Origin`. GitHub Pages l'envoie
(`*`) sur toutes ses réponses ; `server.headers` dans `astro.config.mjs` fait
de même pour `astro dev` et `astro preview`, sinon les tests de bout en bout
échouent sur les erreurs de la console. En dev, le greffon
`publicDirectoryIndex` (même fichier) sert aussi l'`index.html` d'un dossier
de `public/` et laisse passer vers ses fichiers les requêtes de l'iframe,
qu'Astro refuse sinon (`Sec-Fetch-Site: cross-site`). Les fichiers de `public/demos/` viennent
du dépôt du projet : pour Arrow Block, `npm run embed -- <chemin du portfolio>`
dans le dépôt du jeu les reconstruit et les recopie.

**Apparition au défilement.** Un script bloquant dans le `<head>` pose
`data-reveal-armed` avant le premier affichage ; le CSS ne masque les blocs
`.reveal` que sous ce drapeau. Si le module qui les révèle n'arrive pas dans
les 3 secondes, le drapeau est retiré et tout redevient visible. Sous
`prefers-reduced-motion`, rien n'est masqué ni animé.

**Entrée en cascade.** Les rangées de petits éléments glissent de 4 px l'une
après l'autre (`.cascade-item`, rang dans `--index`) : fil d'Ariane,
étiquettes et faits d'une fiche, menu mobile à chaque ouverture. Sous un
`.cascade-scroll` (compétences techniques, boutons du contact), la cascade
attend que la rangée entre dans la fenêtre, avec le script et le garde-fou de
`.reveal`. Les blocs qui ont déjà leur entrée (cartes, titres) n'en ont pas.

**Style.** Tailwind v4, sans fichier de configuration : le thème est dans le
bloc `@theme` de `global.css`. Le fond de page est fait de deux calques sur
`body` : la matière métallique (`::before`, photo `chrome-original-hq.webp`
fondue par le masque `chrome-fade.webp` étiré sur `--matiere-hauteur`, 96rem,
et effacée sous les liens de la barre de navigation) et un grain fin (`::after`). Le
titre de l'accueil entre mot par mot, du flou au net (`.blur-word`), en CSS
seul ; le reste du gabarit monte en fondu (`.page-enter`).

**Textes longs repliés.** Sur l'accueil, À propos et les deux sections de
compétences n'ouvrent qu'un chapeau (`lead` dans `ui.ts`) ; la suite passe dans
un repli (`ui/ReadMore.astro`, un `<details>` natif : sans script, animé en
CSS, et la recherche du navigateur le déplie). De même pour le détail des postes d'une
entrée du parcours et celui des apprentissages d'une fiche.

**Trame de glyphes.** `ui/GlyphField.astro` recompose la matière en glyphes
ASCII (rampe ` ·:+×xX#`, tramage de Bayer 4×4, IBM Plex Mono) sur un canvas.
Elle lit une copie réduite de la matière
(`chrome-glyph.webp`, 480 px, 51 Ko, préchargée) : la photo pleine taille de
`body::before` n'est dessinée, donc téléchargée, que sans script (`html` sans
`data-glyph`).
Le même moteur trame, figées, les couvertures de projet. Il trame aussi des logos (`ui/GlyphLogo.astro`) : ceux des tuiles de
compétences et les profils LinkedIn et GitHub du contact. La source est leur
propre SVG, rendu à un pixel par cellule de 4 px (16 × 16 en tuile, 10 × 10 au
contact). Sur téléphone, le logo vectoriel reste affiché : à 12 cellules de côté, un
logo au trait (React, Laravel) était illisible. Les logos tramés sont dans la palette au repos, et au survol de leur hôte
(`[data-glyph-hote]`) ils prennent les couleurs de marque `--skill-color*`
(`lib/skills.ts`). Le SVG reste dans la page, effacé.
Enfin, chaque `ui/Button.astro` cache un fragment de la matière (cellules de
5 px, niveaux `NIVEAUX_BOUTON` plus clairs, cadrage différent d'un bouton à
l'autre) qui apparaît au survol ou au focus et s'éclaircit sous le libellé.
Sur le bouton plein, il passe en `difference`
(blanc, thème sombre) ou en `multiply` (graphite, thème clair).
Seul le fond s'anime : une boucle à 12 images/s, qui ne repeint que les
cellules changées et s'arrête hors écran. Les teintes sont les variables `--glyph-*` de
`global.css`, en OKLCH comme le reste, une palette par thème. L'interrupteur « Animer le fond » du
panneau de réglages pose `<html data-glyph="off">` (clé `glyph`) : le fond se
fige. Il est coupé par défaut sous `prefers-reduced-motion`. Les titres
chromés (`.text-chrome`) sont un dégradé fixe.
Pour le coût : l'atlas de glyphes est partagé par toutes les surfaces de même
taille et de mêmes teintes (vidé au changement de thème) ; une surface loin de
la fenêtre n'est construite qu'au repos (`requestIdleCallback`), ou dès qu'elle
approche ; les surfaces se construisent une à une, le fond d'abord, et leur
première peinture passe par tranches de 25 ms au plus, la partie à l'écran
d'abord, canvas masqué jusqu'à ce qu'elle soit finie, pour ne pas bloquer la
page à son ouverture ; les effacements d'une ligne sont fusionnés en
un seul `clearRect` ;
et l'observateur de `<html>` ignore un attribut réécrit à la même valeur.
Pendant le fondu entre deux pages, la nouvelle n'apparaît qu'après un court
délai : le temps que sa trame se peigne, sans que le fond s'éteigne.

### Thèmes

- **Le sombre est le thème par défaut** : c'est la palette de Tailwind, sans
  attribut, à un gris près : `zinc-500` y est éclairci pour que le plus
  discret des textes tienne 4,5:1. Aucun texte n'est écrit en `zinc-600` ni
  plus sombre, nuances réservées aux puces, filets et bordures. Le clair s'active par le bouton du header, qui pose
  `<html data-theme="light">` et mémorise le choix (`localStorage`, clé `theme`).
- **Aucun flash** : un script en ligne du `<head>` applique le thème mémorisé
  avant le premier rendu, sur chaque page.
- **Un fondu au changement** : le bouton bascule le thème dans une View
  Transition de 0,6 s, qui couvre aussi ce que CSS ne sait pas animer, comme
  la matière qui s'inverse. La trame du fond se fige pendant le fondu. Sans
  View Transitions, le changement est immédiat.
- **Le clair retourne l'échelle `zinc`** au lieu d'ajouter des classes : sous
  `data-theme="light"`, `global.css` redonne à chaque nuance une valeur claire
  (`zinc-950`, le fond, devient un papier crème `#ECE5DA` ; `zinc-100`, les
  titres, un graphite chaud). Chaque composant garde ainsi la même hiérarchie
  dans les deux thèmes, sans une ligne de code en plus. Pas de blanc ni de noir
  purs, dans aucun des deux thèmes : `white` et `black` prennent la teinte des
  gris (froide en sombre, chaude en clair), et le contraste reste net sans
  fatiguer l'œil. Le papier (92,4 % de luminance) remplace un gris perle froid
  plus lumineux, qui éblouissait au changement de thème.
- **Ce qui change en plus** : la matière est inversée (plis gris sur fond
  clair), l'accent argent devient un bleu acier, les ombres des boutons
  deviennent brunes et leurs arêtes crème, et le fil d'Ariane, posé sur la
  matière, prend un contour net couleur papier pour rester lisible. La trame
  du fond, plus dense en clair, fonce ses teintes basses pour rester visible. Les logos des compétences
  gardent leurs couleurs vives ; seule une marque qui disparaîtrait sur la tuile
  claire en porte une autre (`colorLight` : le noir de GitHub, de Symfony et de
  Linux, le marine de Flutter, le jaune assombri de JavaScript, le cyan assombri
  de Tailwind CSS).
- **Un réglage propre au clair** s'écrit avec la variante `light:` (définie
  dans `global.css`), par exemple `light:hover:bg-zinc-900`.

## 5. Tests

Le [guide de test](TESTS.md) décrit les parcours prioritaires, les commandes
et les vérifications manuelles. Vitest rend les gabarits avec le conteneur
Astro, une collection factice et une base `/portfolio/` pour repérer les liens
écrits en dur. Playwright vérifie le site construit à la racine du domaine.
En CI, `PLAYWRIGHT_PREBUILT=1` lui fait réutiliser le dossier `dist/` du build.

## 6. Faire évoluer

| Je veux… | Je fais… |
| :--- | :--- |
| **Ajouter un projet** | Prendre modèle sur les fiches de Musigma en [français](../src/content/projects/musigma.md) et en [anglais](../src/content/projects/en/musigma.md). Garder le même nom de fichier dans les deux langues, car il détermine l'URL. Choisir un `order` libre et un `teaser` de 70 caractères maximum pour chaque langue : c'est lui que montrent les cartes, le `summary` ouvrant la fiche. |
| **Ajouter une compétence** | Une entrée dans `src/data/skills.ts` (technique : une seule liste ; transversale : `softSkills` et `softSkillsEn`, au même rang). Une technique web principale est une tuile (`mainSkills`, par rangées pleines de quatre) ; les autres vont dans une liste de `otherGroups`, dont l'intitulé est dans `ui.ts` (`skills.technical.groups`). Une transversale cite le projet qui la prouve (`project`). Une couleur de marque trop sombre fait échouer les tests : l'éclaircir, comme indiqué en tête du fichier. Une couleur quasi blanche, ou trop pâle pour la tuile claire comme le jaune de JavaScript, demande en plus `colorLight` pour le thème clair. |
| **Ajouter une expérience** | Une entrée dans `experiences` (ou `education`) et sa traduction au même rang dans `experiencesEn` (ou `educationEn`), dans `src/data/career.ts`. Les formats de période sont décrits en tête du fichier. Les tests comparent les années. |
| **Modifier un texte de l'interface** | `src/data/ui.ts`, dans les deux langues. |
| **Ajouter une section à l'accueil** | Un composant dans `sections/` basé sur `ui/Section.astro` avec un `id`, ses textes dans `ui.ts`, placé dans `components/pages/Home.astro`. Pour un lien dans la barre : l'ajouter dans `navLinks` et `navLinksEn` (`src/data/site.ts`), dans l'ordre des sections. |
| **Ajouter une page** | Son contenu dans `components/pages/`, enveloppé dans `BaseLayout`, liens via `localizedUrl()` ; puis un fichier qui le rend dans `src/pages/` et un dans `src/pages/en/`. Ajouter un test dans `tests/pages/`. |
| **Ajouter une langue** | L'ajouter à `languages` (`src/lib/i18n.ts`), lui donner un dictionnaire dans `ui.ts`, ses contenus (`…De`…), une collection dans `content.config.ts`, et ses fichiers dans `src/pages/<code>/`. Le sélecteur du header, prévu pour deux langues, devient alors une liste. |
| **Ajouter un comportement JS** | Placer la règle dans `src/lib/` et la tester avec Vitest. L'appeler depuis le `<script>` du composant. Pour une interaction critique, compléter le parcours correspondant dans `e2e/`. |
| **Changer une couleur** | `--color-accent` dans `@theme` (`global.css`) pour le sombre, et dans le bloc `:root[data-theme="light"]` pour le clair, qui redéfinit aussi l'échelle `zinc`. Les autres teintes du sombre sont les gris `zinc` de Tailwind, sauf `zinc-500`, redéfini dans `@theme` ; un gris de texte sous 4,5:1 fait échouer les tests. |
| **Refaire l'image d'aperçu** | Modifier `tools/og.html`, la rendre (commande ci-dessous) sous un **nouveau nom** (`og-v7.jpg`), puis pointer `ogImage` dessus dans `BaseLayout` et supprimer l'ancien fichier. LinkedIn garde en cache l'aperçu d'une URL : seul un nouveau nom le fait changer. |
| **Retoucher le fondu du fond** | Modifier `tools/chrome-fade/chrome-fade.svg`, puis `node tools/chrome-fade/render.mjs` (détails dans son README). |
| **Charger une ressource d'un autre site** | Ajouter son origine à la directive qui la concerne dans `sitePolicy()` (`src/lib/csp.ts`). Un script en ligne n'a besoin de rien : le build calcule son empreinte. |
| **Changer de domaine** | Mettre à jour `site` dans `astro.config.mjs`, `SITE_ORIGIN` dans `tests/helpers/render.ts` et l’origine de `e2e/build.spec.ts`, le domaine personnalisé dans les réglages Pages du dépôt, puis les DNS chez le registraire (Infomaniak). Pour revenir sur `aravenad.github.io/portfolio`, remettre aussi `base: '/portfolio'` et le préfixe `/portfolio/` dans `e2e/` et `playwright.config.ts`. |

### Illustrations et logos

Pour une capture légendée, placer le WebP dans `src/assets/projects/<nom>/`.
Dans la fiche, écrire l'image seule sur sa ligne, avec une description et
un titre. La fiche anglaise se trouve un niveau plus bas, donc son chemin
commence par `../../../assets/`. Pour ouvrir la fiche avec elle, la
déclarer plutôt dans l'en-tête, avec `screenshot` (`src`, `alt`, `caption`).

```md
![Les 46 sites de Dauphinéo, triés par note.](../../assets/projects/dauphineo/explorer-fr.webp "Les 46 sites, triés par note moyenne.")
```

Pour un logo de compétence absent de Simple Icons, déposer le SVG dans
`src/icons/` et référencer son nom sans extension ni préfixe. Pour une
organisation du parcours, placer le fichier dans `public/logos/` et renseigner
`logo` dans `src/data/career.ts`.

### Images d'aperçu

Rendu de l'image d'aperçu, depuis la racine du projet. Sous Windows, remplacer
`chrome` par le chemin complet de `chrome.exe` et l'URL par
`file:///C:/…/tools/og.html` :

```sh
chrome --headless=new --hide-scrollbars --force-device-scale-factor=2 \
  --window-size=1200,630 --screenshot=og-2x.png "file://$PWD/tools/og.html"
node -e "require('sharp')('og-2x.png').resize(1200, 630, { kernel: 'lanczos3' }).jpeg({ quality: 86, mozjpeg: true }).toFile('public/og-v7.jpg')"
```

La capture à 2× puis réduite donne des lettres plus nettes qu'un rendu direct
en 1200 × 630, pour 45 Ko au lieu de 400 Ko en PNG pleine taille. Certaines
messageries ignorent un aperçu de plus de 300 Ko, et le budget de performance
(`npm run budget`) plafonne l'image.

La police est Noto Sans, celle du site : elle doit être installée sur la
machine qui fait la capture (fonts.google.com), sinon Chrome en substitue une
autre. Vérifier le rendu avant de le publier.

## 7. Workflow de publication

`.github/workflows/deploy.yml`, déclenché par un push sur `main`, une pull
request vers `main`, ou à la main (onglet Actions, « Run workflow »).

1. **build** utilise Node 24 et exécute `npm ci` une fois. Le téléchargement
   de Chromium et la mesure de couverture tournent en parallèle de
   `npm audit --omit=dev --audit-level=high`, du build et du contrôle du
   budget. Le job attend le succès de chaque commande. Playwright teste
   ensuite `dist/` en réutilisant les processus Chromium pour les deux
   formats. Chaque test garde un contexte isolé, y compris sur téléphone.
   Une relance est autorisée par test en échec. La trace de la relance est
   conservée sept jours.
2. **deploy** publie l'artefact Pages de `build`. Sur une pull request,
   le workflow s'arrête après les vérifications, sans envoyer le site.

- **Un échec n'abîme rien** : tant que `deploy` ne s'est pas exécuté, le site en
  ligne reste la version précédente.
- **Permissions minimales** : aucune par défaut ; seul `deploy` peut écrire sur
  Pages.
- **Actions épinglées par empreinte de commit**, pas par tag (un tag peut être
  déplacé). Dependabot (`.github/dependabot.yml`) propose chaque semaine les
  montées de version des actions et des dépendances npm.
- **Concurrence** : chaque nouvelle révision annule la vérification précédente
  de la même pull request. Les déploiements se suivent sans s'interrompre.
- **Ubuntu** : les deux jobs utilisent `ubuntu-26.04`. La CI utilise les
  bibliothèques système déjà présentes. Au changement d'image, vérifier
  que Chromium démarre toujours avec `playwright install --only-shell chromium`.
- **Côté GitHub** : Pages a pour source « GitHub Actions », et l'environnement
  `github-pages` n'accepte que la branche `main`. Déployer depuis une autre
  branche demande de l'y autoriser (Settings → Environments).
- **Domaine** : `damien-aravena.fr`, acheté chez Infomaniak, qui en garde les
  DNS. Il est déclaré dans Settings → Pages (pas de fichier `CNAME` : avec un
  déploiement par Actions, GitHub l'ignore) et vérifié au niveau du compte, ce
  qui empêche un autre dépôt de le revendiquer. L'ancienne adresse
  `aravenad.github.io/portfolio/` redirige vers lui.

## 8. `tools/`

| Fichier | Sert à |
| :--- | :--- |
| `og.html` | Source de l'image d'aperçu `public/og-v6.jpg` (§6) |
| `chrome-fade/` | Source et script de rendu du masque de fondu du fond |
| `budget/` | Le budget de performance, `npm run budget` après un build, et en CI |
| `cv-pdf/` | Allège un export du CV public avant de le copier dans `public/` |

**Budget de performance.** `budget/budget.mjs` mesure `dist/` : JavaScript
total (brut et gzip), CSS gzip, page HTML la plus lourde, plus grosse image
servie aux pages, image d'aperçu du site (`og-v6.jpg`), poids total des démos (`demos/`), plus lourd des CV
en PDF et plus lourd des dossiers de projet (`dossiers/`). Chaque poste a un plafond,
15 à 20 % au-dessus de sa taille au moment où il est fixé ; un dépassement fait
échouer le job `build`, donc le déploiement. Relever un plafond se fait dans
un commit qui dit pourquoi.

Le dossier `tools/` ne contient dans le dépôt que ces sources. L'ancien fond
(`background-archive/`, commit `7b8785d`) et l'étude du fond (`metal-study/`)
ne vivent qu'en local.

Le CV n'est pas fabriqué ici. Ses sources, ses variantes et les candidatures
vivent dans `candidatures/`, exclu du dépôt parce qu'il porte le téléphone et
l'adresse mail. Le site n'en reçoit que les exports publics, copiés à la main
dans `public/cv-damien-aravena-bravo-public.pdf` et
`public/cv-damien-aravena-bravo-public-en.pdf` : un nouveau CV public, c'est ce
fichier à remplacer, sous le même nom. Les tests vérifient que les deux existent.

Les sources du CV actuel sont dans `candidatures/cv-public/` : `pdf.cjs` génère
les deux PDF, puis `alleger.py` compresse leur structure (85 Ko à 69 Ko) sans
toucher au texte ni aux polices. Ce CV n'a pas d'image.

Chrome intègre une image en PNG, sans perte : l'ancien bandeau chromé pesait
720 Ko à lui seul. Un export avec image passe donc par `cv-pdf/` avant d'entrer
dans `public/` :

```sh
node tools/cv-pdf/compress.mjs export.pdf public/cv-damien-aravena-bravo-public.pdf
```

Le script réencode les images en JPEG et laisse le reste octet pour octet
(texte, polices, liens). Ghostscript ferait la même économie mais réécrit les
polices, et cassait les ligatures de l'export anglais au copier. Le budget
plafonne le plus lourd des deux PDF : un export oublié le fait échouer.

Les dossiers de PASSE (`public/dossiers/`) sont des versions publiques : les noms
des coéquipiers et des enseignants, les profils Belbin des coéquipiers et le lien
Figma ont été retirés du texte, pas seulement couverts, et les images recompressées. Ne jamais y copier l'original,
ni ajouter au dépôt la liste des noms à masquer.
