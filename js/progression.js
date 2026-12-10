/* ==========================================================================
   Progression dans les cours : modules marqués comme terminés et meilleurs
   scores aux séries d'exercices.
   Conservée dans ce navigateur en attendant l'espace utilisateur.
   Le jeu s'en sert pour débloquer ses fonctionnalités.
   ========================================================================== */
(function () {
  "use strict";
  const CLE = "goat-progression-v1", CLE_SCORES = "goat-scores-v1";
  function lire() {
    try { const t = localStorage.getItem(CLE); const v = t ? JSON.parse(t) : []; return Array.isArray(v) ? v.filter((x) => typeof x === "string") : []; }
    catch (e) { return []; }
  }
  function ecrire(liste) {
    try { localStorage.setItem(CLE, JSON.stringify(liste)); return true; } catch (e) { return false; }
  }
  const cle = (onglet, id) => onglet + "/" + id;
  function lireScores() {
    try {
      const t = localStorage.getItem(CLE_SCORES); const v = t ? JSON.parse(t) : {};
      if (!v || typeof v !== "object" || Array.isArray(v)) return {};
      // La série sur les écritures est passée du thème Finance au thème Comptabilité
      if (v["finance/ecritures"] && !v["comptabilite/ecritures"]) v["comptabilite/ecritures"] = v["finance/ecritures"];
      return v;
    }
    catch (e) { return {}; }
  }
  window.Progression = {
    estFait: (onglet, id) => lire().includes(cle(onglet, id)),
    basculer(onglet, id) {
      const l = lire(), k = cle(onglet, id);
      const fait = !l.includes(k);
      ecrire(fait ? l.concat(k) : l.filter((x) => x !== k));
      if (window.Compte) window.Compte.signaler("progression");
      return fait;
    },
    nombre: () => lire().length,
    // Meilleur score obtenu sur une série de questions (clé : "theme/serie")
    score: (serie) => { const x = lireScores()[serie]; return x && x.total ? x : null; },
    noterScore(serie, bonnes, total) {
      const tous = lireScores(), avant = tous[serie];
      if (!avant || bonnes / total > avant.bonnes / avant.total) {
        tous[serie] = { bonnes, total, date: new Date().toISOString().slice(0, 10) };
        try { localStorage.setItem(CLE_SCORES, JSON.stringify(tous)); } catch (e) { /* stockage indisponible */ }
        if (window.Compte) window.Compte.signaler("progression");
      }
    },
    // Échanges avec l'espace utilisateur (js/compte.js)
    exporter: () => ({ modules: lire(), scores: lireScores() }),
    importer(x) {
      ecrire(Array.isArray(x.modules) ? x.modules.filter((m) => typeof m === "string") : []);
      try { localStorage.setItem(CLE_SCORES, JSON.stringify(x.scores && typeof x.scores === "object" ? x.scores : {})); } catch (e) { /* stockage indisponible */ }
    }
  };
})();
