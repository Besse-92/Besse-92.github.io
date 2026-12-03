/* ==========================================================================
   Moteur des exercices
   compute(sc)     calcule tous les documents à partir des données d'un énoncé
   enonce(...)     produit le HTML de l'énoncé pour les documents choisis
   correction(...) produit le HTML de la correction (documents chiffrés)
   ========================================================================== */
(function () {
  "use strict";

  const TAUX_IS = 0.25;
  const r1 = (x) => Math.round(x * 10) / 10;
  const r2 = (x) => Math.round(x * 100) / 100;

  /* ---------------------------------------------------------------------- */
  function compute(sc) {
    const c = sc.cr, o = sc.ouverture, op = sc.operations, k = sc.cloture;

    /* Compte de résultat */
    const ca = c.ventesMarch + c.prodVendue;
    const dotations = c.dotAmort + c.dotProv;
    const produitsExpl = ca + c.prodStockee + c.prodImmo + c.subv + c.reprises;
    const chargesExpl = c.achatsMarch + c.varStockMarch + c.achatsMP + c.varStockMP + c.ace + c.impots + c.salaires + c.chargesSoc + dotations + c.autresCharges;
    const rex = produitsExpl - chargesExpl;
    const rfi = c.prodFin - c.chargesFin;
    const rcai = rex + rfi;
    const vnc = op.cessBrut - op.cessAmort;
    const prodExc = op.cessPrix;
    const chargesExc = c.chargesExc + vnc;
    const rexc = prodExc - chargesExc;
    const is = Math.max(0, Math.round(TAUX_IS * (rcai + rexc - c.participation)));
    const rn = rcai + rexc - c.participation - is;

    /* SIG */
    const coutMV = c.achatsMarch + c.varStockMarch;
    const mc = c.ventesMarch - coutMV;
    const prodEx = c.prodVendue + c.prodStockee + c.prodImmo;
    const conso = c.achatsMP + c.varStockMP + c.ace;
    const va = mc + prodEx - conso;
    const personnel = c.salaires + c.chargesSoc;
    const ebe = va + c.subv - c.impots - personnel;
    const pmv = op.cessPrix - vnc;

    /* CAF */
    const caf = rn + dotations - c.reprises - op.cessPrix + vnc;
    const autofin = caf - op.dividendes;

    /* Bilan d'ouverture : disponibilités déduites par différence */
    const oPassif = o.capital + o.reserves + o.resultat + o.provisions + o.emprunts + o.cbc + o.fournisseurs + o.dfs + o.autresDettes + o.pca;
    const oActifHorsDispo = (o.immoBrut - o.amort + o.immoFin) + o.stocks + o.clients + o.autresCreances + o.vmp + o.cca;
    const oDispo = oPassif - oActifHorsDispo;

    /* Bilan de clôture */
    const immoBrut = o.immoBrut + op.acquisitions - op.cessBrut;
    const amort = o.amort + c.dotAmort - op.cessAmort;
    const immoNet = immoBrut - amort;
    const actifImmo = immoNet + o.immoFin;
    const stocks = o.stocks + c.prodStockee - c.varStockMarch - c.varStockMP;
    const provisions = o.provisions + c.dotProv - c.reprises;
    const capital = o.capital + op.augCapital;
    const reserves = o.reserves + o.resultat - op.dividendes;
    const cp = capital + reserves + rn;
    const emprunts = o.emprunts + op.nouveauxEmprunts - op.remboursements;
    const dettesFin = emprunts + k.cbc;
    const totalPassif = cp + provisions + dettesFin + k.fournisseurs + k.dfs + k.autresDettes + k.pca;
    const actifCircHorsDispo = stocks + k.clients + k.autresCreances + k.vmp + k.cca;
    const dispo = totalPassif - actifImmo - actifCircHorsDispo;
    const actifCirc = actifCircHorsDispo + dispo;

    /* Bilans fonctionnels (ouverture et clôture) */
    function fonctionnel(b) {
      const emplois = b.immoBrut + b.immoFin;
      const ressPropres = b.cp + b.amort + b.provisions;
      const ressStables = ressPropres + b.emprunts;
      const aceE = b.stocks + b.clients + b.cca;
      const pceE = b.fournisseurs + b.dfs + b.pca;
      const bfre = aceE - pceE;
      const bfrhe = b.autresCreances - b.autresDettes;
      const ta = b.dispo + b.vmp;
      return { emplois, ressPropres, ressStables, aceE, pceE, bfre, bfrhe, bfr: bfre + bfrhe, frng: ressStables - emplois, ta, tp: b.cbc, tn: ta - b.cbc, total: emplois + aceE + b.autresCreances + ta };
    }
    const bfO = fonctionnel({ immoBrut: o.immoBrut, immoFin: o.immoFin, cp: o.capital + o.reserves + o.resultat, amort: o.amort, provisions: o.provisions, emprunts: o.emprunts, stocks: o.stocks, clients: o.clients, cca: o.cca, fournisseurs: o.fournisseurs, dfs: o.dfs, pca: o.pca, autresCreances: o.autresCreances, autresDettes: o.autresDettes, dispo: oDispo, vmp: o.vmp, cbc: o.cbc });
    const bf = fonctionnel({ immoBrut, immoFin: o.immoFin, cp, amort, provisions, emprunts, stocks, clients: k.clients, cca: k.cca, fournisseurs: k.fournisseurs, dfs: k.dfs, pca: k.pca, autresCreances: k.autresCreances, autresDettes: k.autresDettes, dispo, vmp: k.vmp, cbc: k.cbc });

    /* Tableau de financement et TFT */
    const ressources = caf + op.cessPrix + op.augCapital + op.nouveauxEmprunts;
    const emploisTF = op.dividendes + op.acquisitions + op.remboursements;
    const dFrng = ressources - emploisTF;
    const dBfre = bf.bfre - bfO.bfre, dBfrhe = bf.bfrhe - bfO.bfrhe, dTn = bf.tn - bfO.tn;
    const dotNettes = dotations - c.reprises;
    const mba = rn + dotNettes - pmv;
    const fluxAct = mba - (dBfre + dBfrhe);
    const fluxInv = -op.acquisitions + op.cessPrix;
    const fluxFin = op.augCapital + op.nouveauxEmprunts - op.remboursements - op.dividendes;

    /* Ratios */
    const achatsTTC = (c.achatsMarch + c.achatsMP + c.ace) * 1.2;
    const consommes = coutMV + c.achatsMP + c.varStockMP;
    const ratios = {
      rentabilite_financiere: r1(rn / cp * 100),
      rentabilite_economique: r1(rex / (actifImmo + bf.bfre) * 100),
      taux_marge_ebe: r1(ebe / ca * 100),
      taux_va: r1(va / ca * 100),
      delai_clients: r1(k.clients / (ca * 1.2) * 360),
      delai_fournisseurs: r1(k.fournisseurs / achatsTTC * 360),
      rotation_stocks: consommes > 0 ? r1(stocks / consommes * 360) : null,
      autonomie_financiere: r1(cp / totalPassif * 100),
      gearing: r1((dettesFin - dispo - k.vmp) / cp * 100),
      couverture_emplois_stables: r2(bf.ressStables / bf.emplois),
      capacite_remboursement: r2(dettesFin / caf),
      liquidite_generale: r2(actifCirc / (k.fournisseurs + k.dfs + k.autresDettes + k.pca + k.cbc))
    };

    /* Projet d'investissement */
    const p = sc.projet, n = 5, t = p.taux / 100;
    const dotP = p.invest / n, ebeP = p.ca - p.charges, raiP = ebeP - dotP, isP = raiP * TAUX_IS, rnP = raiP - isP, cafP = rnP + dotP;
    const bfrP = Math.round(p.ca * p.bfrPct / 100);
    const flux = [-p.invest - bfrP, cafP, cafP, cafP, cafP, cafP + bfrP + p.vr];
    const coef = flux.map((_, i) => Math.pow(1 + t, -i));
    const actu = flux.map((f, i) => f * coef[i]);
    const cumul = []; actu.reduce((s, x, i) => (cumul[i] = s + x), 0);
    const van = cumul[n];
    const vanAt = (r) => flux.reduce((s, f, i) => s + f / Math.pow(1 + r, i), 0);
    let lo = -0.99, hi = 5;
    for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (vanAt(m) > 0) lo = m; else hi = m; }
    let drci = null;
    for (let i = 1; i <= n; i++) if (cumul[i] >= 0) { drci = i - 1 + (-cumul[i - 1]) / actu[i]; break; }
    const projet = { dotP, ebeP, raiP, isP, rnP, cafP, bfrP, flux, coef, actu, cumul, van, tri: lo * 100, ip: 1 + van / (p.invest + bfrP), drci };

    return {
      sc, ca, dotations, produitsExpl, chargesExpl, rex, rfi, rcai, vnc, prodExc, chargesExc, rexc, is, rn,
      coutMV, mc, prodEx, conso, va, personnel, ebe, pmv, caf, autofin, oDispo,
      immoBrut, amort, immoNet, actifImmo, stocks, provisions, capital, reserves, cp, emprunts, dettesFin,
      totalPassif, dispo, actifCirc, bfO, bf, ressources, emploisTF, dFrng, dBfre, dBfrhe, dTn,
      dotNettes, mba, fluxAct, fluxInv, fluxFin, ratios, projet
    };
  }

  /* ---------------------------------------------------------------------- */
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  const nf = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 1 });
  const nf2 = new Intl.NumberFormat("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const nf4 = new Intl.NumberFormat("fr-FR", { minimumFractionDigits: 4, maximumFractionDigits: 4 });
  function fmt(v, f) {
    if (v === null || v === undefined || Number.isNaN(v)) return "";
    const s = v < -0.0001 ? "−" : "", a = Math.abs(v);
    if (f === "pct") return s + nf.format(a) + " %";
    if (f === "j") return s + nf.format(a) + " j";
    if (f === "x") return s + nf2.format(a);
    if (f === "x4") return s + nf4.format(a);
    if (f === "ans") return s + nf2.format(a) + " ans";
    return s + nf.format(Math.round(a * 10) / 10);
  }
  /* Écrit « a + b − c » en gérant les signes des termes */
  const terms = (first, rest) => fmt(first) + rest.map((x) => (x < 0 ? " − " : " + ") + fmt(Math.abs(x))).join("");
  const P = (id) => (window.POSTES[id] ? window.POSTES[id].nom : id);

  /* Tableau générique : lignes [label, valeur, type?, format?] */
  function table(titre, lignes, note) {
    return `<div class="x-table">
      ${titre ? `<h4>${esc(titre)}</h4>` : ""}
      ${lignes.map(([label, v, t, f]) => `<div class="x-row${t ? " x-" + t : ""}"><span>${esc(label)}</span><span class="x-val${v < 0 ? " neg" : ""}">${fmt(v, f)}</span></div>`).join("")}
      ${note ? `<p class="x-note">${esc(note)}</p>` : ""}
    </div>`;
  }
  const twoCols = (a, b) => `<div class="x-cols">${a}${b}</div>`;

  /* ---------------------------------------------------------------------- */
  const COMPTA = ["bilan", "compte-resultat", "sig", "caf", "bilan-fonctionnel", "flux-tresorerie", "tableau-financement", "immobilisations", "ratios"];

  const CONSIGNES = {
    "bilan": "Établissez le bilan au 31/12/N après avoir déterminé le résultat de l’exercice. Les disponibilités s’obtiennent par différence.",
    "compte-resultat": "Présentez le compte de résultat de l’exercice N en liste et déterminez le résultat net, avec un impôt sur les sociétés au taux de 25 % (arrondi au k€).",
    "sig": "Calculez les soldes intermédiaires de gestion, de la marge commerciale jusqu’au résultat de l’exercice, ainsi que le résultat sur cessions d’immobilisations.",
    "caf": "Calculez la capacité d’autofinancement par la méthode additive puis par la méthode soustractive, et vérifiez que vous obtenez le même montant. Déduisez-en l’autofinancement.",
    "bilan-fonctionnel": "Établissez le bilan fonctionnel au 31/12/N. Calculez le FRNG, le BFRE, le BFRHE et la trésorerie nette, puis vérifiez que FRNG − BFR = trésorerie nette.",
    "flux-tresorerie": "Présentez le tableau des flux de trésorerie de l’exercice selon la méthode indirecte et rapprochez la variation de trésorerie obtenue de celle constatée entre les deux bilans.",
    "tableau-financement": "Établissez le tableau de financement de l’exercice : partie I (emplois et ressources durables) et partie II (utilisation de la variation du FRNG).",
    "immobilisations": "Présentez le tableau des immobilisations et des amortissements de l’exercice, puis calculez la valeur nette comptable de l’actif immobilisé corporel et incorporel.",
    "projet-investissement": "Construisez le tableau des flux nets de trésorerie du projet sur 5 ans. Calculez la VAN, le TRI, l’indice de profitabilité et le délai de récupération actualisé, puis indiquez si le projet doit être retenu.",
    "ratios": "Calculez les ratios de rentabilité, de rotation et de structure (rentabilité financière et économique, taux de marge d’EBE, délais clients et fournisseurs, durée de stockage, autonomie financière, gearing, capacité de remboursement, liquidité générale) et rédigez un court diagnostic."
  };

  function enonce(sc, docs, numero, total) {
    const c = sc.cr, o = sc.ouverture, op = sc.operations, k = sc.cloture, p = sc.projet;
    const needCompta = docs.some((d) => COMPTA.includes(d));
    const needProjet = docs.includes("projet-investissement");
    const docsOrd = window.DOCUMENTS.map((d) => d.id).filter((id) => docs.includes(id));
    let html = `<header class="x-head">
      <h2>Énoncé ${numero} sur ${total} : ${esc(sc.nom)}</h2>
      <p>${esc(sc.contexte)} Les montants sont exprimés en milliers d’euros (k€).</p>
    </header>`;

    if (needCompta) {
      html += `<section class="x-section"><h3>Bilan au 31/12/N-1</h3>` + twoCols(
        table("Actif", [
          ["Immobilisations incorporelles et corporelles (valeur brute)", o.immoBrut],
          ["Amortissements cumulés", -o.amort],
          ["Immobilisations financières", o.immoFin],
          [P("stocks"), o.stocks],
          [P("creances_clients"), o.clients],
          [P("autres_creances"), o.autresCreances],
          [P("vmp"), o.vmp],
          [P("disponibilites"), null],
          [P("cca"), o.cca]
        ], "Les disponibilités au 31/12/N-1 sont à déterminer par différence."),
        table("Passif", [
          [P("capital"), o.capital], [P("reserves"), o.reserves], ["Résultat de l’exercice N-1", o.resultat],
          [P("provisions_rc"), o.provisions], ["Emprunts auprès des établissements de crédit", o.emprunts], [P("cbc"), o.cbc],
          [P("dettes_fournisseurs"), o.fournisseurs], [P("dettes_fiscales_sociales"), o.dfs], [P("autres_dettes"), o.autresDettes], [P("pca"), o.pca]
        ])) + `</section>`;

      html += `<section class="x-section"><h3>Charges et produits de l’exercice N</h3>` + twoCols(
        table("Charges", [
          [P("achats_marchandises"), c.achatsMarch], ["Variation de stock de marchandises (SI − SF)", c.varStockMarch],
          [P("achats_mp"), c.achatsMP], ["Variation de stock de matières (SI − SF)", c.varStockMP],
          [P("autres_achats_charges_externes"), c.ace], [P("impots_taxes"), c.impots], [P("salaires"), c.salaires], [P("charges_sociales"), c.chargesSoc],
          ["Dotations aux amortissements", c.dotAmort], ["Dotations aux provisions pour risques et charges", c.dotProv],
          [P("autres_charges"), c.autresCharges], [P("charges_financieres"), c.chargesFin],
          ["Charges exceptionnelles (amendes et pénalités)", c.chargesExc], [P("participation"), c.participation]
        ]),
        table("Produits", [
          [P("ventes_marchandises"), c.ventesMarch], [P("production_vendue"), c.prodVendue], [P("production_stockee"), c.prodStockee],
          [P("production_immobilisee"), c.prodImmo], [P("subventions_exploitation"), c.subv],
          ["Reprises sur provisions pour risques et charges", c.reprises], [P("produits_financiers"), c.prodFin]
        ], "Les produits de cession et la valeur comptable des immobilisations cédées sont indiqués ci-dessous et restent à comptabiliser.")
      ) + `</section>`;

      html += `<section class="x-section"><h3>Opérations de l’exercice N</h3>` + table("", [
        [`Acquisitions d’immobilisations (dont production immobilisée : ${fmt(c.prodImmo)})`, op.acquisitions],
        ["Cession d’immobilisations : valeur brute", op.cessBrut],
        ["Cession d’immobilisations : amortissements cumulés", op.cessAmort],
        ["Cession d’immobilisations : prix de vente", op.cessPrix],
        ["Augmentation de capital en numéraire", op.augCapital],
        ["Nouveaux emprunts souscrits", op.nouveauxEmprunts],
        ["Remboursements d’emprunts (capital)", op.remboursements],
        ["Dividendes versés (prélevés sur le résultat N-1, le reste est mis en réserves)", op.dividendes]
      ]) + `</section>`;

      html += `<section class="x-section"><h3>Éléments du bilan au 31/12/N</h3>` + table("", [
        [P("creances_clients"), k.clients], [P("autres_creances"), k.autresCreances], [P("vmp"), k.vmp], [P("cca"), k.cca],
        [P("cbc"), k.cbc], [P("dettes_fournisseurs"), k.fournisseurs], [P("dettes_fiscales_sociales"), k.dfs], [P("autres_dettes"), k.autresDettes], [P("pca"), k.pca]
      ], "Les stocks de clôture se déduisent des stocks d’ouverture et des variations de stocks du compte de résultat. Les immobilisations financières sont inchangées.") + `</section>`;

      html += `<section class="x-section"><h3>Informations complémentaires</h3><ul class="x-list">
        <li>Le taux d’impôt sur les sociétés est de 25 %. La TVA applicable aux ventes et aux achats est de 20 %.</li>
        <li>Les reprises portent uniquement sur des provisions pour risques et charges.</li>
        <li>Pour les ratios, l’année compte 360 jours et les stocks de clôture sont retenus comme stock moyen.</li>
        <li>Dans le bilan fonctionnel, les charges et produits constatés d’avance sont rattachés à l’exploitation, les autres créances et autres dettes sont hors exploitation, et la trésorerie active regroupe les disponibilités et les VMP.</li>
      </ul></section>`;
    }

    if (needProjet) {
      html += `<section class="x-section"><h3>Projet d’investissement</h3><ul class="x-list">
        <li>L’entreprise étudie l’acquisition de ${esc(p.objet)} pour ${fmt(p.invest)} k€, amortissable linéairement sur 5 ans, sans valeur résiduelle comptable.</li>
        <li>Le projet génèrerait un chiffre d’affaires supplémentaire de ${fmt(p.ca)} k€ par an et des charges décaissables supplémentaires de ${fmt(p.charges)} k€ par an, pendant 5 ans.</li>
        <li>${p.bfrPct ? `Le besoin en fonds de roulement représente ${p.bfrPct} % du chiffre d’affaires ; il est constitué au début du projet et récupéré à la fin de la cinquième année.` : "Le projet ne génère pas de besoin en fonds de roulement."}</li>
        <li>${p.vr ? `Le bien pourrait être revendu ${fmt(p.vr)} k€, nets d’impôt, à la fin de la cinquième année.` : "Le bien n’aura aucune valeur de revente à la fin du projet."}</li>
        <li>Le taux d’impôt sur les sociétés est de 25 % et le taux d’actualisation retenu est de ${p.taux} %.</li>
      </ul></section>`;
    }

    html += `<section class="x-section"><h3>Travail à faire</h3><ol class="x-questions">
      ${docsOrd.map((id) => `<li><strong>${esc(window.DOCUMENTS.find((d) => d.id === id).titre)}.</strong> ${esc(CONSIGNES[id])}</li>`).join("")}
    </ol></section>`;
    return html;
  }

  /* ---------------------------------------------------------------------- */
  function correction(v, docs) {
    const c = v.sc.cr, o = v.sc.ouverture, op = v.sc.operations, k = v.sc.cloture, p = v.sc.projet, pr = v.projet;
    const docsOrd = window.DOCUMENTS.map((d) => d.id).filter((id) => docs.includes(id));
    const parts = {
      "compte-resultat": () => table("", [
        [P("chiffre_affaires"), v.ca, "st"], [P("production_stockee"), c.prodStockee], [P("production_immobilisee"), c.prodImmo],
        [P("subventions_exploitation"), c.subv], [P("reprises_provisions"), c.reprises], [P("produits_exploitation"), v.produitsExpl, "st"],
        ["Achats consommés de marchandises", v.coutMV], ["Achats consommés de matières", c.achatsMP + c.varStockMP], [P("autres_achats_charges_externes"), c.ace],
        [P("impots_taxes"), c.impots], [P("charges_personnel"), v.personnel], [P("dotations"), v.dotations], [P("autres_charges"), c.autresCharges],
        [P("charges_exploitation"), v.chargesExpl, "st"], [P("resultat_exploitation"), v.rex, "total"],
        [P("resultat_financier"), v.rfi], [P("rcai"), v.rcai, "total"],
        [P("produits_exceptionnels") + " (prix de cession)", v.prodExc], [P("charges_exceptionnelles") + ` (dont VNC : ${fmt(v.vnc)})`, v.chargesExc],
        [P("resultat_exceptionnel"), v.rexc, "st"], [P("participation"), c.participation],
        [P("impot_benefices") + " : 25 % × " + fmt(v.rcai + v.rexc - c.participation), v.is], [P("resultat_net"), v.rn, "total"]
      ]),
      "bilan": () => twoCols(
        table("Actif", [
          ["Immobilisations incorporelles et corporelles (nettes)", v.immoNet], [P("immo_fin"), o.immoFin], [P("total_actif_immo"), v.actifImmo, "st"],
          [P("stocks") + " (" + terms(o.stocks, [c.prodStockee, -c.varStockMarch, -c.varStockMP]) + ")", v.stocks],
          [P("creances_clients"), k.clients], [P("autres_creances"), k.autresCreances], [P("vmp"), k.vmp], [P("disponibilites") + " (par différence)", v.dispo], [P("cca"), k.cca],
          [P("total_actif_circ"), v.actifCirc, "st"], [P("total_actif"), v.totalPassif, "total"]
        ]),
        table("Passif", [
          [P("capital"), v.capital], [P("reserves") + " (" + terms(o.reserves, [o.resultat, -op.dividendes]) + ")", v.reserves], ["Résultat de l’exercice", v.rn],
          [P("capitaux_propres"), v.cp, "st"], [P("provisions_rc"), v.provisions],
          [P("dettes_financieres"), v.dettesFin], [P("cbc"), k.cbc, "dont"], [P("dettes_fournisseurs"), k.fournisseurs],
          [P("dettes_fiscales_sociales"), k.dfs], [P("autres_dettes"), k.autresDettes], [P("pca"), k.pca], [P("total_passif"), v.totalPassif, "total"]
        ])),
      "sig": () => table("", [
        [P("ventes_marchandises"), c.ventesMarch], ["− " + P("cout_achat_mv"), -v.coutMV], [P("marge_commerciale"), v.mc, "st"],
        [P("production_exercice"), v.prodEx, "st"], ["− " + P("consommations_tiers"), -v.conso], [P("valeur_ajoutee"), v.va, "st"],
        ["+ " + P("subventions_exploitation"), c.subv], ["− " + P("impots_taxes"), -c.impots], ["− " + P("charges_personnel"), -v.personnel], [P("ebe"), v.ebe, "st"],
        ["+ Reprises", c.reprises], ["− Dotations", -v.dotations], ["− Autres charges", -c.autresCharges], [P("resultat_exploitation"), v.rex, "st"],
        ["+ Résultat financier", v.rfi], [P("rcai"), v.rcai, "st"], [P("resultat_exceptionnel"), v.rexc, "st"],
        ["− Participation et impôt sur les bénéfices", -(c.participation + v.is)], [P("resultat_net"), v.rn, "total"],
        [P("plus_moins_values") + " (" + terms(op.cessPrix, [-v.vnc]) + ")", v.pmv, "st"]
      ]),
      "caf": () => twoCols(
        table("Méthode additive", [
          [P("resultat_net"), v.rn], ["+ Dotations", v.dotations], ["− Reprises", -c.reprises], ["− Produits de cession", -op.cessPrix], ["+ VNC des éléments cédés", v.vnc], [P("caf"), v.caf, "total"],
          ["− Dividendes", -op.dividendes], [P("autofinancement"), v.autofin, "total"]
        ]),
        table("Méthode soustractive", [
          [P("ebe"), v.ebe], ["− Autres charges", -c.autresCharges], ["+ Produits financiers", c.prodFin], ["− Charges financières", -c.chargesFin],
          ["− Charges exceptionnelles décaissables", -c.chargesExc], ["− Participation", -c.participation], ["− Impôt sur les bénéfices", -v.is], [P("caf"), v.caf, "total"]
        ])),
      "bilan-fonctionnel": () => {
        const b = v.bf;
        return twoCols(
          table("Emplois", [[P("emplois_stables"), b.emplois], [P("actif_circ_exploitation"), b.aceE], [P("actif_circ_hors_exploitation"), k.autresCreances], [P("tresorerie_active"), b.ta], ["Total des emplois", b.total, "total"]]),
          table("Ressources", [[P("ressources_propres") + ` (${fmt(v.cp)} + ${fmt(v.amort)} + ${fmt(v.provisions)})`, b.ressPropres], [P("dettes_financieres_stables"), v.emprunts], [P("ressources_stables"), b.ressStables, "st"], [P("passif_circ_exploitation"), b.pceE], [P("passif_circ_hors_exploitation"), k.autresDettes], [P("tresorerie_passive"), b.tp], ["Total des ressources", b.total, "total"]])
        ) + table("Équilibre financier", [[P("frng"), b.frng], [P("bfre"), b.bfre], [P("bfrhe"), b.bfrhe], [P("bfr"), b.bfr, "st"], [P("tresorerie_nette") + " (FRNG − BFR)", b.tn, "total"]]);
      },
      "flux-tresorerie": () => table("", [
        [P("resultat_net"), v.rn], [P("dotations_nettes"), v.dotNettes], ["− Plus-values de cession (+ moins-values)", -v.pmv], [P("mba"), v.mba, "st"],
        ["− Variation du BFR (" + fmt(v.bfO.bfr) + " → " + fmt(v.bf.bfr) + ")", -(v.dBfre + v.dBfrhe)], [P("flux_activite"), v.fluxAct, "total"],
        [P("acquisitions_immo"), -op.acquisitions], ["Cessions d’immobilisations", op.cessPrix], [P("flux_investissement"), v.fluxInv, "total"],
        [P("augmentation_capital"), op.augCapital], [P("emissions_emprunts"), op.nouveauxEmprunts], [P("remboursements_emprunts"), -op.remboursements], [P("dividendes"), -op.dividendes], [P("flux_financement"), v.fluxFin, "total"],
        [P("variation_tresorerie"), v.fluxAct + v.fluxInv + v.fluxFin, "st"], [P("tresorerie_ouverture"), v.bfO.tn], [P("tresorerie_cloture"), v.bf.tn, "total"]
      ], "Contrôle : trésorerie de clôture − trésorerie d’ouverture = " + terms(v.bf.tn, [-v.bfO.tn]) + " = " + fmt(v.dTn) + " k€."),
      "tableau-financement": () => twoCols(
        table("Partie I : emplois", [[P("dividendes"), op.dividendes], [P("acquisitions_immo"), op.acquisitions], [P("remboursements_emprunts"), op.remboursements], [P("total_emplois"), v.emploisTF, "total"]]),
        table("Partie I : ressources", [[P("caf"), v.caf], ["Cessions d’immobilisations", op.cessPrix], [P("augmentation_capital"), op.augCapital], [P("emissions_emprunts"), op.nouveauxEmprunts], [P("total_ressources"), v.ressources, "total"]])
      ) + table("Partie II", [[P("variation_frng") + " (ressources − emplois)", v.dFrng, "st"], [P("variation_bfre"), v.dBfre], [P("variation_bfrhe"), v.dBfrhe], ["Variation de la trésorerie nette", v.dTn], ["Total = variation du FRNG", v.dBfre + v.dBfrhe + v.dTn, "total"]]),
      "immobilisations": () => table("", [
        [P("immo_brutes_debut"), o.immoBrut], ["+ Acquisitions", op.acquisitions], ["− Cessions (valeur brute)", -op.cessBrut], ["Valeur brute à la clôture", v.immoBrut, "st"],
        [P("amort_debut"), o.amort], ["+ " + P("dotations_amortissements"), c.dotAmort], ["− " + P("amort_cessions"), -op.cessAmort], [P("amortissements_cumules"), v.amort, "st"],
        [P("valeur_nette_comptable") + " (hors immobilisations financières)", v.immoNet, "total"]
      ]),
      "ratios": () => {
        const R = v.ratios, f = { rentabilite_financiere: "pct", rentabilite_economique: "pct", taux_marge_ebe: "pct", taux_va: "pct", delai_clients: "j", delai_fournisseurs: "j", rotation_stocks: "j", autonomie_financiere: "pct", gearing: "pct", couverture_emplois_stables: "x", capacite_remboursement: "ans", liquidite_generale: "x" };
        return table("", Object.keys(f).filter((id) => R[id] !== null).map((id) => [P(id), R[id], null, f[id]]));
      },
      "projet-investissement": () => {
        const heads = ["Année 0", "1", "2", "3", "4", "5"];
        const yr = (arr, f) => arr.map((x) => `<span class="x-val${x < 0 ? " neg" : ""}">${x === null ? "" : fmt(x, f)}</span>`).join("");
        const z = (x) => [null, x, x, x, x, x];
        const lines = [
          ["Investissement", [-p.invest, null, null, null, null, null]],
          ["EBE (" + terms(p.ca, [-p.charges]) + ")", z(pr.ebeP)], ["− Dotations aux amortissements", z(-pr.dotP)], ["− Impôt sur les sociétés", z(-pr.isP)],
          ["CAF d’exploitation", z(pr.cafP), "st"], ["Variation du BFR", [-pr.bfrP, null, null, null, null, pr.bfrP || null]], ["Valeur résiduelle nette", [null, null, null, null, null, p.vr || null]],
          ["Flux net de trésorerie", pr.flux, "total"], ["Coefficient d’actualisation", pr.coef, null, "x4"], ["Flux actualisés", pr.actu], ["Cumul des flux actualisés", pr.cumul, "st"]
        ];
        return `<div class="x-table x-multi"><div class="x-row x-head-row"><span>En k€</span>${heads.map((h) => `<span class="x-val">${h}</span>`).join("")}</div>
          ${lines.map(([l, arr, t, f]) => `<div class="x-row${t ? " x-" + t : ""}"><span>${esc(l)}</span>${yr(arr, f)}</div>`).join("")}</div>` +
          table("Critères de décision", [
            [P("van"), pr.van], [P("tri"), Math.round(pr.tri * 10) / 10, null, "pct"], [P("indice_profitabilite"), Math.round(pr.ip * 100) / 100, null, "x"],
            [P("drci"), pr.drci === null ? null : Math.round(pr.drci * 100) / 100, null, "ans"]
          ], pr.van >= 0
            ? `La VAN est positive et le TRI (${fmt(Math.round(pr.tri * 10) / 10)} %) dépasse le taux d’actualisation de ${p.taux} % : le projet crée de la valeur et peut être retenu.`
            : `La VAN est négative et le TRI (${fmt(Math.round(pr.tri * 10) / 10)} %) est inférieur au taux d’actualisation de ${p.taux} % : le projet détruit de la valeur et doit être écarté.`);
      }
    };
    return docsOrd.map((id) => `<section class="x-section"><h3>${esc(window.DOCUMENTS.find((d) => d.id === id).titre)}</h3>${parts[id]()}</section>`).join("");
  }

  window.ExerciceEngine = { compute, enonce, correction };
})();
