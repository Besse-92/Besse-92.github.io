/* ==========================================================================
   Finance d'entreprise — application
   Routage par hash :
     #/                       sommaire des documents
     #/doc/<docId>            un document
     #/doc/<docId>/<posteId>  un document avec la fiche d'un poste ouverte
     #/formules               formulaire alphabétique
   Les montants ne sont visibles qu'après un clic sur le bouton EXEMPLE
   (classe "show-example" sur <body>).
   ========================================================================== */
(function () {
  "use strict";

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
    const corr = document.getElementById("x-correction");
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
  function renderHome() {
    const groupes = [];
    DOCS.forEach((d) => {
      let g = groupes.find((x) => x.nom === d.groupe);
      if (!g) groupes.push((g = { nom: d.groupe, docs: [] }));
      g.docs.push(d);
    });

    app.innerHTML = `
      <div class="container">
        <section class="intro">
          <h1>Finance d’entreprise</h1>
          <p>Les documents financiers d’une entreprise, expliqués ligne par ligne. Ouvrez un document puis cliquez sur un poste pour lire sa définition, son mode de calcul, son objectif et ses liens avec les autres postes.</p>
          <div class="search" role="search">
            <input id="home-search" type="search" autocomplete="off" placeholder="Rechercher un poste, par exemple « excédent brut d’exploitation » ou « BFR »" aria-label="Rechercher un poste">
            <ul class="search-results" id="home-results" role="listbox"></ul>
          </div>
        </section>

        ${groupes.map((g) => `
          <section class="index-group">
            <h2>${esc(g.nom)}</h2>
            <ul class="index-list">
              ${g.docs.map((d) => `
                <li><a href="#/doc/${d.id}">
                  <span class="index-title">${esc(d.titre)}</span>
                  <span class="index-desc">${esc(d.sousTitre)}</span>
                </a></li>`).join("")}
            </ul>
          </section>`).join("")}

        <p class="home-foot">Les documents sont présentés sans montants. Dans chaque document, le bouton EXEMPLE en bas à droite de l’écran affiche les chiffres d’une entreprise fictive ; ces chiffres concordent d’un document à l’autre, ce qui permet de suivre un même montant du compte de résultat jusqu’au bilan ou au tableau des flux.</p>
      </div>`;

    setupHomeSearch();
  }

  function setupHomeSearch() {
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
        .sort((a, b) => a.score - b.score || a.p.nom.localeCompare(b.p.nom, "fr"))
        .slice(0, 10);
      list.innerHTML = res.length
        ? res.map((r) => `<li><a href="${posteHref(r.id)}"><span>${esc(r.p.nom)}</span><small>${OCC[r.id].map((d) => esc(docById(d).titre)).join(", ")}</small></a></li>`).join("")
        : `<li class="empty">Aucun poste ne correspond à « ${esc(input.value)} ».</li>`;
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

  const sectionsHTML = (sections) => sections.map((s) => `
    <div class="section">
      ${s.titre ? `<h3 class="section-title">${esc(s.titre)}</h3>` : ""}
      ${s.lignes.map(rowHTML).join("")}
    </div>`).join("");

  function tableauHTML(t) {
    return `<div class="table-wrap">
      <div class="multi" style="--n:${t.entetes.length}">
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

  function renderDoc(docId, posteId) {
    const doc = docById(docId);
    if (!doc) return renderHome();

    if (currentDoc !== docId || !document.getElementById("panel")) {
      currentDoc = docId;
      const cols = doc.colonnes || [];
      app.innerHTML = `
        <div class="doc-layout">
          <div class="doc-main">
            <nav class="doc-nav" aria-label="Documents">
              ${DOCS.map((d) => `<a href="#/doc/${d.id}" class="${d.id === docId ? "is-active" : ""}">${esc(d.titre)}</a>`).join("")}
            </nav>
            <header class="doc-header">
              <h1>${esc(doc.titre)}</h1>
              <p>${esc(doc.description)}</p>
              <p class="how">Cliquez sur une ligne pour ouvrir la fiche du poste. Les postes qui lui sont liés apparaissent alors en bleu clair.</p>
              <p class="example-note">Montants de l’exemple : ${esc(ENT.nom)}, ${esc(ENT.exercice)}, en milliers d’euros.${doc.exempleNote ? " " + esc(doc.exempleNote) : ""}</p>
            </header>

            ${doc.explications ? explicationsHTML(doc) : ""}
            ${doc.simulateur === "emprunt" ? simulateurHTML() : ""}

            ${doc.tableau ? tableauHTML(doc.tableau) : `
              <div class="statement${cols.length > 1 ? " cols-2" : ""}">
                ${cols.map((c) => `
                  <div class="column">
                    ${c.titre ? `<h2 class="column-title">${esc(c.titre)}</h2>` : ""}
                    ${sectionsHTML(c.sections)}
                  </div>`).join("")}
              </div>`}

            ${doc.synthese ? `<div class="synthese">${sectionsHTML(doc.synthese)}</div>` : ""}
          </div>
          <aside class="panel" id="panel" aria-live="polite"></aside>
        </div>`;

      if (doc.simulateur === "emprunt") setupSimulateur();
      app.querySelector(".doc-main").addEventListener("click", (e) => {
        const row = e.target.closest("[data-p]");
        if (!row) return;
        const p = row.dataset.p;
        const selected = (location.hash.split("/")[3] || "") === p;
        location.hash = selected ? `#/doc/${docId}` : `#/doc/${docId}/${p}`;
      });
      window.scrollTo(0, 0);
      const active = app.querySelector(".doc-nav .is-active");
      if (active) active.scrollIntoView({ block: "nearest", inline: "center" });
    }

    select(doc, POSTES[posteId] ? posteId : null);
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
    panel.innerHTML = posteId ? panelHTML(doc, posteId) : emptyPanelHTML(doc);
    panel.scrollTop = 0;

    applyPanelFull(panel, !!posteId);
    if (posteId) {
      panel.querySelector(".close").addEventListener("click", () => { location.hash = `#/doc/${doc.id}`; });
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
      <p>Choisissez une ligne du document « ${esc(doc.titre)} » pour afficher ici sa définition, son calcul, son objectif et ses relations avec les autres postes.</p>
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
  const letterOf = (s) => norm(s).replace(/[^a-z]/g, "").charAt(0).toUpperCase() || "#";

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

  function renderFormules() {
    currentDoc = null;
    app.innerHTML = `
      <div class="container">
        <header class="page-head">
          <h1>Formules</h1>
          <p>L’ensemble des formules de finance d’entreprise utilisées sur le site, classées par ordre alphabétique.</p>
          <div class="search" role="search">
            <input id="f-search" type="search" autocomplete="off" placeholder="Filtrer les formules, par exemple « rentabilité » ou « actualisation »" aria-label="Filtrer les formules">
          </div>
        </header>
        <nav class="alphabet" id="alphabet" aria-label="Index alphabétique"></nav>
        <div id="f-list"></div>
        <div class="footer-space"></div>
      </div>`;

    const input = document.getElementById("f-search");
    const list = document.getElementById("f-list");
    const alpha = document.getElementById("alphabet");

    function update() {
      const q = norm(input.value.trim());
      const items = q
        ? FORMULES_ALL.filter((f) => norm(f.nom + " " + f.formule + " " + (f.note || "") + " " + (f.categorie || "")).includes(q))
        : FORMULES_ALL;

      const groups = {};
      items.forEach((f) => { (groups[letterOf(f.nom)] = groups[letterOf(f.nom)] || []).push(f); });

      alpha.innerHTML = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((L) =>
        `<button type="button" data-l="${L}" ${groups[L] ? "" : "disabled"}>${L}</button>`).join("");

      list.innerHTML = items.length
        ? Object.keys(groups).sort().map((L) => `
          <section class="letter-group" id="lettre-${L}">
            <h2>${L}</h2>
            ${groups[L].map((f) => {
              const href = f.poste ? posteHref(f.poste) : null;
              return `<article class="f-entry">
                <h3>${highlight(f.nom, q)}${f.categorie ? `<span class="f-cat">${esc(f.categorie)}</span>` : ""}</h3>
                <div>
                  <div class="formula">${highlight(f.formule, q)}</div>
                  ${f.note ? `<p>${highlight(f.note, q)}</p>` : ""}
                  ${href ? `<a class="f-link" href="${href}">Voir ce poste dans son document</a>` : ""}
                </div>
              </article>`;
            }).join("")}
          </section>`).join("")
        : `<p class="no-result">Aucune formule ne correspond à « ${esc(input.value)} ».</p>`;
    }

    alpha.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-l]");
      const target = b && document.getElementById("lettre-" + b.dataset.l);
      if (target) window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 56 - alpha.offsetHeight });
    });
    input.addEventListener("input", update);
    update();
    window.scrollTo(0, 0);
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
  const intitule = (c) => COMPTES[c] || GENERIQUES[c] || "";
  const mt = (v) => (v === null || v === undefined ? "" : eur.format(v));

  // lignes : [[compte, débit, crédit]] ; vierge : montants remplacés par des pointillés
  function journalHTML(ecritures, vierge) {
    const body = ecritures.map((e) => {
      const lignes = e.lignes.map(([c, d, cr]) => {
        const debit = d !== null && d !== undefined;
        return `<tr>
          <td class="jr-cpt">${debit ? esc(c) : ""}</td><td class="jr-cpt">${debit ? "" : esc(c)}</td>
          <td class="${debit ? "" : "jr-cr"}"><span class="jr-num-m">${esc(c)}</span>${esc(intitule(c))}</td>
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

  function comptesTHTML(comptes) {
    return `<div class="cpt-t-grid">${comptes.map((t) => {
      const td = t.debit.reduce((s, x) => s + x[1], 0), tc = t.credit.reduce((s, x) => s + x[1], 0);
      const solde = td - tc;
      const col = (arr) => arr.map(([l, m]) => `<div class="cpt-t-row"><span>${esc(l)}</span><span>${mt(m)}</span></div>`).join("");
      return `<div class="cpt-t">
        <p class="cpt-t-head">${esc(t.compte)} ${esc(intitule(t.compte))}</p>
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

  function blocHTML(b) {
    switch (b.t) {
      case "p": return `<p class="cpt-p">${esc(b.x)}</p>`;
      case "h": return `<h3 class="cpt-h">${esc(b.x)}</h3>`;
      case "formule": return `<p class="cpt-formule">${esc(b.x)}</p>`;
      case "dl": return `<dl class="cpt-dl">${b.items.map(([t, d]) => `<dt>${esc(t)}</dt><dd>${esc(d)}</dd>`).join("")}</dl>`;
      case "table": return `<div class="jr-wrap"><table class="cpt-table${b.num ? " is-num" : ""}">
          <thead><tr>${b.entetes.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
          <tbody>${b.lignes.map((l, i) => `<tr class="${b.num && i === b.lignes.length - 1 ? "is-total" : ""}">${l.map((c) => `<td>${b.num && typeof c === "number" ? mt(c) : esc(c ?? "")}</td>`).join("")}</tr>`).join("")}</tbody>
        </table></div>`;
      case "journal": return journalHTML(b.ecritures, false);
      case "comptesT": return comptesTHTML(b.comptes);
      case "bilan": {
        const col = (titre, arr) => `<div class="cpt-bilan-col"><p class="cpt-bilan-head">${titre}</p>${arr.map(([l, m], i) => `<div class="cpt-bilan-row${i === arr.length - 1 ? " is-total" : ""}"><span>${esc(l)}</span><span>${mt(m)}</span></div>`).join("")}</div>`;
        return `<div class="cpt-bilan">${col("Actif", b.actif)}${col("Passif", b.passif)}</div>`;
      }
      default: return "";
    }
  }

  function ecritureHTML(e, idx) {
    return `<section class="cpt-ecriture" id="ecriture-${idx + 1}">
      <h2>${esc(e.titre)}</h2>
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

  function renderComptabilite(moduleId) {
    currentDoc = null;
    const idx = Math.max(0, COMPTA.findIndex((m) => m.id === moduleId));
    const m = COMPTA[idx];
    const suivant = COMPTA[idx + 1];
    const postes = (m.postes || []).filter((p) => POSTES[p] && posteHref(p));
    let corps;
    if (m.sections) {
      corps = m.sections.map((s) => `<section class="cpt-section"><h2>${esc(s.titre)}</h2>${s.blocs.map(blocHTML).join("")}</section>`).join("");
    } else {
      corps = `
        <section class="cpt-section">
          <h2>Notions à connaître</h2>
          <dl class="cpt-dl">${m.notions.map(([t, d]) => `<dt>${esc(t)}</dt><dd>${esc(d)}</dd>`).join("")}</dl>
        </section>
        <section class="cpt-section">
          <h2>Les écritures de ce module</h2>
          <ul class="cpt-sommaire">${m.ecritures.map((e, i) => `<li><a href="#ecriture-${i + 1}" data-scroll="ecriture-${i + 1}">${esc(e.titre)}</a></li>`).join("")}</ul>
        </section>
        ${m.ecritures.map(ecritureHTML).join("")}`;
    }
    app.innerHTML = `
      <div class="container">
        <header class="page-head">
          <h1>Comptabilité</h1>
          <p>Les bases de la comptabilité générale, puis les écritures les plus courantes, module par module. Chaque écriture est présentée avec son schéma comptable vierge, puis avec un exemple chiffré où elle est passée.</p>
        </header>
        <nav class="doc-nav cpt-nav" aria-label="Modules de comptabilité">
          ${COMPTA.map((x) => `<a href="#/comptabilite/${x.id}" class="${x.id === m.id ? "is-active" : ""}">${esc(x.titre)}</a>`).join("")}
        </nav>
        <article class="cpt-module">
          <header class="cpt-module-head">
            <h2>${esc(m.titre)}</h2>
            <p>${esc(m.intro)}</p>
            ${postes.length ? `<p class="cpt-postes">Postes liés dans les documents : ${postes.map((p) => `<a class="link" href="${posteHref(p)}">${esc(POSTES[p].nom)}</a>`).join(", ")}.</p>` : ""}
          </header>
          ${corps}
          ${suivant ? `<p class="cpt-suivant">Module suivant : <a class="link" href="#/comptabilite/${suivant.id}">${esc(suivant.titre)}</a></p>` : ""}
        </article>
        <div class="footer-space"></div>
      </div>`;
    app.querySelectorAll("[data-scroll]").forEach((a) => a.addEventListener("click", (ev) => {
      ev.preventDefault();
      const cible = document.getElementById(a.dataset.scroll);
      if (cible) cible.scrollIntoView({ block: "start" });
    }));
    const actif = app.querySelector(".cpt-nav .is-active");
    if (actif) actif.scrollIntoView({ block: "nearest", inline: "nearest" });
    window.scrollTo(0, 0);
    return m;
  }

  /* ======================================================================
     EXERCICES
     ====================================================================== */
  const EX = window.EXERCICES;
  let exIndex = 0;
  let exMode = "vierge";
  const exDocs = new Set(DOCS.map((d) => d.id));

  function renderExercices() {
    currentDoc = null;
    app.innerHTML = `
      <div class="container">
        <header class="page-head">
          <h1>Exercices</h1>
          <p>Choisissez les documents sur lesquels vous souhaitez travailler : l’énoncé et les questions s’adaptent à votre sélection. Le bouton CORRECTION, en bas à droite, affiche la solution complète. Le bouton « Réinitialiser l’exercice » propose une autre entreprise, parmi ${EX.length} énoncés différents.</p>
        </header>

        <fieldset class="x-choice">
          <legend>Documents à travailler</legend>
          <div class="x-checks">
            ${DOCS.map((d) => `<label><input type="checkbox" value="${d.id}" ${exDocs.has(d.id) ? "checked" : ""}> ${esc(d.titre)}</label>`).join("")}
          </div>
          <div class="x-actions">
            <button type="button" class="btn" id="x-all">Tout sélectionner</button>
            <button type="button" class="btn" id="x-none">Tout désélectionner</button>
            <button type="button" class="btn btn-primary" id="x-reset">Réinitialiser l’exercice</button>
          </div>
          <div class="x-export">
            <p class="x-export-title">Export Excel</p>
            <p class="x-export-help">Le classeur contient l’énoncé puis un onglet par document sélectionné, avec la trame du document. Choisissez la forme des trames.</p>
            <div class="x-radios" role="radiogroup" aria-label="Forme des trames">
              <label><input type="radio" name="x-mode" value="vierge" ${exMode === "vierge" ? "checked" : ""}> Trames vierges : les montants sont des cases à compléter</label>
              <label><input type="radio" name="x-mode" value="prerempli" ${exMode === "prerempli" ? "checked" : ""}> Trames préremplies : les montants de la correction sont déjà saisis</label>
            </div>
            <div class="x-actions">
              <button type="button" class="btn" id="x-export">Exporter vers Excel</button>
            </div>
          </div>
          <p class="x-export-note" id="x-export-note" aria-live="polite"></p>
        </fieldset>

        <article id="x-enonce" class="x-enonce"></article>
        <section id="x-correction" class="x-correction"></section>
        <div class="footer-space"></div>
      </div>`;

    const draw = () => {
      const docs = [...exDocs];
      const enonce = document.getElementById("x-enonce");
      const corr = document.getElementById("x-correction");
      if (!docs.length) {
        enonce.innerHTML = `<p class="no-result">Sélectionnez au moins un document pour obtenir un énoncé.</p>`;
        corr.innerHTML = "";
        return;
      }
      const sc = EX[exIndex];
      enonce.innerHTML = window.ExerciceEngine.enonce(sc, docs, exIndex + 1, EX.length);
      corr.innerHTML = `<h2>Correction</h2>` + window.ExerciceEngine.correction(window.ExerciceEngine.compute(sc), docs);
    };

    app.querySelectorAll(".x-checks input").forEach((cb) => cb.addEventListener("change", () => {
      cb.checked ? exDocs.add(cb.value) : exDocs.delete(cb.value);
      draw();
    }));
    const setAll = (on) => {
      app.querySelectorAll(".x-checks input").forEach((cb) => { cb.checked = on; on ? exDocs.add(cb.value) : exDocs.delete(cb.value); });
      draw();
    };
    document.getElementById("x-all").addEventListener("click", () => setAll(true));
    document.getElementById("x-none").addEventListener("click", () => setAll(false));
    app.querySelectorAll('input[name="x-mode"]').forEach((r) => r.addEventListener("change", () => { if (r.checked) exMode = r.value; }));
    document.getElementById("x-export").addEventListener("click", () => {
      const note = document.getElementById("x-export-note");
      if (!exDocs.size) { note.textContent = "Sélectionnez au moins un document avant d’exporter."; return; }
      const nom = window.ExerciceEngine.exportExcel(EX[exIndex], [...exDocs], exIndex + 1, EX.length, exMode);
      const n = exDocs.size;
      note.textContent = `Fichier téléchargé : ${nom}. Il contient l’onglet Énoncé et ${n} onglet${n > 1 ? "s" : ""} de trame${n > 1 ? "s" : ""} ${exMode === "vierge" ? "à compléter" : "préremplie" + (n > 1 ? "s" : "")}.`;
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
    window.scrollTo(0, 0);
  }

  /* ======================================================================
     ROUTEUR
     ====================================================================== */
  function route() {
    const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean).map(decodeURIComponent);
    let section = "docs";
    if (parts[0] === "doc") {
      renderDoc(parts[1], parts[2]);
      const doc = docById(parts[1]);
      document.title = (parts[2] && POSTES[parts[2]] ? POSTES[parts[2]].nom + " | " : "") + (doc ? doc.titre : "Finance d’entreprise");
    } else if (parts[0] === "formules") {
      section = "formules";
      renderFormules();
      document.title = "Formules | Finance d’entreprise";
    } else if (parts[0] === "comptabilite") {
      section = "comptabilite";
      const m = renderComptabilite(parts[1]);
      document.title = m.titre + " | Comptabilité";
    } else if (parts[0] === "exercices") {
      section = "exercices";
      renderExercices();
      document.title = "Exercices | Finance d’entreprise";
    } else {
      currentDoc = null;
      renderHome();
      document.title = "Finance d’entreprise";
      window.scrollTo(0, 0);
    }
    exampleBtn.hidden = !currentDoc;
    applyExample();
    correctionBtn.hidden = section !== "exercices";
    applyCorrection();
    if (!currentDoc) document.body.classList.remove("panel-full");
    document.querySelectorAll("[data-nav]").forEach((a) => a.classList.toggle("is-active", a.dataset.nav === section));
  }

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || !currentDoc || location.hash.split("/").length <= 3) return;
    if (panelFull) { panelFull = false; applyPanelFull(document.getElementById("panel"), true); }
    else location.hash = `#/doc/${currentDoc}`;
  });

  window.addEventListener("hashchange", route);
  route();
})();
