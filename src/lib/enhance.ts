/**
 * Lance le comportement d'une page.
 *
 * Chaque page est un document à part : les `<script>` des composants, des
 * modules différés, s'exécutent une fois, le DOM déjà prêt. Le rappel reçoit
 * un `AbortSignal` qui n'est jamais avorté : les fonctions de câblage des
 * modules de src/lib/ en prennent un pour retirer leurs écouteurs, ce que
 * leurs tests vérifient.
 */
export function enhance(setup: (signal: AbortSignal) => void): void {
  setup(new AbortController().signal);
}
