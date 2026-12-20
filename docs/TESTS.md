# Tester le portfolio

Une personne qui découvre le portfolio doit pouvoir comprendre le profil de Damien,
trouver un projet pertinent, ouvrir le bon CV et prendre contact. Ces parcours
doivent fonctionner en français et en anglais, sur ordinateur et sur téléphone.
**Une régression qui bloque l'un de ces parcours doit être corrigée avant publication.**

## Parcours prioritaires

Pour une vérification rapide, partir de l'accueil, ouvrir les projets, consulter
une fiche, changer de langue puis rejoindre le contact. Refaire le trajet à
360 px de large et vérifier les commandes au clavier sur ordinateur.

| Action | Résultat attendu |
| --- | --- |
| Ouvrir l'accueil et suivre « Parcours » | Le nom, les compétences, les expériences et les projets sont lisibles. Le titre visé reste visible sous la barre de navigation. |
| Sur téléphone, ouvrir le menu puis « Lire la suite » dans « À propos » | Le menu se ferme après le choix d'une section. Le texte se déplie et se replie sans défilement horizontal. |
| Depuis la page 2 des projets, choisir le statut « Terminé » et la technologie Java, puis recharger | Les résultats incluent Musigma, même s'il se trouve sur une autre page. L'adresse conserve les deux filtres. Les effacer rétablit la page 2. |
| Ouvrir une fiche et suivre un lien du sommaire | Le titre correspond à la carte. La bonne section apparaît. Sur téléphone, le sommaire se referme. |
| Passer du français à l'anglais sur une fiche puis revenir | La même fiche s'ouvre dans l'autre langue. Sur l'accueil, changer de langue en cours de lecture conserve la section visible. |
| Rejoindre « Contact » depuis les projets | La page atteint le contact. L'adresse copiée correspond au lien e-mail. Si le navigateur refuse la copie, l'adresse reste lisible et sélectionnable. |
| Télécharger le CV depuis chaque langue | Chaque lien ouvre le PDF public dans la bonne langue. Vérifier également que GitHub et LinkedIn mènent aux bons profils. |

## Vérifications selon la modification

| Si la modification touche… | À vérifier |
| --- | --- |
| Une fiche ou sa traduction | Les deux versions décrivent le même projet. Les technologies, le statut, l'ordre et les compétences concordent. Vérifier les liens externes, les légendes et la carte de partage. |
| Les filtres ou la pagination | Combiner aussi le type et la compétence, essayer une recherche sans résultat, puis effacer les filtres. Sans JavaScript, les filtres disparaissent et les liens de pagination fonctionnent. |
| La navigation ou le style | Avec Tab, atteindre le lien d'évitement puis les commandes dans un ordre logique. Le focus reste visible. Échap ferme les panneaux et rend le focus au bouton. Vérifier le contraste des deux thèmes et la lisibilité avec les animations réduites. |
| Les réglages | Dans un profil vierge, le thème est sombre. Choisir le thème clair, changer de page et de langue, puis recharger. Le choix reste actif. |
| Les captures ou la démo | Sur Dauphinéo, agrandir une capture, zoomer et fermer avec Échap. Le focus revient à la miniature. Sur Arrow Block, le jeu attend le clic, reçoit le clavier et s'arrête à la demande. |
| Les URL ou le référencement | Ouvrir `/projects/sae-3-01-2026/` et vérifier la redirection vers PASSE. Une adresse inconnue sous `/en/` affiche une page 404 en anglais avec un retour vers l'accueil anglais. Contrôler les ancres, le titre, la description et l'image d'aperçu. |
| La mesure d'audience | Dans les mentions légales, désactiver le comptage puis recharger. Le refus persiste. Aucune requête vers GoatCounter ne doit partir en prévisualisation, après un refus ou si le navigateur signale Do Not Track ou Global Privacy Control. |

## Lancer les vérifications

Après `npm ci`, lancer `npm test` et `npm run build` avant chaque commit.
Pour reproduire les contrôles de publication en local, installer Chromium avec
`npx playwright install --only-shell chromium` à la première utilisation et après
une mise à jour de Playwright. Exécuter ensuite ces commandes à la racine du dépôt.

```sh
npm audit --omit=dev --audit-level=high
npm run coverage
npm run test:e2e
npm run budget
```

- **Vitest** vérifie les règles, les données bilingues, les contrastes et le rendu
  des pages. `npm run coverage` exécute ces tests et impose au moins 80 % pour
  chacune des quatre mesures (instructions, branches, fonctions et lignes).
- **Astro** valide les fiches pendant la construction. En local, `npm run test:e2e`
  construit et sert le site. Le [contrôle du HTML](../e2e/build.spec.ts) vérifie
  les liens internes, les ancres, les métadonnées et la politique des scripts.
  Playwright vérifie les interactions dans Chromium. Une erreur de console
  inattendue fait échouer le test.
- **Le budget** contrôle les tailles du dernier build dans `dist/`. La
  [CI](../.github/workflows/deploy.yml) vérifie aussi les dépendances de production
  et bloque la publication en cas de vulnérabilité haute ou critique.

**À vérifier à la main.** Après le build, lancer `npm run preview` et ouvrir
l'adresse indiquée. Relire les traductions modifiées et suivre les liens externes
concernés. Le [test du CV](../e2e/contact.spec.ts) vérifie le lien et le type
du fichier. Ouvrir les deux PDF pour vérifier leur langue et s'assurer qu'ils
ne contiennent ni numéro de téléphone ni adresse postale personnelle. Pour une
modification de mise en page, essayer aussi un vrai téléphone. L'émulation
de Chromium ne couvre pas les particularités de Safari sur iPhone.

## Maintenir une suite rapide

- Tester les règles et les cas limites dans [Vitest](../tests/). Par exemple,
  vérifier qu'un filtre « Java » exclut « JavaScript ».
- Pour une règle commune à toutes les pages, parcourir le HTML construit une fois.
  Réserver [Playwright](../e2e/) aux interactions qui exigent un navigateur.
  Compléter un parcours existant quand il passe déjà par la fonction modifiée.
- En cas de régression, reproduire le défaut avec le test le plus ciblé possible,
  vérifier qu'il échoue, puis appliquer le correctif. Pour isoler les filtres,
  lancer `npm test -- tests/lib/project-filters.test.ts` ou
  `npm run test:e2e -- e2e/pages.spec.ts`.
- Si une relance automatique a lieu en CI, télécharger l'artefact
  `playwright-traces`, le décompresser et ouvrir la trace avec
  `npx playwright show-trace chemin/vers/trace.zip`. Une relance réussie
  peut révéler un test instable.
