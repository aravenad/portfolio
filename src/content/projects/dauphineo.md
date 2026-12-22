---
title: "Dauphinéo"
summary: "Dauphinéo sert à réserver des visites guidées dans les sites patrimoniaux du Dauphiné. J'ai dirigé l'équipe de sept en 2024. J'ai repris le projet seul et publié une démonstration en 2026."
teaser: "Site pour réserver des visites guidées du patrimoine dauphinois."
tags: ["React", "TypeScript", "MUI", "Laravel", "PostgreSQL", "Pest", "GitHub Actions"]
kind: "web-app"
status: "termine"
team: "En équipe de 7"
year: 2024
reworked: 2026
order: 3
cover: map
screenshot:
  src: "../../assets/projects/dauphineo/accueil-fr.webp"
  alt: "Page d'accueil de Dauphinéo : une photo aérienne d'Hières-sur-Amby, la question « Que souhaitez-vous visiter ? », une barre de recherche et le bouton du questionnaire."
  caption: "L'accueil de la démonstration. Un bandeau rappelle que les données restent dans le navigateur."
featured: true
links:
  site: "https://aravenad.github.io/dauphineo/"
  repo: "https://github.com/aravenad/dauphineo"
role:
  - "J'étais chef de projet de l'équipe de sept. J'ai réparti les rôles avec une matrice RACI, organisé les soutenances et relu chaque dossier avant son rendu."
  - "J'ai écrit les modèles et les contrôleurs de l'API Laravel pour les sites, les photos, les avis et les guides. Je les ai documentés pour l'équipe."
  - "J'ai écrit le premier service de recommandation. Il interrogeait l'API d'OpenAI à partir des réponses au questionnaire. J'ai aussi calculé la note moyenne des avis."
  - "J'ai développé le paiement avec PayPal et Stripe, resté sur une branche non fusionnée. J'ai écrit des scripts SQL pour la conformité au RGPD."
  - "En 2026, j'ai repris tout le projet seul : liaison des pages à l'API, sécurité, recommandation, contenu, version anglaise et démonstration en ligne."
sae: ["3.Real.01"]
ac: ["AC21.01", "AC21.03", "AC23.01", "AC24.03", "AC25.02", "AC25.03", "AC25.04", "AC26.03", "AC26.04"]
learned:
  - "Séparer un site React d'une API Laravel. L'API fixe le prix et les places restantes, et valide les données."
  - "Sécuriser une API : jetons Sanctum à durée limitée, limitation des essais, mots de passe hachés en Argon2id, politique de sécurité du contenu."
  - "Garder des données cohérentes avec un déclencheur PostgreSQL, même quand deux réservations arrivent en même temps."
  - "Appeler un modèle de langage depuis un serveur sans exposer la clé, avec un moteur local qui prend le relais."
  - "Tester une API avec Pest, puis automatiser les tests, l'analyse et le déploiement avec GitHub Actions."
  - "Coordonner sept personnes sur deux dossiers de conception, plusieurs soutenances et une démonstration."
---

## Contexte

Dauphinéo est un projet de deuxième année de BUT (SAÉ 3.Real.01), d'octobre 2024 à
janvier 2025. Nous étions sept. Le client demandait une application web pour
valoriser le patrimoine culturel. Nous avons choisi les Sites Patrimoniaux
Remarquables. Ce sont des villes et des villages au centre ancien protégé,
comme Grenoble ou Saint-Antoine-l'Abbaye. Le projet comptait trois phases :
cadrage, conception et développement. Chacune se terminait par une soutenance.

## Objectifs

- Présenter chaque site dans une fiche claire et vérifiée : description,
  photos, thèmes, carte et accessibilité.
- Recommander des sites à partir d'un questionnaire sur les envies du
  visiteur.
- Réserver une visite avec un guide local.
- Donner un avis et une note aux sites visités.

## Réalisation

### Phase 1 : cadrage

Nous avons comparé plusieurs services, de TripAdvisor à Booking. Aucun ne
réunissait fiches détaillées, recommandations, réservation de guides et avis.
Notre dossier notait chaque risque avant et après atténuation. Il répartissait
les rôles avec une matrice RACI. Il décrivait trois personas, dont une
personne à mobilité réduite.

### Phase 2 : conception

Nous avons décrit neuf cas d'utilisation et dessiné les maquettes sur Figma.
Nous avons conçu l'architecture du code et le schéma de la base. Après
comparaison, nous avons choisi React, TypeScript et MUI pour le site, Laravel
pour l'API et PostgreSQL pour la base.

### Phase 3 : développement

Nous avons codé pendant trois semaines en janvier 2025, le site d'un côté,
l'API de l'autre. J'ai écrit plusieurs ressources de l'API et une première
recommandation avec un modèle d'OpenAI. Le projet s'est terminé le 24 janvier
2025 par une soutenance et une démonstration, sur un serveur de l'IUT.

## Reprise en 2026

En octobre 2026, j'ai repris le projet seul. Des pages n'étaient pas reliées à
l'API. Le paiement n'avait jamais été fusionné. Le site ne tournait que sur
les serveurs de l'IUT, fermés depuis.

- **L'architecture** : toutes les pages passent par l'API. Elle fixe le prix
  et les places restantes, et n'accepte qu'un avis par personne. La base se
  construit par migrations et se remplit à partir de fichiers CSV. Le projet
  utilise maintenant Laravel 12, React 19 et MUI 9.
- **La sécurité** : les jetons expirent, les mots de passe sont hachés en
  Argon2id et les essais sont limités. Un e-mail confirme l'inscription. Un
  déclencheur PostgreSQL empêche deux réservations simultanées de dépasser la
  capacité d'une visite. 59 tests Pest couvrent l'API.
- **La recommandation** : un moteur local choisit et classe les sites. Claude
  Haiku rédige seulement les raisons. Sans clé, le site fonctionne sans lui.
- **Le contenu** : le site présente 46 sites dans tout le Dauphiné, contre 19
  en Isère auparavant. Il a 60 photos sous licence libre créditées et une
  version anglaise complète.
- **La démonstration** : une version sans serveur est en ligne sur GitHub
  Pages. Elle garde le compte, les réservations et les avis dans le
  navigateur. GitHub Actions la teste et la déploie.

## En images

![Page « Explorez le patrimoine » : 46 sites sur 46, triés par note, avec Saint-Véran, Saint-Antoine-l'Abbaye, Vienne et Mirmande en tête.](../../assets/projects/dauphineo/explorer-fr.webp "Les 46 sites, triés ici par note moyenne.")

![Fenêtre « Nos recommandations » : Espeluche, Tallard et Revel-Tourdan, avec les thèmes de chacun cochés quand ils répondent au questionnaire.](../../assets/projects/dauphineo/recommandations-fr.webp "Les recommandations après le questionnaire. Le moteur local les classe et chacune donne ses raisons.")

![Formulaire « Réserver une visite guidée » à Grenoble : choix de la date, du créneau de 13 h à 17 h et du nombre de personnes, avec le total.](../../assets/projects/dauphineo/reservation-fr.webp "La réservation d'une visite. L'API vérifie le prix et les places restantes avant de l'accepter.")

## Résultats

Dauphinéo couvre les cas d'utilisation principaux de la conception. Le
paiement et l'espace des guides n'ont pas été terminés. Nous avions réparti le
travail par couche, le site d'un côté et l'API de l'autre. L'assemblage a donc
attendu les derniers jours.
