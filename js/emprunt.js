/* ==========================================================================
   Tableau d'amortissement d'un emprunt
   Trois modalités : annuités constantes, amortissements constants, in fine.
   Le taux par période est le taux annuel divisé par le nombre de périodes
   dans l'année (taux proportionnel).
   ========================================================================== */
(function () {
  "use strict";

  const MODES = {
    annuite: "Annuités constantes",
    amortissement: "Amortissements constants",
    infine: "Remboursement in fine"
  };
  const PERIODICITES = { 1: "Annuelle", 2: "Semestrielle", 4: "Trimestrielle", 12: "Mensuelle" };

  function tableau(montant, tauxAnnuel, dureeAnnees, mode, freq) {
    freq = freq || 1;
    const n = Math.max(1, Math.round(dureeAnnees * freq));
    const i = tauxAnnuel / 100 / freq;
    const annuiteConstante = i === 0 ? montant / n : montant * i / (1 - Math.pow(1 + i, -n));
    const lignes = [];
    let crd = montant;
    for (let k = 1; k <= n; k++) {
      const interets = crd * i;
      let amort;
      if (mode === "annuite") amort = annuiteConstante - interets;
      else if (mode === "amortissement") amort = montant / n;
      else amort = k === n ? montant : 0;
      let fin = crd - amort;
      if (Math.abs(fin) < 1e-6) fin = 0;
      lignes.push({ periode: k, debut: crd, interets, amort, annuite: interets + amort, fin });
      crd = fin;
    }
    const totalInterets = lignes.reduce((s, l) => s + l.interets, 0);
    return {
      lignes, n, freq, tauxPeriode: i * 100,
      annuiteConstante: mode === "annuite" ? annuiteConstante : null,
      totalInterets, totalAnnuites: montant + totalInterets
    };
  }

  window.Emprunt = { MODES, PERIODICITES, tableau };
})();
