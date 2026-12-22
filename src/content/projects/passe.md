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
screenshot:
  src: "../../assets/projects/passe/maquettes.webp"
  alt: "Trois écrans de téléphone. L'accueil : une recherche, puis les tuiles Santé, Alimentaire, Autres aides et Carte. Le pôle Alimentation : les distributions du jour. Le formulaire pour publier une distribution."
  caption: "Maquettes de l'équipe : l'accueil sans compte, les distributions et leur publication par une association."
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
  - "Adapter la méthode au calendrier : passer de Scrum à un cycle en V, où chaque étape de conception prépare ses tests."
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

Les dossiers des deux premières phases sont en ligne. Les noms de l'équipe et des
enseignants y sont masqués, comme les profils de personnalité de mes
coéquipiers.

### Phase 1 : cadrage et besoins

Cette phase a duré du 20 octobre au 20 novembre 2026. Lire le [dossier de la
phase 1](/dossiers/passe-phase-1.pdf) (PDF, 22 pages, 0,7 Mo).

Deux enquêtes nationales orientent la conception. Un étudiant sur trois a déjà
sauté des repas faute d'argent. Moins de trois étudiants en détresse sur dix
ont consulté. Nous avons comparé cinq solutions existantes. Aucune ne réunit
le filtrage selon le profil, une carte, la santé, l'alimentation et la
publication par les associations locales.

À partir de quatre personas, nous avons défini 27 besoins et 15 cas
d'utilisation. La méthode MoSCoW en retient 14 besoins indispensables, répartis
dans huit cas d'utilisation. Chaque cas a une version réduite, à livrer si le
temps manque.

Nous avons coté 21 risques selon leur impact et leur probabilité. Dix étaient
critiques. Après traitement, aucun ne dépasse une criticité de 4 sur 9.

Les exigences sont mesurables :

- un service trouvé en moins de deux minutes ;
- une note d'au moins 70 sur 100 au questionnaire SUS, qui mesure la facilité
  d'usage ;
- un contraste de 4,5:1 et des boutons de 44 px, selon les WCAG 2.2 ;
- un accueil affiché en moins de 2,5 s en 4G.

### Phase 2 : conception

Cette phase a duré du 23 novembre au 18 décembre 2026. Lire le [dossier de la
phase 2](/dossiers/passe-phase-2.pdf) (PDF, 65 pages, 4,4 Mo).

- **Données** : le modèle compte 17 entités. Nous avons testé son script de
  création sur PostgreSQL 17.
- **Modèles** : nous avons décrit l'inscription, la publication d'un événement
  et la demande de compte d'une association. Le diagramme de classes a révélé
  quatre écarts entre nos modèles. Nous les avons tranchés avant de coder.
- **Maquettes** : elles couvrent six parcours, avec 72 écrans de téléphone et
  68 d'ordinateur. Notre revue, avec les critères de Bastien et Scapin, a
  relevé seize défauts à corriger ou à arbitrer.
- **Vie privée** : le compte demande une adresse, un mot de passe, l'âge minimum
  et l'accord aux conditions. Chaque autre usage a sa propre case, décochée.
  Aucune question ne porte sur l'état psychologique.
- **Tests** : treize scénarios couvrent les 14 besoins indispensables. Nous les
  jouerons en janvier.
- **Utilisateurs** : un cinquième persona, l'administratrice, complète les
  quatre premiers.

### Ce que nous avons changé en route

- **La méthode** : nous avions commencé avec Scrum. Nous sommes passés à un
  cycle en V. Il convient mieux à trois rendus fixes et à des besoins arrêtés
  dès la première phase.
- **L'environnement** : les sessions de l'IUT n'ont pas Docker. Tout le monde
  utilise donc les mêmes versions de PHP et de PostgreSQL.
- **Le contenu** : nous visions 30 fiches réelles. Nous en livrerons 10 à 20,
  chacune relue contre sa source.
- **La langue** : l'absence de version anglaise est le défaut le plus grave de
  notre revue. Nous l'acceptons pour cette version, avec des textes en français
  simple.

### Architecture et choix techniques

Toute l'équipe connaît PHP. J'étais le seul à avoir déjà utilisé Symfony. Nous
avons donc choisi des outils proches de ces acquis :

- **Symfony 7.4 et Twig** rendent les pages côté serveur. Elles restent
  légères sur un téléphone modeste.
- **PostgreSQL 17** garde les données.
- **Leaflet et OpenStreetMap** affichent la carte, sans clé payante.
- **EasyAdmin** sert le back-office.

L'application tournera sur deux machines virtuelles de l'IUT2. Elle ne sera pas
ouverte sur Internet. La première machine accueille la recette et la
démonstration, servie en HTTPS. La seconde accueille la base. Elle n'accepte que les connexions de
la première, en TLS. Nous n'avons pas de serveur de courriel : les messages
partiront par l'API de Brevo. GitLab CI déploiera la recette après les tests.

Nous avons déjà créé un premier projet Symfony sur une session de l'IUT. Il
n'est pas encore relié à la base.

### Organisation

L'équipe compte cinq étudiants du parcours RA et deux du parcours DACS. Chacun
est garant d'un domaine et a un suppléant. Une étape dure deux semaines et se
termine par une revue avec les coachs.

Nous suivons les tâches sur Jira en Kanban. Une tâche est terminée quand un
pair l'a relue et qu'elle est fusionnée sur Git. Nous ne planifions que 80 % de
notre temps, pour absorber les imprévus.

La conception détaillée était l'étape la plus chargée : 36 points, pour une
capacité de 22 à 33. Si une partie de ce travail déborde sur janvier, nous
livrerons les versions réduites prévues dès la première phase.

## À venir

- **Développement**, du 4 au 15 janvier 2027 : nous commencerons par la
  consultation sans compte. Viendront ensuite les comptes, l'espace des
  associations et l'administration.
- **Tests avec utilisateurs**, les 19 et 20 janvier : douze étudiants feront
  six tâches sur téléphone, dont cinq étudiants à voix haute. Ils rempliront le
  questionnaire SUS.
- **Validation et soutenance**, du 18 au 22 janvier : nous vérifierons chaque
  parcours, l'accessibilité et la sécurité. La démonstration suivra.

J'ajouterai ici des captures de l'application et un bilan.
