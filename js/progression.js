/* ==========================================================================
   Progression dans les cours : modules marqués comme terminés.
   Conservée dans ce navigateur en attendant l'espace utilisateur.
   Le jeu s'en sert pour débloquer ses fonctionnalités.
   ========================================================================== */
(function () {
  "use strict";
  const CLE = "goat-progression-v1";
  function lire() {
    try { const t = localStorage.getItem(CLE); const v = t ? JSON.parse(t) : []; return Array.isArray(v) ? v.filter((x) => typeof x === "string") : []; }
    catch (e) { return []; }
  }
  function ecrire(liste) {
    try { localStorage.setItem(CLE, JSON.stringify(liste)); return true; } catch (e) { return false; }
  }
  const cle = (onglet, id) => onglet + "/" + id;
  window.Progression = {
    estFait: (onglet, id) => lire().includes(cle(onglet, id)),
    basculer(onglet, id) {
      const l = lire(), k = cle(onglet, id);
      const fait = !l.includes(k);
      ecrire(fait ? l.concat(k) : l.filter((x) => x !== k));
      return fait;
    },
    nombre: () => lire().length
  };
})();
