/* ==========================================================================
   G.O.A.T, Gestionnaire Of All Time — application
   Routage par hash :
     #/                              accueil
     #/comptabilite/<module>/<n>     bases et écritures comptables
     #/documents                     sommaire des documents
     #/doc/<docId>/<posteId>         un document, avec la fiche d'un poste ouverte
     #/exercices/<theme>/<serie>     exercices : énoncés sur les documents (finance),
                                     séries de QCM et cas pratiques par thème
     #/droit/<module>, #/management/<module>   cours
     #/jeu/<écran>/<onglet>          jeu de gestion (js/jeu.js)
     #/compte                        espace utilisateur (js/compte.js)
     #/formules                      formulaire alphabétique
     #/pcg/<compte>                  plan comptable général
   Les montants ne sont visibles qu'après un clic sur le bouton EXEMPLE
   (classe "show-example" sur <body>).
   ========================================================================== */
(function () {
  "use strict";

  // Le site refuse de s'afficher à l'intérieur d'une page d'un autre site
  // (protection contre le détournement de clics ; GitHub Pages ne permet pas
  // d'envoyer l'en-tête frame-ancestors).
  if (window.top !== window.self) {
    document.documentElement.textContent = "";
    try { window.top.location.replace(window.self.location.href); } catch (e) { /* navigation bloquée par le cadre */ }
    return;
  }

  const DOCS = window.DOCUMENTS;
  const POSTES = window.POSTES;
  const ENT = window.ENTREPRISE;
  const app = document.getElementById("app");
  const exampleBtn = document.getElementById("example-toggle");
  const correctionBtn = document.getElementById("correction-toggle");

  /* ---------- Utilitaires ---------- */
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = (s) => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const nl2br = (s) => esc(s).replace(/\n/g, "<br>");
  const docById = (id) => DOCS.find((d) => d.id === id);

  const nf1 = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 1 });
  const nf2 = new Intl.NumberFormat("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const nf4 = new Intl.NumberFormat("fr-FR", { minimumFractionDigits: 4, maximumFractionDigits: 4 });

  function fmt(v, f) {
    if (v === null || v === undefined) return "";
    const sign = v < 0 ? "−" : "";
    const a = Math.abs(v);
    switch (f) {
      case "pct": return sign + nf1.format(a) + " %";
      case "j": return sign + nf1.format(a) + " j";
      case "x": return sign + nf2.format(a);
      case "x4": return sign + nf4.format(a);
      case "ans": return sign + nf2.format(a) + " ans";
      default: return sign + nf1.format(a);
    }
  }

  /* ---------- Index : documents dans lesquels apparaît chaque poste ---------- */
  function eachLine(doc, fn) {
    (doc.colonnes || []).forEach((c) => c.sections.forEach((s) => s.lignes.forEach(fn)));
    if (doc.tableau) doc.tableau.lignes.forEach(fn);
    (doc.synthese || []).forEach((s) => s.lignes.forEach(fn));
  }
  const OCC = {};
  DOCS.forEach((doc) => eachLine(doc, (l) => {
    OCC[l.p] = OCC[l.p] || [];
    if (!OCC[l.p].includes(doc.id)) OCC[l.p].push(doc.id);
  }));
  const firstLine = (doc, p) => { let found = null; eachLine(doc, (l) => { if (!found && l.p === p) found = l; }); return found; };

  function posteHref(id, currentDoc) {
    const docs = OCC[id] || [];
    if (currentDoc && docs.includes(currentDoc)) return `#/doc/${currentDoc}/${id}`;
    return docs.length ? `#/doc/${docs[0]}/${id}` : null;
  }

  /* ---------- Bouton EXEMPLE ---------- */
  let showExample = false;
  function applyExample() {
    document.body.classList.toggle("show-example", showExample);
    exampleBtn.setAttribute("aria-pressed", String(showExample));
    exampleBtn.title = showExample ? "Masquer les montants de l’exemple" : "Afficher les montants d’une entreprise exemple";
  }
  exampleBtn.addEventListener("click", () => { showExample = !showExample; applyExample(); });

  let showCorrection = false;
  function applyCorrection() {
    document.body.classList.toggle("show-correction", showCorrection);
    correctionBtn.setAttribute("aria-pressed", String(showCorrection));
    correctionBtn.title = showCorrection ? "Masquer la correction" : "Afficher la correction de l’exercice";
  }
  correctionBtn.addEventListener("click", () => {
    showCorrection = !showCorrection;
    applyCorrection();
    const corr = document.getElementById("x-correction") || document.getElementById("x-cas");
    if (showCorrection && corr) corr.scrollIntoView({ block: "start" });
  });

  /* Panneau de détail en pleine page */
  let panelFull = false;
  function applyPanelFull(panel, open) {
    panel.classList.toggle("is-full", open && panelFull);
    document.body.classList.toggle("panel-full", open && panelFull);
    const b = panel.querySelector(".expand");
    if (b) b.textContent = panelFull ? "Réduire" : "Plein écran";
  }

  /* ======================================================================
     SOMMAIRE
     ====================================================================== */
  /* ======================================================================
     ACCUEIL
     ====================================================================== */
  const TITRE_SITE = "G.O.A.T";
  const NOM_COMPLET = "Gestionnaire Of All Time";
  const MATIERES = [
    { id: "comptabilite", titre: "Comptabilité", href: "#/comptabilite" },
    { id: "documents", titre: "Finance d’entreprise", href: "#/documents" },
    { id: "droit", titre: "Droit", href: "#/droit" },
    { id: "management", titre: "Management", href: "#/management" },
    { id: "controle", titre: "Contrôle de gestion", href: "#/controle" }
  ];

  function renderAccueil() {
    currentDoc = null;
    const parcours = [
      ["#/cours", "Cours", "Comptabilité, finance d’entreprise, droit, management et contrôle de gestion."],
      ["#/exercices", "Exercices", "Questions corrigées, cas pratiques et énoncés à exporter vers Excel."],
      ["#/jeu", "Jeu de gestion", "Créez votre entreprise et dirigez-la pendant un an."],
      ["#/formules", "Formules", `Les ${FORMULES_ALL.length} formules de la finance d’entreprise, classées par thème.`],
      ["#/pcg", "Plan comptable général", `Les ${PCGD.comptes.length} comptes du plan officiel, avec leur fonctionnement.`]
    ];
    app.innerHTML = `
      <div class="accueil">
        <section class="hero container">
          <div class="hero-texte">
            <h1>${esc(TITRE_SITE)}</h1>
            <p class="hero-sous-titre">${esc(NOM_COMPLET)}</p>
            <p class="hero-lead">Apprendre la gestion d’entreprise, de la première écriture comptable à la direction d’une société.</p>
            <div class="search hero-search" role="search">
              <input id="home-search" type="search" autocomplete="off" placeholder="Rechercher : BFR, compte 512, SAS, licenciement…" aria-label="Rechercher dans le site">
              <ul class="search-results" id="home-results" role="listbox"></ul>
            </div>
            <div class="hero-actions">
              <a class="btn btn-primary" href="#/cours">Commencer les cours</a>
              <a class="btn" href="#/jeu">Jouer</a>
            </div>
          </div>
        </section>

        <section class="container accueil-section" aria-label="Rubriques du site">
          <ul class="parcours">
            ${parcours.map(([href, titre, texte]) => `
              <li><a href="${href}">
                <span class="parcours-titre">${esc(titre)}</span>
                <span class="parcours-texte">${esc(texte)}</span>
                <span class="parcours-lien">Ouvrir</span>
              </a></li>`).join("")}
          </ul>
        </section>

        <footer class="pied">
          <div class="container pied-inner">
            <div>
              <p class="pied-titre">${esc(TITRE_SITE)}, ${esc(NOM_COMPLET)}</p>
              <p class="pied-texte">Plan de comptes conforme au règlement ANC n° 2014-03, version consolidée au 1er janvier 2026. Les entreprises des exemples sont fictives.</p>
            </div>
            <nav class="pied-nav" aria-label="Plan du site">
              <a href="#/cours">Cours</a><a href="#/exercices">Exercices</a><a href="#/jeu">Jeu de gestion</a><a href="#/formules">Formules</a><a href="#/pcg">Plan comptable général</a><a href="#/compte">Mon compte</a>
            </nav>
          </div>
        </footer>
      </div>`;
    setupHomeSearch(true);
    window.scrollTo(0, 0);
  }

  function setupHomeSearch(globale) {
    const input = document.getElementById("home-search");
    const list = document.getElementById("home-results");
    let active = -1;
    const entries = Object.entries(POSTES).filter(([id]) => OCC[id]);

    function update() {
      const q = norm(input.value.trim());
      active = -1;
      if (!q) { list.innerHTML = ""; return; }
      const res = entries
        .map(([id, p]) => {
          const n = norm(p.nom);
          const score = n.startsWith(q) ? 0 : n.split(/[\s(’'-]+/).some((w) => w.startsWith(q)) ? 1 : n.includes(q) ? 2 : norm(p.definition).includes(q) ? 3 : -1;
          return { id, p, score };
        })
        .filter((r) => r.score >= 0)
        .map((r) => ({ score: r.score, nom: r.p.nom, href: posteHref(r.id), info: "Poste : " + OCC[r.id].map((d) => docById(d).titre).join(", ") }));
      if (globale) {
        const numero = /^\d+$/.test(q);
        PCGD.comptes.forEach(([n, nom]) => {
          const nn = norm(nom);
          const score = numero ? (n === q ? 0 : n.startsWith(q) ? 1 + (n.length - q.length) * 0.1 : -1)
            : nn.startsWith(q) ? 1.5 : nn.split(/[\s(’'-]+/).some((w) => w.startsWith(q)) ? 2.5 : -1;
          if (score >= 0) res.push({ score, nom: n + " " + nom, href: "#/pcg/" + n, info: "Compte du PCG" });
        });
        USAGES.forEach((u) => {
          const nt = norm(u.titre);
          const score = numero ? (u.comptes.includes(q) ? 2 : -1) : nt.startsWith(q) ? 1.2 : nt.split(/[\s(’'-]+/).some((w) => w.startsWith(q)) ? 2.2 : -1;
          if (score >= 0) res.push({ score, nom: u.titre, href: `#/comptabilite/${u.module.id}/${u.k}`, info: "Écriture : " + u.module.titre });
        });
        if (!numero) Object.keys(COURS).forEach((o) => coursModules(o).forEach(({ m, p }) => {
          const scoreDe = (t) => { const n = norm(t); return n.startsWith(q) ? 0 : n.split(/[\s(’'-]+/).some((w) => w.startsWith(q)) ? 1 : -1; };
          const sm = scoreDe(m.titre);
          if (sm >= 0) res.push({ score: 1.3 + sm, nom: m.titre, href: `#/${o}/${m.id}`, info: "Cours : " + p.titre });
          m.sections.forEach((s, i) => {
            const ss = scoreDe(s.titre);
            if (ss >= 0) res.push({ score: 1.4 + ss, nom: s.titre, href: `#/${o}/${m.id}/${i + 1}`, info: p.titre + " : " + m.titre });
          });
        }));
      }
      res.sort((a, b) => a.score - b.score || a.nom.localeCompare(b.nom, "fr"));
      const top = res.slice(0, globale ? 12 : 10);
      list.innerHTML = top.length
        ? top.map((r) => `<li><a href="${r.href}"><span>${esc(r.nom)}</span><small>${esc(r.info)}</small></a></li>`).join("")
        : `<li class="empty">Aucun résultat pour « ${esc(input.value)} ».</li>`;
    }
    input.addEventListener("input", update);
    input.addEventListener("keydown", (e) => {
      const links = [...list.querySelectorAll("a")];
      if (!links.length) return;
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        active = (active + (e.key === "ArrowDown" ? 1 : -1) + links.length) % links.length;
        links.forEach((a, i) => a.classList.toggle("is-active", i === active));
      } else if (e.key === "Enter") {
        e.preventDefault();
        location.hash = links[Math.max(active, 0)].getAttribute("href");
      }
    });
  }

  /* ======================================================================
     DOCUMENT
     ====================================================================== */
  let currentDoc = null;

  function rowHTML(l) {
    const p = POSTES[l.p];
    return `<button type="button" class="row${l.t ? " row--" + l.t : ""}" data-p="${l.p}">
      <span class="row-label">${esc(l.label || p.nom)}</span>
      <span class="row-value${l.v < 0 ? " neg" : ""}">${fmt(l.v, l.f)}</span>
    </button>`;
  }

  const sectionsHTML = (sections, natureColonne) => sections.map((s) => {
    const nat = s.titre ? window.Couleurs.titre(s.titre, natureColonne) : null;
    return `
    <div class="section">
      ${s.titre ? `<h3 class="section-title${nat ? " c-" + nat : ""}">${esc(s.titre)}</h3>` : ""}
      ${s.lignes.map(rowHTML).join("")}
    </div>`;
  }).join("");

  function tableauHTML(t) {
    return `<div class="table-wrap">
      <div class="multi n-${t.entetes.length}">
        <div class="row row-head">
          <span class="row-label">En ${esc(ENT.unite)}</span>
          ${t.entetes.map((h) => `<span class="row-value">${esc(h)}</span>`).join("")}
        </div>
        ${t.lignes.map((l) => `
          <button type="button" class="row${l.t ? " row--" + l.t : ""}" data-p="${l.p}">
            <span class="row-label">${esc(l.label || POSTES[l.p].nom)}</span>
            ${l.v.map((v) => `<span class="row-value${v < 0 ? " neg" : ""}">${v === null ? "" : fmt(v, l.f)}</span>`).join("")}
          </button>`).join("")}
      </div>
    </div>`;
  }

  // Un document est en couleur si l'un de ses titres de colonne ou de section a une nature
  const docEnCouleur = (doc) => (doc.colonnes || []).some((c) => (c.titre && window.Couleurs.titre(c.titre)) || c.sections.some((x) => x.titre && window.Couleurs.titre(x.titre, "actif")));

  /* Finance d'entreprise : chaque document est un module en trois parties.
     #/doc/<id>            Présentation
     #/doc/<id>/document   Le document (tableau cliquable) ; #/doc/<id>/<poste> l'ouvre sur la fiche du poste
     #/doc/<id>/postes     Les postes du document */
  const DOC_PARTIES = [["", "Présentation"], ["document", "Le document"], ["postes", "Les postes du document"]];
  const partieDoc = (x) => (x === "postes" ? 2 : x === "document" || POSTES[x] ? 1 : 0);
  let currentDocPartie = -1;

  function postesDuDoc(doc) {
    const ids = [];
    eachLine(doc, (l) => { if (l.p && POSTES[l.p] && !ids.includes(l.p)) ids.push(l.p); });
    return ids;
  }

  function renderDoc(docId, sousPartie) {
    const doc = docById(docId) || DOCS[0];
    docId = doc.id;
    const k = partieDoc(sousPartie);
    const posteId = k === 1 && POSTES[sousPartie] ? sousPartie : null;

    if (currentDoc !== docId || currentDocPartie !== k || (k === 1 && !document.getElementById("panel"))) {
      currentDoc = k === 1 ? docId : null;
      currentDocPartie = k;
      const idx = DOCS.indexOf(doc), suivant = DOCS[idx + 1];
      const groupes = [];
      DOCS.forEach((d) => {
        let g = groupes.find((x) => x.titre === d.groupe);
        if (!g) groupes.push((g = { titre: d.groupe, items: [] }));
        g.items.push({ href: `#/doc/${d.id}`, titre: d.titre, actif: d.id === docId });
      });
      const onglets = DOC_PARTIES.map(([x, t], i) => ({ titre: t, href: `#/doc/${docId}${x ? "/" + x : ""}`, actif: i === k }));
      let contenu;
      if (k === 0) {
        const cols = (doc.colonnes || []).filter((c) => c.titre);
        contenu = `<section class="cpt-section">
            <h3 class="cpt-h">Comment il se lit</h3>
            ${cols.length ? `<dl class="cpt-dl">${cols.map((c) => `<dt>${esc(c.titre)}</dt><dd>${esc(c.sections.map((x) => x.titre).filter(Boolean).join(", "))}.</dd>`).join("")}</dl>`
              : `<p class="cpt-p">${esc(doc.sousTitre)}.</p>`}
            ${doc.explications ? explicationsHTML(doc) : ""}
            <p class="cpt-postes">S’entraîner : <a class="link" href="#/exercices/finance/document/${docId}">exercice sur ce document</a>.</p>
          </section>`;
      } else if (k === 1) {
        const cols = doc.colonnes || [];
        contenu = `<div class="doc-corps">
            <div class="doc-infos">
              <p class="how">Cliquez sur une ligne pour ouvrir sa fiche.</p>
              ${docEnCouleur(doc) ? window.Couleurs.legende(true) : ""}
              <p class="example-note">Montants de l’exemple : ${esc(ENT.nom)}, ${esc(ENT.exercice)}, en milliers d’euros.${doc.exempleNote ? " " + esc(doc.exempleNote) : ""}</p>
            </div>
            ${doc.simulateur === "emprunt" ? simulateurHTML() : ""}
            ${doc.tableau ? tableauHTML(doc.tableau) : `
              <div class="statement${cols.length > 1 ? " cols-2" : ""}">
                ${cols.map((c) => {
                  const nat = c.titre ? window.Couleurs.titre(c.titre) : null;
                  return `
                  <div class="column">
                    ${c.titre ? `<h2 class="column-title${nat ? " c-" + nat : ""}">${esc(c.titre)}</h2>` : ""}
                    ${sectionsHTML(c.sections, nat)}
                  </div>`;
                }).join("")}
              </div>`}
            ${doc.synthese ? `<div class="synthese">${sectionsHTML(doc.synthese)}</div>` : ""}
          </div>`;
      } else {
        contenu = `<section class="cpt-section">
            <dl class="cpt-dl doc-postes">${postesDuDoc(doc).map((id) => {
              const x = POSTES[id];
              return `<dt><a class="link" href="#/doc/${docId}/${id}">${esc(x.nom)}</a></dt>
                <dd>${esc(x.definition)}${x.formule ? `<span class="formula">${esc(x.formule)}</span>` : ""}</dd>`;
            }).join("")}</dl>
          </section>`;
      }
      app.innerHTML = pageLaterale({
        classe: k === 1 ? "lat-doc" : "",
        avant: navMatieres("documents"),
        groupes,
        titre: doc.titre,
        chapeau: k === 0 ? `<p class="lat-chapeau">${esc(doc.description)}</p>` : "",
        onglets,
        contenu,
        pied: piedModule(onglets, k, "documents", docId, suivant && { href: `#/doc/${suivant.id}`, titre: suivant.titre }),
        apres: k === 1 ? `<aside class="panel" id="panel" aria-live="polite"></aside>` : ""
      });

      if (k === 1) {
        if (doc.simulateur === "emprunt") setupSimulateur();
        app.querySelector(".doc-corps").addEventListener("click", (e) => {
          const row = e.target.closest("[data-p]");
          if (!row) return;
          const p = row.dataset.p;
          location.hash = (location.hash.split("/")[3] || "") === p ? `#/doc/${docId}/document` : `#/doc/${docId}/${p}`;
        });
      }
      apresRendu();
    }
    if (k === 1) select(doc, posteId);
  }

  /* ---------- Tableau d'emprunt : explications et simulateur ---------- */
  function explicationsHTML(doc) {
    return `<section class="explain">
      <h2>Les modalités de remboursement</h2>
      <dl>
        ${doc.explications.map(([id, texte]) => `
          <dt><button type="button" class="link" data-p="${id}">${esc(POSTES[id].nom)}</button></dt>
          <dd>${esc(texte)}</dd>`).join("")}
      </dl>
    </section>`;
  }

  const sim = { montant: 500000, taux: 4, duree: 5, mode: "annuite", freq: 1 };
  let simText = {};
  const eur = new Intl.NumberFormat("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const euro = (v) => eur.format(Math.abs(v) < 0.005 ? 0 : v) + " €";

  function simulateurHTML() {
    const E = window.Emprunt;
    return `<section class="sim">
      <h2>Simulateur de l’exemple</h2>
      <p class="sim-intro">Modifiez la modalité, le montant, le taux ou la durée : le tableau d’emprunt se recalcule immédiatement. Les valeurs proposées au départ correspondent aux 500 k€ empruntés par la ${esc(ENT.nom)} pendant l’exercice.</p>
      <div class="sim-controls">
        <label>Modalité de remboursement
          <select id="sim-mode">${Object.entries(E.MODES).map(([k, v]) => `<option value="${k}" ${k === sim.mode ? "selected" : ""}>${esc(v)}</option>`).join("")}</select>
        </label>
        <label>Montant emprunté (€)
          <input id="sim-montant" type="number" min="100" max="1000000000" step="1000" value="${sim.montant}">
        </label>
        <label>Taux d’intérêt annuel (%)
          <input id="sim-taux" type="number" min="0" max="50" step="0.05" value="${sim.taux}">
        </label>
        <label>Durée (années)
          <input id="sim-duree" type="number" min="1" max="40" step="1" value="${sim.duree}">
        </label>
        <label>Périodicité des échéances
          <select id="sim-freq">${Object.entries(E.PERIODICITES).map(([k, v]) => `<option value="${k}" ${+k === sim.freq ? "selected" : ""}>${esc(v)}</option>`).join("")}</select>
        </label>
      </div>
      <p class="sim-error" id="sim-error" hidden>Vérifiez les paramètres : le montant doit être positif, le taux compris entre 0 et 50 %, la durée entre 1 et 40 ans.</p>
      <div id="sim-table" class="table-wrap"></div>
    </section>`;
  }

  function setupSimulateur() {
    ["sim-mode", "sim-montant", "sim-taux", "sim-duree", "sim-freq"].forEach((id) =>
      document.getElementById(id).addEventListener("input", updateSimulateur));
    updateSimulateur();
  }

  function updateSimulateur() {
    const E = window.Emprunt;
    const montant = parseFloat(document.getElementById("sim-montant").value);
    const taux = parseFloat(document.getElementById("sim-taux").value);
    const duree = parseInt(document.getElementById("sim-duree").value, 10);
    const ok = montant > 0 && taux >= 0 && taux <= 50 && duree >= 1 && duree <= 40;
    document.getElementById("sim-error").hidden = ok;
    const box = document.getElementById("sim-table");
    if (!ok) { box.innerHTML = ""; return; }
    Object.assign(sim, { montant, taux, duree, mode: document.getElementById("sim-mode").value, freq: +document.getElementById("sim-freq").value });

    const t = E.tableau(sim.montant, sim.taux, sim.duree, sim.mode, sim.freq);
    const per = { 1: "Année", 2: "Semestre", 4: "Trimestre", 12: "Mois" }[sim.freq];
    const nomAnnuite = sim.freq === 12 ? "Mensualité" : sim.freq === 1 ? "Annuité" : "Échéance";
    const th = (id, label) => `<th><button type="button" class="link" data-p="${id}">${label}</button></th>`;
    box.innerHTML = `<table class="sim-table">
      <thead><tr><th>${per}</th>${th("crd_debut", "Capital dû en début")}${th("interets_emprunt", "Intérêts")}${th("amortissement_emprunt", "Amortissement")}${th("annuite_emprunt", nomAnnuite)}${th("crd_fin", "Capital dû en fin")}</tr></thead>
      <tbody>${t.lignes.map((l) => `<tr><td>${l.periode}</td><td>${euro(l.debut)}</td><td>${euro(l.interets)}</td><td>${euro(l.amort)}</td><td>${euro(l.annuite)}</td><td>${euro(l.fin)}</td></tr>`).join("")}</tbody>
      <tfoot><tr><td>Total</td><td></td><td>${euro(t.totalInterets)}</td><td>${euro(sim.montant)}</td><td>${euro(t.totalAnnuites)}</td><td></td></tr></tfoot>
    </table>`;

    const tauxTxt = sim.freq === 1 ? `${nf2s(sim.taux)} % par an`
      : `${nf2s(sim.taux)} % par an, soit ${nf4s(t.tauxPeriode)} % par ${per.toLowerCase()}`;
    simText = {
      montant_emprunte: euro(sim.montant),
      taux_interet: tauxTxt,
      duree_emprunt: `${sim.duree} an${sim.duree > 1 ? "s" : ""}, soit ${t.n} échéance${t.n > 1 ? "s" : ""}`,
      emprunt_annuites_constantes: sim.mode === "annuite" ? "Modalité retenue" : "",
      emprunt_amortissement_constant: sim.mode === "amortissement" ? "Modalité retenue" : "",
      emprunt_in_fine: sim.mode === "infine" ? "Modalité retenue" : "",
      crd_debut: "Première échéance : " + euro(t.lignes[0].debut),
      interets_emprunt: "Première échéance : " + euro(t.lignes[0].interets),
      amortissement_emprunt: "Première échéance : " + euro(t.lignes[0].amort),
      annuite_emprunt: (t.annuiteConstante !== null ? "Constante : " : "Première échéance : ") + euro(t.lignes[0].annuite),
      crd_fin: "Première échéance : " + euro(t.lignes[0].fin),
      cout_total_credit: euro(t.totalInterets),
      total_annuites: euro(t.totalAnnuites)
    };
    const short = { emprunt_annuites_constantes: "retenue", emprunt_amortissement_constant: "retenue", emprunt_in_fine: "retenue" };
    app.querySelectorAll(".row[data-p]").forEach((r) => {
      const v = r.querySelector(".row-value");
      const id = r.dataset.p;
      if (!v || !(id in simText)) return;
      v.textContent = short[id] ? (simText[id] ? "Modalité retenue" : "") : simText[id].replace("Première échéance : ", "");
      v.classList.toggle("is-text", !!short[id] || id === "taux_interet" || id === "duree_emprunt");
    });
    const amt = document.querySelector("[data-sim-amount]");
    if (amt) amt.textContent = simText[amt.dataset.simAmount] || "";
  }
  const nf2s = (x) => new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 2 }).format(x);
  const nf4s = (x) => new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 4 }).format(x);

  function select(doc, posteId) {
    const related = new Set(posteId ? (POSTES[posteId].relations || []).map((r) => r[0]) : []);
    app.querySelectorAll(".row[data-p]").forEach((r) => {
      r.classList.toggle("is-selected", r.dataset.p === posteId);
      r.classList.toggle("is-related", r.dataset.p !== posteId && related.has(r.dataset.p));
      r.setAttribute("aria-pressed", r.dataset.p === posteId ? "true" : "false");
    });

    const panel = document.getElementById("panel");
    panel.classList.toggle("is-open", !!posteId);
    document.body.classList.toggle("panel-ouvert", !!posteId);
    panel.innerHTML = posteId ? panelHTML(doc, posteId) : emptyPanelHTML(doc);
    panel.scrollTop = 0;

    applyPanelFull(panel, !!posteId);
    if (posteId) {
      panel.querySelector(".close").addEventListener("click", () => { location.hash = `#/doc/${doc.id}/document`; });
      panel.querySelector(".expand").addEventListener("click", () => { panelFull = !panelFull; applyPanelFull(panel, true); panel.scrollTop = 0; });
      const row = app.querySelector(`.row[data-p="${posteId}"]`);
      if (row && window.innerWidth > 900) {
        const r = row.getBoundingClientRect();
        if (r.top < 70 || r.bottom > window.innerHeight) row.scrollIntoView({ block: "center" });
      }
    }
  }

  function emptyPanelHTML(doc) {
    return `<div class="panel-empty">
      <h2>Aucun poste sélectionné</h2>
      <p>Choisissez une ligne du document « ${esc(doc.titre)} » pour afficher ici sa définition, son calcul, son objectif et ses relations avec les autres postes.</p>
    </div>`;
  }

  function panelHTML(doc, id) {
    const p = POSTES[id];
    const line = firstLine(doc, id);
    let amount = "";
    if (doc.simulateur) {
      amount = simText[id] ? `<div class="amount" data-sim-amount="${id}">${simText[id]}</div>` : "";
    } else if (line) {
      if (Array.isArray(line.v)) {
        const heads = doc.tableau.entetes;
        amount = `<div class="amount amount-series">${line.v.map((v, i) => v === null ? "" : `${esc(heads[i])} : ${fmt(v, line.f)}`).filter(Boolean).join("<br>")}</div>`;
      } else {
        amount = `<div class="amount">${fmt(line.v, line.f)}${line.f ? "" : `<small>${esc(ENT.unite)}</small>`}</div>`;
      }
    }

    const relations = (p.relations || [])
      .filter(([rid]) => POSTES[rid])
      .map(([rid, note]) => {
        const href = posteHref(rid, doc.id);
        const name = esc(POSTES[rid].nom);
        return `<li>${href ? `<a href="${href}">${name}</a>` : name}${note ? `<span>${esc(note)}</span>` : ""}</li>`;
      }).join("");

    const autres = (OCC[id] || []).filter((d) => d !== doc.id)
      .map((d) => `<a href="#/doc/${d}/${id}">${esc(docById(d).titre)}</a>`).join(", ");

    return `<div class="panel-inner">
      <div class="panel-top">
        <h2>${esc(p.nom)}</h2>
        <div class="panel-actions">
          <button class="expand" type="button">Plein écran</button>
          <button class="close" type="button">Fermer</button>
        </div>
      </div>
      ${amount}

      <section class="block">
        <h3>Définition</h3>
        <p>${esc(p.definition)}</p>
      </section>

      <section class="block">
        <h3>Calcul</h3>
        ${p.formule ? `<div class="formula">${nl2br(p.formule)}</div>` : `<p>Ce poste ne se calcule pas : son montant est relevé directement dans la comptabilité.</p>`}
        ${p.exemple ? `<p class="example"><b>Avec l’exemple :</b>${esc(p.exemple)}</p>` : ""}
        ${p.comptes ? `<p class="comptes">Plan comptable général : ${esc(p.comptes)}.</p>` : ""}
      </section>

      <section class="block">
        <h3>Objectif</h3>
        <p>${esc(p.objectif)}</p>
      </section>

      ${relations ? `<section class="block"><h3>Relations avec les autres postes</h3><ul class="relations">${relations}</ul></section>` : ""}

      ${autres ? `<section class="block"><h3>Autres documents</h3><p class="doc-links">Ce poste figure aussi dans : ${autres}.</p></section>` : ""}
    </div>`;
  }

  /* ======================================================================
     FORMULES
     ====================================================================== */
  function buildFormules() {
    const out = [];
    const seen = new Set();
    Object.entries(POSTES).forEach(([id, p]) => {
      if (!p.formule) return;
      out.push({ nom: p.nom, formule: p.formule, note: p.definition, poste: id, categorie: OCC[id] ? docById(OCC[id][0]).titre : "" });
      seen.add(norm(p.nom));
    });
    window.FORMULES.forEach((f) => { if (!seen.has(norm(f.nom))) out.push(f); });
    return out.sort((a, b) => a.nom.localeCompare(b.nom, "fr", { sensitivity: "base" }));
  }
  const FORMULES_ALL = buildFormules();

  function highlight(text, q) {
    const safe = esc(text);
    if (!q) return safe.replace(/\n/g, "<br>");
    const nText = norm(safe);
    let out = "", i = 0;
    for (;;) {
      const k = nText.indexOf(q, i);
      if (k < 0) { out += safe.slice(i); break; }
      out += safe.slice(i, k) + "<mark>" + safe.slice(k, k + q.length) + "</mark>";
      i = k + q.length;
    }
    return out.replace(/\n/g, "<br>");
  }

  // Formules : un thème affiché à la fois, la recherche porte sur toutes les formules
  const slug = (s) => norm(s).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const F_GROUPES = (() => {
    const docs = DOCS.map((d) => d.titre).filter((t) => FORMULES_ALL.some((f) => f.categorie === t));
    const autres = [...new Set(FORMULES_ALL.map((f) => f.categorie).filter((c) => c && !docs.includes(c)))].sort((a, b) => a.localeCompare(b, "fr"));
    return [{ titre: "Thèmes", cats: autres }, { titre: "Postes des documents", cats: docs }];
  })();
  const F_CATS = F_GROUPES.flatMap((g) => g.cats);

  function formuleHTML(f, q, avecTheme) {
    const href = f.poste ? posteHref(f.poste) : null;
    return `<article class="f-entry">
      <h3>${highlight(f.nom, q)}${avecTheme && f.categorie ? `<span class="f-cat">${esc(f.categorie)}</span>` : ""}</h3>
      <div>
        <div class="formula">${highlight(f.formule, q)}</div>
        ${f.note ? `<p>${highlight(f.note, q)}</p>` : ""}
        ${href ? `<a class="f-link" href="${href}">Voir ce poste dans son document</a>` : ""}
      </div>
    </article>`;
  }

  let fRecherche = "";
  function renderFormules(catSlug) {
    currentDoc = null;
    const cat = F_CATS.find((c) => slug(c) === catSlug) || F_CATS[0];
    app.innerHTML = pageLaterale({
      avant: `<div class="search lat-recherche" role="search">
          <input id="f-search" type="search" autocomplete="off" placeholder="Rechercher une formule : rentabilité, actualisation…" aria-label="Rechercher une formule" value="${esc(fRecherche)}">
        </div>`,
      groupes: F_GROUPES.map((g) => ({ titre: g.titre, items: g.cats.map((c) => ({ href: `#/formules/${slug(c)}`, titre: c, actif: c === cat })) })),
      titre: cat,
      contenu: `<div id="f-list"></div>`
    });
    const input = document.getElementById("f-search");
    const list = document.getElementById("f-list");
    const h1 = app.querySelector(".lat-h1");
    function update() {
      fRecherche = input.value;
      const q = norm(input.value.trim());
      if (!q) {
        h1.textContent = cat;
        list.innerHTML = FORMULES_ALL.filter((f) => f.categorie === cat).map((f) => formuleHTML(f, "", false)).join("");
        return;
      }
      const items = FORMULES_ALL.filter((f) => norm(f.nom + " " + f.formule + " " + (f.note || "") + " " + (f.categorie || "")).includes(q));
      h1.textContent = items.length ? `${items.length} formule${items.length > 1 ? "s" : ""} trouvée${items.length > 1 ? "s" : ""}` : "Aucune formule trouvée";
      list.innerHTML = items.length ? items.map((f) => formuleHTML(f, q, true)).join("")
        : `<p class="no-result">Aucune formule ne correspond à « ${esc(input.value)} ».</p>`;
    }
    input.addEventListener("input", update);
    // Choisir un thème efface la recherche en cours
    app.querySelectorAll(".lat-side a").forEach((a) => a.addEventListener("click", () => {
      fRecherche = "";
      if (a.getAttribute("href") === location.hash) { input.value = ""; update(); }
    }));
    update();
    apresRendu();
    return cat;
  }

  /* ======================================================================
     PLAN COMPTABLE GÉNÉRAL
     ====================================================================== */
  const PCGD = window.PCG || { classes: [], comptes: [] };
  const PCG_INDEX = {};
  PCGD.classes.forEach((c) => { PCG_INDEX[c.n] = { n: c.n, nom: c.nom, fac: 0, classe: true, enfants: [] }; });
  PCGD.comptes.forEach(([n, nom, fac]) => { PCG_INDEX[n] = { n, nom, fac, enfants: [] }; });
  // Parent = plus long préfixe existant ; profondeur = niveau dans l'arborescence
  const PCG_ORDRE = [];
  PCGD.classes.forEach((c) => PCG_ORDRE.push(c.n));
  PCGD.comptes.forEach(([n]) => {
    let parent = null;
    for (let k = n.length - 1; k >= 1 && !parent; k--) if (PCG_INDEX[n.slice(0, k)]) parent = n.slice(0, k);
    PCG_INDEX[n].parent = parent;
    if (parent) PCG_INDEX[parent].enfants.push(n);
  });
  const profondeur = (n) => { let d = 0, p = PCG_INDEX[n].parent; while (p) { d++; p = PCG_INDEX[p].parent; } return d; };
  Object.keys(PCG_INDEX).forEach((n) => { PCG_INDEX[n].d = profondeur(n); });
  const ordreArbre = [];
  const parcourir = (n) => { ordreArbre.push(n); PCG_INDEX[n].enfants.forEach(parcourir); };
  PCGD.classes.forEach((c) => parcourir(c.n));

  const court = (nom) => String(nom).replace(/\s*\(même ventilation que celle du compte \d+\)/, "").replace(/\s+si non-inscrit(e)?s dans le compte 167/, "");
  const pcgProche = (c) => { if (!/^\d+$/.test(c)) return null; for (let k = c.length; k >= 1; k--) if (PCG_INDEX[c.slice(0, k)]) return c.slice(0, k); return null; };
  const ancetres = (n) => { const out = []; let p = n; while (p) { out.unshift(p); p = PCG_INDEX[p].parent; } return out; };

  // Fonctionnement des comptes (règles générales, par préfixe le plus long)
  const SENS = {
    A: ["Compte d’actif", "Il augmente au débit et diminue au crédit. Son solde est normalement débiteur ; il figure à l’actif du bilan."],
    P: ["Compte de passif", "Il augmente au crédit et diminue au débit. Son solde est normalement créditeur ; il figure au passif du bilan."],
    CP: ["Compte de capitaux propres", "Il augmente au crédit et diminue au débit. Son solde est normalement créditeur ; il figure au passif du bilan, dans les capitaux propres."],
    CPD: ["Compte de capitaux propres à solde débiteur", "Il vient en diminution des capitaux propres. Il fonctionne au débit et présente un solde débiteur."],
    AMO: ["Compte d’amortissement ou de dépréciation", "Il vient en diminution de l’actif auquel il se rapporte. Il augmente au crédit (dotation) et diminue au débit (reprise ou sortie de l’élément). Son solde est créditeur."],
    T: ["Compte de tiers à double sens", "Son solde peut être débiteur ou créditeur. Débiteur, il représente une créance présentée à l’actif ; créditeur, une dette présentée au passif."],
    C: ["Compte de charge", "Les charges s’inscrivent au débit ; un montant au crédit correspond à une annulation ou à une correction. Son solde est débiteur et il est remis à zéro à chaque exercice."],
    PR: ["Compte de produit", "Les produits s’inscrivent au crédit ; un montant au débit correspond à une annulation ou à une correction. Son solde est créditeur et il est remis à zéro à chaque exercice."],
    RC: ["Compte de réduction de charges", "Il diminue les charges du même groupe : il fonctionne au crédit et présente un solde créditeur."],
    RP: ["Compte de réduction de produits", "Il diminue les produits du même groupe : il fonctionne au débit et présente un solde débiteur."],
    VAR: ["Compte de variation de stock", "Il enregistre l’écart entre le stock initial et le stock final. Son solde peut être débiteur ou créditeur selon le sens de la variation."],
    VI: ["Compte de virement interne", "Compte de passage entre deux comptes de trésorerie de l’entreprise. Il est soldé dès que le virement est enregistré des deux côtés."],
    LIA: ["Compte de liaison", "Il relie les comptabilités d’établissements d’une même entreprise. Les comptes de liaison se compensent dans les comptes de l’entreprise prise dans son ensemble."],
    SPE: ["Compte spécial", "Les comptes de la classe 8 enregistrent des informations hors bilan et hors compte de résultat, comme les engagements donnés et reçus."]
  };
  const sensDe = (n) => { const t = window.Couleurs.type(n); return t ? SENS[t.replace(/^VAR[CP]$/, "VAR")] : null; };
  const cc = (n) => window.Couleurs.classe(n);

  // Postes des documents rattachés à un compte (préfixe le plus long)
  const POSTES_PREFIXES = {
    "101": "capital", "104": "capitaux_propres", "105": "capitaux_propres", "106": "reserves", "11": "capitaux_propres", "12": "resultat_net",
    "13": "capitaux_propres", "14": "capitaux_propres", "15": "provisions_rc", "16": "dettes_financieres", "17": "dettes_financieres",
    "20": "immo_incorp", "21": "immo_corp", "23": "immo_corp", "26": "immo_fin", "27": "immo_fin", "28": "amortissements_cumules",
    "31": "stocks", "32": "stocks", "33": "stocks", "34": "stocks", "35": "stocks", "37": "stocks",
    "40": "dettes_fournisseurs", "41": "creances_clients", "419": "autres_dettes", "42": "dettes_fiscales_sociales", "43": "dettes_fiscales_sociales",
    "44": "dettes_fiscales_sociales", "4456": "autres_creances", "45": "autres_dettes", "46": "autres_creances", "486": "cca", "487": "pca",
    "50": "vmp", "51": "disponibilites", "519": "cbc", "53": "disponibilites",
    "601": "achats_mp", "602": "achats_mp", "6031": "variation_stock_mp", "6037": "variation_stock_marchandises", "604": "autres_achats_charges_externes",
    "606": "autres_achats_charges_externes", "607": "achats_marchandises", "61": "autres_achats_charges_externes", "62": "autres_achats_charges_externes",
    "63": "impots_taxes", "641": "salaires", "64": "charges_personnel", "645": "charges_sociales", "65": "autres_charges", "657": "vnc_cedes",
    "66": "charges_financieres", "661": "interets_emprunt", "67": "charges_exceptionnelles", "68": "dotations", "6811": "dotations_amortissements",
    "691": "participation", "695": "impot_benefices",
    "70": "chiffre_affaires", "701": "production_vendue", "706": "production_vendue", "707": "ventes_marchandises", "71": "production_stockee",
    "72": "production_immobilisee", "74": "subventions_exploitation", "757": "produits_cession", "76": "produits_financiers", "77": "produits_exceptionnels", "78": "reprises_provisions"
  };
  const posteDe = (n) => { for (let k = n.length; k >= 2; k--) { const p = POSTES_PREFIXES[n.slice(0, k)]; if (p && POSTES[p] && posteHref(p)) return p; } return null; };

  // Écritures du module Comptabilité qui utilisent chaque compte
  const USAGES = [];
  (window.COMPTA || []).forEach((m) => (m.ecritures || []).forEach((e, k) => {
    const set = new Set();
    e.exemple.ecritures.forEach((x) => x.lignes.forEach(([c]) => set.add(c)));
    e.schema.forEach((sc) => sc.forEach(([, c]) => c.split(" / ").forEach((x) => { if (/^\d+$/.test(x)) set.add(x); })));
    USAGES.push({ module: m, k: k + 1, titre: e.titre, comptes: [...set] });
  }));
  const usagesDe = (n) => USAGES.filter((u) => u.comptes.some((c) => c.startsWith(n)));

  const CLASSES_COURTES = { 1: "Capitaux", 2: "Immobilisations", 3: "Stocks", 4: "Tiers", 5: "Financiers", 6: "Charges", 7: "Produits", 8: "Spéciaux" };
  const pcgState = { q: "", classe: "", fac: true, ouverts: new Set(PCGD.classes.map((c) => c.n)), selection: null };

  function pcgVisible() {
    const q = norm(pcgState.q.trim());
    const garder = new Set();
    const ouvertsRecherche = new Set();
    const ok = (n) => {
      const x = PCG_INDEX[n];
      if (pcgState.classe && n[0] !== pcgState.classe) return false;
      if (!pcgState.fac && x.fac) return false;
      return true;
    };
    if (q) {
      const mots = q.split(/\s+/);
      ordreArbre.forEach((n) => {
        if (!ok(n) || PCG_INDEX[n].classe) return;
        const nom = norm(PCG_INDEX[n].nom);
        const trouve = /^\d+$/.test(q) ? n.startsWith(q) : mots.every((w) => nom.includes(w) || n.startsWith(w));
        if (trouve) ancetres(n).forEach((a, i, arr) => { garder.add(a); if (i < arr.length - 1) ouvertsRecherche.add(a); });
      });
      return { liste: ordreArbre.filter((n) => garder.has(n)), ouverts: ouvertsRecherche, nb: [...garder].filter((n) => !PCG_INDEX[n].classe).length, recherche: true };
    }
    const liste = ordreArbre.filter((n) => {
      if (!ok(n)) return false;
      const anc = ancetres(n).slice(0, -1);
      return anc.every((a) => pcgState.ouverts.has(a));
    });
    const nb = ordreArbre.filter((n) => ok(n) && !PCG_INDEX[n].classe).length;
    return { liste, ouverts: pcgState.ouverts, nb, recherche: false };
  }

  function surligne(texte, q) {
    const mots = norm(q.trim()).split(/\s+/).filter((w) => w && !/^\d+$/.test(w));
    if (!mots.length) return esc(texte);
    const n = norm(texte);
    const marques = new Array(texte.length).fill(false);
    mots.forEach((w) => { let i = n.indexOf(w); while (i >= 0) { for (let k = i; k < i + w.length; k++) marques[k] = true; i = n.indexOf(w, i + w.length); } });
    let out = "", dedans = false;
    for (let i = 0; i < texte.length; i++) {
      if (marques[i] !== dedans) { out += marques[i] ? "<mark>" : "</mark>"; dedans = marques[i]; }
      out += esc(texte[i]);
    }
    return out + (dedans ? "</mark>" : "");
  }

  function pcgArbreHTML() {
    const v = pcgVisible();
    document.getElementById("pcg-count").textContent = v.recherche
      ? (v.nb ? `${v.nb} compte${v.nb > 1 ? "s" : ""} correspondant${v.nb > 1 ? "s" : ""} à la recherche.` : "Aucun compte ne correspond à la recherche.")
      : `${v.nb} comptes${pcgState.classe ? " dans la classe " + pcgState.classe : ""}${pcgState.fac ? ", comptes facultatifs compris" : ", plan de comptes minimal"}.`;
    const qNum = /^\d+$/.test(pcgState.q.trim()) ? pcgState.q.trim() : "";
    return v.liste.map((n) => {
      const x = PCG_INDEX[n];
      const enfantsVisibles = x.enfants.filter((e) => pcgState.fac || !PCG_INDEX[e].fac).length;
      const ouvert = v.ouverts.has(n);
      const num = qNum && n.startsWith(qNum) ? `<mark>${esc(qNum)}</mark>${esc(n.slice(qNum.length))}` : esc(n);
      return `<div class="pcg-item${x.classe ? " is-classe" : ""}${x.fac ? " is-fac" : ""}${pcgState.selection === n ? " is-selected" : ""} d-${x.d}" data-n="${n}">
        ${enfantsVisibles && !v.recherche ? `<button type="button" class="pcg-toggle" data-toggle="${n}" aria-expanded="${ouvert}" aria-label="${ouvert ? "Replier" : "Déplier"} le compte ${n}">${ouvert ? "−" : "+"}</button>` : `<span class="pcg-toggle-vide"></span>`}
        <a class="pcg-link" href="#/pcg/${n}">
          <span class="pcg-num ${cc(n)}">${x.classe ? "Classe " + num : num}</span>
          <span class="pcg-nom">${surligne(x.nom, pcgState.q)}${x.fac ? `<span class="pcg-fac">facultatif</span>` : ""}</span>
        </a>
      </div>`;
    }).join("");
  }

  function pcgRedessiner() {
    const tree = document.getElementById("pcg-tree");
    if (tree) tree.innerHTML = pcgArbreHTML();
  }

  function pcgPanelHTML(n) {
    const x = PCG_INDEX[n];
    const cl = PCGD.classes.find((c) => c.n === n[0]);
    const sens = x.classe ? null : sensDe(n);
    const chaine = ancetres(n);
    const enfants = x.enfants;
    const poste = x.classe ? null : posteDe(n);
    const usages = n.length >= 2 ? usagesDe(n) : [];
    return `<div class="panel-inner">
      <div class="panel-top">
        <h2>${x.classe ? `<span class="${cc(n)}">Classe ${esc(n)}</span>` : `<span class="pcg-panel-num ${cc(n)}">${esc(n)}</span>`} ${esc(x.nom)}</h2>
        <div class="panel-actions">
          <button class="expand" type="button">Plein écran</button>
          <button class="close" type="button">Fermer</button>
        </div>
      </div>
      <p class="pcg-panel-classe">${esc(cl.type)}, classe ${esc(cl.n)} : ${esc(cl.nom.toLowerCase())}</p>

      ${x.classe ? `<section class="block"><h3>Contenu de la classe</h3><p>${esc(cl.description)}</p></section>` : `
      <section class="block">
        <h3>Lecture du numéro</h3>
        <ul class="pcg-chaine">${chaine.map((a) => `<li class="d-${PCG_INDEX[a].d}">${a === n ? `<b class="${cc(a)}">${esc(a)}</b> ${esc(PCG_INDEX[a].nom)}` : `<a class="${cc(a)}" href="#/pcg/${a}">${PCG_INDEX[a].classe ? "Classe " + esc(a) : esc(a)}</a> ${esc(PCG_INDEX[a].nom)}`}</li>`).join("")}</ul>
        <p class="pcg-note">Chaque chiffre ajouté précise le compte de rang supérieur. Le premier chiffre donne la classe, les deux premiers le groupe.</p>
      </section>`}

      ${sens ? `<section class="block"><h3>Fonctionnement</h3><p><b class="pcg-sens ${cc(n)}">${esc(sens[0])}.</b> ${esc(sens[1])}</p><p class="pcg-note">Règle générale ; une opération particulière peut faire apparaître un solde inhabituel.</p></section>` : ""}

      ${x.classe ? "" : `<section class="block"><h3>Statut dans le plan comptable</h3><p>${x.fac
        ? "Compte facultatif. Il est imprimé en italique dans le texte officiel : l’entreprise l’ouvre si elle a besoin de ce niveau de détail."
        : "Compte du plan de comptes minimal. Il est imprimé en caractères normaux dans le texte officiel."}</p></section>`}

      ${enfants.length ? `<section class="block"><h3>${x.classe ? "Groupes de comptes" : "Subdivisions"}</h3><ul class="relations">${enfants.map((e) => `<li><a href="#/pcg/${e}"><span class="${cc(e)}">${esc(e)}</span> ${esc(PCG_INDEX[e].nom)}</a>${PCG_INDEX[e].fac ? `<span>Facultatif</span>` : ""}</li>`).join("")}</ul></section>` : ""}

      ${usages.length ? `<section class="block"><h3>Écritures du module Comptabilité</h3><ul class="relations">${usages.map((u) => `<li><a href="#/comptabilite/${u.module.id}/${u.k}">${esc(u.titre)}</a><span>${esc(u.module.titre)}</span></li>`).join("")}</ul></section>` : ""}

      ${poste ? `<section class="block"><h3>Dans les documents</h3><p class="doc-links">Ce compte alimente le poste <a href="${posteHref(poste)}">${esc(POSTES[poste].nom)}</a>.</p></section>` : ""}
    </div>`;
  }

  function pcgSelection(n) {
    const panel = document.getElementById("panel");
    pcgState.selection = n && PCG_INDEX[n] ? n : null;
    if (pcgState.selection) {
      ancetres(n).slice(0, -1).forEach((a) => pcgState.ouverts.add(a));
      if (pcgState.classe && pcgState.classe !== n[0]) { pcgState.classe = ""; pcgFiltresSync(); }
      if (!pcgState.fac && PCG_INDEX[n].fac) { pcgState.fac = true; pcgFiltresSync(); }
    }
    pcgRedessiner();
    panel.classList.toggle("is-open", !!pcgState.selection);
    document.body.classList.toggle("panel-ouvert", !!pcgState.selection);
    panel.innerHTML = pcgState.selection ? pcgPanelHTML(n) : `<div class="panel-empty">
      <h2>Aucun compte sélectionné</h2>
      <p>Choisissez un compte dans la liste pour afficher sa place dans le plan, son fonctionnement, ses subdivisions et les écritures du site qui l’utilisent.</p>
      <p class="pcg-note">Les signes + et − ouvrent et ferment les subdivisions d’un compte.</p>
    </div>`;
    panel.scrollTop = 0;
    applyPanelFull(panel, !!pcgState.selection);
    if (pcgState.selection) {
      panel.querySelector(".close").addEventListener("click", () => { location.hash = "#/pcg"; });
      panel.querySelector(".expand").addEventListener("click", () => { panelFull = !panelFull; applyPanelFull(panel, true); panel.scrollTop = 0; });
      const row = document.querySelector(`.pcg-item[data-n="${n}"]`);
      if (row && window.innerWidth > 900) {
        const r = row.getBoundingClientRect();
        if (r.top < 140 || r.bottom > window.innerHeight) row.scrollIntoView({ block: "center" });
      }
    }
  }

  function pcgFiltresSync() {
    document.querySelectorAll("[data-classe]").forEach((b) => b.classList.toggle("is-active", b.dataset.classe === pcgState.classe));
    const fac = document.getElementById("pcg-fac");
    if (fac) fac.checked = pcgState.fac;
  }

  function renderPCG(n) {
    currentDoc = null;
    if (!document.getElementById("pcg-tree")) {
      app.innerHTML = `
        <div class="doc-layout">
          <div class="doc-main">
            <header class="doc-header">
              <h1>Plan comptable général</h1>
              ${window.Couleurs.legende(false)}
              <p class="how">${esc(PCGD.source)}, ${esc(PCGD.version.charAt(0).toLowerCase() + PCGD.version.slice(1))}. <a class="link" href="${esc(PCGD.url)}" target="_blank" rel="noopener">Texte publié par l’Autorité des normes comptables</a>.</p>
            </header>
            <div class="pcg-tools">
              <div class="search pcg-search">
                <input type="search" id="pcg-q" placeholder="Rechercher un numéro ou un intitulé : 512, TVA, amortissement…" autocomplete="off" aria-label="Rechercher un compte" value="${esc(pcgState.q)}">
              </div>
              <div class="pcg-classes" role="group" aria-label="Filtrer par classe">
                <button type="button" class="pcg-classe-btn" data-classe="">Toutes les classes</button>
                ${PCGD.classes.map((c) => `<button type="button" class="pcg-classe-btn" data-classe="${c.n}" title="${esc(c.nom)}">${c.n}<span> ${esc(CLASSES_COURTES[c.n] || "")}</span></button>`).join("")}
              </div>
              <div class="pcg-options">
                <label><input type="checkbox" id="pcg-fac" ${pcgState.fac ? "checked" : ""}> Afficher les comptes facultatifs</label>
                <button type="button" class="btn" id="pcg-ouvrir">Tout déplier</button>
                <button type="button" class="btn" id="pcg-fermer">Tout replier</button>
              </div>
              <p class="pcg-count" id="pcg-count" aria-live="polite"></p>
            </div>
            <div id="pcg-tree" class="pcg-tree"></div>
          </div>
          <aside class="panel" id="panel" aria-label="Fiche du compte"></aside>
        </div>`;
      pcgFiltresSync();
      const q = document.getElementById("pcg-q");
      q.addEventListener("input", () => { pcgState.q = q.value; pcgRedessiner(); });
      document.querySelectorAll("[data-classe]").forEach((b) => b.addEventListener("click", () => {
        pcgState.classe = b.dataset.classe;
        if (pcgState.classe) PCG_INDEX[pcgState.classe].enfants.forEach((e) => pcgState.ouverts.add(e));
        pcgState.ouverts.add(pcgState.classe || "1");
        pcgFiltresSync(); pcgRedessiner();
      }));
      document.getElementById("pcg-fac").addEventListener("change", (e) => { pcgState.fac = e.target.checked; pcgRedessiner(); });
      document.getElementById("pcg-ouvrir").addEventListener("click", () => { ordreArbre.forEach((x) => { if (PCG_INDEX[x].enfants.length) pcgState.ouverts.add(x); }); pcgRedessiner(); });
      document.getElementById("pcg-fermer").addEventListener("click", () => { pcgState.ouverts = new Set(PCGD.classes.map((c) => c.n)); pcgRedessiner(); });
      document.getElementById("pcg-tree").addEventListener("click", (e) => {
        const t = e.target.closest("[data-toggle]");
        if (!t) return;
        const x = t.dataset.toggle;
        pcgState.ouverts.has(x) ? pcgState.ouverts.delete(x) : pcgState.ouverts.add(x);
        pcgRedessiner();
      });
      window.scrollTo(0, 0);
    }
    pcgSelection(n);
    return n && PCG_INDEX[n] ? PCG_INDEX[n] : null;
  }

  /* ======================================================================
     COMPTABILITÉ
     ====================================================================== */
  const COMPTA = window.COMPTA || [];
  const COMPTES = window.COMPTES || {};
  const GENERIQUES = {
    "6xx": "Compte de charge concerné", "7xx": "Compte de produit concerné", "70x": "Compte de ventes concerné",
    "2xx": "Compte d’immobilisation concerné", "28xx": "Amortissements de l’immobilisation", "61x / 62x": "Compte de services extérieurs concerné",
    "609x": "Rabais, remises et ristournes obtenus", "63x": "Compte d’impôts et taxes concerné", "72x": "Production immobilisée",
    "39x": "Dépréciation du stock concerné", "151x": "Provision pour risques concernée",
    "462 / 512": "Créance sur cession ou banque", "530 / 512": "Caisse ou banque"
  };
  const intitule = (c) => (PCG_INDEX[c] ? court(PCG_INDEX[c].nom) : COMPTES[c] || GENERIQUES[c] || "");
  // Numéro de compte cliquable vers sa fiche dans l'onglet PCG (compte officiel le plus proche)
  const lienCompte = (c) => {
    const cible = pcgProche(c);
    const k = cc(c);
    return cible ? `<a class="cpt-lien ${k}" href="#/pcg/${cible}" title="Voir le compte ${esc(cible)} dans le plan comptable">${esc(c)}</a>` : `<span class="${k}">${esc(c)}</span>`;
  };
  const mt = (v) => (v === null || v === undefined ? "" : eur.format(v));

  // lignes : [[compte, débit, crédit]] ; vierge : montants remplacés par des pointillés
  function journalHTML(ecritures, vierge) {
    const body = ecritures.map((e) => {
      const lignes = e.lignes.map(([c, d, cr]) => {
        const debit = d !== null && d !== undefined;
        return `<tr>
          <td class="jr-cpt">${debit ? lienCompte(c) : ""}</td><td class="jr-cpt">${debit ? "" : lienCompte(c)}</td>
          <td class="${debit ? "" : "jr-cr"}"><span class="jr-num-m">${lienCompte(c)}</span>${esc(intitule(c))}</td>
          <td class="jr-n">${debit ? (vierge ? "……" : mt(d)) : ""}</td><td class="jr-n">${debit ? "" : (vierge ? "……" : mt(cr))}</td>
        </tr>`;
      }).join("");
      return `<tbody>
        <tr class="jr-date"><td colspan="5">${esc(e.date)}</td></tr>
        ${lignes}
        <tr class="jr-lib"><td colspan="5">${esc(e.libelle)}</td></tr>
      </tbody>`;
    }).join("");
    return `<div class="jr-wrap"><table class="jr${vierge ? " jr-vierge" : ""}">
      <thead><tr><th class="jr-cpt">Compte débité</th><th class="jr-cpt">Compte crédité</th><th>Intitulé</th><th class="jr-n">Débit</th><th class="jr-n">Crédit</th></tr></thead>
      ${body}
    </table></div>`;
  }

  // Fonctions partagées avec le jeu de gestion
  window.Site = { esc, journalHTML, mt, intitule, lienCompte, posteHref, norm, formules: () => FORMULES_ALL, slugFormule: (c) => slug(c) };

  function comptesTHTML(comptes) {
    return `<div class="cpt-t-grid">${comptes.map((t) => {
      const td = t.debit.reduce((s, x) => s + x[1], 0), tc = t.credit.reduce((s, x) => s + x[1], 0);
      const solde = td - tc;
      const col = (arr) => arr.map(([l, m]) => `<div class="cpt-t-row"><span>${esc(l)}</span><span>${mt(m)}</span></div>`).join("");
      return `<div class="cpt-t">
        <p class="cpt-t-head">${lienCompte(t.compte)} ${esc(intitule(t.compte))}</p>
        <div class="cpt-t-body">
          <div class="cpt-t-col"><p class="cpt-t-side">Débit</p>${col(t.debit)}</div>
          <div class="cpt-t-col"><p class="cpt-t-side">Crédit</p>${col(t.credit)}</div>
        </div>
        <div class="cpt-t-body cpt-t-tot">
          <div class="cpt-t-row"><span>Total</span><span>${mt(td)}</span></div>
          <div class="cpt-t-row"><span>Total</span><span>${mt(tc)}</span></div>
        </div>
        <p class="cpt-t-solde">Solde ${solde >= 0 ? "débiteur" : "créditeur"} : ${mt(Math.abs(solde))}</p>
      </div>`;
    }).join("")}</div>`;
  }

  // Première cellule d'un tableau : nature (« Actif », « Charges »…), classe (« 6 ») ou compte (« 512 Banques »)
  const NATURES_MOTS = { "Actif": "actif", "Passif": "cp", "Charges": "charge", "Produits": "produit" };
  function celluleNature(c) {
    const t = String(c ?? "");
    const mot = Object.keys(NATURES_MOTS).find((m) => t === m || t.startsWith(m + " "));
    if (mot) return `<span class="c-${NATURES_MOTS[mot]}">${esc(t)}</span>`;
    const m = t.match(/^(\d+)(.*)$/);
    if (m) return `<span class="${cc(m[1])}">${esc(m[1])}</span>${esc(m[2])}`;
    return esc(t);
  }

  function blocHTML(b) {
    switch (b.t) {
      case "p": return `<p class="cpt-p">${esc(b.x)}</p>`;
      case "h": return `<h3 class="cpt-h">${esc(b.x)}</h3>`;
      case "formule": return `<p class="cpt-formule">${esc(b.x)}</p>`;
      case "dl": return `<dl class="cpt-dl">${b.items.map(([t, d]) => `<dt>${esc(t)}</dt><dd>${esc(d)}</dd>`).join("")}</dl>`;
      case "table": return `<div class="jr-wrap"><table class="cpt-table${b.num ? " is-num" : ""}">
          <thead><tr>${b.entetes.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
          <tbody>${b.lignes.map((l, i) => `<tr class="${b.num && i === b.lignes.length - 1 ? "is-total" : ""}">${l.map((c, j) => `<td>${b.num && typeof c === "number" ? mt(c) : j === 0 ? celluleNature(c) : esc(c ?? "")}</td>`).join("")}</tr>`).join("")}</tbody>
        </table></div>`;
      case "journal": return journalHTML(b.ecritures, false);
      case "comptesT": return comptesTHTML(b.comptes);
      case "bilan": {
        const col = (titre, arr) => `<div class="cpt-bilan-col"><p class="cpt-bilan-head c-${titre === "Actif" ? "actif" : "cp"}">${titre}</p>${arr.map(([l, m], i) => `<div class="cpt-bilan-row${i === arr.length - 1 ? " is-total" : ""}"><span>${esc(l)}</span><span>${mt(m)}</span></div>`).join("")}</div>`;
        return `<div class="cpt-bilan">${col("Actif", b.actif)}${col("Passif", b.passif)}</div>`;
      }
      default: return "";
    }
  }

  function ecritureHTML(e, idx, sansTitre) {
    return `<section class="cpt-ecriture" id="ecriture-${idx + 1}">
      ${sansTitre ? "" : `<h2>${esc(e.titre)}</h2>`}
      <p class="cpt-p">${esc(e.quand)}</p>
      <h3 class="cpt-h">Schéma comptable</h3>
      ${journalHTML(e.schema.map((lignes, i) => ({
        date: e.schema.length > 1 ? `Date de l’écriture ${i === 0 ? "initiale" : "suivante"}` : "Date",
        libelle: "Libellé de la pièce justificative",
        lignes: lignes.map(([sens, c]) => (sens === "D" ? [c, 0, null] : [c, null, 0]))
      })), true)}
      <h3 class="cpt-h">Exemple</h3>
      <p class="cpt-p">${esc(e.exemple.enonce)}</p>
      ${journalHTML(e.exemple.ecritures, false)}
      <p class="cpt-p cpt-comment">${esc(e.exemple.commentaire)}</p>
    </section>`;
  }

  // Bouton « J'ai terminé ce module » : sert à débloquer des fonctions du jeu
  const progressionHTML = (onglet, id) => window.Progression ? `<div class="progression">
      <button type="button" class="btn${window.Progression.estFait(onglet, id) ? " is-fait" : ""}" data-progression="${esc(onglet)}/${esc(id)}" aria-pressed="${window.Progression.estFait(onglet, id)}">${window.Progression.estFait(onglet, id) ? "Module terminé" : "J’ai terminé ce module"}</button>
      <p>Chaque module terminé débloque des décisions dans le <a class="link" href="#/jeu">jeu de gestion</a>.</p>
    </div>` : "";
  function brancherProgression() {
    app.querySelectorAll("[data-progression]").forEach((b) => b.addEventListener("click", () => {
      const [onglet, id] = b.dataset.progression.split("/");
      const fait = window.Progression.basculer(onglet, id);
      b.classList.toggle("is-fait", fait);
      b.setAttribute("aria-pressed", String(fait));
      b.textContent = fait ? "Module terminé" : "J’ai terminé ce module";
    }));
  }

  /* ======================================================================
     MISE EN PAGE DES COURS : matières en haut, modules à gauche,
     parties du module en onglets, une partie affichée à la fois
     ====================================================================== */
  function navMatieres(actif) {
    return `<nav class="doc-nav matieres" aria-label="Matières">
      ${MATIERES.map((x) => `<a href="${x.href}" class="${x.id === actif ? "is-active" : ""}">${esc(x.titre)}</a>`).join("")}
    </nav>`;
  }

  // groupes : [{ titre, items: [{ href, titre, actif }] }] ; onglets : [{ href, titre, actif }]
  // Les groupes de la liste de gauche sont ouverts d'office ; ceux que l'utilisateur ferme le restent d'une page à l'autre
  const groupesFermes = new Set();
  function pageLaterale({ classe = "", avant = "", groupes, titre, chapeau = "", onglets = [], contenu, pied = "", note = "", apres = "" }) {
    return `
      <div class="container lat-page ${classe}">
        ${avant}
        <div class="lat-grille">
          <nav class="lat-side" aria-label="Sommaire">
            ${groupes.map((g) => {
              const liste = `<ul>${g.items.map((i) => `<li><a href="${i.href}" class="${i.actif ? "is-active" : ""}"${i.actif ? ' aria-current="page"' : ""}>${esc(i.titre)}</a></li>`).join("")}</ul>`;
              if (!g.titre) return `<div class="lat-groupe">${liste}</div>`;
              // Chaque groupe est une liste déroulante : le titre l'ouvre ou la ferme, sans changer de page
              const ouvert = g.items.some((i) => i.actif) || !groupesFermes.has(g.titre);
              return `<details class="lat-groupe" data-groupe="${esc(g.titre)}"${ouvert ? " open" : ""}>
                <summary class="lat-groupe-titre"><span>${esc(g.titre)}</span><span class="lat-signe" aria-hidden="true"></span></summary>
                ${liste}
              </details>`;
            }).join("")}
          </nav>
          <article class="lat-contenu">
            <h1 class="lat-h1">${esc(titre)}</h1>
            ${chapeau}
            ${onglets.length > 1 ? `<div class="lat-partie">
              <label for="lat-partie">Partie</label>
              <select id="lat-partie">${onglets.map((o, i) => `<option value="${o.href}" ${o.actif ? "selected" : ""}>${esc(o.titre)}</option>`).join("")}</select>
            </div>` : ""}
            <div class="lat-corps">${contenu}</div>
            ${pied}
            ${note ? `<p class="lat-note">${esc(note)}</p>` : ""}
          </article>
          ${apres}
        </div>
        <div class="footer-space"></div>
      </div>`;
  }

  // Bas de page : partie suivante du module, ou fin du module et module suivant
  function piedModule(onglets, k, onglet, id, suivant) {
    if (k < onglets.length - 1) {
      return `<p class="cpt-suivant">Partie suivante : <a class="link" href="${onglets[k + 1].href}">${esc(onglets[k + 1].titre)}</a></p>`;
    }
    return `${progressionHTML(onglet, id)}
      ${suivant ? `<p class="cpt-suivant">Module suivant : <a class="link" href="${suivant.href}">${esc(suivant.titre)}</a></p>` : ""}`;
  }

  function apresRendu() {
    brancherProgression();
    const choix = document.getElementById("lat-partie");
    if (choix) choix.addEventListener("change", () => { location.hash = choix.value; });
    app.querySelectorAll("details.lat-groupe").forEach((d) => d.addEventListener("toggle", () => {
      if (d.open) groupesFermes.delete(d.dataset.groupe); else groupesFermes.add(d.dataset.groupe);
    }));
    app.querySelectorAll(".matieres .is-active").forEach((a) => {
      const nav = a.parentElement;
      if (nav.scrollWidth > nav.clientWidth) nav.scrollLeft = a.offsetLeft - nav.offsetLeft - (nav.clientWidth - a.offsetWidth) / 2;
    });
    const side = app.querySelector(".lat-side"), actif = side && side.querySelector(".is-active");
    if (side && actif && side.scrollWidth > side.clientWidth) side.scrollLeft = actif.offsetLeft - side.offsetLeft - (side.clientWidth - actif.offsetWidth) / 2;
    window.scrollTo(0, 0);
  }

  function renderComptabilite(moduleId, vue) {
    currentDoc = null;
    const idx = Math.max(0, COMPTA.findIndex((x) => x.id === moduleId));
    const m = COMPTA[idx];
    const suivant = COMPTA[idx + 1];
    const base = `#/comptabilite/${m.id}`;
    const titres = m.sections ? m.sections.map((s) => s.titre) : ["Notions", ...m.ecritures.map((e) => e.titre)];
    // Sections : #/…/n affiche la section n. Écritures : #/…/n affiche l'écriture n, sans numéro les notions.
    const decalage = m.sections ? 1 : 0;
    let k = parseInt(vue, 10) - decalage;
    if (!(k >= 0 && k < titres.length)) k = 0;
    const onglets = titres.map((t, i) => ({ titre: t, href: i === 0 ? base : `${base}/${i + decalage}`, actif: i === k }));
    let contenu;
    if (m.sections) {
      const s = m.sections[k];
      contenu = `<section class="cpt-section">${s.blocs.map(blocHTML).join("")}</section>`;
    } else if (k === 0) {
      const postes = (m.postes || []).filter((p) => POSTES[p] && posteHref(p));
      contenu = `<section class="cpt-section">
          <dl class="cpt-dl">${m.notions.map(([t, d]) => `<dt>${esc(t)}</dt><dd>${esc(d)}</dd>`).join("")}</dl>
          ${postes.length ? `<p class="cpt-postes">Postes liés : ${postes.map((p) => `<a class="link" href="${posteHref(p)}">${esc(POSTES[p].nom)}</a>`).join(", ")}.</p>` : ""}
        </section>`;
    } else {
      contenu = ecritureHTML(m.ecritures[k - 1], k - 1, true) + window.Couleurs.legende(false);
    }
    app.innerHTML = pageLaterale({
      avant: navMatieres("comptabilite"),
      groupes: [
        { titre: "Les principes", items: COMPTA.filter((x) => x.sections) },
        { titre: "Les écritures", items: COMPTA.filter((x) => !x.sections) }
      ].map((g) => ({ titre: g.titre, items: g.items.map((x) => ({ href: `#/comptabilite/${x.id}`, titre: x.titre, actif: x.id === m.id })) })),
      titre: m.titre,
      chapeau: k === 0 ? `<p class="lat-chapeau">${esc(m.intro)}</p>` : "",
      onglets,
      contenu,
      pied: piedModule(onglets, k, "comptabilite", m.id, suivant && { href: `#/comptabilite/${suivant.id}`, titre: suivant.titre })
    });
    apresRendu();
    return m;
  }

  /* ======================================================================
     COURS (DROIT, MANAGEMENT) : même moteur pour tous les onglets de cours
     window.COURS.<onglet> = { titre, intro, maj, parties: [{ id, titre, modules }] }
     ====================================================================== */
  const COURS = window.COURS || {};
  const coursModules = (onglet) => (COURS[onglet] ? COURS[onglet].parties.flatMap((p) => p.modules.map((m) => ({ m, p }))) : []);

  function blocCoursHTML(b) {
    switch (b.t) {
      case "liste": return `<ul class="cours-liste">${b.items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
      case "tableau": return `<div class="jr-wrap"><table class="cpt-table cours-table">
          <thead><tr>${b.entetes.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
          <tbody>${b.lignes.map((l) => `<tr>${l.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody>
        </table></div>`;
      case "note": return `<p class="cours-note"><strong>Point de vigilance.</strong> ${esc(b.x)}</p>`;
      case "sources": return `<ul class="cours-sources">${b.items.map(([l, u]) => /^https:\/\//.test(u)
        ? `<li><a class="link" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(l)}</a><span>${esc(new URL(u).hostname.replace(/^www\./, ""))}</span></li>` : "").join("")}</ul>`;
      default: return blocHTML(b);
    }
  }

  function renderCours(onglet, moduleId, sectionNo) {
    currentDoc = null;
    const c = COURS[onglet];
    const tous = coursModules(onglet);
    const idx = Math.max(0, tous.findIndex((x) => x.m.id === moduleId));
    const { m, p } = tous[idx];
    const suivant = tous[idx + 1];
    let k = parseInt(sectionNo, 10) - 1;
    if (!(k >= 0 && k < m.sections.length)) k = 0;
    const base = `#/${onglet}/${m.id}`;
    const onglets = m.sections.map((s, i) => ({ titre: s.titre, href: i === 0 ? base : `${base}/${i + 1}`, actif: i === k }));
    const s = m.sections[k];
    app.innerHTML = pageLaterale({
      avant: navMatieres(onglet),
      groupes: c.parties.map((x) => ({ titre: x.titre, items: x.modules.map((y) => ({ href: `#/${onglet}/${y.id}`, titre: y.titre, actif: y.id === m.id })) })),
      note: c.maj ? c.maj : "",
      titre: m.titre,
      chapeau: k === 0 ? `<p class="lat-chapeau">${esc(m.intro)}</p>` : "",
      onglets,
      contenu: `<section class="cpt-section cours-section">${onglets.length > 1 ? "" : `<h2>${esc(s.titre)}</h2>`}${s.blocs.map(blocCoursHTML).join("")}</section>`,
      pied: piedModule(onglets, k, onglet, m.id, suivant && { href: `#/${onglet}/${suivant.m.id}`, titre: suivant.m.titre })
    });
    apresRendu();
    return { m, p };
  }

  /* ======================================================================
     PAGE COURS : le choix de la matière
     ====================================================================== */
  function resumeMatiere(id) {
    if (id === "comptabilite") return `Les bases, puis ${COMPTA.reduce((s, m) => s + (m.ecritures || []).length, 0)} écritures courantes avec leur schéma et un exemple chiffré.`;
    if (id === "documents") return `Les ${DOCS.length} documents financiers, du bilan au tableau de financement, expliqués poste par poste.`;
    if (id === "droit") return `Droit des sociétés et droit du travail, en ${coursModules("droit").length} modules.`;
    if (id === "management") return `Les grandes théories puis le management au quotidien, en ${coursModules("management").length} modules.`;
    if (id === "controle") return "La comptabilité de gestion, puis le calcul des coûts : coûts complets, centres d’analyse et méthode ABC.";
    return "";
  }

  function renderCoursIndex() {
    currentDoc = null;
    app.innerHTML = `
      <div class="container">
        <header class="page-head"><h1>Cours</h1></header>
        <ul class="parcours parcours-cours">
          ${MATIERES.map((x) => `
            <li><a href="${x.href}">
              <span class="parcours-titre">${esc(x.titre)}</span>
              <span class="parcours-texte">${esc(resumeMatiere(x.id))}</span>
              <span class="parcours-lien">Ouvrir</span>
            </a></li>`).join("")}
        </ul>
        <div class="footer-space"></div>
      </div>`;
    window.scrollTo(0, 0);
  }

  /* ======================================================================
     EXERCICES
     ====================================================================== */
  const EX = window.EXERCICES;
  let exIndex = 0;
  let exMode = "vierge";
  let exDoc = DOCS[0].id;

  /* Exercices par thème : séries de QCM corrigés et cas pratiques */
  const THEMES = window.EXERCICES_THEMES || {};
  function navExercices(theme, serieId) {
    const t = THEMES[theme];
    return `
        <header class="page-head">
          <h1>Exercices</h1>
        </header>
        <nav class="doc-nav cours-parties" aria-label="Thèmes des exercices">
          ${Object.entries(THEMES).map(([k, x]) => [k, x.titre]).concat(window.Controle ? [["controle", "Contrôle de gestion"]] : [])
            .map(([k, titre]) => `<a href="#/exercices/${k}" class="${k === theme ? "is-active" : ""}">${esc(titre)}</a>`).join("")}
        </nav>
        <nav class="doc-nav cpt-nav cours-nav" aria-label="Séries : ${esc(t ? t.titre : theme === "controle" ? "Contrôle de gestion" : "")}">
          ${theme === "finance" ? `<a href="#/exercices/finance/document" class="${serieId === "document" ? "is-active" : ""}">Exercice par document</a><a href="#/exercices/finance/synthese" class="${serieId === "synthese" ? "is-active" : ""}">Exercice de synthèse</a>` : ""}
          ${theme === "controle" && window.Controle ? window.Controle.methodes.map((x) => `<a href="#/exercices/controle/${x.id}" class="${x.id === serieId ? "is-active" : ""}">${esc(x.titre)}</a>`).join("") : ""}
          ${t ? t.series.map((x) => `<a href="#/exercices/${theme}/${x.id}" class="${x.id === serieId ? "is-active" : ""}">${esc(x.titre)}</a>`).join("") : ""}
        </nav>`;
  }
  function centrerNavActives() {
    app.querySelectorAll(".doc-nav .is-active").forEach((a) => {
      const nav = a.parentElement;
      if (nav.scrollWidth > nav.clientWidth) nav.scrollLeft = a.offsetLeft - nav.offsetLeft - (nav.clientWidth - a.offsetWidth) / 2;
    });
  }
  function melangerChoix(n) {
    const ordre = [...Array(n).keys()];
    for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [ordre[i], ordre[j]] = [ordre[j], ordre[i]]; }
    return ordre;
  }

  function renderSerie(theme, serie) {
    const cle = `${theme}/${serie.id}`;
    const P = window.Progression;
    const ordres = serie.qcm.map((q) => melangerChoix(q.c.length));
    app.innerHTML = `
      <div class="container">
        ${navExercices(theme, serie.id)}
        <article class="cpt-module">
          <header class="cpt-module-head">
            <h2>${esc(serie.titre)}</h2>
            <p>${esc(serie.intro)}</p>
            ${serie.liens && serie.liens.length ? `<p class="cpt-postes">À revoir dans les cours : ${serie.liens.map(([l, h]) => `<a class="link" href="${esc(h)}">${esc(l)}</a>`).join(", ")}.</p>` : ""}
          </header>
          <section class="cpt-section">
            <h2>Questions à choix multiples</h2>
            <p class="cpt-p">Une seule réponse est juste ; la correction s’affiche dès que vous répondez.</p>
            <p class="ex-score" id="ex-score" aria-live="polite"></p>
            ${serie.qcm.map((q, i) => `
              <fieldset class="ex-q" data-q="${i}">
                <legend><span class="ex-num">Question ${i + 1}</span>${esc(q.q)}</legend>
                <div class="ex-choix">${ordres[i].map((k) => `<label><input type="radio" name="q-${i}" value="${k}"><span>${esc(q.c[k])}</span></label>`).join("")}</div>
                <p class="ex-retour" hidden></p>
              </fieldset>`).join("")}
            <div class="x-actions"><button type="button" class="btn" id="ex-recommencer">Recommencer la série</button></div>
          </section>
          ${serie.cas && serie.cas.length ? `
          <section class="cpt-section ex-cas" id="x-cas">
            <h2>${serie.cas.length > 1 ? "Cas pratiques" : "Cas pratique"}</h2>
            <p class="cpt-p">Rédigez vos réponses, puis affichez les corrigés avec le bouton CORRECTION, en bas à droite.</p>
            ${serie.cas.map((c, i) => `
              <div class="ex-cas-bloc">
                <h3>${serie.cas.length > 1 ? `Cas ${i + 1} : ` : ""}${esc(c.titre)}</h3>
                ${c.enonce.map((x) => `<p class="cpt-p">${esc(x)}</p>`).join("")}
                <ol class="ex-cas-questions">${c.questions.map(([q, r]) => `<li><p>${esc(q)}</p><p class="ex-corrige"><strong>Corrigé.</strong> ${esc(r)}</p></li>`).join("")}</ol>
              </div>`).join("")}
          </section>` : ""}
        </article>
        <div class="footer-space"></div>
      </div>`;
    const reponses = new Map();
    const majScore = () => {
      const n = serie.qcm.length, faites = reponses.size, bonnes = [...reponses.values()].filter(Boolean).length;
      const meilleur = P && P.score ? P.score(cle) : null;
      document.getElementById("ex-score").textContent =
        (faites ? `${bonnes} bonne${bonnes > 1 ? "s" : ""} réponse${bonnes > 1 ? "s" : ""} sur ${faites} question${faites > 1 ? "s" : ""} traitée${faites > 1 ? "s" : ""}, ${n} au total.` : `${n} questions dans cette série.`)
        + (meilleur ? ` Votre meilleur score : ${meilleur.bonnes} sur ${meilleur.total}.` : "");
    };
    app.querySelectorAll(".ex-q").forEach((fs) => {
      const i = Number(fs.dataset.q), q = serie.qcm[i];
      fs.addEventListener("change", (ev) => {
        if (reponses.has(i)) return;
        const choisi = Number(ev.target.value), juste = choisi === q.r;
        reponses.set(i, juste);
        fs.classList.add(juste ? "is-juste" : "is-faux");
        fs.querySelectorAll("input").forEach((inp) => {
          inp.disabled = true;
          const lab = inp.closest("label");
          if (Number(inp.value) === q.r) lab.classList.add("is-bonne");
          else if (Number(inp.value) === choisi) lab.classList.add("is-choisie");
        });
        const retour = fs.querySelector(".ex-retour");
        retour.hidden = false;
        retour.innerHTML = `<strong>${juste ? "Bonne réponse." : `Réponse attendue : ${esc(q.c[q.r])}.`}</strong> ${esc(q.e)}`;
        if (reponses.size === serie.qcm.length && P && P.noterScore) P.noterScore(cle, [...reponses.values()].filter(Boolean).length, serie.qcm.length);
        majScore();
      });
    });
    document.getElementById("ex-recommencer").addEventListener("click", () => renderSerie(theme, serie));
    majScore();
    centrerNavActives();
    window.scrollTo(0, 0);
  }

  // Énoncés chiffrés : un document choisi dans la liste, ou tous les documents (synthèse)
  /* Contrôle de gestion : trois exercices par méthode, trames Excel guidées ou en mode examen */
  let cgMode = "guide";
  function renderControle(methodeId, numero) {
    currentDoc = null;
    const C = window.Controle;
    const m = C.methodes.find((x) => x.id === methodeId) || C.methodes[0];
    let k = parseInt(numero, 10) - 1;
    if (!(k >= 0 && k < m.exercices.length)) k = 0;
    const ex = m.exercices[k];
    app.innerHTML = `
      <div class="container">
        ${navExercices("controle", m.id)}
        <div class="x-choice">
          <p class="cpt-p ex-intro">${esc(m.intro)}</p>
          <label class="x-select"><span>Exercice</span>
            <select id="cg-ex">${m.exercices.map((x, i) => `<option value="${i + 1}" ${i === k ? "selected" : ""}>Exercice ${i + 1} : ${esc(x.entreprise)}</option>`).join("")}</select>
          </label>
          <div class="x-actions">
            <button type="button" class="btn" id="cg-export">Exporter vers Excel</button>
          </div>
          <div class="x-radios" role="radiogroup" aria-label="Forme des trames Excel">
            <label><input type="radio" name="cg-mode" value="guide" ${cgMode === "guide" ? "checked" : ""}> Trames guidées, avec le nom des tableaux</label>
            <label><input type="radio" name="cg-mode" value="examen" ${cgMode === "examen" ? "checked" : ""}> Mode examen, sans indication</label>
            <label><input type="radio" name="cg-mode" value="corrige" ${cgMode === "corrige" ? "checked" : ""}> Corrigé complet</label>
          </div>
          <p class="x-export-note" id="x-export-note" aria-live="polite"></p>
        </div>
        <article id="x-enonce" class="x-enonce cpt-section">${C.enonceHTML(m.id, ex, k + 1)}</article>
        <section id="x-correction" class="x-correction"><h2>Correction</h2>${C.correctionHTML(m.id, ex)}</section>
        <div class="footer-space"></div>
      </div>`;
    document.getElementById("cg-ex").addEventListener("change", (e) => {
      showCorrection = false;
      location.hash = `#/exercices/controle/${m.id}/${e.target.value}`;
    });
    app.querySelectorAll('input[name="cg-mode"]').forEach((r) => r.addEventListener("change", () => { if (r.checked) cgMode = r.value; }));
    document.getElementById("cg-export").addEventListener("click", () => {
      const nom = C.exporter(m.id, ex, k + 1, cgMode);
      document.getElementById("x-export-note").textContent = `Fichier téléchargé : ${nom}.`;
    });
    centrerNavActives();
    window.scrollTo(0, 0);
    return `${m.titre} : exercice ${k + 1}`;
  }

  function renderExercices(theme, serieId, docId) {
    currentDoc = null;
    if (theme === "controle" && window.Controle) return renderControle(serieId, docId);
    if (!THEMES[theme]) theme = "finance";
    const serie = THEMES[theme].series.find((x) => x.id === serieId) || (theme !== "finance" ? THEMES[theme].series[0] : null);
    if (serie) { renderSerie(theme, serie); return serie.titre; }
    const synthese = serieId === "synthese";
    if (!synthese) {
      serieId = "document";
      if (docById(docId)) exDoc = docId;
    }
    const docs = synthese ? DOCS.map((d) => d.id) : [exDoc];
    app.innerHTML = `
      <div class="container">
        ${navExercices("finance", serieId)}
        <div class="x-choice">
          ${synthese
            ? `<p class="cpt-p ex-intro">Tous les documents d’une même entreprise, du bilan au tableau de financement.</p>`
            : `<label class="x-select"><span>Document</span>
                <select id="x-doc">${DOCS.map((d) => `<option value="${d.id}" ${d.id === exDoc ? "selected" : ""}>${esc(d.titre)}</option>`).join("")}</select>
              </label>`}
          <div class="x-actions">
            <button type="button" class="btn" id="x-reset">Autre entreprise</button>
            <button type="button" class="btn" id="x-export">Exporter vers Excel</button>
          </div>
          <div class="x-radios" role="radiogroup" aria-label="Forme des trames Excel">
            <label><input type="radio" name="x-mode" value="vierge" ${exMode === "vierge" ? "checked" : ""}> Trames vierges, montants à compléter</label>
            <label><input type="radio" name="x-mode" value="prerempli" ${exMode === "prerempli" ? "checked" : ""}> Trames préremplies avec la correction</label>
          </div>
          <p class="x-export-note" id="x-export-note" aria-live="polite"></p>
        </div>

        <article id="x-enonce" class="x-enonce"></article>
        <section id="x-correction" class="x-correction"></section>
        <div class="footer-space"></div>
      </div>`;

    const draw = () => {
      const sc = EX[exIndex];
      document.getElementById("x-enonce").innerHTML = window.ExerciceEngine.enonce(sc, docs, exIndex + 1, EX.length);
      document.getElementById("x-correction").innerHTML = `<h2>Correction</h2>` + window.ExerciceEngine.correction(window.ExerciceEngine.compute(sc), docs);
    };

    const choix = document.getElementById("x-doc");
    if (choix) choix.addEventListener("change", () => {
      showCorrection = false;
      location.hash = `#/exercices/finance/document/${choix.value}`;
    });
    app.querySelectorAll('input[name="x-mode"]').forEach((r) => r.addEventListener("change", () => { if (r.checked) exMode = r.value; }));
    document.getElementById("x-export").addEventListener("click", () => {
      const nom = window.ExerciceEngine.exportExcel(EX[exIndex], docs, exIndex + 1, EX.length, exMode);
      document.getElementById("x-export-note").textContent = `Fichier téléchargé : ${nom}.`;
    });
    document.getElementById("x-reset").addEventListener("click", () => {
      document.getElementById("x-export-note").textContent = "";
      exIndex = (exIndex + 1) % EX.length;
      showCorrection = false;
      applyCorrection();
      draw();
      document.getElementById("x-enonce").scrollIntoView({ block: "start" });
    });

    draw();
    centrerNavActives();
    window.scrollTo(0, 0);
    return synthese ? "Exercice de synthèse" : "Exercice : " + docById(exDoc).titre;
  }

  /* ======================================================================
     ROUTEUR
     ====================================================================== */
  // Connexion, déconnexion, synchronisation : on redessine les pages qui en dépendent
  if (window.Compte) window.Compte.surChangement(() => { if (/^#\/(jeu|compte)/.test(location.hash)) route(); });

  // Chaque nouvelle page s'ouvre en haut. Seules exceptions : choisir une ligne d'un document
  // ou un compte du PCG, qui ouvre une fiche à côté sans quitter la page.
  let pagePrecedente = null;
  function route() {
    const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean).map(decodeURIComponent);
    const page = parts[0] === "doc" ? "doc/" + parts[1] + "/" + partieDoc(parts[2]) : parts[0] === "pcg" ? "pcg" : parts.join("/");
    if (page !== pagePrecedente) window.scrollTo(0, 0);
    pagePrecedente = page;
    let section = "cours";
    if (parts[0] === "doc") {
      renderDoc(parts[1], parts[2]);
      const doc = docById(parts[1]);
      document.title = (parts[2] && POSTES[parts[2]] ? POSTES[parts[2]].nom + " | " : "") + (doc ? doc.titre : TITRE_SITE);
    } else if (parts[0] === "formules") {
      section = "formules";
      document.title = renderFormules(parts[1]) + " | Formules";
    } else if (parts[0] === "comptabilite") {
      const m = renderComptabilite(parts[1], parts[2]);
      document.title = m.titre + " | Comptabilité";
    } else if (COURS[parts[0]]) {
      const { m, p } = renderCours(parts[0], parts[1], parts[2]);
      document.title = m.titre + " | " + p.titre;
    } else if (parts[0] === "pcg") {
      section = "pcg";
      const x = renderPCG(parts[1]);
      document.title = (x ? (x.classe ? "Classe " : "") + x.n + " " + x.nom + " | " : "") + "Plan comptable général";
    } else if (parts[0] === "exercices") {
      section = "exercices";
      document.title = renderExercices(parts[1], parts[2], parts[3]) + " | Exercices";
    } else if (parts[0] === "jeu" && window.Jeu) {
      section = "jeu";
      currentDoc = null;
      window.Jeu.render(app, parts);
      document.title = window.Jeu.titre(parts);
    } else if (parts[0] === "compte" && window.Compte) {
      section = "compte";
      currentDoc = null;
      window.Compte.render(app);
      document.title = "Mon compte | " + TITRE_SITE;
    } else if (parts[0] === "cours") {
      renderCoursIndex();
      document.title = "Cours | " + TITRE_SITE;
    } else if (parts[0] === "documents") {
      renderDoc(DOCS[0].id);
      document.title = DOCS[0].titre + " | Finance d’entreprise";
    } else {
      section = "accueil";
      renderAccueil();
      document.title = TITRE_SITE + ", " + NOM_COMPLET;
    }
    exampleBtn.hidden = !currentDoc;
    applyExample();
    correctionBtn.hidden = section !== "exercices";
    applyCorrection();
    if (!currentDoc && section !== "pcg") document.body.classList.remove("panel-full", "panel-ouvert");
    document.querySelectorAll("[data-nav]").forEach((a) => a.classList.toggle("is-active", a.dataset.nav === section));
    // Sur téléphone le menu défile : on y amène l'onglet actif
    const nav = document.querySelector(".nav"), actif = nav && nav.querySelector(".is-active");
    if (nav && nav.scrollWidth > nav.clientWidth) {
      nav.scrollLeft = actif ? actif.offsetLeft - nav.offsetLeft - (nav.clientWidth - actif.offsetWidth) / 2 : 0;
    }
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && pcgState.selection && location.hash.startsWith("#/pcg/")) {
      if (panelFull) { panelFull = false; applyPanelFull(document.getElementById("panel"), true); }
      else location.hash = "#/pcg";
      return;
    }
    if (e.key !== "Escape" || !currentDoc || location.hash.split("/").length <= 3) return;
    if (panelFull) { panelFull = false; applyPanelFull(document.getElementById("panel"), true); }
    else location.hash = `#/doc/${currentDoc}/document`;
  });

  window.addEventListener("hashchange", route);
  route();
})();

// Mise à jour : si une version plus récente du site est en ligne, la page se recharge une fois.
// GitHub garde la page d'accueil en cache 10 minutes ; sans cela, on verrait l'ancienne version.
(function () {
  const script = [...document.scripts].find((s) => /\/js\/app\.js\?v=/.test(s.src));
  const actuelle = script ? new URL(script.src).searchParams.get("v") : null;
  if (!actuelle || actuelle === "dev") return;
  function verifier() {
    fetch("version.txt", { cache: "no-store" })
      .then((r) => (r.ok ? r.text() : ""))
      .then((t) => {
        const enLigne = t.trim();
        if (!/^[0-9a-f]{8}$/.test(enLigne) || enLigne === actuelle) return;
        let deja = null;
        try { deja = sessionStorage.getItem("goat-maj"); sessionStorage.setItem("goat-maj", enLigne); } catch (e) { /* stockage indisponible */ }
        if (deja !== enLigne) location.reload();
      })
      .catch(() => {});
  }
  verifier();
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") verifier(); });
})();
