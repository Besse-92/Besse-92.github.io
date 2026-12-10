/* ==========================================================================
   Contrôle de gestion : calcul des exercices (coûts complets, centres
   d'analyse, méthode ABC), affichage et export Excel.

   Chaque exercice est décrit par ses données (js/data/controle-exercices.js).
   Le moteur en tire :
     - les tableaux de données de l'énoncé,
     - les questions du travail à faire,
     - les tableaux de la correction, calculés ici.
   Un tableau : { titre, cols: [entêtes], fmts: [formats], lignes: [{ v: [valeurs], b }] }
   Formats : "t" texte, "q" quantité, "e" montant en euros, "u" coût unitaire, "p" pourcentage.

   Règle d'arrondi annoncée dans chaque énoncé : les coûts unitaires (CMUP,
   coût d'unité d'œuvre, coût d'inducteur) sont arrondis au centime et les
   calculs suivants utilisent ces valeurs arrondies.

   API : window.Controle = {
     methodes: [{ id, titre, intro, exercices }],
     calculer(methodeId, ex)          → { donnees, questions, correction }
     enonceHTML(methodeId, ex, n)     → HTML de l'énoncé
     correctionHTML(methodeId, ex)    → HTML de la correction
     exporter(methodeId, ex, n, mode) → télécharge le classeur, renvoie son nom
   }  mode : "guide" (trames avec le nom des tableaux), "examen" (sans indication), "corrige"
   ========================================================================== */
(function () {
  "use strict";
  const DATA = window.CONTROLE_EXERCICES;
  if (!DATA) return;

  const r2 = (x) => Math.round((x + Number.EPSILON) * 100) / 100;
  const somme = (t) => r2(t.reduce((s, x) => s + x, 0));
  // Espaces insécables de la typographie française
  const typo = (s) => String(s).replace(/ ([:;?!»])/g, " $1").replace(/« /g, "« ");
  const esc = (s) => typo(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const T = (titre, cols, fmts, lignes) => ({ titre, cols, fmts, lignes });
  const L = (v, b) => ({ v, b: !!b });

  /* ======================================================================
     1. MÉTHODE DES COÛTS COMPLETS : du coût d'achat au résultat analytique
     ====================================================================== */
  function coutsComplets(ex) {
    const M = ex.matieres, P = ex.produits;
    const donnees = [
      T("Matières : stocks et achats", ["Matière", "Stock initial (quantité)", "Stock initial (valeur)", "Achats (quantité)", "Prix d’achat unitaire"],
        ["t", "q", "e", "q", "u"],
        M.map((m) => L([`${m.nom} (${m.unite})`, m.si ? m.si.q : 0, m.si ? m.si.v : 0, m.achat.q, m.achat.pu]))),
      T("Produits : production, stocks et ventes", ["Produit", "Quantité produite", "Stock initial (quantité)", "Stock initial (valeur)", "Quantité vendue", "Prix de vente unitaire"],
        ["t", "q", "q", "e", "q", "u"],
        P.map((p) => L([p.nom, p.production, p.si ? p.si.q : 0, p.si ? p.si.v : 0, p.ventes.q, p.ventes.pu]))),
      T("Consommations et main-d’œuvre directe", ["Produit", ...M.map((m) => `Consommation : ${m.nom} (${m.unite})`), "Heures de MOD", "Taux horaire de la MOD", `${ex.atelier.nom} : nombre d’unités d’œuvre`],
        ["t", ...M.map(() => "q"), "q", "u", "q"],
        P.map((p) => L([p.nom, ...p.conso, p.mod.h, p.mod.taux, p.uoAtelier]))),
      T("Charges indirectes : coût des unités d’œuvre", ["Centre", "Unité d’œuvre", "Coût de l’unité d’œuvre"], ["t", "t", "u"], [
        L(["Approvisionnement", ex.appro.uo, ex.appro.cout]),
        L([ex.atelier.nom, ex.atelier.uo, ex.atelier.cout]),
        L(["Distribution", ex.distribution.uo, ex.distribution.cout])
      ])
    ];

    const correction = [];
    const cmupM = [];
    M.forEach((m, i) => {
      const prix = r2(m.achat.q * m.achat.pu), appro = r2(m.achat.q * ex.appro.cout), cout = r2(prix + appro);
      correction.push(T(`Coût d’achat : ${m.nom}`, ["Élément", "Quantité", "Coût unitaire", "Montant"], ["t", "q", "u", "e"], [
        L(["Prix d’achat", m.achat.q, m.achat.pu, prix]),
        L(["Charges d’approvisionnement", m.achat.q, ex.appro.cout, appro]),
        L(["Coût d’achat", m.achat.q, r2(cout / m.achat.q), cout], true)
      ]));
      const si = m.si || { q: 0, v: 0 };
      const qT = si.q + m.achat.q, vT = r2(si.v + cout), cmup = r2(vT / qT);
      cmupM[i] = cmup;
      const sorties = P.map((p) => L([`Sorties : ${p.nom}`, p.conso[i], cmup, r2(p.conso[i] * cmup)]));
      const qF = qT - P.reduce((s, p) => s + p.conso[i], 0);
      correction.push(T(`Inventaire permanent : ${m.nom}`, ["Élément", "Quantité", "Coût unitaire", "Montant"], ["t", "q", "u", "e"], [
        L(["Stock initial", si.q, si.q ? r2(si.v / si.q) : null, si.v]),
        L(["Entrées (coût d’achat)", m.achat.q, r2(cout / m.achat.q), cout]),
        L(["Total disponible (CMUP)", qT, cmup, vT], true),
        ...sorties,
        L(["Stock final", qF, cmup, r2(qF * cmup)], true)
      ]));
    });

    const prod = P.map((p) => {
      const lignes = M.map((m, i) => L([`Matière consommée : ${m.nom}`, p.conso[i], cmupM[i], r2(p.conso[i] * cmupM[i])]));
      const mod = r2(p.mod.h * p.mod.taux), at = r2(p.uoAtelier * ex.atelier.cout);
      lignes.push(L(["Main-d’œuvre directe", p.mod.h, p.mod.taux, mod]));
      lignes.push(L([`Charges indirectes : ${ex.atelier.nom}`, p.uoAtelier, ex.atelier.cout, at]));
      const total = somme(lignes.map((l) => l.v[3]));
      const unit = r2(total / p.production);
      lignes.push(L(["Coût de production", p.production, unit, total], true));
      correction.push(T(`Coût de production : ${p.nom}`, ["Élément", "Quantité", "Coût unitaire", "Montant"], ["t", "q", "u", "e"], lignes));
      return { total, unit };
    });

    const res = P.map((p, j) => {
      let cmupP = prod[j].unit;
      if (p.si) {
        const qT = p.si.q + p.production, vT = r2(p.si.v + prod[j].total);
        cmupP = r2(vT / qT);
        const qF = qT - p.ventes.q;
        correction.push(T(`Inventaire permanent : ${p.nom}`, ["Élément", "Quantité", "Coût unitaire", "Montant"], ["t", "q", "u", "e"], [
          L(["Stock initial", p.si.q, r2(p.si.v / p.si.q), p.si.v]),
          L(["Entrées (coût de production)", p.production, prod[j].unit, prod[j].total]),
          L(["Total disponible (CMUP)", qT, cmupP, vT], true),
          L(["Sorties (ventes)", p.ventes.q, cmupP, r2(p.ventes.q * cmupP)]),
          L(["Stock final", qF, cmupP, r2(qF * cmupP)], true)
        ]));
      }
      const ca = r2(p.ventes.q * p.ventes.pu);
      const cpv = r2(p.ventes.q * cmupP), nUO = r2(ca / 100), distr = r2(nUO * ex.distribution.cout);
      const cr = r2(cpv + distr);
      return { p, ca, cpv, nUO, distr, cr, cmupP };
    });
    res.forEach(({ p, cpv, nUO, distr, cr, cmupP }) => {
      correction.push(T(`Coût de revient : ${p.nom}`, ["Élément", "Quantité", "Coût unitaire", "Montant"], ["t", "q", "u", "e"], [
        L(["Coût de production des produits vendus", p.ventes.q, cmupP, cpv]),
        L(["Charges de distribution", nUO, ex.distribution.cout, distr]),
        L(["Coût de revient", p.ventes.q, r2(cr / p.ventes.q), cr], true)
      ]));
    });
    const tot = (f) => somme(res.map(f));
    correction.push(T("Résultat analytique", ["Élément", ...P.map((p) => p.nom), ...(P.length > 1 ? ["Total"] : [])],
      ["t", ...P.map(() => "e"), ...(P.length > 1 ? ["e"] : [])], [
        L(["Chiffre d’affaires", ...res.map((x) => x.ca), ...(P.length > 1 ? [tot((x) => x.ca)] : [])]),
        L(["Coût de revient", ...res.map((x) => x.cr), ...(P.length > 1 ? [tot((x) => x.cr)] : [])]),
        L(["Résultat analytique", ...res.map((x) => r2(x.ca - x.cr)), ...(P.length > 1 ? [tot((x) => r2(x.ca - x.cr))] : [])], true),
        L(["Résultat par unité vendue", ...res.map((x) => r2((x.ca - x.cr) / x.p.ventes.q)), ...(P.length > 1 ? [null] : [])])
      ]));

    const questions = [
      M.length > 1 ? "Calculez le coût d’achat de chaque matière." : "Calculez le coût d’achat de la matière.",
      M.length > 1 ? "Présentez l’inventaire permanent de chaque matière ; les sorties sont évaluées au CMUP." : "Présentez l’inventaire permanent de la matière ; les sorties sont évaluées au CMUP.",
      P.length > 1 ? "Calculez le coût de production de chaque produit." : "Calculez le coût de production du produit.",
      ...(P.some((p) => p.si) ? ["Présentez l’inventaire permanent des produits finis."] : []),
      P.length > 1 ? "Calculez le coût de revient des produits vendus." : "Calculez le coût de revient des produits vendus.",
      "Déterminez le résultat analytique."
    ];
    const notes = [
      "Les stocks sont évalués au coût moyen unitaire pondéré (CMUP) de la période, stock initial compris.",
      `Charges de distribution : le nombre d’unités d’œuvre est égal au chiffre d’affaires divisé par 100.`,
      ...(P.some((p) => p.si) ? [] : ["Toute la production de la période est vendue."])
    ];
    return { donnees, questions, notes, correction };
  }

  /* ======================================================================
     2. CENTRES D'ANALYSE : répartition primaire, secondaire, unités d'œuvre
     ====================================================================== */
  function centresAnalyse(ex) {
    const aux = ex.centres.aux, princ = ex.centres.princ, C = [...aux, ...princ];
    const donnees = [
      T("Charges indirectes et clés de répartition primaire", ["Charge", "Montant", ...C], ["t", "e", ...C.map(() => "p")],
        ex.charges.map((c) => L([c.nom, c.montant, ...c.cles]))),
      T(`Répartition secondaire${ex.secondaire.mode === "reciproque" ? " (prestations réciproques)" : ""}`, ["Centre auxiliaire", ...C], ["t", ...C.map(() => "p")],
        aux.map((a) => L([a, ...ex.secondaire.cles[a]]))),
      T("Unités d’œuvre des centres principaux", ["Centre", "Unité d’œuvre", "Nombre"], ["t", "t", "q"],
        princ.map((p) => L([p, ex.uo[p].nature, ex.uo[p].n])))
    ];
    if (ex.produits) {
      donnees.push(T("Produits", ["Produit", "Quantité vendue", "Matières directes", "Main-d’œuvre directe", ...princ.map((p) => `${p} (${ex.uo[p].nature})`), "Prix de vente unitaire"],
        ["t", "q", "e", "e", ...princ.map(() => "q"), "u"],
        ex.produits.map((p) => L([p.nom, p.q, p.matieres, p.mod, ...princ.map((c) => p.uo[c]), p.prix]))));
    }

    // Répartition primaire
    const lignesCharges = ex.charges.map((c) => c.cles.map((k) => r2(c.montant * k / 100)));
    const primaire = C.map((_, j) => somme(lignesCharges.map((l) => l[j])));
    const correction = [];
    const total = primaire.slice();
    const lignesSec = [];
    if (ex.secondaire.mode === "reciproque") {
      // Deux centres auxiliaires qui se cèdent des prestations : A = a + x E ; E = e + y A
      const [A, E] = aux, x = ex.secondaire.cles[E][0] / 100, y = ex.secondaire.cles[A][1] / 100;
      const tA = r2((primaire[0] + x * primaire[1]) / (1 - x * y)), tE = r2(primaire[1] + y * tA);
      correction.push(T("Prestations réciproques : montants à répartir", ["Centre", "Total primaire", "Reçu de l’autre centre auxiliaire", "Total à répartir"], ["t", "e", "e", "e"], [
        L([A, primaire[0], r2(tA - primaire[0]), tA]),
        L([E, primaire[1], r2(tE - primaire[1]), tE])
      ]));
      [[A, tA], [E, tE]].forEach(([nom, t]) => {
        const l = ex.secondaire.cles[nom].map((k) => r2(t * k / 100));
        l[C.indexOf(nom)] = -t;
        lignesSec.push([nom, l]);
      });
      lignesSec.forEach(([, l]) => l.forEach((v, j) => { total[j] = r2(total[j] + v); }));
    } else {
      // Cascade : chaque centre auxiliaire est vidé à son tour vers les suivants
      aux.forEach((a, i) => {
        const t = total[i];
        const l = ex.secondaire.cles[a].map((k) => r2(t * k / 100));
        l[i] = -t;
        lignesSec.push([a, l]);
        l.forEach((v, j) => { total[j] = r2(total[j] + v); });
      });
    }
    total.forEach((v, j) => { if (j < aux.length) total[j] = 0; });
    const coutUO = princ.map((p, k) => r2(total[aux.length + k] / ex.uo[p].n));
    const vide = aux.map(() => null);
    correction.push(T("Tableau de répartition des charges indirectes", ["Élément", ...C], ["t", ...C.map(() => "e")], [
      ...ex.charges.map((c, i) => L([c.nom, ...lignesCharges[i]])),
      L(["Total de la répartition primaire", ...primaire], true),
      ...lignesSec.map(([nom, l]) => L([`Répartition : ${nom}`, ...l])),
      L(["Total de la répartition secondaire", ...total], true),
      L(["Nature de l’unité d’œuvre", ...vide, ...princ.map((p) => ex.uo[p].nature)]),
      L(["Nombre d’unités d’œuvre", ...vide, ...princ.map((p) => ex.uo[p].n)]),
      L(["Coût de l’unité d’œuvre", ...vide, ...coutUO], true)
    ]));
    // Les deux dernières lignes mêlent texte et nombres : formats par cellule
    const t0 = correction[correction.length - 1];
    t0.lignes[t0.lignes.length - 2].fmts = ["t", ...C.map(() => "q")];
    t0.lignes[t0.lignes.length - 1].fmts = ["t", ...C.map(() => "u")];

    if (ex.produits) {
      const P = ex.produits;
      const calc = P.map((p) => {
        const ind = princ.map((c, k) => r2(p.uo[c] * coutUO[k]));
        const cr = somme([p.matieres, p.mod, ...ind]);
        const ca = r2(p.q * p.prix);
        return { ind, cr, ca };
      });
      correction.push(T("Coût de revient et résultat par produit", ["Élément", ...P.map((p) => p.nom)], ["t", ...P.map(() => "e")], [
        L(["Matières directes", ...P.map((p) => p.matieres)]),
        L(["Main-d’œuvre directe", ...P.map((p) => p.mod)]),
        ...princ.map((c, k) => L([`Charges du centre ${c}`, ...calc.map((x) => x.ind[k])])),
        L(["Coût de revient", ...calc.map((x) => x.cr)], true),
        { v: ["Coût de revient unitaire", ...calc.map((x, i) => r2(x.cr / P[i].q))], fmts: ["t", ...P.map(() => "u")] },
        L(["Chiffre d’affaires", ...calc.map((x) => x.ca)]),
        L(["Résultat analytique", ...calc.map((x) => r2(x.ca - x.cr))], true)
      ]));
    }
    const questions = [
      "Achevez le tableau de répartition des charges indirectes : répartition primaire, puis répartition secondaire.",
      ...(ex.secondaire.mode === "reciproque" ? ["Les deux centres auxiliaires se cèdent mutuellement des prestations : posez et résolvez le système d’équations qui donne le montant à répartir de chacun."] : []),
      "Calculez le coût de l’unité d’œuvre de chaque centre principal.",
      ...(ex.produits ? ["Calculez le coût de revient et le résultat analytique de chaque produit."] : [])
    ];
    const notes = ex.secondaire.mode === "cascade"
      ? [`La répartition secondaire se fait en cascade : ${aux.join(", puis ")}.`]
      : [];
    return { donnees, questions, notes, correction };
  }

  /* ======================================================================
     3. MÉTHODE ABC : activités, inducteurs, coût des produits
     ====================================================================== */
  function abc(ex) {
    const A = ex.activites, P = ex.produits;
    const inducteurs = [...new Set(A.map((a) => a.inducteur))];
    const donnees = [
      T("Activités", ["Activité", "Coût de l’activité", "Inducteur de coût"], ["t", "e", "t"], A.map((a) => L([a.nom, a.cout, a.inducteur]))),
      T("Produits", ["Produit", "Quantité produite et vendue", "Matières directes", "Main-d’œuvre directe", "Prix de vente unitaire"], ["t", "q", "e", "e", "u"],
        P.map((p) => L([p.nom, p.q, p.matieres, p.mod, p.prix]))),
      T("Consommation des inducteurs par produit", ["Inducteur", ...P.map((p) => p.nom)], ["t", ...P.map(() => "q")],
        inducteurs.map((i) => L([i, ...P.map((p) => p.conso[i])])))
    ];
    if (ex.comparaison) {
      donnees.push(T("Méthode traditionnelle : clé de répartition", ["Produit", ex.comparaison.cle], ["t", "q"], P.map((p) => L([p.nom, ex.comparaison.volumes[p.nom]]))));
    }
    const correction = [];
    const coutInd = {};
    const regroupe = inducteurs.length < A.length;
    correction.push(T(regroupe ? "Regroupement des activités et coût des inducteurs" : "Coût des inducteurs",
      ["Inducteur", "Activités", "Coût total", "Volume de l’inducteur", "Coût de l’inducteur"], ["t", "t", "e", "q", "u"],
      inducteurs.map((i) => {
        const acts = A.filter((a) => a.inducteur === i);
        const cout = somme(acts.map((a) => a.cout)), vol = P.reduce((s, p) => s + p.conso[i], 0);
        coutInd[i] = r2(cout / vol);
        return L([i, acts.map((a) => a.nom).join(", "), cout, vol, coutInd[i]]);
      })));
    const ind = P.map((p) => inducteurs.map((i) => r2(p.conso[i] * coutInd[i])));
    const totInd = ind.map((l) => somme(l));
    correction.push(T("Charges indirectes imputées à chaque produit", ["Inducteur", "Coût de l’inducteur", ...P.flatMap((p) => [`${p.nom} : volume`, `${p.nom} : montant`])],
      ["t", "u", ...P.flatMap(() => ["q", "e"])], [
        ...inducteurs.map((i, k) => L([i, coutInd[i], ...P.flatMap((p, j) => [p.conso[i], ind[j][k]])])),
        L(["Total des charges indirectes", null, ...P.flatMap((p, j) => [null, totInd[j]])], true)
      ]));
    const cr = P.map((p, j) => somme([p.matieres, p.mod, totInd[j]]));
    correction.push(T("Coût de revient et résultat (méthode ABC)", ["Élément", ...P.map((p) => p.nom)], ["t", ...P.map(() => "e")], [
      L(["Matières directes", ...P.map((p) => p.matieres)]),
      L(["Main-d’œuvre directe", ...P.map((p) => p.mod)]),
      L(["Charges indirectes", ...totInd]),
      L(["Coût de revient", ...cr], true),
      { v: ["Coût de revient unitaire", ...cr.map((x, j) => r2(x / P[j].q))], fmts: ["t", ...P.map(() => "u")] },
      L(["Chiffre d’affaires", ...P.map((p) => r2(p.q * p.prix))]),
      L(["Résultat analytique", ...P.map((p, j) => r2(p.q * p.prix - cr[j]))], true)
    ]));
    if (ex.comparaison) {
      const totalInd = somme(A.map((a) => a.cout));
      const vol = P.reduce((s, p) => s + ex.comparaison.volumes[p.nom], 0);
      const taux = r2(totalInd / vol);
      const tradInd = P.map((p) => r2(ex.comparaison.volumes[p.nom] * taux));
      const tradCr = P.map((p, j) => somme([p.matieres, p.mod, tradInd[j]]));
      correction.push(T("Coût de revient avec la méthode traditionnelle", ["Élément", ...P.map((p) => p.nom)], ["t", ...P.map(() => "e")], [
        { v: [`Taux de répartition : ${NF0.format(totalInd)} € ÷ ${NF0.format(vol)} = ${NF2.format(taux)} € par ${ex.comparaison.unite}`, ...P.map(() => null)] },
        { v: [ex.comparaison.cle, ...P.map((p) => ex.comparaison.volumes[p.nom])], fmts: ["t", ...P.map(() => "q")] },
        L(["Charges indirectes", ...tradInd]),
        L(["Coût de revient", ...tradCr], true),
        { v: ["Coût de revient unitaire", ...tradCr.map((x, j) => r2(x / P[j].q))], fmts: ["t", ...P.map(() => "u")] },
        L(["Résultat analytique", ...P.map((p, j) => r2(p.q * p.prix - tradCr[j]))], true)
      ]));
      correction.push(T("Comparaison des coûts de revient unitaires", ["Produit", "Méthode traditionnelle", "Méthode ABC", "Écart"], ["t", "u", "u", "u"],
        P.map((p, j) => { const t = r2(tradCr[j] / p.q), a = r2(cr[j] / p.q); return L([p.nom, t, a, r2(a - t)]); })));
    }
    const questions = [
      regroupe ? "Regroupez les activités qui ont le même inducteur, puis calculez le coût unitaire de chaque inducteur." : "Calculez le coût unitaire de chaque inducteur.",
      "Calculez les charges indirectes imputées à chaque produit.",
      "Calculez le coût de revient, le coût de revient unitaire et le résultat analytique de chaque produit.",
      ...(ex.comparaison ? [
        `Calculez le coût de revient de chaque produit avec la méthode traditionnelle : toutes les charges indirectes sont réparties selon ${ex.comparaison.cle.toLowerCase()}.`,
        "Comparez les coûts unitaires obtenus par les deux méthodes et expliquez l’écart."
      ] : [])
    ];
    return { donnees, questions, notes: [], correction };
  }

  const CALC = { "couts-complets": coutsComplets, centres: centresAnalyse, abc };
  const METHODES = [
    { id: "couts-complets", titre: "Coûts complets", cours: "#/controle/couts-complets",
      intro: "Du coût d’achat des matières au résultat analytique, en passant par l’inventaire permanent et le coût de production." },
    { id: "centres", titre: "Centres d’analyse", cours: "#/controle/centres-analyse",
      intro: "Répartition primaire et secondaire des charges indirectes, coût des unités d’œuvre et imputation aux produits." },
    { id: "abc", titre: "Méthode ABC", cours: "#/controle/abc",
      intro: "Activités, inducteurs de coût et coût de revient des produits, puis comparaison avec une méthode traditionnelle." }
  ].map((m) => ({ ...m, exercices: DATA[m.id] || [] }));

  function calculer(id, ex) { return CALC[id](ex); }

  /* ---------- Affichage ---------- */
  const nf = (d) => new Intl.NumberFormat("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d });
  const NF0 = nf(0), NF2 = nf(2);
  function texteValeur(v, f) {
    if (v === null || v === undefined || v === "") return "";
    if (typeof v !== "number") return typo(v);
    if (f === "q") return Number.isInteger(v) ? NF0.format(v) : NF2.format(v);
    if (f === "p") return NF0.format(v) + " %";
    if (f === "u") return NF2.format(v);
    if (f === "e") return Number.isInteger(v) ? NF0.format(v) : NF2.format(v);
    return String(v);
  }
  function tableauHTML(t, vide) {
    return `<h3 class="cpt-h">${esc(t.titre)}</h3>
      <div class="jr-wrap"><table class="cpt-table cg-table">
        <thead><tr>${t.cols.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead>
        <tbody>${t.lignes.map((l) => {
          const f = l.fmts || t.fmts;
          return `<tr${l.b ? ' class="is-total"' : ""}>${l.v.map((v, j) => {
            const num = typeof v === "number";
            return `<td${num ? ' class="num"' : ""}>${vide && j > 0 && num ? "" : esc(texteValeur(v, f[j]))}</td>`;
          }).join("")}</tr>`;
        }).join("")}</tbody>
      </table></div>`;
  }
  function enonceHTML(id, ex, n) {
    const r = calculer(id, ex);
    const m = METHODES.find((x) => x.id === id);
    return `
      <h2>Exercice ${n} : ${esc(ex.entreprise)}</h2>
      ${ex.presentation.map((p) => `<p class="cpt-p">${esc(p)}</p>`).join("")}
      ${r.donnees.map((t) => tableauHTML(t)).join("")}
      ${r.notes.length ? `<ul class="cours-liste">${r.notes.map((x) => `<li>${esc(x)}</li>`).join("")}<li>${esc("Les coûts unitaires sont arrondis au centime ; les calculs suivants utilisent les valeurs arrondies.")}</li></ul>`
        : `<ul class="cours-liste"><li>${esc("Les coûts unitaires sont arrondis au centime ; les calculs suivants utilisent les valeurs arrondies.")}</li></ul>`}
      <h3 class="cpt-h">Travail à faire</h3>
      <ol class="cg-questions">${r.questions.map((q) => `<li>${esc(q)}</li>`).join("")}</ol>
      <p class="cpt-p">À revoir dans le cours : <a class="link" href="${m.cours}">${esc(m.titre)}</a>.</p>`;
  }
  function correctionHTML(id, ex) {
    return calculer(id, ex).correction.map((t) => tableauHTML(t)).join("");
  }

  /* ---------- Export Excel ---------- */
  const XF = { q: "int", e: "dec2", u: "dec2", p: "pct" };
  function celluleXL(v, f, mode, b) {
    if (v === null || v === undefined) return "";
    if (typeof v !== "number") return { v: typo(v) };
    if (mode !== "corrige") return { s: "saisie" };
    return { v, f: XF[f] || "dec2", b };
  }
  function lignesTableau(t, mode, donnee) {
    const out = [[{ v: typo(t.titre), s: "gras" }], t.cols.map((c) => ({ v: typo(c), b: true }))];
    t.lignes.forEach((l) => {
      const f = l.fmts || t.fmts;
      out.push(l.v.map((v, j) => {
        if (j === 0 || donnee) return typeof v === "number" ? { v, f: XF[f[j]] || "dec2" } : (v === null ? "" : { v: typo(v), b: l.b });
        return celluleXL(v, f[j], mode, l.b);
      }));
    });
    out.push([]);
    return out;
  }
  // Noms d'onglets courts : Excel les limite à 31 caractères
  const COURTS = [
    [/^Tableau de répartition des charges indirectes$/, "Répartition des charges"],
    [/^Prestations réciproques/, "Prestations réciproques"],
    [/^Coût de revient et résultat par produit$/, "Coût de revient et résultat"],
    [/^Regroupement des activités/, "Coût des inducteurs"],
    [/^Charges indirectes imputées/, "Charges indirectes imputées"],
    [/^Coût de revient et résultat \(méthode ABC\)$/, "Coût de revient ABC"],
    [/^Coût de revient avec la méthode traditionnelle$/, "Méthode traditionnelle"],
    [/^Comparaison des coûts/, "Comparaison des coûts"],
    [/^Inventaire permanent : /, "Stock "],
    [/^Coût de production : /, "Production "],
    [/^Coût de revient : /, "Revient "],
    [/^Coût d’achat : /, "Achat "]
  ];
  function nomFeuille(s, pris) {
    // Un nom court qui finit par une espace remplace le début du titre ; sinon il remplace tout le titre
    for (const [re, court] of COURTS) if (re.test(s)) { s = court.endsWith(" ") ? s.replace(re, court) : court; break; }
    let n = typo(s).replace(/[\\/?*[\]:]/g, " ").replace(/\s+/g, " ").trim();
    if (n.length > 31) n = n.slice(0, 31).replace(/\s+\S*$/, "");
    let k = 2; const base = n;
    while (pris.has(n)) { n = (base.slice(0, 28) + " " + k++).trim(); }
    pris.add(n);
    return n;
  }
  function exporter(id, ex, n, mode) {
    const r = calculer(id, ex);
    const m = METHODES.find((x) => x.id === id);
    const enonce = [
      [{ v: typo(`${m.titre} : exercice ${n}, ${ex.entreprise}`), s: "titre" }],
      [],
      ...ex.presentation.map((p) => [{ v: typo(p) }]),
      []
    ];
    r.donnees.forEach((t) => lignesTableau(t, "corrige", true).forEach((l) => enonce.push(l)));
    [...r.notes, "Les coûts unitaires sont arrondis au centime ; les calculs suivants utilisent les valeurs arrondies."].forEach((x) => enonce.push([{ v: typo(x), s: "note" }]));
    enonce.push([], [{ v: "Travail à faire", s: "gras" }]);
    r.questions.forEach((q, i) => enonce.push([{ v: typo(`${i + 1}. ${q}`) }]));
    const pris = new Set();
    const feuilles = [{ nom: nomFeuille("Énoncé", pris), largeurs: [46, 18, 18, 18, 18, 18, 18, 18, 18], lignes: enonce }];
    if (mode === "examen") {
      feuilles.push({ nom: nomFeuille("Copie", pris), largeurs: [46, 18, 18, 18, 18, 18, 18, 18, 18], lignes: [[{ v: typo(`Copie : ${m.titre}, exercice ${n}`), s: "titre" }]] });
    } else {
      // Tous les tableaux sur une seule feuille, à la suite, séparés par 5 lignes vides
      const lignes = [[{ v: typo(`${mode === "guide" ? "Trames" : "Corrigé"} : ${m.titre}, exercice ${n}`), s: "titre" }]];
      if (mode === "guide") lignes.push([{ v: "Complétez les cases bleues.", s: "note" }]);
      lignes.push([]);
      r.correction.forEach((t, i) => {
        if (i > 0) for (let k = 0; k < 5; k++) lignes.push([]);
        lignesTableau(t, mode).slice(0, -1).forEach((l) => lignes.push(l));
      });
      const nbCol = Math.max(...r.correction.map((t) => t.cols.length));
      feuilles.push({ nom: nomFeuille(mode === "guide" ? "Trames" : "Corrigé", pris), largeurs: [46, ...Array(nbCol - 1).fill(20)], lignes });
    }
    const slug = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const nom = `controle-${id}-exercice-${n}-${slug(ex.entreprise)}-${{ guide: "trames-guidees", examen: "mode-examen", corrige: "corrige" }[mode]}.xlsx`;
    window.XLSX.download(nom, feuilles);
    return nom;
  }

  window.Controle = { methodes: METHODES, calculer, enonceHTML, correctionHTML, exporter };
})();
