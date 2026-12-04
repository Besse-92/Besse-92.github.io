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

// Cours (droit, management) : identifiants uniques, blocs connus, liens officiels en https
for (const f of ["droit-societes", "droit-travail", "management"]) {
  vm.runInContext(lire(`js/data/${f}.js`), ctx, { filename: `js/data/${f}.js` });
}
const BLOCS_COURS = new Set(["p", "h", "formule", "dl", "liste", "tableau", "note", "sources"]);
let modulesCours = 0;
for (const [onglet, c] of Object.entries(ctx.window.COURS || {})) {
  const ids = new Set();
  for (const k of ["titre", "intro"]) if (!c[k]) erreur(`cours ${onglet} : champ ${k} manquant`);
  c.parties.forEach((p) => p.modules.forEach((m) => {
    modulesCours++;
    if (ids.has(m.id)) erreur(`cours ${onglet} : module ${m.id} en double`);
    ids.add(m.id);
    if (!m.titre || !m.intro || !m.sections.length) erreur(`cours ${onglet}/${m.id} : titre, intro ou sections manquants`);
    m.sections.forEach((s) => s.blocs.forEach((b) => {
      const ou = `cours ${onglet}/${m.id} / ${s.titre}`;
      if (!BLOCS_COURS.has(b.t)) erreur(`${ou} : bloc inconnu ${b.t}`);
      if (b.t === "tableau") b.lignes.forEach((l) => { if (l.length !== b.entetes.length) erreur(`${ou} : ligne de tableau de ${l.length} cases pour ${b.entetes.length} colonnes`); });
      if (b.t === "sources") b.items.forEach(([, u]) => { if (!/^https:\/\/[a-z0-9.-]+\//.test(u)) erreur(`${ou} : lien non https ${u}`); });
      const texte = JSON.stringify(b);
      if (/« | »/.test(texte)) erreur(`${ou} : espace ordinaire dans des guillemets (mettre une espace insécable)`);
    }));
  }));
}

// Exercices par thème : réponses valides, liens vers des pages existantes, guillemets
vm.runInContext(lire("js/data/exercices-themes.js"), ctx, { filename: "js/data/exercices-themes.js" });
let questionsEx = 0;
const pageExiste = (h) => {
  const [, a, b] = h.split("/");
  if (a === "doc") return DOCUMENTS.some((d) => d.id === b);
  if (a === "comptabilite") return COMPTA.some((m) => m.id === b);
  const c = ctx.window.COURS[a];
  return !!(c && c.parties.some((p) => p.modules.some((m) => m.id === b)));
};
for (const [theme, t] of Object.entries(ctx.window.EXERCICES_THEMES || {})) {
  const ids = new Set();
  for (const serie of t.series) {
    const ou = `exercices ${theme}/${serie.id}`;
    if (ids.has(serie.id)) erreur(`${ou} : série en double`);
    ids.add(serie.id);
    (serie.liens || []).forEach(([, h]) => { if (!pageExiste(h)) erreur(`${ou} : lien vers une page inexistante ${h}`); });
    serie.qcm.forEach((q, i) => {
      questionsEx++;
      if (!q.q || !q.e || !Array.isArray(q.c) || q.c.length < 2) erreur(`${ou} question ${i + 1} : question, choix ou explication manquants`);
      if (!(Number.isInteger(q.r) && q.r >= 0 && q.r < q.c.length)) erreur(`${ou} question ${i + 1} : indice de bonne réponse invalide`);
      if (new Set(q.c).size !== q.c.length) erreur(`${ou} question ${i + 1} : choix en double`);
    });
    (serie.cas || []).forEach((c) => c.questions.forEach((x) => { if (x.length !== 2 || !x[0] || !x[1]) erreur(`${ou} / ${c.titre} : question sans corrigé`); }));
    if (/« | »/.test(JSON.stringify(serie))) erreur(`${ou} : espace ordinaire dans des guillemets (mettre une espace insécable)`);
  }
}

// Jeu de gestion : une année simulée par secteur, en pilotage automatique.
// Chaque écriture doit être équilibrée et n'utiliser que des comptes du PCG,
// et le bilan de clôture doit être équilibré.
for (const f of ["js/data/jeu-secteurs.js", "js/data/jeu-evenements.js", "js/jeu-moteur.js"]) vm.runInContext(lire(f), ctx, { filename: f });
const JM = ctx.window.JeuMoteur, JD = ctx.window.JEU_DONNEES;
let partiesJeu = 0;
for (const [k, x] of Object.entries(JD.deblocages)) {
  const [onglet, id] = x.module;
  const existe = onglet === "comptabilite" ? COMPTA.some((m) => m.id === id)
    : !!(ctx.window.COURS[onglet] && ctx.window.COURS[onglet].parties.some((p) => p.modules.some((m) => m.id === id)));
  if (!existe) erreur(`jeu : la fonction ${k} renvoie vers un module inexistant (${onglet}/${id})`);
}
const idsEv = new Set();
ctx.window.JEU_EVENEMENTS.forEach((e) => { if (idsEv.has(e.id)) erreur(`jeu : événement ${e.id} en double`); idsEv.add(e.id); });
for (const secteur of Object.keys(JD.secteurs)) {
  for (const graine of [7, 4242]) {
    const auto = {};
    ["nom", "marque", "zone", "forme", "associes", "partJoueur", "local", "equipement", "vehicule", "effectif", "salaire", "remuneration", "stockCible", "capital", "titres", "liberation", "emprunt", "duree"].forEach((c) => { auto[c] = true; });
    const r = JM.creer({ auto, secteur }, graine);
    if (!r.ok) { erreur(`jeu ${secteur} : création refusée (${r.erreurs.join(" ; ")})`); continue; }
    const st = r.partie;
    let garde = 0;
    while (!st.fin && garde++ < 60) JM.avancer(st);
    if (!st.fin) erreur(`jeu ${secteur} : la partie ne se termine pas`);
    partiesJeu++;
    st.journal.forEach((e) => {
      let d = 0, c = 0;
      e.lignes.forEach(([cpt, deb, cre]) => {
        if (!comptesPCG.has(cpt)) erreur(`jeu ${secteur} : compte ${cpt} absent du PCG (${e.libelle})`);
        d += deb || 0; c += cre || 0;
      });
      if (Math.round(d * 100) !== Math.round(c * 100)) erreur(`jeu ${secteur} : écriture déséquilibrée (${e.libelle})`);
    });
    const et = JM.etats(st);
    if (Math.abs(et.bilan.totalActif - et.bilan.totalPassif) > 1) erreur(`jeu ${secteur} : bilan déséquilibré de ${Math.round(et.bilan.totalActif - et.bilan.totalPassif)} €`);
  }
}

// ---------- 3. Sécurité ----------
const html = lire("index.html");
const csp = (html.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/) || [])[1];
if (!csp) erreur("index.html : politique de sécurité du contenu absente");
else {
  for (const d of ["default-src 'none'", "script-src 'self'", "style-src 'self'", "object-src 'none'", "base-uri 'none'"]) {
    if (!csp.includes(d)) erreur(`index.html : la politique de sécurité doit contenir ${d}`);
  }
  // Seule exception : l'adresse du projet Supabase (espace utilisateur), dans connect-src uniquement
  const cfg = {}; vm.runInContext(lire("js/config.js"), vm.createContext({ window: cfg }));
  const urlCompte = (cfg.CONFIG_COMPTES || {}).url || "";
  if (urlCompte && !/^https:\/\/[a-z0-9]+\.supabase\.co$/.test(urlCompte)) erreur("js/config.js : l’adresse doit être de la forme https://<identifiant>.supabase.co, sans barre finale");
  const connect = (csp.match(/connect-src ([^;]+)/) || [])[1] || "";
  const attendu = urlCompte ? `'self' ${urlCompte}` : "'self'";
  if (connect.trim() !== attendu) erreur(`index.html : connect-src doit valoir « ${attendu} » d’après js/config.js`);
  if (/unsafe-(inline|eval)|\*/.test(csp) || /https?:/.test(csp.replace(/connect-src [^;]+/, ""))) erreur("index.html : la politique de sécurité ne doit autoriser ni code en ligne ni autre site");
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
console.log(`${fichiersJS.length} fichiers JavaScript, ${Object.keys(POSTES).length} postes, ${DOCUMENTS.length} documents, ${FORMULES.length} formules, ${COMPTA.length} modules de comptabilité, ${modulesCours} modules de cours, ${ecritures} écritures chiffrées, ${comptesPCG.size} comptes du PCG, ${partiesJeu} parties du jeu simulées, ${questionsEx} questions d’exercices`);
if (erreurs.length) {
  erreurs.forEach((m) => console.error("ERREUR " + m));
  console.error(`${erreurs.length} erreur(s)`);
  process.exit(1);
}
console.log("Aucune erreur.");
