---
title: "PASSE"
summary: "Point d'Accès aux Services de Soutien Étudiant : application web qui guide les nouveaux étudiants grenoblois vers les aides de santé et d'alimentation, menée comme chef de projet d'une équipe de sept."
teaser: "Orienter les étudiants vers les aides de santé et d'alimentation."
tags: ["Symfony", "Twig", "PostgreSQL", "Leaflet", "OpenStreetMap", "EasyAdmin", "Figma", "Jira", "Git"]
kind: "web-app"
status: "en-cours"
team: "En équipe de 7"
year: 2026
order: 2
cover: web
featured: true
role:
  - "Chef de projet : planning en étapes de deux semaines d’un cycle en V, suivi sur Jira en Kanban, points d’avancement et lien avec les coachs."
  - "Cadrage du projet : périmètre classé avec la méthode MoSCoW, registre des contraintes et des risques cotés selon leur criticité, version réduite de chaque cas d’utilisation."
  - "Pilotage de la charge : capacité de l’équipe estimée en points, charge de chaque étape comparée à cette capacité."
  - "Appui technique : seul de l’équipe à avoir déjà utilisé Symfony et Twig, j’accompagne les six autres dans leur prise en main."
sae: ["3.Real.01"]
ac: ["AC21.01", "AC21.02", "AC25.02", "AC25.03", "AC25.04", "AC26.02", "AC26.03", "AC26.04"]
learned:
  - "Cadrer un produit à partir d’un pitch : problème, utilisateurs visés, priorités et risques."
  - "Coter des risques selon leur impact et leur probabilité, et prévoir une version de repli pour chaque cas d’utilisation."
  - "Piloter un cycle en V, où chaque étape de conception prépare les tests qui la vérifieront."
  - "Organiser une équipe en Kanban : points courts, relecture par un pair et définition du terminé."
---

## Contexte

SAÉ 3.01 de deuxième année de BUT, d'octobre 2026 à janvier 2027 : à partir
d'un besoin de quelques lignes, chaque équipe de six ou sept étudiants conçoit
et déploie une application client-serveur sécurisée, commandée par
l'Université Grenoble Alpes.

Notre sujet vise les nouveaux étudiants en situation de précarité. Les aides
existent, mais elles sont dispersées entre le service de santé étudiante, le
Crous et les associations : un étudiant qui arrive à Grenoble avec un petit
budget ne les connaît pas, et renonce vite devant une démarche lourde. PASSE
les réunit dans une application web pensée pour le téléphone, qui renvoie vers
les services officiels sans s'y substituer.

## Objectifs

- Réunir les services de santé et d'aide alimentaire de l'agglomération
  grenobloise.
- Tout consulter sans compte : fiches, carte des lieux, calendrier des
  événements. Un compte, avec un court questionnaire facultatif, personnalise
  l'accueil.
- Atteindre toute fiche en trois clics au plus, sans jamais afficher le mot «
  précarité », pour que personne ne se sente étiqueté.
- Laisser les associations mettre à jour leurs fiches et publier leurs
  événements, une fois leur demande validée par un administrateur.
- Donner une information fiable : chaque fiche cite sa source et sa date de
  vérification.
- Respecter le RGPD et la sécurité : données minimales, un consentement par
  finalité, retirable dans le profil, mots de passe hachés, HTTPS et Top 10 de
  l'OWASP.

## Réalisation

### Phase 1 : cadrage et besoins

Rendue le 20 novembre 2026.

Deux enquêtes nationales orientent la conception : un étudiant sur trois a
déjà sauté des repas faute d'argent, et moins de trois étudiants en détresse
sur dix ont consulté. Sur cinq solutions existantes comparées, aucune ne
réunit le filtrage selon le profil, une carte, la santé, l'alimentation et la
publication par les associations locales.

Le périmètre est classé avec la méthode MoSCoW, et chaque risque est coté
selon son impact et sa probabilité : après traitement, aucun ne dépasse une
criticité de 4 sur 9. Chaque cas d'utilisation a sa version réduite, à livrer
si le temps manque. Cinq personas donnent les récits utilisateur et les cas
d'utilisation, dont huit sont indispensables. Les exigences non fonctionnelles
sont mesurables : un service trouvé en moins de deux minutes, le niveau AA des
WCAG 2.2, un affichage en moins de 2,5 s en 4G.

### Phase 2 : conception

Rendue le 18 décembre 2026. Le modèle de données donne un script testé sur
PostgreSQL 17 ; diagrammes de séquence, diagramme de classes et processus en
BPMN détaillent l'inscription, la publication d'un événement et la demande de
compte d'une association. Les maquettes, sur téléphone et sur ordinateur, sont
évaluées avec les critères de Bastien et Scapin, et un plan de tests relie
chaque besoin indispensable à un résultat observable.

### Architecture et choix techniques

Toute l'équipe connaît PHP, mais j'étais le seul à avoir déjà utilisé Symfony
: la pile reste proche de ces acquis, et j'accompagne les six autres dans leur
prise en main. Symfony 7.4 et Twig rendent les pages côté serveur, légères sur
un téléphone modeste ; PostgreSQL 17 garde les données, Leaflet et
OpenStreetMap affichent la carte, EasyAdmin sert le back-office.

L'application tournera sur deux machines virtuelles de l'IUT2. La première
accueille la recette et la démonstration, seule publique, en HTTPS ; la base,
sur la seconde, n'accepte que ses connexions, en TLS. Faute de serveur de
courriel, les messages partent par l'API de Brevo, et GitLab CI déploie la
recette après les tests.

### Organisation

L'équipe, cinq étudiants du parcours RA et deux du parcours DACS, suit un
cycle en V : chaque étape de conception prépare les tests qui la vérifieront.
Les étapes durent deux semaines et se closent par une revue avec les coachs.
Les tâches sont suivies sur Jira en Kanban, et une tâche n'est terminée qu'une
fois relue par un pair et fusionnée sur Git. Comme chef de projet, j'ai estimé
la capacité de l'équipe en points, pour comparer à chaque étape la charge
prévue à cette capacité.

## À venir

- **Phase 3**, du 4 au 22 janvier 2027 : développement des fonctions
  indispensables, en commençant par la consultation sans compte, saisie de 10
  à 20 fiches réelles et sourcées, puis tests de bout en bout et
  d'accessibilité.
- **Tests avec utilisateurs** les 19 et 20 janvier : douze étudiants, dont
  cinq à voix haute, et le questionnaire SUS, avant la soutenance finale et la
  démonstration.

Cette fiche sera complétée au fil du projet : captures de l'application et
bilan.
