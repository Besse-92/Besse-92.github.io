/* ==========================================================================
   Moteur des exercices
   compute(sc)              calcule tous les documents à partir des données
   enonce(sc, docs, n, N)   HTML de l'énoncé pour les documents choisis
   correction(v, docs)      HTML de la correction
   exportExcel(sc, docs, n, N, mode)  télécharge un classeur .xlsx (mode "vierge" ou "prerempli")

   L'énoncé et la correction sont d'abord construits sous forme de « blocs »
   (titres, tableaux, listes), puis rendus en HTML ou en feuilles Excel :
   l'affichage et l'export contiennent donc exactement la même chose.
   ========================================================================== */
(function () {
  "use strict";

  const TAUX_IS = 0.25;
  const r1 = (x) => Math.round(x * 10) / 10;
  const r2 = (x) => Math.round(x * 100) / 100;

  /* ======================================================================
     CALCULS
     ====================================================================== */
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

    /* Emprunt */
    const e = empruntParams(sc);
    const emprunt = window.Emprunt.tableau(e.montant, e.taux, e.duree, e.mode, 1);

    return {
      sc, ca, dotations, produitsExpl, chargesExpl, rex, rfi, rcai, vnc, prodExc, chargesExc, rexc, is, rn,
      coutMV, mc, prodEx, conso, va, personnel, ebe, pmv, caf, autofin, oDispo,
      immoBrut, amort, immoNet, actifImmo, stocks, provisions, capital, reserves, cp, emprunts, dettesFin,
      totalPassif, dispo, actifCirc, bfO, bf, ressources, emploisTF, dFrng, dBfre, dBfrhe, dTn,
      dotNettes, mba, fluxAct, fluxInv, fluxFin, ratios, projet, empruntParams: e, emprunt
    };
  }

  /* L'emprunt étudié est celui souscrit pendant l'exercice, ou un emprunt envisagé */
  function empruntParams(sc) {
    const e = sc.emprunt;
    const souscrit = sc.operations.nouveauxEmprunts > 0;
    return { montant: souscrit ? sc.operations.nouveauxEmprunts : e.montant, taux: e.taux, duree: e.duree, mode: e.mode, souscrit };
  }

  /* ======================================================================
     BLOCS DE CONTENU
     ====================================================================== */
  const nf = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 1 });
  const nf2 = new Intl.NumberFormat("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const nf4 = new Intl.NumberFormat("fr-FR", { minimumFractionDigits: 4, maximumFractionDigits: 4 });
  function fmt(v, f) {
    if (v === null || v === undefined || Number.isNaN(v)) return "";
    const s = v < -0.0001 ? "−" : "", a = Math.abs(v);
    if (f === "pct") return s + nf.format(a) + " %";
    if (f === "j") return s + nf.format(a) + " j";
    if (f === "x" || f === "dec2") return s + nf2.format(a);
    if (f === "x4") return s + nf4.format(a);
    if (f === "ans") return s + nf2.format(a) + " ans";
    return s + nf.format(Math.round(a * 10) / 10);
  }
  /* Écrit « a + b − c » en gérant les signes des termes */
  const terms = (first, rest) => fmt(first) + rest.map((x) => (x < 0 ? " − " : " + ") + fmt(Math.abs(x))).join("");
  const P = (id) => (window.POSTES[id] ? window.POSTES[id].nom : id);
  const titreDoc = (id) => window.DOCUMENTS.find((d) => d.id === id).titre;

  const T = (titre, lignes, note) => ({ t: "table", titre, lignes, note });
  const C = (a, b) => ({ t: "cols", blocks: [a, b] });
  const S = (titre, blocks) => ({ t: "section", titre, blocks });
  const L = (items) => ({ t: "list", items });
  const M = (entetes, lignes) => ({ t: "multi", entetes, lignes });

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
    "tableau-emprunt": "Établissez le tableau d’amortissement de l’emprunt, calculez le coût total du crédit et indiquez le capital restant dû à la fin de la première année.",
    "ratios": "Calculez les ratios de rentabilité, de rotation et de structure (rentabilité financière et économique, taux de marge d’EBE, délais clients et fournisseurs, durée de stockage, autonomie financière, gearing, capacité de remboursement, liquidité générale) et rédigez un court diagnostic."
  };

  const ordre = (docs) => window.DOCUMENTS.map((d) => d.id).filter((id) => docs.includes(id));

  // Données de l'énoncé utiles à chaque document : un exercice sur un seul document ne montre que ce qu'il faut
  const TOUT = ["ouverture", "cr", "operations", "cloture", "infos"];
  const BESOINS = {
    "compte-resultat": ["cr", "cession", "infos"], "sig": ["cr", "cession", "infos"], "caf": ["cr", "cession", "infos"],
    "immobilisations": ["ouverture", "cr", "operations"]
  };
  const besoins = (docs) => new Set(docs.filter((d) => COMPTA.includes(d)).flatMap((d) => BESOINS[d] || TOUT));

  function enonceBlocks(sc, docs, numero, total) {
    const c = sc.cr, o = sc.ouverture, op = sc.operations, k = sc.cloture, p = sc.projet;
    const seul = docs.length === 1;
    const blocks = [{ t: "head", titre: seul ? `${titreDoc(docs[0])} : ${sc.nom}` : `Énoncé ${numero} sur ${total} : ${sc.nom}`, texte: `${sc.contexte} Les montants sont exprimés en milliers d’euros (k€).` }];
    // Un seul document : la consigne vient tout de suite après la présentation
    if (seul) blocks.push({ t: "questions", titre: "Travail à faire", items: [[titreDoc(docs[0]), CONSIGNES[docs[0]]]] });
    const b = besoins(docs);

    if (b.has("ouverture")) {
      blocks.push(S("Bilan au 31/12/N-1", [C(
        T("Actif", [
          ["Immobilisations incorporelles et corporelles (valeur brute)", o.immoBrut],
          ["Amortissements cumulés", -o.amort],
          ["Immobilisations financières", o.immoFin],
          [P("stocks"), o.stocks], [P("creances_clients"), o.clients], [P("autres_creances"), o.autresCreances],
          [P("vmp"), o.vmp], [P("disponibilites") + " (à déterminer)", null], [P("cca"), o.cca]
        ], "Les disponibilités au 31/12/N-1 sont à déterminer par différence."),
        T("Passif", [
          [P("capital"), o.capital], [P("reserves"), o.reserves], ["Résultat de l’exercice N-1", o.resultat],
          [P("provisions_rc"), o.provisions], ["Emprunts auprès des établissements de crédit", o.emprunts], [P("cbc"), o.cbc],
          [P("dettes_fournisseurs"), o.fournisseurs], [P("dettes_fiscales_sociales"), o.dfs], [P("autres_dettes"), o.autresDettes], [P("pca"), o.pca]
        ]))]));
    }

    if (b.has("cr")) {
      blocks.push(S("Charges et produits de l’exercice N", [C(
        T("Charges", [
          [P("achats_marchandises"), c.achatsMarch], ["Variation de stock de marchandises (SI − SF)", c.varStockMarch],
          [P("achats_mp"), c.achatsMP], ["Variation de stock de matières (SI − SF)", c.varStockMP],
          [P("autres_achats_charges_externes"), c.ace], [P("impots_taxes"), c.impots], [P("salaires"), c.salaires], [P("charges_sociales"), c.chargesSoc],
          ["Dotations aux amortissements", c.dotAmort], ["Dotations aux provisions pour risques et charges", c.dotProv],
          [P("autres_charges"), c.autresCharges], [P("charges_financieres"), c.chargesFin],
          ["Charges exceptionnelles (amendes et pénalités)", c.chargesExc], [P("participation"), c.participation]
        ]),
        T("Produits", [
          [P("ventes_marchandises"), c.ventesMarch], [P("production_vendue"), c.prodVendue], [P("production_stockee"), c.prodStockee],
          [P("production_immobilisee"), c.prodImmo], [P("subventions_exploitation"), c.subv],
          ["Reprises sur provisions pour risques et charges", c.reprises], [P("produits_financiers"), c.prodFin]
        ], "Les produits de cession et la valeur comptable des immobilisations cédées sont indiqués ci-dessous et restent à comptabiliser.")
      )]));
    }

    if (b.has("operations")) {
      blocks.push(S("Opérations de l’exercice N", [T("", [
        [`Acquisitions d’immobilisations (dont production immobilisée : ${fmt(c.prodImmo)})`, op.acquisitions],
        ["Cession d’immobilisations : valeur brute", op.cessBrut],
        ["Cession d’immobilisations : amortissements cumulés", op.cessAmort],
        ["Cession d’immobilisations : prix de vente", op.cessPrix],
        ["Augmentation de capital en numéraire", op.augCapital],
        ["Nouveaux emprunts souscrits", op.nouveauxEmprunts],
        ["Remboursements d’emprunts (capital)", op.remboursements],
        ["Dividendes versés (prélevés sur le résultat N-1, le reste est mis en réserves)", op.dividendes]
      ])]));
    } else if (b.has("cession")) {
      blocks.push(S("Cession d’immobilisations au cours de l’exercice N", [T("", [
        ["Valeur brute des immobilisations cédées", op.cessBrut],
        ["Amortissements cumulés des immobilisations cédées", op.cessAmort],
        ["Prix de vente", op.cessPrix]
      ])]));
    }

    if (b.has("cloture")) {
      blocks.push(S("Éléments du bilan au 31/12/N", [T("", [
        [P("creances_clients"), k.clients], [P("autres_creances"), k.autresCreances], [P("vmp"), k.vmp], [P("cca"), k.cca],
        [P("cbc"), k.cbc], [P("dettes_fournisseurs"), k.fournisseurs], [P("dettes_fiscales_sociales"), k.dfs], [P("autres_dettes"), k.autresDettes], [P("pca"), k.pca]
      ], "Les stocks de clôture se déduisent des stocks d’ouverture et des variations de stocks du compte de résultat. Les immobilisations financières sont inchangées.")]));
    }

    if (b.has("infos")) {
      blocks.push(S("Informations complémentaires", [L([
        "Le taux d’impôt sur les sociétés est de 25 %. La TVA applicable aux ventes et aux achats est de 20 %.",
        "Les reprises portent uniquement sur des provisions pour risques et charges.",
        docs.includes("ratios") ? "Pour les ratios, l’année compte 360 jours et les stocks de clôture sont retenus comme stock moyen." : "",
        docs.includes("bilan-fonctionnel") ? "Dans le bilan fonctionnel, les charges et produits constatés d’avance sont rattachés à l’exploitation, les autres créances et autres dettes sont hors exploitation, et la trésorerie active regroupe les disponibilités et les VMP." : ""
      ].filter(Boolean))]));
    }

    if (docs.includes("projet-investissement")) {
      blocks.push(S("Projet d’investissement", [L([
        `L’entreprise étudie l’acquisition de ${p.objet} pour ${fmt(p.invest)} k€, amortissable linéairement sur 5 ans, sans valeur résiduelle comptable.`,
        `Le projet génèrerait un chiffre d’affaires supplémentaire de ${fmt(p.ca)} k€ par an et des charges décaissables supplémentaires de ${fmt(p.charges)} k€ par an, pendant 5 ans.`,
        p.bfrPct ? `Le besoin en fonds de roulement représente ${p.bfrPct} % du chiffre d’affaires ; il est constitué au début du projet et récupéré à la fin de la cinquième année.` : "Le projet ne génère pas de besoin en fonds de roulement.",
        p.vr ? `Le bien pourrait être revendu ${fmt(p.vr)} k€, nets d’impôt, à la fin de la cinquième année.` : "Le bien n’aura aucune valeur de revente à la fin du projet.",
        `Le taux d’impôt sur les sociétés est de 25 % et le taux d’actualisation retenu est de ${p.taux} %.`
      ])]));
    }

    if (docs.includes("tableau-emprunt")) {
      const e = empruntParams(sc);
      blocks.push(S("Emprunt", [L([
        e.souscrit
          ? `L’emprunt de ${fmt(e.montant)} k€ souscrit au début de l’exercice N est remboursable en ${e.duree} échéances annuelles, au taux de ${fmt(e.taux)} % par an.`
          : `L’entreprise envisage de souscrire un emprunt de ${fmt(e.montant)} k€, remboursable en ${e.duree} échéances annuelles, au taux de ${fmt(e.taux)} % par an.`,
        `Modalité de remboursement : ${window.Emprunt.MODES[e.mode].toLowerCase()}.`,
        "Les montants du tableau d’amortissement sont à arrondir au centième de k€."
      ])]));
    }

    if (!seul) blocks.push({ t: "questions", titre: "Travail à faire", items: ordre(docs).map((id) => [titreDoc(id), CONSIGNES[id]]) });
    return blocks;
  }

  function correctionBlocks(v, docs) {
    const c = v.sc.cr, o = v.sc.ouverture, op = v.sc.operations, k = v.sc.cloture, p = v.sc.projet, pr = v.projet;
    const parts = {
      "compte-resultat": () => [T("", [
        [P("chiffre_affaires"), v.ca, "st"], [P("production_stockee"), c.prodStockee], [P("production_immobilisee"), c.prodImmo],
        [P("subventions_exploitation"), c.subv], [P("reprises_provisions"), c.reprises], [P("produits_exploitation"), v.produitsExpl, "st"],
        ["Achats consommés de marchandises", v.coutMV], ["Achats consommés de matières", c.achatsMP + c.varStockMP], [P("autres_achats_charges_externes"), c.ace],
        [P("impots_taxes"), c.impots], [P("charges_personnel"), v.personnel], [P("dotations"), v.dotations], [P("autres_charges"), c.autresCharges],
        [P("charges_exploitation"), v.chargesExpl, "st"], [P("resultat_exploitation"), v.rex, "total"],
        [P("resultat_financier"), v.rfi], [P("rcai"), v.rcai, "total"],
        [P("produits_exceptionnels") + " (prix de cession)", v.prodExc], [P("charges_exceptionnelles") + ` (dont VNC : ${fmt(v.vnc)})`, v.chargesExc],
        [P("resultat_exceptionnel"), v.rexc, "st"], [P("participation"), c.participation],
        [P("impot_benefices") + " (25 % × " + fmt(v.rcai + v.rexc - c.participation) + ")", v.is], [P("resultat_net"), v.rn, "total"]
      ])],
      "bilan": () => [C(
        T("Actif", [
          ["Immobilisations incorporelles et corporelles (nettes)", v.immoNet], [P("immo_fin"), o.immoFin], [P("total_actif_immo"), v.actifImmo, "st"],
          [P("stocks") + " (" + terms(o.stocks, [c.prodStockee, -c.varStockMarch, -c.varStockMP]) + ")", v.stocks],
          [P("creances_clients"), k.clients], [P("autres_creances"), k.autresCreances], [P("vmp"), k.vmp], [P("disponibilites") + " (par différence)", v.dispo], [P("cca"), k.cca],
          [P("total_actif_circ"), v.actifCirc, "st"], [P("total_actif"), v.totalPassif, "total"]
        ]),
        T("Passif", [
          [P("capital"), v.capital], [P("reserves") + " (" + terms(o.reserves, [o.resultat, -op.dividendes]) + ")", v.reserves], ["Résultat de l’exercice", v.rn],
          [P("capitaux_propres"), v.cp, "st"], [P("provisions_rc"), v.provisions],
          [P("dettes_financieres"), v.dettesFin], [P("cbc"), k.cbc, "dont"], [P("dettes_fournisseurs"), k.fournisseurs],
          [P("dettes_fiscales_sociales"), k.dfs], [P("autres_dettes"), k.autresDettes], [P("pca"), k.pca], [P("total_passif"), v.totalPassif, "total"]
        ]))],
      "sig": () => [T("", [
        [P("ventes_marchandises"), c.ventesMarch], ["− " + P("cout_achat_mv"), -v.coutMV], [P("marge_commerciale"), v.mc, "st"],
        [P("production_exercice"), v.prodEx, "st"], ["− " + P("consommations_tiers"), -v.conso], [P("valeur_ajoutee"), v.va, "st"],
        ["+ " + P("subventions_exploitation"), c.subv], ["− " + P("impots_taxes"), -c.impots], ["− " + P("charges_personnel"), -v.personnel], [P("ebe"), v.ebe, "st"],
        ["+ Reprises", c.reprises], ["− Dotations", -v.dotations], ["− Autres charges", -c.autresCharges], [P("resultat_exploitation"), v.rex, "st"],
        ["+ Résultat financier", v.rfi], [P("rcai"), v.rcai, "st"], [P("resultat_exceptionnel"), v.rexc, "st"],
        ["− Participation et impôt sur les bénéfices", -(c.participation + v.is)], [P("resultat_net"), v.rn, "total"],
        [P("plus_moins_values") + " (" + terms(op.cessPrix, [-v.vnc]) + ")", v.pmv, "st"]
      ])],
      "caf": () => [C(
        T("Méthode additive", [
          [P("resultat_net"), v.rn], ["+ Dotations", v.dotations], ["− Reprises", -c.reprises], ["− Produits de cession", -op.cessPrix], ["+ VNC des éléments cédés", v.vnc], [P("caf"), v.caf, "total"],
          ["− Dividendes", -op.dividendes], [P("autofinancement"), v.autofin, "total"]
        ]),
        T("Méthode soustractive", [
          [P("ebe"), v.ebe], ["− Autres charges", -c.autresCharges], ["+ Produits financiers", c.prodFin], ["− Charges financières", -c.chargesFin],
          ["− Charges exceptionnelles décaissables", -c.chargesExc], ["− Participation", -c.participation], ["− Impôt sur les bénéfices", -v.is], [P("caf"), v.caf, "total"]
        ]))],
      "bilan-fonctionnel": () => {
        const b = v.bf;
        return [C(
          T("Emplois", [[P("emplois_stables"), b.emplois], [P("actif_circ_exploitation"), b.aceE], [P("actif_circ_hors_exploitation"), k.autresCreances], [P("tresorerie_active"), b.ta], ["Total des emplois", b.total, "total"]]),
          T("Ressources", [[P("ressources_propres") + ` (${terms(v.cp, [v.amort, v.provisions])})`, b.ressPropres], [P("dettes_financieres_stables"), v.emprunts], [P("ressources_stables"), b.ressStables, "st"], [P("passif_circ_exploitation"), b.pceE], [P("passif_circ_hors_exploitation"), k.autresDettes], [P("tresorerie_passive"), b.tp], ["Total des ressources", b.total, "total"]])
        ), T("Équilibre financier", [[P("frng"), b.frng], [P("bfre"), b.bfre], [P("bfrhe"), b.bfrhe], [P("bfr"), b.bfr, "st"], [P("tresorerie_nette") + " (FRNG − BFR)", b.tn, "total"]])];
      },
      "flux-tresorerie": () => [T("", [
        [P("resultat_net"), v.rn], [P("dotations_nettes"), v.dotNettes], ["− Plus-values de cession (+ moins-values)", -v.pmv], [P("mba"), v.mba, "st"],
        ["− Variation du BFR (de " + fmt(v.bfO.bfr) + " à " + fmt(v.bf.bfr) + ")", -(v.dBfre + v.dBfrhe)], [P("flux_activite"), v.fluxAct, "total"],
        [P("acquisitions_immo"), -op.acquisitions], ["Cessions d’immobilisations", op.cessPrix], [P("flux_investissement"), v.fluxInv, "total"],
        [P("augmentation_capital"), op.augCapital], [P("emissions_emprunts"), op.nouveauxEmprunts], [P("remboursements_emprunts"), -op.remboursements], [P("dividendes"), -op.dividendes], [P("flux_financement"), v.fluxFin, "total"],
        [P("variation_tresorerie"), v.fluxAct + v.fluxInv + v.fluxFin, "st"], [P("tresorerie_ouverture"), v.bfO.tn], [P("tresorerie_cloture"), v.bf.tn, "total"]
      ], "Contrôle : trésorerie de clôture − trésorerie d’ouverture = " + terms(v.bf.tn, [-v.bfO.tn]) + " = " + fmt(v.dTn) + " k€.")],
      "tableau-financement": () => [C(
        T("Partie I : emplois", [[P("dividendes"), op.dividendes], [P("acquisitions_immo"), op.acquisitions], [P("remboursements_emprunts"), op.remboursements], [P("total_emplois"), v.emploisTF, "total"]]),
        T("Partie I : ressources", [[P("caf"), v.caf], ["Cessions d’immobilisations", op.cessPrix], [P("augmentation_capital"), op.augCapital], [P("emissions_emprunts"), op.nouveauxEmprunts], [P("total_ressources"), v.ressources, "total"]])
      ), T("Partie II", [[P("variation_frng") + " (ressources − emplois)", v.dFrng, "st"], [P("variation_bfre"), v.dBfre], [P("variation_bfrhe"), v.dBfrhe], ["Variation de la trésorerie nette", v.dTn], ["Total = variation du FRNG", v.dBfre + v.dBfrhe + v.dTn, "total"]])],
      "immobilisations": () => [T("", [
        [P("immo_brutes_debut"), o.immoBrut], ["+ Acquisitions", op.acquisitions], ["− Cessions (valeur brute)", -op.cessBrut], ["Valeur brute à la clôture", v.immoBrut, "st"],
        [P("amort_debut"), o.amort], ["+ " + P("dotations_amortissements"), c.dotAmort], ["− " + P("amort_cessions"), -op.cessAmort], [P("amortissements_cumules"), v.amort, "st"],
        [P("valeur_nette_comptable") + " (hors immobilisations financières)", v.immoNet, "total"]
      ])],
      "ratios": () => {
        const R = v.ratios, f = { rentabilite_financiere: "pct", rentabilite_economique: "pct", taux_marge_ebe: "pct", taux_va: "pct", delai_clients: "j", delai_fournisseurs: "j", rotation_stocks: "j", autonomie_financiere: "pct", gearing: "pct", couverture_emplois_stables: "x", capacite_remboursement: "ans", liquidite_generale: "x" };
        return [T("", Object.keys(f).filter((id) => R[id] !== null).map((id) => [P(id), R[id], null, f[id]]))];
      },
      "projet-investissement": () => {
        const z = (x) => [null, x, x, x, x, x];
        const tri = Math.round(pr.tri * 10) / 10;
        return [
          M(["Année 0", "Année 1", "Année 2", "Année 3", "Année 4", "Année 5"], [
            ["Investissement", [-p.invest, null, null, null, null, null]],
            ["EBE (" + terms(p.ca, [-p.charges]) + ")", z(pr.ebeP)], ["− Dotations aux amortissements", z(-pr.dotP)], ["− Impôt sur les sociétés", z(-pr.isP)],
            ["CAF d’exploitation", z(pr.cafP), "st"], ["Variation du BFR", [-pr.bfrP, null, null, null, null, pr.bfrP || null]], ["Valeur résiduelle nette", [null, null, null, null, null, p.vr || null]],
            ["Flux net de trésorerie", pr.flux, "total"], ["Coefficient d’actualisation", pr.coef, null, "x4"], ["Flux actualisés", pr.actu], ["Cumul des flux actualisés", pr.cumul, "st"]
          ]),
          T("Critères de décision", [
            [P("van"), pr.van], [P("tri"), tri, null, "pct"], [P("indice_profitabilite"), Math.round(pr.ip * 100) / 100, null, "x"],
            [P("drci"), pr.drci === null ? null : Math.round(pr.drci * 100) / 100, null, "ans"]
          ], pr.van >= 0
            ? `La VAN est positive et le TRI (${fmt(tri)} %) dépasse le taux d’actualisation de ${p.taux} % : le projet crée de la valeur et peut être retenu.`
            : `La VAN est négative et le TRI (${fmt(tri)} %) est inférieur au taux d’actualisation de ${p.taux} % : le projet détruit de la valeur et doit être écarté.`)
        ];
      },
      "tableau-emprunt": () => {
        const e = v.empruntParams, t = v.emprunt;
        const formule = e.mode === "annuite"
          ? `Annuité constante = ${fmt(e.montant)} × ${fmt(e.taux / 100, "x4")} ÷ (1 − ${fmt(1 + e.taux / 100, "x4")}^−${e.duree}) = ${fmt(t.annuiteConstante, "dec2")} k€.`
          : e.mode === "amortissement"
            ? `Amortissement constant = ${fmt(e.montant)} ÷ ${e.duree} = ${fmt(e.montant / e.duree, "dec2")} k€ par an.`
            : `Intérêts annuels = ${fmt(e.montant)} × ${fmt(e.taux)} % = ${fmt(e.montant * e.taux / 100, "dec2")} k€ ; le capital est remboursé en totalité à la dernière échéance.`;
        return [
          M(["Capital dû en début", "Intérêts", "Amortissement", "Annuité", "Capital dû en fin"],
            t.lignes.map((l) => ["Année " + l.periode, [l.debut, l.interets, l.amort, l.annuite, l.fin], null, "dec2"])
              .concat([["Total", [null, t.totalInterets, e.montant, t.totalAnnuites, null], "total", "dec2"]])),
          T("Synthèse", [
            [P("cout_total_credit"), t.totalInterets, null, "dec2"],
            [P("total_annuites"), t.totalAnnuites, null, "dec2"],
            ["Capital restant dû à la fin de la première année", t.lignes[0].fin, null, "dec2"]
          ], formule + " Modalité retenue : " + window.Emprunt.MODES[e.mode].toLowerCase() + ".")
        ];
      }
    };
    return ordre(docs).map((id) => S(titreDoc(id), parts[id]()));
  }

  /* ======================================================================
     RENDU HTML
     ====================================================================== */
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));

  function html(b) {
    switch (b.t) {
      case "head": return `<header class="x-head"><h2>${esc(b.titre)}</h2><p>${esc(b.texte)}</p></header>`;
      case "section": return `<section class="x-section"><h3>${esc(b.titre)}</h3>${b.blocks.map(html).join("")}</section>`;
      case "cols": return `<div class="x-cols">${b.blocks.map(html).join("")}</div>`;
      case "list": return `<ul class="x-list">${b.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;
      case "questions": return `<section class="x-section"><h3>${esc(b.titre)}</h3><ol class="x-questions">${b.items.map(([d, q]) => `<li><strong>${esc(d)}.</strong> ${esc(q)}</li>`).join("")}</ol></section>`;
      case "table": return `<div class="x-table">
        ${b.titre ? `<h4 class="${window.Couleurs && window.Couleurs.titre(b.titre) ? "c-" + window.Couleurs.titre(b.titre) : ""}">${esc(b.titre)}</h4>` : ""}
        ${b.lignes.map(([label, v, t, f]) => `<div class="x-row${t ? " x-" + t : ""}"><span>${esc(label)}</span><span class="x-val${v < 0 ? " neg" : ""}">${fmt(v, f)}</span></div>`).join("")}
        ${b.note ? `<p class="x-note">${esc(b.note)}</p>` : ""}
      </div>`;
      case "multi": return `<div class="x-table x-multi n-${b.entetes.length}">
        <div class="x-row x-head-row"><span>En k€</span>${b.entetes.map((h) => `<span class="x-val">${esc(h)}</span>`).join("")}</div>
        ${b.lignes.map(([label, arr, t, f]) => `<div class="x-row${t ? " x-" + t : ""}"><span>${esc(label)}</span>${arr.map((x) => `<span class="x-val${x < 0 ? " neg" : ""}">${x === null ? "" : fmt(x, f)}</span>`).join("")}</div>`).join("")}
      </div>`;
      default: return "";
    }
  }

  /* ======================================================================
     RENDU EXCEL
     ====================================================================== */
  const xfmt = (v, f) => (f === "pct" || f === "j" || f === "ans" || f === "x4" ? f : f === "x" || f === "dec2" ? "dec2" : Number.isInteger(v) ? "int" : "dec1");
  const num = (v, f, b) => {
    if (v === null || v === undefined) return null;
    const dec = f === "x4" ? 4 : f === "x" || f === "dec2" || f === "ans" ? 2 : 1;
    const val = Math.round(v * Math.pow(10, dec)) / Math.pow(10, dec);
    return { v: val, f: xfmt(val, f), b };
  };

  // vierge = true : les montants deviennent des cases à compléter, les
  // indications chiffrées entre parenthèses et les commentaires sont retirés.
  const sansIndice = (label) => String(label).replace(/\s\([^()]*\d[^()]*\)/g, "");
  function rows(b, out, vierge) {
    const val = (x, f, bold) => (x === null || x === undefined ? null : vierge ? { s: "saisie" } : num(x, f, bold));
    const lib = (label) => (vierge ? sansIndice(label) : label);
    switch (b.t) {
      case "head":
        out.push([{ v: b.titre, s: "titre" }], [b.texte], []);
        break;
      case "section":
        out.push([{ v: b.titre, s: "titre" }]);
        b.blocks.forEach((x) => rows(x, out, vierge));
        out.push([]);
        break;
      case "cols":
        b.blocks.forEach((x) => rows(x, out, vierge));
        break;
      case "list":
        b.items.forEach((i) => out.push(["- " + i]));
        break;
      case "questions":
        out.push([{ v: b.titre, s: "titre" }]);
        b.items.forEach(([d, q], i) => out.push([`${i + 1}. ${d} : ${q}`]));
        break;
      case "table":
        if (b.titre) out.push([{ v: b.titre, s: "gras" }]);
        b.lignes.forEach(([label, v, t, f]) => {
          const bold = t === "st" || t === "total";
          out.push([{ v: (t === "dont" ? "    dont " : "") + lib(label), b: bold }, val(v, f, bold)]);
        });
        if (b.note && !vierge) out.push([{ v: b.note, s: "note" }]);
        out.push([]);
        break;
      case "multi":
        out.push([{ v: "En k€", s: "gras" }, ...b.entetes.map((h) => ({ v: h, s: "gras" }))]);
        b.lignes.forEach(([label, arr, t, f]) => {
          const bold = t === "st" || t === "total";
          out.push([{ v: lib(label), b: bold }, ...arr.map((x) => val(x, f, bold))]);
        });
        out.push([]);
        break;
    }
  }

  const NOMS_COURTS = {
    "Tableau des immobilisations et des amortissements": "Immobilisations",
    "Tableau d’un projet d’investissement": "Projet d’investissement",
    "Soldes intermédiaires de gestion": "SIG",
    "Tableau des flux de trésorerie": "Flux de trésorerie",
    "Capacité d’autofinancement": "CAF",
    "Tableau de bord des ratios": "Ratios"
  };

  // mode : "vierge" (trames à compléter) ou "prerempli" (trames corrigées).
  // Le classeur contient l'énoncé puis un onglet par document sélectionné.
  function exportExcel(sc, docs, numero, total, mode) {
    const vierge = mode !== "prerempli";
    const enonceRows = [];
    enonceBlocks(sc, docs, numero, total).forEach((b) => rows(b, enonceRows));
    const sheets = [{ nom: "Énoncé", largeurs: [70, 18, 18, 18, 18, 18, 18], lignes: enonceRows }];
    correctionBlocks(compute(sc), docs).forEach((sec) => {
      const r = [
        [{ v: (vierge ? "Trame à compléter : " : "Correction : ") + sec.titre, s: "titre" }],
        [{ v: vierge ? "Montants en k€. Complétez les cases encadrées à partir des données de l’onglet Énoncé." : "Montants en k€, calculés à partir des données de l’onglet Énoncé.", s: "note" }],
        []
      ];
      sec.blocks.forEach((b) => rows(b, r, vierge));
      sheets.push({ nom: NOMS_COURTS[sec.titre] || sec.titre, largeurs: [62, 18, 18, 18, 18, 18, 18], lignes: r });
    });
    const slug = sc.nom.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const filename = `exercice-${numero}-${slug}-${vierge ? "trames-vierges" : "trames-preremplies"}.xlsx`;
    window.XLSX.download(filename, sheets);
    return filename;
  }

  window.ExerciceEngine = {
    compute,
    enonce: (sc, docs, n, N) => enonceBlocks(sc, docs, n, N).map(html).join(""),
    correction: (v, docs) => correctionBlocks(v, docs).map(html).join(""),
    exportExcel
  };
})();
