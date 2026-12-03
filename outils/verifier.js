#!/usr/bin/env node
/* ==========================================================================
   Vérifications lancées avant chaque publication (et en local : node outils/verifier.js)
     1. Tous les fichiers JavaScript se compilent.
     2. Les données sont cohérentes : postes, relations, formules, écritures
        équilibrées, comptes présents dans le plan comptable.
     3. Les règles de sécurité de la page sont respectées : politique de
        sécurité du contenu présente, aucune ressource chargée depuis un autre
        site, aucun script ou style en ligne, aucune évaluation de code.
   Le script s'arrête avec le code 1 à la première catégorie en erreur.
   ========================================================================== */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const RACINE = path.join(__dirname, "..");
const lire = (f) => fs.readFileSync(path.join(RACINE, f), "utf8");
const erreurs = [];
const erreur = (m) => erreurs.push(m);

// ---------- 1. Syntaxe ----------
const fichiersJS = [];
(function parcourir(dossier) {
  for (const e of fs.readdirSync(path.join(RACINE, dossier), { withFileTypes: true })) {
    const rel = path.join(dossier, e.name);
    if (e.isDirectory()) parcourir(rel);
    else if (e.name.endsWith(".js")) fichiersJS.push(rel);
  }
})("js");
for (const f of fichiersJS) {
  try { new vm.Script(lire(f), { filename: f }); } catch (e) { erreur(`syntaxe ${f} : ${e.message}`); }
}

// ---------- 2. Données ----------
const ctx = { window: {} };
vm.createContext(ctx);
for (const f of ["documents", "postes", "formules", "exercices", "comptabilite", "pcg"]) {
  vm.runInContext(lire(`js/data/${f}.js`), ctx, { filename: `js/data/${f}.js` });
}
const { DOCUMENTS, POSTES, FORMULES, COMPTA, COMPTES, PCG } = ctx.window;
const comptesPCG = new Set(PCG.comptes.map((c) => String(c[0])));
PCG.classes.forEach((c) => comptesPCG.add(String(c.n)));
const compteConnu = (c) => comptesPCG.has(String(c)) || (COMPTES && COMPTES[c]);

const chaqueLigne = (d, fn) => {
  (d.colonnes || []).forEach((c) => c.sections.forEach((s) => s.lignes.forEach(fn)));
  if (d.tableau) d.tableau.lignes.forEach(fn);
  (d.synthese || []).forEach((s) => s.lignes.forEach(fn));
};
DOCUMENTS.forEach((d) => chaqueLigne(d, (l) => { if (l.p && !POSTES[l.p]) erreur(`document ${d.id} : poste inconnu ${l.p}`); }));
for (const [id, p] of Object.entries(POSTES)) {
  for (const k of ["nom", "definition", "objectif"]) if (!p[k]) erreur(`poste ${id} : champ ${k} manquant`);
  (p.relations || []).forEach(([r]) => { if (!POSTES[r]) erreur(`poste ${id} : relation vers ${r} inconnue`); });
}
FORMULES.forEach((f) => { if (f.poste && !POSTES[f.poste]) erreur(`formule ${f.nom} : poste ${f.poste} inconnu`); });

let ecritures = 0;
const centimes = (x) => Math.round(x * 100);
function controlerEcriture(e, ou) {
  ecritures++;
  let d = 0, c = 0;
  e.lignes.forEach(([cpt, deb, cre]) => {
    if (!compteConnu(cpt)) erreur(`${ou} : compte ${cpt} absent du plan comptable`);
    if ((deb == null) === (cre == null)) erreur(`${ou} : ligne ${cpt} mal formée`);
    d += deb || 0; c += cre || 0;
  });
  if (centimes(d) !== centimes(c)) erreur(`${ou} : écriture « ${e.libelle} » déséquilibrée (${d} / ${c})`);
}
COMPTA.forEach((m) => {
  (m.sections || []).forEach((s) => s.blocs.forEach((b) => {
    if (b.t === "journal") b.ecritures.forEach((e) => controlerEcriture(e, `${m.id} / ${s.titre}`));
  }));
  (m.ecritures || []).forEach((e) => e.exemple.ecritures.forEach((x) => controlerEcriture(x, `${m.id} / ${e.titre}`)));
});

// ---------- 3. Sécurité ----------
const html = lire("index.html");
const csp = (html.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/) || [])[1];
if (!csp) erreur("index.html : politique de sécurité du contenu absente");
else {
  for (const d of ["default-src 'none'", "script-src 'self'", "style-src 'self'", "object-src 'none'", "base-uri 'none'"]) {
    if (!csp.includes(d)) erreur(`index.html : la politique de sécurité doit contenir ${d}`);
  }
  if (/unsafe-(inline|eval)|https?:|\*/.test(csp)) erreur("index.html : la politique de sécurité ne doit autoriser ni code en ligne ni autre site");
}
// (la balise canonical ne charge rien : elle indique seulement l'adresse officielle du site)
if (/<script[^>]+src="(https?:)?\/\//i.test(html) || /<link(?![^>]*rel="canonical")[^>]+href="(https?:)?\/\//i.test(html)) erreur("index.html : ressource chargée depuis un autre site");
if (/<script(?![^>]*\bsrc=)[^>]*>/i.test(html)) erreur("index.html : script en ligne");
if (/\son[a-z]+="/i.test(html)) erreur("index.html : gestionnaire d'événement en ligne");
for (const f of fichiersJS) {
  const src = lire(f);
  if (/\beval\s*\(|new\s+Function\s*\(|document\.write\s*\(/.test(src)) erreur(`${f} : évaluation de code ou document.write`);
  if (f !== path.join("js", "xlsx.js") && /<[a-z][^<>]*\sstyle="/i.test(src)) erreur(`${f} : attribut style en ligne (bloqué par la politique de sécurité)`);
  if (/<[a-z][^<>]*\son[a-z]+="/i.test(src)) erreur(`${f} : gestionnaire d'événement en ligne`);
}
if (/@import|url\(\s*["']?(https?:)?\/\//.test(lire("css/style.css"))) erreur("css/style.css : ressource chargée depuis un autre site");

// ---------- Bilan ----------
console.log(`${fichiersJS.length} fichiers JavaScript, ${Object.keys(POSTES).length} postes, ${DOCUMENTS.length} documents, ${FORMULES.length} formules, ${COMPTA.length} modules, ${ecritures} écritures chiffrées, ${comptesPCG.size} comptes du PCG`);
if (erreurs.length) {
  erreurs.forEach((m) => console.error("ERREUR " + m));
  console.error(`${erreurs.length} erreur(s)`);
  process.exit(1);
}
console.log("Aucune erreur.");
