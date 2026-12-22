import { defineConfig, devices } from "@playwright/test";

/**
 * Tests de bout en bout : le site construit, servi à la racine, dans un
 * vrai Chromium. Ils couvrent ce que Vitest ne voit pas : les `<script>` des
 * composants, qui relient les règles de `src/lib/` au DOM (voir §5 de
 * docs/ARCHITECTURE.md).
 */
// Un port dédié évite de tester un serveur de développement à la place de dist/.
const port = 4322;
const preview = `npm run preview -- --host 127.0.0.1 --port ${port} --ignore-lock`;

export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  // Au-delà, les navigateurs se disputent le processeur.
  workers: 4,
  forbidOnly: !!process.env.CI,
  // Une relance absorbe un aléa de la machine de CI ; un vrai bug échoue deux fois.
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["list"]] : "list",

  use: {
    ...devices["Desktop Chrome"],
    // Avec la barre finale : `page.goto("projects")` résout en /projects, et
    // `page.goto("")` ouvre l'accueil.
    baseURL: `http://127.0.0.1:${port}/`,
    reducedMotion: "reduce",
    trace: process.env.CI ? "on-first-retry" : "retain-on-failure",
  },

  // En CI, les deux formats partagent les mêmes processus Chromium.
  // En local, --project permet toujours de choisir le format à tester.
  projects: process.env.CI ? undefined : [
    { name: "desktop", testIgnore: "mobile.spec.ts" },
    { name: "mobile", testMatch: "mobile.spec.ts" },
  ],

  // Le build de production, pas le serveur de dev : c'est lui qui est publié,
  // et les scripts y sont regroupés autrement.
  //
  // `--ignore-lock` garde `astro preview` au premier plan. Sans lui, Astro 7 le
  // passe en arrière-plan quand il se croit lancé par un outil automatisé et
  // rend la main aussitôt : Playwright croit alors que le serveur est tombé.
  webServer: {
    command: process.env.PLAYWRIGHT_PREBUILT === "1" ? preview : `npm run build && ${preview}`,
    url: `http://127.0.0.1:${port}/`,
    timeout: 120_000,
  },
});
