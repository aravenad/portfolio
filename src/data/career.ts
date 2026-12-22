import type { CareerEntry } from "../types";
import { withTypography } from "../lib/typography";

/**
 * Logos : `icon` pour une marque de simple-icons, sinon `initials`, ou un
 * fichier de `public/logos/` (`logo: "/logos/x.svg"`).
 *
 * Périodes : « Mois AAAA » ou « Mois AAAA – mois AAAA », toujours au mois. Tiret
 * demi-cadratin entouré d'espaces, espace insécable entre mois et année (copier
 * celle d'une entrée existante), capitale au premier mois seulement, année
 * répétée seulement si elle change (« Mai – juin 2026 »).
 */
export const experiences: CareerEntry[] = withTypography([
  {
    title: "Technicien informatique, trois postes en un an",
    organization: "Horizon Groupe",
    location: "Villard-Bonnot",
    period: "Juillet 2025 – juin 2026",
    description:
      "Le groupe réunit Microstore, Iso Rhône-Alpes et Chryséis. Il reconditionne et gère les parcs informatiques d'autres entreprises.",
    initials: "HG",
    roles: [
      {
        title: "Technicien informatique",
        contract: "CDI",
        period: "Mai – juin 2026",
        description:
          "J'ai masterisé et préparé le matériel du client Saint-Gobain. J'ai configuré des appareils Lenovo, Microsoft, Honeywell et Cisco.",
      },
      {
        title: "Technicien diagnostic",
        contract: "CDI",
        period: "Janvier – mai 2026",
        description:
          "J'ai contrôlé et classé le matériel à réemployer pour Capgemini, Saint-Gobain et Nexity.",
      },
      {
        title: "Technicien réception",
        contract: "CDD, puis CDI",
        period: "Juillet 2025 – janvier 2026",
        description:
          "J'ai réceptionné les PC, tablettes, téléphones et accessoires chez Microstore. J'ai suivi les stocks de tous les clients. J'ai commencé par un CDD d'été, avec des tâches administratives. Je suis passé en CDI en septembre 2025.",
      },
    ],
  },
  {
    title: "Stages d'observation",
    organization: "Laboratoire de linguistique et didactique des langues (UGA) et Mentor Graphics (Siemens)",
    location: "Grenoble et Meylan",
    period: "Janvier 2017 et juin 2018",
    icon: "simple-icons:siemens",
  },
]);

export const education: CareerEntry[] = withTypography([
  {
    title: "BUT Informatique",
    organization: "IUT2 (Université Grenoble Alpes)",
    location: "Grenoble",
    period: "Septembre 2023 – juin 2028",
    description: "Parcours Réalisation d'applications. Année de césure de septembre 2025 à juillet 2026.",
    initials: "IUT2",
  },
  {
    title: "Classe préparatoire TSI",
    organization: "Lycée polyvalent Gaspard Monge",
    location: "Chambéry",
    period: "Septembre 2020 – avril 2023",
    description: "Technologie et sciences industrielles. Première année validée (60 crédits ECTS).",
    initials: "GM",
  },
  {
    title: "Baccalauréat STI2D",
    organization: "Lycée polyvalent Pablo Neruda",
    location: "Saint-Martin-d'Hères",
    period: "Septembre 2018 – juin 2020",
    description: "Spécialité SIN (systèmes d'information et numérique), mention assez bien.",
    initials: "PN",
  },
]);

/*
 * Le même parcours en anglais, entrée pour entrée et dans le même ordre : les
 * tests vérifient que les deux versions restent alignées.
 *
 * Mêmes règles de période qu'en français (espace insécable, tiret
 * demi-cadratin entouré d'espaces, année répétée seulement si elle change),
 * mais tous les mois prennent la capitale, comme le veut l'anglais.
 */
export const experiencesEn: CareerEntry[] = withTypography([
  {
    title: "IT technician, three positions in one year",
    organization: "Horizon Groupe",
    location: "Villard-Bonnot",
    period: "July 2025 – June 2026",
    description:
      "The group brings together Microstore, Iso Rhône-Alpes and Chryséis. It refurbishes and manages the IT fleets of other companies.",
    initials: "HG",
    roles: [
      {
        title: "IT technician",
        contract: "Permanent contract",
        period: "May – June 2026",
        description:
          "I imaged and prepared equipment for the client Saint-Gobain. I configured Lenovo, Microsoft, Honeywell and Cisco hardware.",
      },
      {
        title: "Diagnostic technician",
        contract: "Permanent contract",
        period: "January – May 2026",
        description:
          "I checked and graded equipment for reuse, for Capgemini, Saint-Gobain and Nexity.",
      },
      {
        title: "Receiving technician",
        contract: "Fixed-term, then permanent contract",
        period: "July 2025 – January 2026",
        description:
          "I received PCs, tablets, phones and accessories at Microstore. I tracked stock for all clients. I started on a summer contract, with some administrative tasks. I moved to a permanent contract in September 2025.",
      },
    ],
  },
  {
    title: "Observation internships",
    organization: "Linguistics and language teaching laboratory (UGA) and Mentor Graphics (Siemens)",
    location: "Grenoble and Meylan",
    period: "January 2017 and June 2018",
    icon: "simple-icons:siemens",
  },
]);

export const educationEn: CareerEntry[] = withTypography([
  {
    title: "Bachelor of Technology in Computer Science (BUT)",
    organization: "IUT2 (Université Grenoble Alpes)",
    location: "Grenoble",
    period: "September 2023 – June 2028",
    description: "Application development track. Gap year from September 2025 to July 2026.",
    initials: "IUT2",
  },
  {
    title: "TSI preparatory class",
    organization: "Gaspard Monge High School",
    location: "Chambéry",
    period: "September 2020 – April 2023",
    description: "Technology and industrial sciences. First year completed (60 ECTS credits).",
    initials: "GM",
  },
  {
    title: "STI2D Baccalaureate",
    organization: "Pablo Neruda High School",
    location: "Saint-Martin-d'Hères",
    period: "September 2018 – June 2020",
    description: "Information and digital systems (SIN) specialty, with a “fairly good” grade (mention assez bien).",
    initials: "PN",
  },
]);
