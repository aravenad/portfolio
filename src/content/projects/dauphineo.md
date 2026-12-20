---
title: "Dauphinéo"
summary: "Site de réservation de visites guidées dans les sites patrimoniaux du Dauphiné, mené comme chef de projet d'une équipe de sept, repris et publié en 2026."
teaser: "Site de réservation de visites guidées du patrimoine dauphinois."
tags: ["React", "TypeScript", "MUI", "Laravel", "PostgreSQL", "Pest", "GitHub Actions"]
kind: "web-app"
status: "termine"
team: "En équipe de 7"
year: 2024
order: 3
cover: map
featured: true
links:
  site: "https://aravenad.github.io/dauphineo/"
  repo: "https://github.com/aravenad/dauphineo"
role:
  - "Chef de projet de l’équipe de sept : répartition des rôles avec une matrice RACI, organisation des soutenances et relecture de chaque dossier avant son rendu."
  - "Modèles et contrôleurs de l’API Laravel pour les sites, les photos, les avis et les guides, documentés pour le reste de l’équipe."
  - "Premier service de recommandation, qui interrogeait l’API d’OpenAI à partir des réponses au questionnaire, et calcul de la note moyenne des avis."
  - "Paiement en ligne avec PayPal et Stripe, resté sur une branche non fusionnée, et scripts SQL pour la conformité au RGPD."
  - "En 2026, reprise seul de tout le projet : pages reliées à l’API, sécurité, recommandation, contenu, version anglaise et démonstration en ligne."
sae: ["3.Real.01"]
ac: ["AC21.01", "AC21.03", "AC23.01", "AC24.03", "AC25.02", "AC25.03", "AC25.04", "AC26.03", "AC26.04"]
learned:
  - "Séparer un site React d’une API Laravel qui fait foi pour le prix, les places restantes et la validation des données."
  - "Sécuriser une API : jetons Sanctum à durée limitée, limitation des essais, mots de passe hachés en Argon2id, politique de sécurité du contenu."
  - "Garder des données cohérentes avec un déclencheur PostgreSQL, même quand deux réservations arrivent en même temps."
  - "Appeler un modèle de langage depuis un serveur sans exposer la clé, avec un moteur local qui prend le relais."
  - "Tester une API avec Pest, puis automatiser les tests, l’analyse et le déploiement avec GitHub Actions."
  - "Coordonner sept personnes sur deux dossiers de conception, plusieurs soutenances et une démonstration."
---

## Contexte

SAÉ 3.01 de deuxième année de BUT, d'octobre 2024 à janvier 2025, en équipe de
sept. Le client demandait une application web pour valoriser le patrimoine
culturel : nous l'avons consacrée aux Sites Patrimoniaux Remarquables, ces
villes et villages au centre ancien protégé, comme Grenoble ou
Saint-Antoine-l'Abbaye. Le projet comptait trois phases, cadrage, conception
puis code, chacune conclue par une soutenance.

## Objectifs

- Une fiche claire et vérifiée par site : description, photos, thèmes, carte
  et accessibilité.
- Des sites recommandés à partir d'un questionnaire sur les envies du
  visiteur.
- La réservation d'une visite avec un guide local.
- Des avis et des notes sur les sites visités.

## Réalisation

### Phase 1 : cadrage

Aucun des services comparés, de TripAdvisor à Booking, ne réunissait fiches
détaillées, recommandations, réservation de guides et avis. Le dossier notait
chaque risque avant et après atténuation, répartissait les rôles avec une
matrice RACI et décrivait trois personas, dont une personne à mobilité
réduite.

### Phase 2 : conception

Neuf cas d'utilisation, des maquettes sur Figma, l'architecture du code et le
schéma de la base. Après comparaison, nous avons retenu React, TypeScript et
MUI pour le site, Laravel pour l'API et PostgreSQL pour la base.

### Phase 3 : développement

Trois semaines de code en janvier 2025, le site d'un côté, l'API de l'autre.
J'ai écrit plusieurs ressources de l'API et une première recommandation
confiée à un modèle d'OpenAI. Le projet s'est conclu le 24 janvier 2025 par
une soutenance et une démonstration, sur un serveur de l'IUT.

## Reprise en 2026

En octobre 2026, j'ai repris le projet seul : des pages n'étaient pas reliées
à l'API, le paiement n'avait jamais été fusionné, et le site ne tournait que
sur les serveurs de l'IUT, fermés depuis.

- **L'architecture** : toutes les pages passent par l'API, qui fait foi pour
  le prix, les places restantes et l'unicité d'un avis. La base se construit
  par migrations et se remplit à partir de fichiers CSV ; le projet passe à
  Laravel 12, React 19 et MUI 9.
- **La sécurité** : jetons qui expirent, mots de passe hachés en Argon2id,
  limitation des essais, inscription confirmée par e-mail. Un déclencheur
  PostgreSQL empêche deux réservations simultanées de dépasser la capacité
  d'une visite, et 59 tests Pest couvrent l'API.
- **La recommandation** : un moteur local choisit et classe les sites ; Claude
  Haiku n'en rédige que les raisons, et le site s'en passe sans clé.
- **Le contenu** : 46 sites dans tout le Dauphiné au lieu de 19 en Isère, 60
  photos sous licence libre créditées et une version anglaise complète.
- **La démonstration** : une version sans serveur sur GitHub Pages, qui garde
  le compte, les réservations et les avis dans le navigateur, testée et
  déployée par GitHub Actions.

## En images

![Page d'accueil de Dauphinéo : une photo aérienne d'Hières-sur-Amby, la
question « Que souhaitez-vous visiter ? », une barre de recherche et le bouton
du questionnaire.](../../assets/projects/dauphineo/accueil-fr.webp "L'accueil
de la démonstration, avec un bandeau qui rappelle que les données restent dans
le navigateur.")

![Page « Explorez le patrimoine » : 46 sites sur 46, triés par note, avec
Saint-Véran, Saint-Antoine-l'Abbaye, Vienne et Mirmande en
tête.](../../assets/projects/dauphineo/explorer-fr.webp "L'exploration des 46
sites, triés ici par note moyenne.")

![Fenêtre « Nos recommandations » : Espeluche, Tallard et Revel-Tourdan, avec
les thèmes de chacun cochés quand ils répondent au
questionnaire.](../../assets/projects/dauphineo/recommandations-fr.webp "Les
recommandations après le questionnaire, classées par le moteur local, chacune
avec ses raisons.")

![Formulaire « Réserver une visite guidée » à Grenoble : choix de la date, du
créneau de 13 h à 17 h et du nombre de personnes, avec le
total.](../../assets/projects/dauphineo/reservation-fr.webp "La réservation
d'une visite : l'API vérifie le prix et les places restantes avant de
l'accepter.")

## Résultats

Dauphinéo couvre les cas d'utilisation principaux de la conception ; seuls le
paiement et l'espace des guides restent à faire. Comme chef de projet, j'ai
retenu qu'un découpage par couche, le site d'un côté et l'API de l'autre,
repoussait l'assemblage aux derniers jours. La reprise m'a appris à sécuriser
une application web de bout en bout et à la rendre consultable par tous, sans
serveur.
