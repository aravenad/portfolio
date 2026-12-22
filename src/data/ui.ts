import type { Lang } from "../lib/i18n";
import type { Competence, ProjectKind, ProjectStatus } from "../types";
import { withTypography } from "../lib/typography";
import { internship, internshipDates } from "./internship";
import { site } from "./site";

const datesFr = internshipDates("fr");
const datesEn = internshipDates("en");
const internshipYear = internship.start.slice(0, 4);

/**
 * Tous les textes de l'interface, dans chaque langue.
 *
 * Le français fait référence : l'anglais doit avoir exactement la même forme
 * (`satisfies Dictionary`), si bien qu'un texte ajouté d'un côté et oublié de
 * l'autre arrête la compilation au lieu d'afficher un trou.
 *
 * Les contenus longs vivent ailleurs, à côté de leur version française :
 * compétences et parcours dans `skills.ts` et `career.ts` (`…En`), fiches
 * projet dans `src/content/projects/en/`.
 */
const fr = {
  /** Valeur de `<html lang>` et de `og:locale`. */
  htmlLang: "fr",
  ogLocale: "fr_FR",
  /** Le repli des textes longs (ui/ReadMore.astro). */
  readMore: "En savoir plus",

  meta: {
    /*
     * Le titre et la description de l'accueil, ceux que Google et LinkedIn
     * affichent. Le nom complet d'abord, c'est lui qu'on cherche ; puis le
     * métier et le stage recherché, tirés de src/data/internship.ts : quand le
     * stage est trouvé (`open: false`), l'accueil reprend la description
     * générale du site. Une soixantaine de signes pour le titre, que Google
     * coupe au-delà ; 100 à 170 pour la description (voir site.ts).
     */
    title: internship.open
      ? `${site.author} | Étudiant développeur web, stage ${internshipYear}`
      : `${site.author} | Étudiant développeur web`,
    description: internship.open
      ? `Étudiant en BUT Informatique à Grenoble, je cherche un stage de développement web du ${datesFr.start} au ${datesFr.end}. Projets web, Java et bases de données.`
      : site.description,
    ogImageAlt: "Damien Aravena Bravo, étudiant en BUT Informatique à Grenoble",
    /** Intitulé des données structurées `Person` (lib/structured-data.ts). */
    jobTitle: "Étudiant en BUT Informatique",
  },

  header: {
    skipLink: "Aller au contenu",
    navLabel: "Navigation principale",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    /**
     * L'engrenage ouvre le panneau des réglages d'affichage. Ses interrupteurs
     * gardent un libellé fixe et sont « pressés » quand l'option est active.
     */
    settings: "Réglages d'affichage",
    settingsTitle: "Affichage",
    lightTheme: "Thème clair",
    animateBackground: "Animer le fond",
    /**
     * Lien vers l'autre langue : texte court, nom complet pour les lecteurs
     * d'écran. Le nom commence par le texte visible, pour qu'une commande
     * vocale (« cliquer sur EN ») trouve le lien (RGAA 6.1).
     */
    otherLang: { short: "EN", label: "EN, English version" },
  },

  hero: {
    intro: "Bonjour, moi c'est",
    description:
      "Étudiant en BUT Informatique à Grenoble, je me spécialise dans le développement web. Je dirige une équipe de sept sur PASSE, une application qui guide les étudiants vers les aides de santé et d'alimentation. Je développe aussi Arrow Block, un jeu de réflexion en 3D.",
    /**
     * Le stage recherché, sous l'accroche. Les dates viennent de
     * src/data/internship.ts ; la phrase disparaît quand `internship.open`
     * passe à `false`.
     */
    availability: `Je cherche un stage de développement du ${datesFr.start} au ${datesFr.end}, à Grenoble ou dans ses environs.`,
    projects: "Voir mes projets",
    contact: "Me contacter",
    /** Le projet à essayer, à côté de l'accroche (HeroDemo.astro). */
    demo: "Jouer à la démo",
  },

  about: {
    title: "À propos",
    /** Ce qui reste ouvert ; `paragraphs` passent dans « En savoir plus ». */
    lead: [
      "J'ai obtenu un bac STI2D, puis j'ai suivi trois ans de prépa TSI. J'étudie maintenant en BUT Informatique à Grenoble. J'y apprends par la pratique, et cela me plaît depuis la première année.",
      "En 2025-2026, j'ai pris une année de césure pour découvrir le monde du travail. J'ai rejoint Microstore (Horizon Groupe), une entreprise du Green IT qui gère et reconditionne les parcs informatiques de grandes entreprises. J'ai occupé trois postes au pôle technique, de la réception du matériel à la préparation d'environ 800 machines par mois.",
    ],
    paragraphs: [
      "La prépa m'a appris à tenir une forte charge de travail et à être rigoureux. Elle m'a aussi montré ce que l'entraide apporte à une équipe. Passer d'un enseignement très théorique à la pratique m'a demandé un effort.",
      "J'aime mener un projet du besoin jusqu'à l'application qui fonctionne. Pour Arrow Block, je suis parti des règles du jeu et de ses douze mondes. Le jeu a maintenant une démo en ligne et une application Android.",
      "En dehors de l'informatique, j'aime la musique, les jeux vidéo et les documentaires, surtout d'investigation. Je suis aussi l'actualité des nouvelles technologies.",
    ],
    facts: [
      {
        label: "Recherche",
        value:
          `Stage du ${datesFr.start} au ${datesFr.end} (jusqu'au ${datesFr.extendedTo} possible), puis alternance en troisième année`,
      },
      {
        label: "Formation",
        value: "BUT Informatique, deuxième année à l'IUT2 Grenoble",
      },
      { label: "Métier visé", value: "Développeur web, et plus largement développeur d'applications" },
      { label: "Mobilité", value: "Grenoble et alentours, en transports en commun" },
    ],
    cta: "Un stage ou une alternance à me proposer ?",
  },

  skills: {
    technical: {
      title: "Compétences techniques",
      lead: "Je développe surtout pour le web, de HTML à Symfony. J'ai aussi créé des applications en Java, Python et C++, un jeu 3D en Flutter et des bases PostgreSQL.",
      /** L'intitulé des grandes tuiles, puis ceux des listes de `otherGroups`. */
      main: "Développement web",
      groups: ["Applications", "Données et système", "Outils"],
      paragraphs: [
        "Pour le web, j'utilise HTML, CSS, JavaScript, TypeScript, PHP et Symfony. J'ai utilisé React et Laravel pour Dauphinéo. J'ai construit ce portfolio avec Astro et Tailwind CSS.",
        "J'ai créé des applications en Java avec JavaFX, en Python et en C++. J'ai créé un jeu 3D, d'abord pour le web avec three.js, puis pour Android avec Flutter. J'écris du SQL, surtout sous PostgreSQL, et j'analyse les résultats avec R.",
        "Je travaille sous Linux. J'ai installé des postes de développement et des serveurs Debian avec Apache, PostgreSQL et PHP. Je teste mon code avec JUnit et je lance les tests avec GitHub Actions. J'utilise Git et GitHub pour suivre les versions et travailler à plusieurs.",
        "Je développe aussi avec Claude, une IA de code. Je cadre chaque tâche, je relis ce qu'elle produit et je fais les choix techniques. J'ai créé Arrow Block de cette façon.",
      ],
    },
    soft: {
      title: "Compétences transversales",
      lead: "J'ai travaillé dans des équipes de deux à sept personnes. J'ai dirigé quatre projets. Je répartis le travail, je tiens les délais et je documente le code pour ceux qui le reprennent.",
      paragraphs: [
        "Chez Horizon Groupe, j'ai appris la rigueur d'un service technique. J'y ai reçu, contrôlé, puis préparé du matériel pour de grandes entreprises.",
        "En 2026, j'ai repris seul quatre anciens projets. J'ai examiné le code, corrigé les défauts, puis ajouté ce qui manquait.",
      ],
    },
  },

  career: {
    title: "Parcours",
    experience: "Expérience",
    education: "Formation",
    seeProject: "Voir le projet",
    roles: "Détail des postes",
  },

  projects: {
    previewTitle: "Mes projets",
    seeAll: "Voir tous les projets",
    listTitle: "Tous mes projets",
    listDescription:
      "Mes projets de BUT et mes projets personnels. Ceux de mon parcours, la réalisation d'applications, viennent en premier.",
    listMetaTitle: `Projets | ${site.author}`,
    listMetaDescription:
      "Les projets réalisés par Damien Aravena Bravo en BUT Informatique : développement web, applications Java, bases de données et services réseau.",
    neighbors: "Projets précédent et suivant",
    /** L'année d'un ancien projet repris depuis : « 2024, repris en 2026 ». */
    reworked: (year: number, reworked: number) => `${year}, repris en ${reworked}`,
    links: {
      label: "Liens du projet",
      site: "Voir le site",
      repo: "Voir le code",
      newTab: "(nouvel onglet)",
    },
    demo: {
      label: "Démo jouable",
      /** L'étiquette de la carte d'un projet qui a une démo. */
      badge: "Jouable",
      play: "Jouer à la démo",
      stop: "Arrêter la démo",
      stopped: "Démo arrêtée.",
      loading: "Chargement de la démo…",
      frameTitle: (title: string) => `${title} : démo jouable`,
      solved: "Niveau réussi en {time} s.",
    },
    /**
     * La visionneuse des captures d'écran (ImageViewer.astro). `open` suit le
     * texte alternatif dans le nom de chaque miniature devenue bouton.
     */
    viewer: {
      label: "Capture agrandie",
      open: "Agrandir l'image",
      close: "Fermer",
    },
    sections: {
      role: { slug: "mon-role", title: "Mon rôle" },
      competences: { slug: "competences-mobilisees", title: "Compétences mobilisées" },
      learned: { slug: "ce-que-j-ai-appris", title: "Ce que j'ai appris" },
      /** Le repli des apprentissages critiques, sous la liste des compétences. */
      competencesDetail: "Voir le détail des apprentissages",
    },
    competences: {
      realiser: "Réaliser un développement d'application",
      optimiser: "Optimiser des applications informatiques",
      administrer: "Administrer des systèmes informatiques communicants complexes",
      gerer: "Gérer des données de l'information",
      conduire: "Conduire un projet",
      collaborer: "Travailler dans une équipe informatique",
    } satisfies Record<Competence, string>,
    status: {
      termine: "Terminé",
      "en-cours": "En cours",
      "a-venir": "À venir",
    } satisfies Record<ProjectStatus, string>,
    kinds: {
      "web-app": "Application web",
      website: "Site web",
      "desktop-app": "Application de bureau",
      game: "Jeu",
      database: "Base de données",
      algorithms: "Algorithmique",
      systems: "Système et réseau",
      internship: "Stage",
    } satisfies Record<ProjectKind, string>,
  },

  contact: {
    title: "Me contacter",
    description:
      `Je cherche un stage de 10 semaines, du ${datesFr.start} au ${datesFr.end}, à Grenoble ou dans ses environs. Écrivez-moi.`,
    internship: "Voir le stage que je cherche",
    cv: "Télécharger mon CV",
    github: "Voir mon GitHub",
    linkedin: "Voir mon LinkedIn",
  },

  breadcrumb: {
    label: "Fil d'Ariane",
    home: "Accueil",
    projects: "Projets",
  },

  backToTop: "Revenir en haut de la page",
  pagination: {
    previous: "Précédent",
    next: "Suivant",
  },

  toc: { title: "Sur cette page" },


  legal: {
    title: "Mentions légales",
    metaTitle: `Mentions légales | ${site.author}`,
    metaDescription:
      "Mentions légales du portfolio de Damien Aravena Bravo : éditeur, contact, hébergeur, données personnelles et mesure d'audience.",
    publisher: {
      title: "Éditeur",
      text: "Ce site est édité à titre personnel et non professionnel par Damien Aravena Bravo, étudiant en BUT Informatique, qui en est aussi le directeur de la publication.",
      anonymity:
        "Éditeur non professionnel, il ne publie pas son adresse postale, comme le permet l'article 1-1 de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l'économie numérique : ses éléments d'identification sont connus de l'hébergeur.",
    },
    contact: {
      title: "Contact",
      text: "Pour toute question sur le site ou son contenu, écrivez à :",
    },
    host: {
      title: "Hébergeur",
      country: "États-Unis",
    },
    domain: {
      title: "Nom de domaine",
      text: (domain: string) =>
        `Le nom de domaine ${domain} est enregistré auprès d'Infomaniak, qui en gère les DNS mais n'héberge pas le site :`,
      country: "Suisse",
    },
    privacy: {
      title: "Données personnelles",
      paragraphs: [
        "Ce site ne dépose aucun cookie et ne charge aucun script tiers : polices et images sont servies par le site lui-même.",
        "Votre navigateur garde quelques réglages, qui n'en sortent jamais : vos choix du thème et de l'animation du fond, votre refus d'être compté si vous l'avez exprimé, ainsi que votre progression et vos réglages dans la démo d'Arrow Block si vous y jouez (stockage local), pour les retrouver à la visite suivante. Quand vous changez de langue, votre position dans la page y est aussi notée le temps d'arriver sur l'autre version, puis effacée.",
        "Les e-mails envoyés à l'éditeur ne servent qu'à vous répondre et sont supprimés une fois l'échange terminé.",
        "Le responsable de ces traitements est l'éditeur. Vous pouvez exercer vos droits d'accès, de rectification, d'effacement, de limitation et d'opposition (articles 15 à 21 du RGPD) en lui écrivant à la même adresse, et adresser une réclamation à la CNIL (cnil.fr).",
      ],
      analytics: {
        title: "Mesure d'audience",
        paragraphs: [
          "Pour savoir combien de personnes lisent le site, et quelles pages, il compte les pages vues avec GoatCounter, un outil de mesure d'audience sans cookie. À chaque page, il lui transmet l'adresse de la page, son titre, le site d'où vous venez (sans ses paramètres) et la largeur de votre écran ; GoatCounter en déduit votre navigateur, votre système, votre langue et votre pays.",
          "GoatCounter n'enregistre ni votre adresse IP, ni l'identité complète de votre navigateur, ni aucun identifiant. Pour ne compter qu'une fois une même visite, il les garde seulement en mémoire, au plus 8 heures, sans jamais les écrire sur disque. Les statistiques qui en sortent sont anonymes, ne servent qu'à l'éditeur, ne sont ni croisées avec d'autres données ni transmises à des tiers, et sont conservées au plus 25 mois.",
          "Ce traitement repose sur l'intérêt légitime de l'éditeur à savoir si son site est lu (article 6.1.f du RGPD). Aucun traceur n'est déposé sur votre appareil pour cela : seul votre refus, si vous l'exprimez, y est gardé. GoatCounter, exploité par Martin Tournoij depuis l'Irlande, héberge les données chez Hetzner, en Finlande et en Allemagne : elles ne quittent pas l'Union européenne.",
        ],
        refusal: "Rien n'est envoyé si votre navigateur demande à ne pas être suivi (Do Not Track, Global Privacy Control), ni si vous désactivez l'interrupteur ci-dessous. Voir aussi la",
        policy: "politique de confidentialité de GoatCounter",
        toggle: "Compter mes visites",
        toggleHint: "Votre choix reste dans ce navigateur.",
      },
      hostLogs: "Comme tout hébergeur, GitHub enregistre l'adresse IP des visiteurs à des fins de sécurité. Voir sa",
      hostPolicy: "déclaration de confidentialité",
    },
    credits: {
      title: "Propriété intellectuelle",
      text: "Les textes et les illustrations du site sont la propriété de Damien Aravena Bravo. Les logos des technologies sont des marques de leurs propriétaires respectifs ; ils proviennent de Simple Icons (licence CC0) et, pour Java, de devicon (licence MIT).",
    },
  },

  /**
   * La déclaration d'accessibilité, sur le modèle officiel. Un particulier n'y
   * est pas tenu (loi du 11 février 2005, art. 47) : elle est faite par choix.
   * Les chiffres viennent de `site.audit`.
   */
  accessibility: {
    title: "Accessibilité",
    metaTitle: `Accessibilité | ${site.author}`,
    metaDescription:
      "Déclaration d'accessibilité du portfolio de Damien Aravena Bravo : conformité au RGAA, résultats de l'audit, réglages d'affichage et contact.",
    intro:
      "Ce site doit pouvoir se lire et se parcourir par tout le monde, au clavier comme à la souris, agrandi ou non. Éditeur particulier, Damien Aravena Bravo n'est pas tenu de publier une déclaration d'accessibilité ; il le fait quand même, sur le modèle officiel. Elle s'applique à tout le site damien-aravena.fr.",
    status: {
      title: "État de conformité",
      text: (rgaa: string, date: string) =>
        `Le ${date}, toutes les pages auditées étaient conformes au référentiel général d'amélioration de l'accessibilité (RGAA), version ${rgaa}.`,
      /** Ce que l'audit ne couvre pas : à retirer après le prochain. */
      since:
        "Le site a changé depuis. Les pages PASSE, Dauphinéo et Arrow Block, sa démo jouable et la visionneuse de captures n'ont pas encore été auditées. L'accueil a aussi été réorganisé.",
    },
    results: {
      title: "Résultats des tests",
      text: "Sur les pages auditées, 100\u00a0% des critères applicables sont respectés :",
      conform: (count: number) => `${count} critères conformes ;`,
      nonConform: (count: number) => `${count} critère non conforme ;`,
      notApplicable: (count: number) =>
        `${count} critères non applicables, faute de contenu concerné (formulaires, tableaux, vidéos…).`,
      report: "Lire le rapport d'audit complet sur Ara",
      newTab: "(nouvel onglet)",
    },
    audit: {
      title: "Établissement de cette déclaration",
      date: "Cette déclaration a été établie le",
      method:
        "Il s'agit d'un auto-audit : l'éditeur a évalué son site lui-même, critère par critère, avec Ara, l'outil d'audit de la direction interministérielle du numérique (DINUM).",
      pages:
        "Pages auditées : l'accueil et chacune de ses sections, la liste des projets, les huit fiches publiées à cette date (sept projets et le stage), les mentions légales, cette déclaration et le plan du site.",
      technologies: "Technologies utilisées : HTML, CSS et JavaScript.",
      environment:
        "Vérifications faites dans Firefox 153 ESR sous Linux, au clavier, à la souris et avec le lecteur d'écran Orca, en thème sombre et en thème clair, sur grand écran et en largeur de téléphone.",
    },
    display: {
      title: "Réglages d'affichage",
      settings:
        "Le bouton en forme d'engrenage, en haut de chaque page, propose le thème clair et l'arrêt de l'animation de la trame du fond. Sur un écran étroit, ces réglages se trouvent en bas du menu.",
      motion:
        "Si votre système demande de réduire les animations, le site s'en passe : apparitions, défilements doux et trame du fond compris.",
    },
    contact: {
      title: "Retour d'information et contact",
      text: "Si un contenu ou une fonctionnalité vous reste inaccessible, écrivez à",
      after: "pour le signaler et l'obtenir sous une autre forme.",
    },
  },
  /**
   * Le plan du site, une page à part entière : le RGAA le définit comme une
   * page (critères 12.3 et 12.4), et une page se partage et s'audite.
   */
  sitemap: {
    title: "Plan du site",
    metaTitle: `Plan du site | ${site.author}`,
    metaDescription:
      "Plan du site du portfolio de Damien Aravena Bravo : les sections de l'accueil, chaque projet, le contact et les pages d'information.",
    home: "Accueil",
    homePage: "Page d'accueil",
    projects: "Projets",
    allProjects: "Tous les projets",
    contact: "Contact",
    cv: "CV (PDF)",
    about: "À propos du site",
  },
  /**
   * La page des adresses inconnues. GitHub Pages sert la même pour tout le
   * site : voir src/pages/404.astro.
   */
  notFound: {
    metaTitle: `Page introuvable | ${site.author}`,
    metaDescription: "Cette page n'existe pas ou n'existe plus.",
    title: "Page introuvable",
    text: "Cette adresse ne mène nulle part : la page a peut-être été déplacée, ou l'adresse contient une faute de frappe.",
    home: "Retour à l'accueil",
    projects: "Voir les projets",
  },
  footer: {
    rights: "Tous droits réservés.",
    sitemap: "Plan du site",
    legal: "Mentions légales",
    accessibility: "Accessibilité",
  },
};

export type Dictionary = typeof fr;

const en = {
  htmlLang: "en",
  ogLocale: "en_US",
  readMore: "Read more",

  meta: {
    title: internship.open
      ? `${site.author} | Student web developer, ${internshipYear} internship`
      : `${site.author} | Student web developer`,
    description: internship.open
      ? `Computer science student in Grenoble, looking for a web development internship from ${datesEn.start} to ${datesEn.end}. Projects in web, Java and databases.`
      : "Portfolio of Damien Aravena Bravo, computer science student (BUT Informatique) in Grenoble: web development, Java applications and database projects.",
    ogImageAlt: "Damien Aravena Bravo, computer science student in Grenoble",
    jobTitle: "Computer science student (BUT Informatique)",
  },

  header: {
    skipLink: "Skip to content",
    navLabel: "Main navigation",
    openMenu: "Open the menu",
    closeMenu: "Close the menu",
    settings: "Display settings",
    settingsTitle: "Display",
    lightTheme: "Light theme",
    animateBackground: "Animate background",
    otherLang: { short: "FR", label: "FR, version française" },
  },

  hero: {
    intro: "Hi, I'm",
    description:
      "I'm a computer science student in Grenoble, specializing in web development. I lead a team of seven on PASSE, an application that guides students to health and food support. I also build Arrow Block, a 3D puzzle game.",
    availability: `I'm looking for a development internship from ${datesEn.start} to ${datesEn.end}, in or around Grenoble.`,
    projects: "See my projects",
    contact: "Contact me",
    demo: "Play the demo",
  },

  about: {
    title: "About",
    lead: [
      "I earned a technology baccalaureate (STI2D), then spent three years in TSI preparatory classes. I now study computer science (BUT) in Grenoble. I learn by doing, and I have enjoyed it since the first year.",
      "In 2025-2026, I took a gap year to discover the working world. I joined Microstore (Horizon Groupe), a Green IT company that manages and refurbishes the IT fleets of large companies. I held three positions in the technical department, from receiving hardware to preparing about 800 machines a month.",
    ],
    paragraphs: [
      "The preparatory classes taught me to handle a heavy workload and to be rigorous. They also showed me what helping one another brings to a team. Moving from very theoretical teaching to practice took some effort.",
      "I like to take a project from the need to an application that works. For Arrow Block, I started from the rules of the game and its twelve worlds. The game now has an online demo and an Android app.",
      "Outside computing, I like music, video games and documentaries, especially investigative ones. I also follow the news about new technologies.",
    ],
    facts: [
      {
        label: "Looking for",
        value:
          `Internship from ${datesEn.start} to ${datesEn.end} (extendable to ${datesEn.extendedTo}), then a work-study placement in my third year`,
      },
      {
        label: "Studies",
        value: "BUT in computer science, 2nd year at IUT2 Grenoble",
      },
      { label: "Target role", value: "Web developer, and more broadly application developer" },
      { label: "Location", value: "The Grenoble area, by public transport" },
    ],
    cta: "Have an internship or a work-study position to offer?",
  },

  skills: {
    technical: {
      title: "Technical skills",
      lead: "I mostly build for the web, from HTML to Symfony. I have also built applications in Java, Python and C++, a 3D game in Flutter and PostgreSQL databases.",
      main: "Web development",
      groups: ["Applications", "Data and systems", "Tools"],
      paragraphs: [
        "For the web, I use HTML, CSS, JavaScript, TypeScript, PHP and Symfony. I used React and Laravel for Dauphinéo. I built this portfolio with Astro and Tailwind CSS.",
        "I have built applications in Java with JavaFX, in Python and in C++. I built a 3D game, first for the web with three.js, then for Android with Flutter. I write SQL, mostly with PostgreSQL, and I analyze the results with R.",
        "I work on Linux. I have set up development workstations and Debian servers with Apache, PostgreSQL and PHP. I test my code with JUnit and run the tests with GitHub Actions. I use Git and GitHub to track versions and work with others.",
        "I also develop with Claude, an AI coding assistant. I frame each task, review what it produces and make the technical choices. I built Arrow Block this way.",
      ],
    },
    soft: {
      title: "Soft skills",
      lead: "I have worked in teams of two to seven people. I have led four projects. I share out the work, meet deadlines and document the code for those who take it over.",
      paragraphs: [
        "At Horizon Groupe, I learned the rigor of a technical department. I received, checked, then prepared hardware for large companies.",
        "In 2026, I took over four former projects on my own. I reviewed the code, fixed the defects, then added what was missing.",
      ],
    },
  },

  career: {
    title: "Background",
    experience: "Experience",
    education: "Education",
    seeProject: "See the project",
    roles: "Roles in detail",
  },

  projects: {
    previewTitle: "My projects",
    seeAll: "See all projects",
    listTitle: "All my projects",
    listDescription:
      "My coursework and my personal projects. Those of my track, application development, come first.",
    listMetaTitle: `Projects | ${site.author}`,
    listMetaDescription:
      "Projects by Damien Aravena Bravo during his computer science degree: web development, Java applications, databases and network services.",
    neighbors: "Previous and next projects",
    reworked: (year: number, reworked: number) => `${year}, reworked in ${reworked}`,
    links: {
      label: "Project links",
      site: "Visit the site",
      repo: "View the code",
      newTab: "(opens in a new tab)",
    },
    demo: {
      label: "Playable demo",
      badge: "Playable",
      play: "Play the demo",
      stop: "Stop the demo",
      stopped: "Demo stopped.",
      loading: "Loading the demo…",
      frameTitle: (title: string) => `${title}: playable demo`,
      solved: "Level cleared in {time} s.",
    },
    viewer: {
      label: "Enlarged screenshot",
      open: "Enlarge the image",
      close: "Close",
    },
    sections: {
      role: { slug: "my-role", title: "My role" },
      competences: { slug: "skills-used", title: "Skills used" },
      learned: { slug: "what-i-learned", title: "What I learned" },
      competencesDetail: "See the learning outcomes in detail",
    },
    competences: {
      realiser: "Develop applications",
      optimiser: "Optimize applications",
      administrer: "Administer complex networked computer systems",
      gerer: "Manage information data",
      conduire: "Lead a project",
      collaborer: "Work in an IT team",
    } satisfies Record<Competence, string>,
    status: {
      termine: "Completed",
      "en-cours": "In progress",
      "a-venir": "Upcoming",
    },
    kinds: {
      "web-app": "Web application",
      website: "Website",
      "desktop-app": "Desktop application",
      game: "Game",
      database: "Database",
      algorithms: "Algorithms",
      systems: "Systems and networks",
      internship: "Internship",
    },
  },

  contact: {
    title: "Contact me",
    description:
      `I am looking for a 10-week internship, from ${datesEn.start} to ${datesEn.end}, in or around Grenoble. Get in touch.`,
    internship: "See the internship I'm looking for",
    cv: "Download my résumé",
    github: "See my GitHub",
    linkedin: "See my LinkedIn",
  },

  breadcrumb: {
    label: "Breadcrumb",
    home: "Home",
    projects: "Projects",
  },

  backToTop: "Back to top",
  pagination: {
    previous: "Previous",
    next: "Next",
  },

  toc: { title: "On this page" },


  legal: {
    title: "Legal notice",
    metaTitle: `Legal notice | ${site.author}`,
    metaDescription:
      "Legal notice for Damien Aravena Bravo's portfolio: publisher, contact, host, personal data and audience measurement.",
    publisher: {
      title: "Publisher",
      text: "This site is published in a personal, non-professional capacity by Damien Aravena Bravo, a computer science student (BUT), who is also its director of publication.",
      anonymity:
        "As a non-professional publisher, he does not publish his postal address, as allowed by article 1-1 of French law no. 2004-575 of 21 June 2004 on confidence in the digital economy: his identification details are known to the host.",
    },
    contact: {
      title: "Contact",
      text: "For any question about the site or its content, write to:",
    },
    host: {
      title: "Host",
      country: "United States",
    },
    domain: {
      title: "Domain name",
      text: (domain: string) =>
        `The domain name ${domain} is registered with Infomaniak, which manages its DNS but does not host the site:`,
      country: "Switzerland",
    },
    privacy: {
      title: "Personal data",
      paragraphs: [
        "This site sets no cookies and loads no third-party scripts: fonts and images are served by the site itself.",
        "Your browser keeps a few settings, which never leave it: your choices of theme and background animation, your refusal to be counted if you gave it, plus your progress and settings in the Arrow Block demo if you play it (local storage), so they are there on your next visit. When you switch languages, your place on the page is also noted there just long enough to reach the other version, then erased.",
        "Emails sent to the publisher are only used to reply to you and are deleted once the exchange is over.",
        "The controller of this processing is the publisher. You can exercise your rights of access, rectification, erasure, restriction and objection (articles 15 to 21 of the GDPR) by writing to him at the same address, and lodge a complaint with the CNIL, the French data protection authority (cnil.fr).",
      ],
      analytics: {
        title: "Audience measurement",
        paragraphs: [
          "To know how many people read the site, and which pages, it counts page views with GoatCounter, a cookieless analytics tool. On each page, it sends it the page address, its title, the site you came from (without its parameters) and your screen width; GoatCounter derives your browser, operating system, language and country from them.",
          "GoatCounter records neither your IP address, nor your browser's full identification, nor any identifier. To count the same visit only once, it only keeps them in memory, for 8 hours at most, and never writes them to disk. The resulting statistics are anonymous, only used by the publisher, neither combined with other data nor passed on to third parties, and kept for 25 months at most.",
          "This processing is based on the publisher's legitimate interest in knowing whether the site is read (article 6.1.f of the GDPR). No tracker is stored on your device for it: only your refusal, if you give it, is kept there. GoatCounter, run by Martin Tournoij from Ireland, hosts the data with Hetzner, in Finland and Germany: it does not leave the European Union.",
        ],
        refusal: "Nothing is sent if your browser asks not to be tracked (Do Not Track, Global Privacy Control), or if you turn off the switch below. See also",
        policy: "GoatCounter's privacy policy",
        toggle: "Count my visits",
        toggleHint: "Your choice stays in this browser.",
      },
      hostLogs: "Like any host, GitHub logs visitors' IP addresses for security purposes. See its",
      hostPolicy: "privacy statement",
    },
    credits: {
      title: "Intellectual property",
      text: "The texts and illustrations of this site belong to Damien Aravena Bravo. Technology logos are trademarks of their respective owners; they come from Simple Icons (CC0 license) and, for Java, from devicon (MIT license).",
    },
  },

  accessibility: {
    title: "Accessibility",
    metaTitle: `Accessibility | ${site.author}`,
    metaDescription:
      "Accessibility statement for Damien Aravena Bravo's portfolio: RGAA compliance, audit results, display settings and contact.",
    intro:
      "Everyone should be able to read and browse this site, with a keyboard or a mouse, zoomed in or not. As a private publisher, Damien Aravena Bravo is not required to publish an accessibility statement; he does so anyway, following the official French template. It covers the whole damien-aravena.fr site.",
    status: {
      title: "Compliance status",
      text: (rgaa: string, date: string) =>
        `On ${date}, every audited page complied with the RGAA, the French general accessibility improvement framework (version ${rgaa}), which is based on WCAG 2.1.`,
      since:
        "The site has changed since then. The PASSE, Dauphinéo and Arrow Block pages, its playable demo and the screenshot viewer have not been audited yet. The home page has also been reorganized.",
    },
    results: {
      title: "Test results",
      text: "On the audited pages, 100% of the applicable criteria are met:",
      conform: (count: number) => `${count} criteria met;`,
      nonConform: (count: number) => `${count} criteria not met;`,
      notApplicable: (count: number) =>
        `${count} criteria not applicable, as the site has no such content (forms, tables, videos…).`,
      report: "Read the full audit report on Ara (in French)",
      newTab: "(opens in a new tab)",
    },
    audit: {
      title: "About this statement",
      date: "This statement was made on",
      method:
        "It is a self-assessment: the publisher audited his own site, criterion by criterion, with Ara, the audit tool of DINUM, the French government's digital agency.",
      pages:
        "Audited pages: the home page and each of its sections, the project list, the eight pages published at that date (seven projects and the internship), the legal notice, this statement and the site map.",
      technologies: "Technologies used: HTML, CSS and JavaScript.",
      environment:
        "Checked in Firefox 153 ESR on Linux, with keyboard, mouse and the Orca screen reader, in dark and light themes, on a wide screen and at phone width.",
    },
    display: {
      title: "Display settings",
      settings:
        "The gear button at the top of every page offers a light theme and a way to stop the background pattern animation. On a narrow screen, these settings sit at the bottom of the menu.",
      motion:
        "If your system asks for reduced motion, the site does without it: reveal effects, smooth scrolling and the background pattern included.",
    },
    contact: {
      title: "Feedback and contact",
      text: "If any content or feature remains out of reach for you, write to",
      after: "to report it and get it in another form.",
    },
  },
  sitemap: {
    title: "Site map",
    metaTitle: `Site map | ${site.author}`,
    metaDescription:
      "Site map of Damien Aravena Bravo's portfolio: the home page sections, every project, contact and information pages.",
    home: "Home",
    homePage: "Home page",
    projects: "Projects",
    allProjects: "All projects",
    contact: "Contact",
    cv: "Résumé (PDF)",
    about: "About this site",
  },
  notFound: {
    metaTitle: `Page not found | ${site.author}`,
    metaDescription: "This page does not exist, or no longer does.",
    title: "Page not found",
    text: "This address leads nowhere: the page may have moved, or the address contains a typo.",
    home: "Back to home",
    projects: "See the projects",
  },
  footer: {
    rights: "All rights reserved.",
    sitemap: "Site map",
    legal: "Legal notice",
    accessibility: "Accessibility",
  },
} satisfies Dictionary;

/*
 * Le français passe par `withTypography` : l'espace devant « ; : ? ! »
 * devient insécable, sans qu'on ait à la taper (voir src/lib/typography.ts).
 */
export const ui: Record<Lang, Dictionary> = { fr: withTypography(fr), en: withTypography(en) };

/** Les textes d'une langue. */
export function useTranslations(lang: Lang): Dictionary {
  return ui[lang];
}
