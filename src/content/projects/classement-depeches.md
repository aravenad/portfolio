---
title: "Classement de dépêches de presse"
summary: "Ce programme classe des dépêches de presse par catégorie avec des listes de mots pondérés. Je l'ai écrit en binôme en 2024. En 2026, je l'ai repris seul pour corriger son évaluation et le comparer à d'autres méthodes."
teaser: "Programme qui classe des dépêches de presse avec des mots pondérés."
tags: ["Java", "Maven", "JUnit", "GitHub Actions"]
kind: "algorithms"
status: "termine"
team: "En binôme"
year: 2024
reworked: 2026
order: 6
cover: algo
featured: false
links:
  repo: "https://github.com/aravenad/comparaison-algorithmique"
role:
  - "J'ai écrit à la main les lexiques de l'économie et de l'environnement-sciences. J'ai écrit la classe qui associe un mot à son poids."
  - "J'ai écrit les fonctions de recherche dans les lexiques : poids d'un mot, catégorie au meilleur score."
  - "J'ai développé la génération automatique des lexiques avec mon binôme."
  - "J'ai ajouté la recherche dichotomique avec mon binôme. J'ai ensuite rangé les mots vides dans un HashSet et calculé les scores avec une HashMap."
  - "En 2026, j'ai repris le projet seul : corrections, tests, réglage des lexiques par validation croisée et comparaison avec d'autres méthodes."
sae: ["1.02"]
ac: ["AC12.01", "AC12.02", "AC12.03"]
learned:
  - "Mesurer le temps d'exécution d'un programme et réduire la complexité de ses algorithmes : recherche dichotomique, tables de hachage, tri adapté."
  - "Répartir un traitement entre plusieurs threads, et attendre qu'ils aient fini avant d'utiliser leur résultat."
  - "Évaluer un classifieur sur des données qu'il n'a jamais vues, et régler ses paramètres par validation croisée."
  - "Programmer sans bibliothèque des méthodes classiques d'apprentissage automatique : bayésien naïf, TF-IDF, plus proches voisins, régression logistique."
  - "Lire une matrice de confusion pour comprendre où un classifieur se trompe."
  - "Outiller un projet Java : Maven, tests JUnit 5, intégration continue avec GitHub Actions."
---

## Contexte

Ce projet de première année de BUT est la SAÉ 1.02, « Comparaison d'approches
algorithmiques ». Nous l'avons mené en binôme du 15 au 19 janvier 2024. Un
site de presse fictif voulait trier ses articles par catégorie à partir des
dépêches associées. L'IUT fournissait le squelette du programme en Java et
deux corpus de 500 dépêches de 2008. Le premier servait à l'apprentissage, le
second au test.

## Objectifs

- Classer chaque dépêche dans l'une des cinq catégories :
  environnement-sciences, culture, économie, politique et sports.
- Écrire à la main un lexique de mots pondérés par catégorie, puis les générer
  automatiquement.
- Analyser la complexité des algorithmes et réduire le temps d'exécution.

## Réalisation

### Phase 1 : lexiques manuels

Chaque lexique liste les mots caractéristiques d'une catégorie, avec un poids
de 1 à 3. Par exemple, « match » et « joueur » vont avec les sports. Le
programme range la dépêche dans la catégorie dont les mots pèsent le plus.

### Phase 2 : génération automatique

Le programme construit ensuite les lexiques seul. Un mot gagne un point à
chaque apparition dans une dépêche de la catégorie. Il en perd un à chaque
apparition ailleurs. Ce score devient un poids de 1 à 3. Le programme écarte
les mots vides (le, de, avec…).

### Phase 3 : efficacité

Nous avons réduit le temps d'exécution de quatre façons :

- une recherche dichotomique dans des listes triées ;
- les mots vides rangés dans un HashSet ;
- les scores calculés avec une HashMap ;
- un thread par lexique à générer.

## Reprise en 2026

En octobre 2026, j'ai repris le projet seul. La version rendue affichait 98 %
de réussite. Elle s'évaluait sur les dépêches qui avaient servi à construire
ses lexiques. Sur des dépêches jamais vues, elle tombait à 74 %.

- **La fiabilité** : l'apprentissage et le test utilisent des dépêches
  distinctes. Le programme attend ses threads avant de classer et signale ses
  erreurs. Le projet utilise Maven. GitHub Actions lance une trentaine de
  tests JUnit 5.
- **L'efficacité** : la génération des cinq lexiques passe de 210 à 15 ms. Le
  calcul des 2 500 scores passe de 560 à 5 ms. Les résultats sont identiques.
- **Le réglage** : j'ai choisi la longueur minimale des mots et les seuils des
  poids par validation croisée, sur les seules dépêches d'apprentissage. Les
  lexiques générés passent de 74 à 76 %.
- **La comparaison** : j'ai programmé d'autres méthodes d'apprentissage sans
  bibliothèque et je les ai évaluées avec le même protocole. La meilleure, un
  bayésien naïf sur des morceaux de mots, atteint 78 %.

## Résultats

Sur les 500 dépêches de test, les lexiques écrits à la main en classent 58 %
correctement. Les lexiques générés atteignent 76 % et le bayésien naïf 78 %.
Toutes les méthodes plafonnent autour de 75 à 79 %, car les dépêches sont
courtes et les catégories se recouvrent. Nos 98 % de 2024 venaient d'une
erreur de protocole. Depuis, je vérifie un bon résultat avant d'y croire.
