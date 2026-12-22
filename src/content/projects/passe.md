---
title: "PASSE"
summary: "PASSE (Point d'Accès aux Services de Soutien Étudiant) est une application web. Elle guide les nouveaux étudiants grenoblois vers les aides de santé et d'alimentation. Je dirige l'équipe de sept."
teaser: "Orienter les étudiants vers les aides de santé et d'alimentation."
tags: ["Symfony", "Twig", "PostgreSQL", "Leaflet", "OpenStreetMap", "EasyAdmin", "Figma", "Jira", "Git"]
kind: "web-app"
status: "en-cours"
team: "En équipe de 7"
year: 2026
order: 2
cover: phone
featured: true
role:
  - "Je suis chef de projet. Je planifie les étapes de deux semaines d'un cycle en V et je suis les tâches sur Jira en Kanban. Je mène les points d'avancement et je fais le lien avec les coachs."
  - "J'ai cadré le projet. J'ai classé le périmètre avec la méthode MoSCoW et tenu le registre des contraintes et des risques. J'ai prévu une version réduite de chaque cas d'utilisation."
  - "J'estime la capacité de l'équipe en points et je la compare à la charge de chaque étape."
  - "J'étais le seul à avoir déjà utilisé Symfony et Twig. J'aide les six autres à les prendre en main."
sae: ["3.Real.01"]
ac: ["AC21.01", "AC21.02", "AC25.02", "AC25.03", "AC25.04", "AC26.02", "AC26.03", "AC26.04"]
learned:
  - "Cadrer un produit à partir d'un pitch : problème, utilisateurs visés, priorités et risques."
  - "Coter des risques selon leur impact et leur probabilité, et prévoir une version de repli pour chaque cas d'utilisation."
  - "Piloter un cycle en V, où chaque étape de conception prépare les tests qui la vérifieront."
  - "Organiser une équipe en Kanban : points courts, relecture par un pair et définition du terminé."
---

## Contexte

PASSE est un projet de deuxième année de BUT (SAÉ 3.Real.01), d'octobre 2026 à
janvier 2027. L'Université Grenoble Alpes le commande. Chaque équipe de six ou
sept étudiants part d'un besoin de quelques lignes. Elle conçoit et déploie
une application client-serveur sécurisée.

Notre sujet vise les nouveaux étudiants en situation de précarité. Les aides
existent, mais elles sont dispersées entre le service de santé étudiante, le
Crous et les associations. Un étudiant qui arrive à Grenoble avec un petit
budget ne les connaît pas. Une démarche lourde le décourage vite. PASSE réunit
ces aides dans une application web pensée pour le téléphone. Elle renvoie vers
les services officiels et ne les remplace pas.

## Objectifs

- Réunir les services de santé et d'aide alimentaire de l'agglomération
  grenobloise.
- Tout consulter sans compte : fiches, carte des lieux, calendrier des
  événements.
- Personnaliser l'accueil avec un compte et un court questionnaire facultatif.
- Atteindre toute fiche en trois clics au plus.
- Ne jamais afficher le mot « précarité », pour que personne ne se sente
  étiqueté.
- Laisser les associations mettre à jour leurs fiches et publier leurs
  événements. Un administrateur valide d'abord leur demande.
- Donner une information fiable : chaque fiche cite sa source et sa date de
  vérification.
- Respecter le RGPD : données minimales et un consentement par finalité, à
  retirer dans le profil.
- Sécuriser l'application : mots de passe hachés, HTTPS et Top 10 de l'OWASP.

## Réalisation

### Phase 1 : cadrage et besoins

Nous avons rendu cette phase le 20 novembre 2026.

Deux enquêtes nationales orientent la conception. Un étudiant sur trois a déjà
sauté des repas faute d'argent. Moins de trois étudiants en détresse sur dix
ont consulté. Nous avons comparé cinq solutions existantes. Aucune ne réunit
le filtrage selon le profil, une carte, la santé, l'alimentation et la
publication par les associations locales.

Nous avons classé le périmètre avec la méthode MoSCoW. Nous avons coté chaque
risque selon son impact et sa probabilité. Après traitement, aucun ne dépasse
une criticité de 4 sur 9. Chaque cas d'utilisation a une version réduite, à
livrer si le temps manque.

Nous avons tiré les récits utilisateur et les cas d'utilisation de cinq
personas. Huit cas d'utilisation sont indispensables. Les exigences non
fonctionnelles sont mesurables :

- un service trouvé en moins de deux minutes ;
- le niveau AA des WCAG 2.2 ;
- un affichage en moins de 2,5 s en 4G.

### Phase 2 : conception

Nous avons rendu cette phase le 18 décembre 2026. Le modèle de données donne
un script testé sur PostgreSQL 17. Des diagrammes de séquence, un diagramme de
classes et des processus en BPMN décrivent trois parcours. Ce sont
l'inscription, la publication d'un événement et la demande de compte d'une
association.

Nous avons dessiné les maquettes pour téléphone et pour ordinateur. Nous les
avons évaluées avec les critères de Bastien et Scapin. Un plan de tests relie
chaque besoin indispensable à un résultat observable.

### Architecture et choix techniques

Toute l'équipe connaît PHP. J'étais le seul à avoir déjà utilisé Symfony. Nous
avons donc choisi des outils proches de ces acquis :

- **Symfony 7.4 et Twig** rendent les pages côté serveur. Elles restent
  légères sur un téléphone modeste.
- **PostgreSQL 17** garde les données.
- **Leaflet et OpenStreetMap** affichent la carte.
- **EasyAdmin** sert le back-office.

L'application tournera sur deux machines virtuelles de l'IUT2. La première
accueille la recette et la démonstration. Seule la démonstration est publique,
en HTTPS. La seconde accueille la base. Elle n'accepte que les connexions de
la première, en TLS. Nous n'avons pas de serveur de courriel : les messages
partent par l'API de Brevo. GitLab CI déploie la recette après les tests.

### Organisation

L'équipe compte cinq étudiants du parcours RA et deux du parcours DACS. Elle
suit un cycle en V : chaque étape de conception prépare les tests qui la
vérifieront. Une étape dure deux semaines et se termine par une revue avec les
coachs.

Nous suivons les tâches sur Jira en Kanban. Une tâche est terminée quand un
pair l'a relue et qu'elle est fusionnée sur Git.

## À venir

- **Phase 3**, du 4 au 22 janvier 2027 : nous développerons les fonctions
  indispensables, en commençant par la consultation sans compte. Nous
  saisirons 10 à 20 fiches réelles et sourcées. Nous ferons ensuite les tests
  de bout en bout et d'accessibilité.
- **Tests avec utilisateurs**, les 19 et 20 janvier : douze étudiants
  essaieront l'application, dont cinq à voix haute. Ils rempliront le
  questionnaire SUS. La soutenance finale et la démonstration suivront.

J'ajouterai ici des captures de l'application et un bilan.
