/**
 * La trame de glyphes : une image recomposée en caractères, sans dépendre du
 * vrai `window`.
 *
 * Chaque cellule carrée de la grille devient un glyphe de la rampe, d'autant
 * plus encré que la cellule est claire, dans l'une des sept teintes de la
 * palette. Une matrice de Bayer décale les seuils d'une cellule à l'autre : les
 * demi-teintes se lisent comme un quadrillage plutôt que comme des aplats.
 *
 * La grille ne bouge jamais. Animée, seule la lumière change : un reflet qui
 * traverse la matière en diagonale et une houle légère, ajoutés à la luminance
 * avant la trame. Les glyphes et leurs teintes suivent, la position des
 * caractères reste fixe.
 *
 * L'animation tourne en boucle, plus de cinq secondes : le RGAA (13.8) demande
 * qu'on puisse l'arrêter. C'est l'interrupteur « Animer le fond » du panneau de
 * réglages, posé sur `<html data-glyph>`, et coupé d'office si le système
 * réduit les animations.
 * Arrêtée, la trame reste à l'écran, figée.
 *
 * ⚠️ Le script en ligne de BaseLayout lit `GLYPH_KEY` avant le premier rendu :
 * changer la clé ou les valeurs demande de le modifier aussi.
 */

/** Les glyphes, du vide au plein : chacun couvre un peu plus d'encre. */
export const RAMPE = [" ", "·", ":", "+", "×", "x", "X", "#"] as const;

/** Matrice de Bayer 4 × 4 : le quadrillage en croix des demi-teintes. */
export const BAYER4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
] as const;

/**
 * Les teintes, dans l'ordre des lignes de l'atlas. Leurs couleurs vivent dans
 * global.css (`--glyph-<teinte>`), redéfinies pour le thème clair.
 */
export const TEINTES = ["nuit", "abysse", "cobalt", "azur", "ciel", "givre", "cendre"] as const;

export type Teinte = (typeof TEINTES)[number];

const NUIT = 0;
const CENDRE = 6;

/** Seuils hauts des bandes de couleur, de la nuit au givre. */
const BANDES = [0.14, 0.34, 0.52, 0.7, 0.86];

export interface Niveaux {
  /** Tout ce qui est plus sombre devient la nuit pleine. */
  noir: number;
  /** Tout ce qui est plus clair devient le givre plein. */
  blanc: number;
  /** Au-dessus de 1, écrase les ombres. */
  gamma: number;
  /** Saturation sous laquelle un demi-ton passe en cendre. */
  neutre: number;
}

export const NIVEAUX: Niveaux = { noir: 0.18, blanc: 0.85, gamma: 1.15, neutre: 0.16 };

/**
 * Les niveaux de la matière du fond. Elle est sombre (luminance médiane 0,13,
 * 0,58 au plus clair) et presque neutre (saturation sous 0,1 pour neuf
 * cellules sur dix) : avec les niveaux par défaut, la moitié de la grille
 * restait vide et le reste virait à la cendre. Les reflets les plus francs
 * deviennent ici le givre, et seuls les gris parfaitement neutres passent en
 * cendre : les plis gardent les bleus de la palette.
 */
export const NIVEAUX_MATIERE: Niveaux = { noir: 0.04, blanc: 0.6, gamma: 1.15, neutre: 0.02 };

/**
 * Les niveaux d'un bouton : la matière, éclaircie. Sur quarante cellules de
 * large, les niveaux de la matière laissaient la moitié d'un bouton vide dès
 * que son cadrage tombait dans une ombre.
 */
export const NIVEAUX_BOUTON: Niveaux = { noir: 0.01, blanc: 0.4, gamma: 1, neutre: 0.02 };

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/** Valeur tonale d'une luminance après niveaux et gamma : 0 la nuit, 1 le givre. */
export function ton(luminance: number, niveaux: Niveaux = NIVEAUX): number {
  return clamp((luminance - niveaux.noir) / (niveaux.blanc - niveaux.noir), 0, 1) ** niveaux.gamma;
}

/** Rang, dans `TEINTES`, de la bande où tombe une valeur tonale. */
export function bande(t: number): number {
  const rang = BANDES.findIndex((max) => t < max);
  return rang === -1 ? BANDES.length : rang;
}

/** La luminance et la saturation de chaque cellule, lues une fois pour toutes. */
export interface Champ {
  colonnes: number;
  lignes: number;
  luminance: Float32Array;
  saturation: Float32Array;
}

/**
 * Lit une image réduite à un pixel par cellule (les données RGBA d'un
 * `getImageData` de `colonnes × lignes`).
 */
export function champ(rgba: ArrayLike<number>, colonnes: number, lignes: number): Champ {
  const taille = colonnes * lignes;
  const luminance = new Float32Array(taille);
  const saturation = new Float32Array(taille);

  for (let i = 0; i < taille; i++) {
    const r = rgba[i * 4] / 255;
    const g = rgba[i * 4 + 1] / 255;
    const b = rgba[i * 4 + 2] / 255;
    const max = Math.max(r, g, b);

    luminance[i] = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    saturation[i] = max > 0 ? (max - Math.min(r, g, b)) / max : 0;
  }

  return { colonnes, lignes, luminance, saturation };
}

/** Durée d'une traversée du reflet, en secondes. */
export const BALAYAGE = 9;

/**
 * La lumière ajoutée à une cellule à l'instant `temps` (en secondes) : un
 * reflet en diagonale, du haut à gauche vers le bas à droite, qui sort de la
 * grille avant de revenir, et une houle douce qui fait frémir les demi-teintes.
 * Les deux bouclent ensemble, au bout de `BALAYAGE` secondes.
 */
export function lumiere(x: number, y: number, colonnes: number, lignes: number, temps: number): number {
  const position = (x / colonnes + 0.6 * (y / lignes)) / 1.6;
  const centre = -0.25 + 1.5 * ((temps / BALAYAGE) % 1);
  const reflet = 0.18 * Math.exp(-(((position - centre) / 0.09) ** 2));
  const phase = (2 * Math.PI * temps) / BALAYAGE;
  const houle = 0.05 * Math.sin(x * 0.23 + 2 * phase) * Math.sin(y * 0.31 - phase);

  return reflet + houle;
}

/**
 * Au-delà de cet écart au centre du reflet (en largeurs de reflet), son éclat
 * tombe sous le milliardième de luminance : la trame ne calcule pas
 * l'exponentielle.
 */
const PORTEE_REFLET = 4.5;

/**
 * `lumiere` pour toute une grille, dans `sortie`. Même calcul, sans le
 * refaire cellule par cellule : la houle est le produit d'un sinus par colonne
 * et d'un sinus par ligne, et le reflet n'est calculé que dans sa bande.
 * Vingt-sept mille cellules douze fois par seconde, pour le fond seul.
 */
export function lumieres(colonnes: number, lignes: number, temps: number, sortie: Float64Array): Float64Array {
  const centre = -0.25 + 1.5 * ((temps / BALAYAGE) % 1);
  const phase = (2 * Math.PI * temps) / BALAYAGE;
  const houleX = new Float64Array(colonnes);
  for (let x = 0; x < colonnes; x++) houleX[x] = 0.05 * Math.sin(x * 0.23 + 2 * phase);

  for (let y = 0; y < lignes; y++) {
    const houleY = Math.sin(y * 0.31 - phase);
    const decalage = 0.6 * (y / lignes);
    const ligne = y * colonnes;
    for (let x = 0; x < colonnes; x++) {
      const ecart = ((x / colonnes + decalage) / 1.6 - centre) / 0.09;
      const reflet = ecart > PORTEE_REFLET || ecart < -PORTEE_REFLET ? 0 : 0.18 * Math.exp(-(ecart ** 2));
      sortie[ligne + x] = reflet + houleX[x] * houleY;
    }
  }

  return sortie;
}

/** Un tampon de lumière par taille de grille, réutilisé d'une image à l'autre. */
let tampon = new Float64Array(0);

function eclats(colonnes: number, lignes: number, temps: number): Float64Array {
  if (tampon.length < colonnes * lignes) tampon = new Float64Array(colonnes * lignes);
  return lumieres(colonnes, lignes, temps, tampon);
}

/**
 * Le code d'une cellule : `teinte * 8 + glyphe`, ou 0 pour une cellule vide.
 * Un octet suffit, et deux images se comparent cellule par cellule.
 */
export function code(teinte: number, glyphe: number): number {
  return glyphe === 0 ? 0 : teinte * RAMPE.length + glyphe;
}

/**
 * Trame le champ dans `sortie`, une cellule par octet (voir `code`). Sans
 * `temps`, l'image est figée : ni reflet ni houle.
 */
export function trame(
  source: Champ,
  sortie: Uint8Array,
  temps: number | null = null,
  niveaux: Niveaux = NIVEAUX,
): Uint8Array {
  const { colonnes, lignes, luminance, saturation } = source;
  const marches = RAMPE.length - 1;
  const lumiere = temps === null ? null : eclats(colonnes, lignes, temps);

  for (let y = 0; y < lignes; y++) {
    for (let x = 0; x < colonnes; x++) {
      const i = y * colonnes + x;
      const eclat = lumiere === null ? 0 : lumiere[i];
      const t = ton(luminance[i] + eclat, niveaux);
      const seuil = (BAYER4[y & 3][x & 3] + 0.5) / 16;
      const glyphe = clamp(Math.floor(t * marches + seuil), 0, marches);
      // Les bandes sont tramées elles aussi : pas de frontière nette entre deux teintes.
      const tb = clamp(t + (seuil - 0.5) * 0.16, 0, 1);
      const neutre = saturation[i] < niveaux.neutre && tb >= 0.4 && tb < 0.86;

      sortie[i] = code(neutre ? CENDRE : bande(tb), glyphe);
    }
  }

  return sortie;
}

/**
 * Un logo vu par la trame : l'encre de chaque cellule (0 à 1), et la part de
 * cette encre qui revient à la seconde couleur d'un logo bicolore.
 */
export interface Empreinte {
  colonnes: number;
  lignes: number;
  encre: Float32Array;
  accent: Float32Array;
}

/**
 * Lit un logo rendu à un pixel par cellule sur fond transparent, sa couleur
 * principale en rouge pur et sa seconde en vert pur : l'alpha donne l'encre,
 * le vert la part de seconde couleur.
 */
export function empreinte(rgba: ArrayLike<number>, colonnes: number, lignes: number): Empreinte {
  const taille = colonnes * lignes;
  const encre = new Float32Array(taille);
  const accent = new Float32Array(taille);

  for (let i = 0; i < taille; i++) {
    const r = rgba[i * 4];
    const g = rgba[i * 4 + 1];
    encre[i] = rgba[i * 4 + 3] / 255;
    accent[i] = r + g > 0 ? g / (r + g) : 0;
  }

  return { colonnes, lignes, encre, accent };
}

/** Les niveaux d'un logo : son encre pleine atteint le givre, sans gamma. */
export const NIVEAUX_LOGO: Niveaux = { noir: 0.04, blanc: 0.8, gamma: 1, neutre: 0 };

/**
 * Rang, dans l'atlas d'un logo, de la couleur de sa marque : juste après les
 * teintes de la palette. Sa seconde couleur suit.
 */
export const MARQUE = TEINTES.length;

/**
 * Trame un logo dans `sortie` (voir `code`). L'encre est modelée comme du
 * métal, plus claire en haut à gauche : autour du logo, la tuile reste vide. Au repos, le logo prend les teintes de la
 * palette ; avec `marque`, les couleurs de sa marque (`MARQUE` et la suivante),
 * l'encre ne réglant plus que la densité des glyphes.
 */
export function trameLogo(
  source: Empreinte,
  sortie: Uint8Array,
  marque = false,
): Uint8Array {
  const { colonnes, lignes, encre, accent } = source;
  const marches = RAMPE.length - 1;

  for (let y = 0; y < lignes; y++) {
    for (let x = 0; x < colonnes; x++) {
      const i = y * colonnes + x;
      const modele = 1 - 0.18 * (x / colonnes + y / lignes);
      const t = ton(encre[i] * modele, NIVEAUX_LOGO);
      const seuil = (BAYER4[y & 3][x & 3] + 0.5) / 16;
      const glyphe = clamp(Math.floor(t * marches + seuil), 0, marches);
      const tb = clamp(t + (seuil - 0.5) * 0.16, 0, 1);
      const teinte = marque ? MARQUE + (accent[i] > 0.5 ? 1 : 0) : bande(tb);

      sortie[i] = code(teinte, glyphe);
    }
  }

  return sortie;
}

/** Ce que l'atlas et la peinture utilisent d'un contexte 2D. */
export interface Pinceau {
  font: string;
  textAlign: CanvasTextAlign;
  textBaseline: CanvasTextBaseline;
  fillStyle: string | CanvasGradient | CanvasPattern;
  fillText(text: string, x: number, y: number): void;
  clearRect(x: number, y: number, w: number, h: number): void;
  drawImage(
    image: CanvasImageSource,
    sx: number,
    sy: number,
    sw: number,
    sh: number,
    dx: number,
    dy: number,
    dw: number,
    dh: number,
  ): void;
}

/** La police de la trame, chargée par global.css. */
export const POLICE = '"IBM Plex Mono", ui-monospace, monospace';

/**
 * Pré-rend chaque glyphe dans chaque teinte : une colonne par glyphe, une
 * ligne par teinte, des tuiles de `cellule` pixels. Peindre une image revient
 * ensuite à copier des tuiles.
 *
 * `couleurs` suit l'ordre de `TEINTES`, suivi des couleurs d'une marque pour
 * un logo (voir `MARQUE`).
 */
export function atlas(pinceau: Pinceau, cellule: number, couleurs: readonly string[]): void {
  pinceau.font = `500 ${Math.round(cellule * 1.15)}px ${POLICE}`;
  pinceau.textAlign = "center";
  pinceau.textBaseline = "middle";

  couleurs.forEach((couleur, ligne) => {
    pinceau.fillStyle = couleur;
    RAMPE.forEach((glyphe, colonne) => {
      if (glyphe === " ") return;
      pinceau.fillText(glyphe, (colonne + 0.5) * cellule, (ligne + 0.56) * cellule);
    });
  });
}

/**
 * L'atlas de `atlas()`, rendu une fois en image : une `ImageBitmap` quand le
 * navigateur sait faire (OffscreenCanvas), un canvas sinon. Copier depuis une
 * image coûte moins que depuis un canvas, que le navigateur doit figer à
 * chaque copie, soit des milliers de fois par image.
 */
export function imageDAtlas(cellule: number, couleurs: readonly string[]): CanvasImageSource {
  const largeur = cellule * RAMPE.length;
  const hauteur = cellule * couleurs.length;

  if (typeof OffscreenCanvas === "function") {
    const toile = new OffscreenCanvas(largeur, hauteur);
    const pinceau = toile.getContext("2d");
    if (pinceau) {
      atlas(pinceau, cellule, couleurs);
      return toile.transferToImageBitmap();
    }
  }

  const toile = document.createElement("canvas");
  toile.width = largeur;
  toile.height = hauteur;
  atlas(toile.getContext("2d")!, cellule, couleurs);
  return toile;
}

/**
 * Peint les cellules de `codes` qui diffèrent de `avant`, puis met `avant` à
 * jour. D'une image à la suivante, seule une partie de la grille change : le
 * reste n'est pas repeint. Un `avant` rempli de 255, code impossible, force à
 * tout peindre ; rempli de 0, il dit le canvas vierge.
 *
 * Chaque appel au canvas compte : des dizaines de milliers par seconde pour le
 * fond. Les cellules voisines qui changent sur une même ligne sont effacées
 * d'un seul `clearRect`, et pas du tout si elles étaient déjà vides.
 *
 * `debut` et `fin` bornent les cellules parcourues, pour peindre par tranches.
 *
 * Renvoie le nombre de cellules repeintes.
 */
export function peindre(
  pinceau: Pinceau,
  tuiles: CanvasImageSource,
  codes: Uint8Array,
  avant: Uint8Array,
  colonnes: number,
  cellule: number,
  debut = 0,
  fin = codes.length,
): number {
  let repeintes = 0;
  let i = debut;

  while (i < fin) {
    if (codes[i] === avant[i]) {
      i++;
      continue;
    }

    // Une suite de cellules changées, sans passer à la ligne suivante.
    const ligne = Math.floor(i / colonnes);
    const finDeLigne = Math.min(fin, (ligne + 1) * colonnes);
    let j = i;
    let effacer = false;
    while (j < finDeLigne && codes[j] !== avant[j]) {
      if (avant[j] !== 0) effacer = true;
      j++;
    }

    const y = ligne * cellule;
    if (effacer) pinceau.clearRect((i - ligne * colonnes) * cellule, y, (j - i) * cellule, cellule);
    for (let k = i; k < j; k++) {
      const valeur = codes[k];
      if (valeur !== 0) {
        const glyphe = valeur % RAMPE.length;
        const teinte = (valeur - glyphe) / RAMPE.length;
        const x = (k - ligne * colonnes) * cellule;
        pinceau.drawImage(tuiles, glyphe * cellule, teinte * cellule, cellule, cellule, x, y, cellule, cellule);
      }
      avant[k] = valeur;
    }

    repeintes += j - i;
    i = j;
  }

  return repeintes;
}

/** Une grille qui couvre `largeur × hauteur` de cellules carrées. */
export function grille(largeur: number, hauteur: number, cellule: number) {
  return {
    colonnes: Math.max(1, Math.ceil(largeur / cellule)),
    lignes: Math.max(1, Math.ceil(hauteur / cellule)),
  };
}

/** Un rectangle dans l'image source, en pixels de la source. */
export interface Cadre {
  sx: number;
  sy: number;
  sw: number;
  sh: number;
}

/**
 * Largeur de la matière pleine taille (src/assets/chrome-original-hq.webp) :
 * les cadrages sont calculés dans ses pixels, puis ramenés à la source que lit
 * vraiment la trame (`aLaSource`).
 */
export const MATIERE_LARGEUR = 1920;
/** Hauteur de la matière du fond. */
export const MATIERE_HAUTEUR = 3770;

/**
 * La part de la matière que montre le fond, sur `largeur × hauteur` en haut de
 * page : le même cadrage que `body::before` dans global.css, soit une image
 * large d'au moins 64rem, centrée, décalée de 0,87 fois sa largeur vers le haut.
 */
export function cadrageFond(largeur: number, hauteur: number, rem = 16): Cadre {
  const affichee = Math.max(64 * rem, largeur);
  const echelle = MATIERE_LARGEUR / affichee;

  return {
    sx: ((affichee - largeur) / 2) * echelle,
    sy: 0.87 * MATIERE_LARGEUR,
    sw: largeur * echelle,
    sh: hauteur * echelle,
  };
}

/**
 * La part de la matière que montre une couverture de projet : le cadrage de
 * `.project-cover::before`, une image à 360 % de la largeur du bloc, placée à
 * `x` et `y` (entre 0 et 1, comme `background-position` en pourcentages).
 */
export function cadrageCouverture(largeur: number, hauteur: number, x: number, y: number): Cadre {
  const affichee = largeur * 3.6;
  const echelle = MATIERE_LARGEUR / affichee;
  const haute = (affichee * MATIERE_HAUTEUR) / MATIERE_LARGEUR;

  return {
    sx: (affichee - largeur) * x * echelle,
    sy: Math.max(0, haute - hauteur) * y * echelle,
    sw: largeur * echelle,
    sh: hauteur * echelle,
  };
}

/**
 * Ramène un cadre, calculé sur la matière pleine taille, à une source large de
 * `largeur` pixels. La trame ne lit qu'un pixel par cellule : elle se contente
 * d'une copie réduite (src/assets/chrome-glyph.webp).
 */
export function aLaSource(cadre: Cadre, largeur: number): Cadre {
  const k = largeur / MATIERE_LARGEUR;
  return { sx: cadre.sx * k, sy: cadre.sy * k, sw: cadre.sw * k, sh: cadre.sh * k };
}

/** Lit un pourcentage CSS (« 22% ») en fraction, `repli` s'il est illisible. */
export function fraction(valeur: string, repli = 0.5): number {
  const nombre = Number.parseFloat(valeur);
  return Number.isFinite(nombre) ? clamp(nombre / 100, 0, 1) : repli;
}

/** Clé du choix du visiteur dans `localStorage`. */
export const GLYPH_KEY = "glyph";

/**
 * Câble les interrupteurs « Animer le fond » (panneau de l'engrenage, menu
 * replié) : un clic bascule `<html data-glyph>` entre `on` et `off` et
 * mémorise le choix ; `aria-pressed` dit l'état.
 */
export function wireGlyphToggle(
  buttons: readonly Pick<HTMLElement, "setAttribute" | "addEventListener">[],
  root: Pick<HTMLElement, "dataset">,
  getStore: () => Pick<Storage, "setItem">,
): void {
  const apply = (on: boolean) => {
    root.dataset.glyph = on ? "on" : "off";
    for (const button of buttons) button.setAttribute("aria-pressed", String(on));
  };

  apply(root.dataset.glyph !== "off");

  for (const button of buttons) {
    button.addEventListener("click", () => {
      const on = root.dataset.glyph === "off";
      apply(on);
      try {
        getStore().setItem(GLYPH_KEY, on ? "on" : "off");
      } catch {
        // Stockage refusé : le choix vaut pour la page en cours.
      }
    });
  }
}
