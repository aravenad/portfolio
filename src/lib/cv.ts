import type { Lang } from "./i18n";
import { url } from "./url";

/*
 * ⚠️ LA VERSION PUBLIQUE SEULE : l'autre CV porte le téléphone et l'adresse
 * mail. Le suffixe `-public` reste dans le nom du fichier pour qu'on ne puisse
 * pas déposer l'autre à sa place sans le voir ; `download` le renomme à
 * l'enregistrement.
 */
const files = {
  fr: { path: "/cv-damien-aravena-bravo-public.pdf", filename: "CV-Damien-Aravena-Bravo.pdf" },
  en: {
    path: "/cv-damien-aravena-bravo-public-en.pdf",
    filename: "Resume-Damien-Aravena-Bravo.pdf",
  },
} satisfies Record<Lang, { path: string; filename: string }>;

export function publicCv(lang: Lang) {
  const { path, filename } = files[lang];
  return { href: url(path), filename };
}
