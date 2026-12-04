/* ==========================================================================
   Jeu de gestion : moteur de simulation (aucun accès à la page).
   Une partie dure un exercice de 52 semaines. Chaque semaine :
     1. arrivées et départs du personnel, échéances planifiées ;
     2. l'événement de la semaine (tiré au hasard, propre à chaque partie) ;
     3. la demande, la capacité de production, les ventes et les achats ;
     4. en fin de mois : paie, loyer, charges, emprunts, agios, TVA ;
     5. le contrôle de la trésorerie (cessation des paiements, liquidation).
   Toutes les opérations sont enregistrées en écritures comptables équilibrées,
   avec les comptes du plan comptable général.
   ========================================================================== */
(function () {
  "use strict";
  const D = window.JEU_DONNEES;
  const H = D.hypotheses;
  const c2 = (x) => Math.round(x * 100) / 100;
  const borne = (x, a, b) => Math.min(b, Math.max(a, x));
  const fmt = (n) => Math.round(n).toLocaleString("fr-FR").replace(/\s/g, " ") + " €";

  // ---------- Hasard reproductible : même graine, même partie ----------
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const hasard = (graine, k) => mulberry32((graine ^ Math.imul(k + 1, 2654435761)) >>> 0);
  function melanger(liste, r) {
    const a = liste.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  // ---------- Calendrier : 52 semaines réparties sur 12 mois ----------
  const moisDe = (s) => Math.min(11, Math.floor((Math.max(1, s) - 1) * 12 / 52));
  const finDeMois = (s) => s >= 52 || moisDe(s + 1) !== moisDe(s);
  const semainesDuMois = (m) => { let n = 0; for (let s = 1; s <= 52; s++) if (moisDe(s) === m) n++; return n; };
  const libelleSemaine = (s) => s <= 0 ? "Création" : `Semaine ${s}, ${D.mois[moisDe(s)]}`;

  // ---------- Profil économique de l'entreprise ----------
  function profil(e) {
    const sec = D.secteurs[e.secteur], z = D.zones[e.zone], loc = D.locaux[e.local], eq = D.equipements[e.equipement];
    const zDemande = sec.national ? 1 : z.demande, zPrix = sec.national ? 1 : z.prix;
    return {
      sec, z, loc, eq, zPrix,
      potentiel: sec.caRef * zDemande * zPrix * loc.demande,           // CA annuel à maturité, au prix du marché
      demandeHebdo: sec.caRef * zDemande * loc.demande / 52,             // en volume (euros au prix de référence)
      capParETP: sec.caRef / 52 / sec.effRef * 1.15,
      loyer: Math.round(sec.loyerRef * z.loyer * loc.loyer / 10) * 10,
      salaireMarche: Math.round(sec.salaireRef * z.salaire / 10) * 10,
      marketingRef: (sec.marketingFort ? 0.05 : 0.015) * sec.caRef * zDemande * zPrix / 12
    };
  }
  const estTNS = (e) => (e.forme === "EURL" || e.forme === "SARL") && e.partJoueur > 0.5;

  // ---------- Création : valeurs automatiques, contrôle, plan de financement ----------
  function besoins(p) {
    const sec = D.secteurs[p.secteur], pr = profil(p);
    const equip = sec.equipement.prix[p.equipement];
    const vehicule = p.vehicule ? 25000 : 0;
    const stockInitial = sec.stockable ? Math.round(pr.demandeHebdo * (p.stockCible || sec.stockCibleDefaut) * sec.tauxAchat * 0.6 / 100) * 100 : 0;
    const depot = pr.loyer * H.moisDepotGarantie;
    const effectif = p.effectif || 0;
    const chargesMois = pr.loyer * 1.2 + Object.values(sec.charges).reduce((a, b) => a + b, 0) + effectif * (p.salaire || pr.salaireMarche) * 1.25 + (p.remuneration || 0) * 1.42;
    const roulement = Math.round(chargesMois * 3 / 1000) * 1000;
    const investissements = Math.round(sec.agencement * D.locaux[p.local].loyer) + equip + vehicule;
    return { investissements, agencement: Math.round(sec.agencement * D.locaux[p.local].loyer), equip, vehicule, depot, frais: H.fraisConstitution, stockInitial, roulement,
      total: investissements + depot + H.fraisConstitution + stockInitial + roulement };
  }

  // Remplit les champs laissés en automatique (p.auto[champ] === true)
  function valeursAuto(p0, graine) {
    const p = Object.assign({}, p0);
    const r = hasard(graine || 1, 7);
    const auto = (k) => p.auto[k] || p[k] === undefined || p[k] === null || p[k] === "";
    if (auto("secteur")) p.secteur = Object.keys(D.secteurs)[Math.floor(r() * 7)];
    if (auto("zone")) p.zone = "moyenne";
    if (auto("nom")) p.nom = D.noms.debut[Math.floor(r() * D.noms.debut.length)] + " " + D.noms.fin[Math.floor(r() * D.noms.fin.length)];
    if (auto("marque")) p.marque = p.nom;
    if (auto("associes")) p.associes = 2;
    if (auto("forme")) p.forme = p.associes > 1 ? "SAS" : "SASU";
    const f = D.formes[p.forme];
    if (auto("partJoueur")) p.partJoueur = p.associes > 1 ? 0.6 : 1;
    if (p.associes === 1) p.partJoueur = 1;
    const sec = D.secteurs[p.secteur];
    if (auto("local")) p.local = "moyen";
    if (auto("equipement")) p.equipement = "standard";
    if (auto("vehicule")) p.vehicule = !!sec.vehicule;
    if (auto("effectif")) p.effectif = sec.effRef - 1;
    const pr = profil(p);
    if (auto("salaire")) p.salaire = pr.salaireMarche;
    if (auto("remuneration")) p.remuneration = 2000;
    if (auto("stockCible") && sec.stockable) p.stockCible = sec.stockCibleDefaut;
    const b = besoins(p);
    if (auto("capital")) p.capital = Math.max(f.capitalMin, Math.round(b.total * 0.3 / 1000) * 1000);
    if (auto("titres")) {
      // Un nombre de titres qui divise le capital au centime près : nominal de 10 €, sinon 1 €, sinon 1 centime
      const cts = Math.round(p.capital * 100);
      p.titres = [Math.round(p.capital / 10), Math.round(p.capital), cts].find((n) => n >= p.associes && cts % n === 0) || p.associes;
    }
    if (auto("liberation")) p.liberation = 1;
    if (auto("emprunt")) p.emprunt = Math.max(0, Math.min(Math.floor(b.total * 0.7 / 1000) * 1000, Math.ceil((b.total - p.capital * p.liberation) / 1000) * 1000));
    if (auto("duree")) p.duree = 60;
    return p;
  }

  function valider(p) {
    const err = [];
    const f = D.formes[p.forme], sec = D.secteurs[p.secteur];
    if (!sec) err.push("Choisissez un secteur d’activité.");
    if (!f) { err.push("Choisissez une forme juridique."); return err; }
    if (!String(p.nom || "").trim()) err.push("Donnez un nom à la société (dénomination sociale).");
    if (String(p.nom || "").length > 60) err.push("Le nom ne doit pas dépasser 60 caractères.");
    if (!(p.associes >= f.minAssocies && p.associes <= f.maxAssocies)) err.push(f.minAssocies === f.maxAssocies ? `Une ${f.nom} n’a qu’un seul associé.` : `Une ${f.nom} compte de ${f.minAssocies} à ${f.maxAssocies} associés.`);
    if (!(p.capital >= f.capitalMin)) err.push(`Le capital d’une ${f.nom} doit être d’au moins ${fmt(f.capitalMin)}.`);
    if (p.capital > 2000000) err.push("Le jeu limite le capital à 2 millions d’euros.");
    if (!(Number.isInteger(p.titres) && p.titres >= p.associes)) err.push("Il faut au moins un titre par associé.");
    else if (Math.round(p.capital * 100) % p.titres !== 0) err.push(`Le capital doit se diviser en ${p.titres} titres de même valeur, au centime près.`);
    if (!(p.liberation >= f.liberationMin && p.liberation <= 1)) err.push(`Dans une ${f.nom}, au moins ${Math.round(f.liberationMin * 100)} % des apports en numéraire doivent être versés à la création.`);
    if (p.associes > 1 && !(p.partJoueur > 0 && p.partJoueur < 1)) err.push("Indiquez la part du capital que vous détenez (entre 1 et 99 %).");
    if (!(p.effectif >= 0 && p.effectif <= 15)) err.push("L’effectif de départ doit être compris entre 0 et 15 salariés.");
    if (p.effectif > 0 && !(p.salaire >= D.SMIC_MENSUEL)) err.push(`Le salaire brut ne peut pas être inférieur au SMIC (${fmt(D.SMIC_MENSUEL)} par mois pour 35 heures).`);
    if (!(p.remuneration >= 0 && p.remuneration <= 15000)) err.push("La rémunération du dirigeant doit être comprise entre 0 et 15 000 € par mois.");
    if (!(p.emprunt >= 0)) err.push("Le montant de l’emprunt est invalide.");
    const b = sec ? besoins(p) : { total: 0 };
    if (p.emprunt > b.total * 0.7) err.push(`La banque finance au plus 70 % du projet, soit ${fmt(b.total * 0.7)} : les associés doivent apporter le reste.`);
    if (p.emprunt > 0 && ![24, 36, 48, 60, 84].includes(p.duree)) err.push("Choisissez une durée d’emprunt.");
    return err;
  }

  // ---------- Écritures ----------
  function passer(st, libelle, lignes, origine, extra) {
    const l = lignes.filter((x) => (x[1] || 0) > 0.004 || (x[2] || 0) > 0.004).map(([c, d, cr]) => [String(c), d ? c2(d) : null, cr ? c2(cr) : null]);
    if (!l.length) return null;
    // L'arrondi au centime ne doit jamais déséquilibrer l'écriture : l'écart va sur la dernière ligne
    const td = l.reduce((s, x) => s + (x[1] || 0), 0), tc = l.reduce((s, x) => s + (x[2] || 0), 0);
    const ecart = c2(td - tc);
    if (ecart !== 0) {
      const der = l[l.length - 1];
      if (der[2] !== null) der[2] = c2(der[2] + ecart); else der[1] = c2(der[1] - ecart);
    }
    const e = Object.assign({ n: st.journal.length + 1, s: st.semaine, date: libelleSemaine(st.semaine), libelle, lignes: l, origine }, extra || {});
    st.journal.push(e);
    l.forEach(([c, d, cr]) => { st.soldes[c] = c2((st.soldes[c] || 0) + (d || 0) - (cr || 0)); });
    return e;
  }
  const solde = (st, prefixe) => Object.entries(st.soldes).reduce((s, [c, v]) => s + (c.startsWith(prefixe) ? v : 0), 0);
  const tresorerie = (st) => c2(st.soldes["512"] || 0);

  // ---------- Personnel ----------
  function nouvelEmploye(st, r, poste, contrat, brut, arrivee, dureeSem) {
    const id = ++st.compteur;
    const essai = contrat === "CDD" ? Math.ceil(Math.min(dureeSem, dureeSem <= 26 ? 14 : 30) / 7) : 9;
    const e = {
      id, prenom: D.prenoms[Math.floor(r() * D.prenoms.length)], nom: D.noms_famille[Math.floor(r() * D.noms_famille.length)],
      poste, contrat, brut: c2(brut), arrivee, essaiFin: arrivee + essai, finCDD: contrat === "CDD" ? arrivee + dureeSem - 1 : null,
      depart: null, motif: null, brutCumule: 0, absentJusqua: 0, forme: 0
    };
    st.personnel.push(e);
    return e;
  }
  const present = (e, s) => e.arrivee <= s && (e.depart === null || s < e.depart);
  const actifs = (st) => st.personnel.filter((e) => present(e, st.semaine));
  const ancienneteMois = (e, s) => (s - e.arrivee) * 12 / 52;

  function recruter(st, { poste, contrat, brut, dureeSem }) {
    const pr = profil(st.entreprise);
    if (!(brut >= D.SMIC_MENSUEL)) return { ok: false, message: `Le salaire brut doit être au moins égal au SMIC, soit ${fmt(D.SMIC_MENSUEL)} par mois.` };
    if (contrat === "CDD" && !(dureeSem >= 2 && dureeSem <= 78)) return { ok: false, message: "Un CDD dure au plus 18 mois, renouvellements compris." };
    if (st.personnel.filter((e) => e.depart === null || e.depart > st.semaine).length >= 25) return { ok: false, message: "Le jeu limite l’effectif à 25 salariés." };
    const r = hasard(st.graine, 5000 + st.compteur);
    const arrivee = st.semaine + 3;
    const e = nouvelEmploye(st, r, poste, contrat, brut, arrivee, dureeSem || 0);
    passer(st, `Annonce de recrutement : ${poste}`, [["6231", 300], ["44566", 60], ["512", null, 360]], "gestion");
    const ecartMarche = brut / pr.salaireMarche;
    return { ok: true, employe: e, message: `${e.prenom} ${e.nom} est recruté${contrat === "CDD" ? ` en CDD de ${dureeSem} semaines` : " en CDI"} et arrivera en semaine ${arrivee}. La déclaration préalable à l’embauche est faite auprès de l’URSSAF avant son arrivée. Période d’essai jusqu’à la semaine ${e.essaiFin}.${ecartMarche < 0.95 ? " Son salaire est inférieur au marché : sa motivation et sa productivité seront plus faibles." : ecartMarche > 1.1 ? " Son salaire est supérieur au marché : il sera plus motivé." : ""}` };
  }

  // mode : "essai", "licenciement", "conventionnelle", "accord" (CDD)
  function rompre(st, id, mode) {
    const e = st.personnel.find((x) => x.id === id);
    const s = st.semaine;
    if (!e || (e.depart !== null && e.depart <= s + 0)) return { ok: false, message: "Ce salarié a déjà quitté l’entreprise." };
    if (e.depart !== null) return { ok: false, message: "Un départ est déjà prévu pour ce salarié." };
    const r = hasard(st.graine, 7000 + id * 13 + s);
    const mensuel = e.brut;
    if (e.arrivee > s) { st.personnel = st.personnel.filter((x) => x !== e); return { ok: true, message: "Le recrutement est annulé avant l’arrivée du salarié." }; }
    if (mode === "essai") {
      if (s > e.essaiFin) return { ok: false, message: "La période d’essai est terminée : il faut passer par un licenciement ou une rupture conventionnelle." };
      e.depart = s + 1; e.motif = "Rupture de la période d’essai";
      return { ok: true, message: `Rupture de la période d’essai : aucun motif ni indemnité ne sont exigés, seulement un délai de prévenance. ${e.prenom} quitte l’entreprise en semaine ${e.depart}.` };
    }
    if (e.contrat === "CDD") {
      if (mode !== "accord") return { ok: false, message: "Un CDD ne peut être rompu avant son terme que d’un commun accord, pour faute grave, force majeure ou inaptitude." };
      if (r() < 0.5) return { ok: false, message: `${e.prenom} refuse de rompre son CDD d’un commun accord : le contrat ira à son terme, en semaine ${e.finCDD}.` };
      e.depart = s + 1; e.motif = "Rupture anticipée du CDD d’un commun accord";
      st.paieExtra.push({ id: e.id, compte: "6414", montant: c2((e.brutCumule + mensuel * 0.25) * 0.1), libelle: "Indemnité de fin de contrat (10 %)" });
      return { ok: true, message: `Le CDD est rompu d’un commun accord. L’indemnité de fin de contrat de 10 % reste due ; elle sera versée avec la paie du mois.` };
    }
    if (mode === "conventionnelle") {
      if (r() < 0.4) return { ok: false, message: `${e.prenom} refuse la rupture conventionnelle : elle suppose l’accord des deux parties.` };
      const anc = ancienneteMois(e, s + 5) / 12;
      const indemnite = c2(mensuel * 0.25 * anc + (r() < 0.5 ? mensuel * 0.25 : 0));
      e.depart = s + 5; e.motif = "Rupture conventionnelle";
      st.planning.push({ s: e.depart, libelle: `Indemnité de rupture conventionnelle de ${e.prenom} ${e.nom}`, lignes: [["6414", indemnite], ["512", null, indemnite]], texte: "" });
      return { ok: true, message: `Rupture conventionnelle signée. Après 15 jours de rétractation et 15 jours ouvrables d’homologation, ${e.prenom} quitte l’entreprise en semaine ${e.depart} avec une indemnité de ${fmt(indemnite)}, au moins égale à l’indemnité légale de licenciement.` };
    }
    // Licenciement pour motif personnel
    const preavisSem = ancienneteMois(e, s) >= 6 ? 4 : 2;
    e.depart = s + 2 + preavisSem; e.motif = "Licenciement pour motif personnel";
    const ancN = ancienneteMois(e, s + 2);
    let texte = `Procédure de licenciement : convocation à un entretien préalable, entretien au moins 5 jours ouvrables plus tard, notification au moins 2 jours ouvrables après, puis préavis de ${preavisSem === 4 ? "un mois" : "deux semaines (selon la convention collective)"}. ${e.prenom} quitte l’entreprise en semaine ${e.depart}.`;
    if (ancN >= 8) {
      const indemnite = c2(mensuel * 0.25 * ancN / 12);
      st.planning.push({ s: e.depart, libelle: `Indemnité légale de licenciement de ${e.prenom} ${e.nom}`, lignes: [["6414", indemnite], ["512", null, indemnite]], texte: "" });
      texte += ` Avec ${Math.floor(ancN)} mois d’ancienneté, l’indemnité légale est due : ${fmt(indemnite)}.`;
    } else texte += " Avec moins de 8 mois d’ancienneté, aucune indemnité légale n’est due.";
    if (r() < 0.2) {
      texte += " Attention : le salarié conteste le motif devant le conseil de prud’hommes.";
      const montant = Math.round(mensuel * (1 + r()));
      st.planning.push({ s: Math.min(52, s + 8), libelle: "Provision pour litige prud’homal", lignes: [["6815", montant], ["1511", null, montant]], texte: `Un ancien salarié conteste son licenciement devant le conseil de prud’hommes. Le risque est probable : une provision pour litige de ${fmt(montant)} est constituée. Elle réduit le résultat dès maintenant, sans sortie d’argent.` });
    }
    return { ok: true, message: texte };
  }

  // ---------- Création de la partie ----------
  function creer(p0, graine) {
    const p = valeursAuto(p0, graine);
    const err = valider(p);
    if (err.length) return { ok: false, erreurs: err };
    const sec = D.secteurs[p.secteur], pr = profil(p), b = besoins(p);
    const st = {
      version: 1, graine, semaine: 0, compteur: 0, termine: false, fin: null,
      entreprise: {
        nom: p.nom.trim(), marque: String(p.marque || p.nom).trim(), secteur: p.secteur, zone: p.zone, forme: p.forme,
        associes: p.associes, partJoueur: p.partJoueur, capital: p.capital, titres: p.titres, liberation: p.liberation,
        local: p.local, equipement: p.equipement, vehicule: p.vehicule, emprunt: p.emprunt, duree: p.duree,
        decouvert: Math.round(pr.potentiel / 12 * 0.25 / 1000) * 1000
      },
      decisions: {
        prix: 1, marketing: Math.round(pr.marketingRef / 50) * 50, stockCible: p.stockCible || sec.stockCibleDefaut || 0,
        delaiClients: sec.delaiClientsDefaut, delaiFournisseurs: 30, heuresSup: false, remuneration: p.remuneration,
        formation: false, prime: 0,
        auto: { prix: true, marketing: true, stock: true, delais: true, effectif: true, heuresSup: true, remuneration: false }
      },
      personnel: [], paieExtra: [], planning: [], journal: [], soldes: {},
      immobilisations: [], emprunts: [], creances: [], dettes: [],
      stock: { vol: 0, valeur: 0 }, notoriete: 0.6, modificateurs: [], tauxDecouvert: H.tauxDecouvert,
      evenements: { ordre: [], faits: [], historique: [] }, historique: [], alertes: [], cessationDepuis: null,
      decouvertMois: 0, derniers: []
    };
    const e = st.entreprise;
    const r = hasard(graine, 1);
    // Ordre de tirage des événements propre à cette partie
    st.evenements.ordre = melanger((window.JEU_EVENEMENTS || []).filter((x) => !x.secteurs || x.secteurs.includes(e.secteur)).map((x) => x.id), hasard(graine, 2));

    // 1. Capital
    const verse = c2(e.capital * e.liberation), nonAppele = c2(e.capital - verse);
    passer(st, `Constitution de la ${e.forme} ${e.nom} : capital de ${fmt(e.capital)} (${e.titres} ${D.formes[e.forme].titres} de ${fmt(e.capital / e.titres)})`,
      [["512", verse], ["109", nonAppele], ["1013", null, verse], ["1011", null, nonAppele]], "creation",
      { texte: `Les associés souscrivent ${fmt(e.capital)} de capital. ${nonAppele > 0 ? `Ils versent ${fmt(verse)} tout de suite ; le solde de ${fmt(nonAppele)} est inscrit à l’actif (compte 109) et devra être versé dans les cinq ans.` : "Le capital est entièrement versé."}` });
    // 2. Frais de constitution
    const fraisHT = c2(H.fraisConstitution / 1.2);
    passer(st, "Frais de constitution : greffe, annonce légale, formalités", [["6226", fraisHT], ["44566", H.fraisConstitution - fraisHT], ["512", null, H.fraisConstitution]], "creation");
    // 3. Emprunt
    if (e.emprunt > 0) {
      passer(st, `Emprunt bancaire de ${fmt(e.emprunt)} sur ${e.duree} mois`, [["512", e.emprunt], ["164", null, e.emprunt]], "creation");
      st.emprunts.push({ id: 1, montant: e.emprunt, taux: H.tauxEmprunt, mois: e.duree, restant: e.emprunt, mensualite: c2(e.emprunt * (H.tauxEmprunt / 12) / (1 - Math.pow(1 + H.tauxEmprunt / 12, -e.duree))) });
    }
    // 4. Investissements de départ
    const immos = [["2135", "Agencement du local", b.agencement, 10], [sec.equipement.compte, sec.equipement.libelle, b.equip, sec.equipement.duree]];
    if (b.vehicule) immos.push(["2182", "Véhicule utilitaire", b.vehicule, 5]);
    const totalImmo = immos.reduce((s, x) => s + x[2], 0);
    passer(st, "Investissements de départ", [...immos.map(([c, , m]) => [c, m]), ["44562", totalImmo * 0.2], ["404", null, totalImmo * 1.2]], "creation");
    passer(st, "Règlement des fournisseurs d’immobilisations", [["404", totalImmo * 1.2], ["512", null, totalImmo * 1.2]], "creation");
    immos.forEach(([compte, libelle, montant, duree]) => st.immobilisations.push({ compte, libelle, montant, duree, s: 1 }));
    // 5. Dépôt de garantie du bail commercial
    passer(st, `Dépôt de garantie du bail commercial (${H.moisDepotGarantie} mois de loyer)`, [["275", b.depot], ["512", null, b.depot]], "creation");
    // 6. Stock initial
    if (b.stockInitial > 0) {
      passer(st, "Constitution du stock de départ", [[sec.compteAchat, b.stockInitial], ["44566", b.stockInitial * sec.tva], ["401", null, b.stockInitial * (1 + sec.tva)]], "creation");
      st.dettes.push({ s: 5, montant: c2(b.stockInitial * (1 + sec.tva)) });
      st.stock = { vol: b.stockInitial / sec.tauxAchat, valeur: b.stockInitial };
    }
    // 7. Équipe de départ (arrivée en semaine 1)
    for (let i = 0; i < p.effectif; i++) nouvelEmploye(st, r, sec.postes[i % sec.postes.length], "CDI", p.salaire, 1, 0);
    st.alertes.push({ s: 0, texte: "Pensez à vérifier sur data.inpi.fr que le nom de la société et la marque ne sont pas déjà utilisés ou déposés par quelqu’un d’autre." });
    return { ok: true, partie: st };
  }

  // ---------- Modificateurs temporaires (événements) ----------
  function mod(st, type) {
    return st.modificateurs.filter((m) => m.type === type && m.jusqua >= st.semaine).reduce((x, m) => x * m.mult, 1);
  }

  // ---------- Contexte fourni aux événements ----------
  function contexte(st, s) {
    const pr = profil(st.entreprise), sec = pr.sec;
    const r = hasard(st.graine, 1000 + s);
    const taille = pr.potentiel;
    return {
      s, r, sec, pr, e: st.entreprise, mots: sec.mots, tva: sec.tva, taille, fmt, b2b: sec.b2b, stockable: sec.stockable,
      montant: (min, max, pas) => { const p = pas || 10; return Math.max(p, Math.round((taille * (min + (max - min) * r())) / p) * p); },
      employes: actifs(st).filter((x) => x.arrivee <= s && x.absentJusqua < s),
      tresorerie: tresorerie(st), associes: st.entreprise.associes,
      nomComplet: (x) => `${x.prenom} ${x.nom}`,
      stockValeur: st.stock.valeur, personnelTotal: actifs(st).length,
      creancesClients: st.creances.reduce((a, c) => a + c.montant, 0),
      compteVente: sec.compteVente, compteAchat: sec.compteAchat,
      rabaisVente: "709" + sec.compteVente[2], rabaisAchat: "609",
      partie: st
    };
  }

  function appliquerEvenement(st, s) {
    const liste = window.JEU_EVENEMENTS || [];
    const ctx = contexte(st, s);
    let ev = null;
    for (const id of st.evenements.ordre) {
      if (st.evenements.faits.includes(id)) continue;
      const x = liste.find((y) => y.id === id);
      if (x && (!x.condition || x.condition(ctx))) { ev = x; break; }
    }
    if (!ev) return null;
    st.evenements.faits.push(ev.id);
    const res = ev.effet(ctx) || {};
    const numeros = [];
    (res.ecritures || []).forEach((x) => { const j = passer(st, x.libelle, x.lignes, "evenement", { evenement: ev.id }); if (j) numeros.push(j.n); });
    (res.effets || []).forEach((m) => {
      if (m.type === "notoriete") st.notoriete = borne(st.notoriete + m.delta, 0.2, 1.4);
      else if (m.type === "absence") { const em = st.personnel.find((x) => x.id === m.id); if (em) em.absentJusqua = s + m.semaines - 1; }
      else if (m.type === "depart") { const em = st.personnel.find((x) => x.id === m.id); if (em && em.depart === null) { em.depart = s + m.dans; em.motif = m.motif; } }
      else if (m.type === "tauxDecouvert") st.tauxDecouvert = c2((st.tauxDecouvert + m.delta) * 1000) / 1000;
      else if (m.type === "retardClients") st.creances.forEach((c) => { c.s += m.semaines; });
      else if (m.type === "stockPerte") { st.stock.vol *= 1 - m.part; st.stock.valeur = c2(st.stock.valeur * (1 - m.part)); }
      else if (m.type === "formation") actifs(st).forEach((x) => { x.forme = Math.max(x.forme, 1); });
      else if (m.type === "creancePerdue") {
        let reste = m.montant;
        for (let i = st.creances.length - 1; i >= 0 && reste > 0; i--) { const pris = Math.min(reste, st.creances[i].montant); st.creances[i].montant = c2(st.creances[i].montant - pris); reste = c2(reste - pris); }
        st.creances = st.creances.filter((c) => c.montant > 0);
      }
      else if (m.type === "immobilisation") st.immobilisations.push({ compte: m.compte, libelle: m.libelle, montant: m.montant, duree: m.duree, s });
      else st.modificateurs.push({ type: m.type, mult: m.mult, jusqua: s + (m.semaines || 1) - 1, source: ev.id });
    });
    (res.planning || []).forEach((x) => st.planning.push({ s: Math.min(52, s + x.dans), libelle: x.libelle, lignes: x.lignes, texte: x.texte || "", evenement: ev.id }));
    const h = { s, id: ev.id, titre: res.titre || ev.titre, categorie: ev.categorie, texte: res.texte || "", ecritures: numeros, sansEcriture: res.sansEcriture || "" };
    st.evenements.historique.push(h);
    return h;
  }

  // ---------- Décisions automatiques ----------
  function decisionsAuto(st) {
    const d = st.decisions, pr = profil(st.entreprise), sec = pr.sec;
    if (d.auto.prix) d.prix = 1;
    if (d.auto.marketing) d.marketing = Math.round(pr.marketingRef / 50) * 50;
    if (d.auto.stock && sec.stockable) d.stockCible = sec.stockCibleDefaut;
    if (d.auto.delais) { d.delaiClients = sec.delaiClientsDefaut; d.delaiFournisseurs = 30; }
    const der = st.derniers.slice(-6);
    const charge = der.length ? der.reduce((a, x) => a + x.demande / Math.max(1, x.capacite), 0) / der.length : 1;
    if (d.auto.heuresSup) d.heuresSup = charge > 1.08;
    // Recrutement automatique seulement s'il est rentable : la marge sur les ventes perdues
    // doit couvrir nettement le coût d'un salarié supplémentaire
    const capMoy = der.length ? der.reduce((a, x) => a + x.capacite, 0) / der.length : 0;
    const margePerdue = (charge - 1) * capMoy * pr.zPrix * (1 - sec.tauxAchat);
    const coutSalarie = pr.salaireMarche * 1.2 * 12 / 52;
    if (d.auto.effectif && st.semaine >= 3 && st.semaine <= 40 && der.length >= 4 && charge > 1.1 && margePerdue > 1.3 * coutSalarie && st.semaine - (st.dernierRecrutAuto || -99) >= 8) {
      st.dernierRecrutAuto = st.semaine;
      const enAttente = st.personnel.some((x) => x.arrivee > st.semaine);
      if (!enAttente && tresorerie(st) > pr.salaireMarche * 3) {
        const res = recruter(st, { poste: sec.postes[st.personnel.length % sec.postes.length], contrat: "CDI", brut: pr.salaireMarche });
        if (res.ok) st.alertes.push({ s: st.semaine, texte: "Recrutement automatique : " + res.message });
      }
    }
  }

  // ---------- Une semaine ----------
  function avancer(st) {
    if (st.fin) return { ok: false, message: "La partie est terminée." };
    st.semaine += 1;
    const s = st.semaine, m = moisDe(s);
    const e = st.entreprise, d = st.decisions, pr = profil(e), sec = pr.sec;
    const r = hasard(st.graine, 3000 + s);
    const debut = { tresorerie: tresorerie(st) };
    decisionsAuto(st);

    // 1. Personnel : fins de CDD
    st.personnel.forEach((x) => {
      if (x.contrat === "CDD" && x.depart === null && x.finCDD !== null && s > x.finCDD) {
        x.depart = s; x.motif = "Fin du CDD";
        st.paieExtra.push({ id: x.id, compte: "6414", montant: c2(x.brutCumule * 0.1), libelle: "Indemnité de fin de contrat (10 %)" });
      }
    });

    // 2. Échéances planifiées
    st.planning.filter((x) => x.s === s).forEach((x) => passer(st, x.libelle, x.lignes, x.evenement ? "evenement" : "gestion", { texte: x.texte, evenement: x.evenement }));
    st.planning = st.planning.filter((x) => x.s !== s);

    // 3. Événement de la semaine
    const evenement = appliquerEvenement(st, s);

    // 4. Capacité de production
    const presents = actifs(st);
    let etp = 0.9; // le dirigeant, qui consacre une partie de son temps à la gestion
    presents.forEach((x) => {
      if (x.absentJusqua >= s) return;
      const rampe = s - x.arrivee < 2 ? 0.5 : 1;
      const motivation = 0.9 + 0.1 * Math.min(1.5, x.brut / pr.salaireMarche) + (d.prime > 0 ? 0.03 : 0);
      etp += rampe * motivation * (1 + 0.05 * x.forme) * (d.heuresSup ? 1.1 : 1);
    });
    const capacite = etp * pr.capParETP * pr.loc.capacite * pr.eq.capacite * mod(st, "capacite");

    // 5. Demande
    const prixEffet = Math.pow(d.prix, -sec.elasticite);
    const budgetHebdo = d.marketing * 12 / 52, refHebdo = pr.marketingRef * 12 / 52;
    const mk = 1 - Math.exp(-budgetHebdo / Math.max(1, refHebdo));
    const marketingEffet = sec.marketingFort ? 0.55 + 0.6 * mk : 0.9 + 0.15 * mk;
    const delaiEffet = sec.b2b ? borne(1 + (d.delaiClients - 30) / 30 * 0.05, 0.93, 1.05) : 1;
    const bruit = 0.92 + 0.16 * r();
    const demande = pr.demandeHebdo * sec.saison[m] * st.notoriete * prixEffet * marketingEffet * delaiEffet * mod(st, "demande") * bruit;

    // 6. Ventes
    let ventesVol = Math.min(demande, capacite);
    if (sec.stockable) ventesVol = Math.min(ventesVol, st.stock.vol);
    ventesVol = Math.max(0, ventesVol);
    const caHT = c2(ventesVol * d.prix * pr.zPrix);
    const tvaV = c2(caHT * sec.tva);
    if (caHT > 0) {
      if (sec.b2b) {
        passer(st, `${sec.libelleVente} de la semaine`, [["411", caHT + tvaV], [sec.compteVente, null, caHT], ["44571", null, tvaV]], "gestion");
        const retard = r() < 0.15 ? 2 + Math.floor(r() * 3) : 0;
        st.creances.push({ s: s + Math.round(d.delaiClients / 7) + retard, montant: c2(caHT + tvaV) });
      } else {
        passer(st, `${sec.libelleVente} de la semaine (encaissées)`, [["512", caHT + tvaV], [sec.compteVente, null, caHT], ["44571", null, tvaV]], "gestion");
      }
    }

    // 7. Achats
    const surcout = d.delaiFournisseurs >= 60 ? 1.015 : d.delaiFournisseurs >= 45 ? 1.005 : 1;
    const coutAchat = mod(st, "coutAchat") * surcout;
    let achatHT = 0;
    if (sec.stockable) {
      // le coût des marchandises vendues sort du stock au coût moyen
      const coutMoyen = st.stock.vol > 0 ? st.stock.valeur / st.stock.vol : sec.tauxAchat;
      st.stock.vol = Math.max(0, st.stock.vol - ventesVol); st.stock.valeur = c2(Math.max(0, st.stock.valeur - ventesVol * coutMoyen));
      const cible = d.stockCible * pr.demandeHebdo * sec.saison[Math.min(11, m + 1)] * Math.max(0.5, st.notoriete);
      const aCommander = Math.max(0, cible - st.stock.vol);
      achatHT = c2(aCommander * sec.tauxAchat * coutAchat);
      if (achatHT > 0) { st.stock.vol += aCommander; st.stock.valeur = c2(st.stock.valeur + achatHT); }
    } else {
      achatHT = c2(ventesVol * sec.tauxAchat * coutAchat);
    }
    if (achatHT > 0) {
      const tvaA = c2(achatHT * sec.tva);
      passer(st, `${sec.libelleAchat} de la semaine`, [[sec.compteAchat, achatHT], ["44566", tvaA], ["401", null, achatHT + tvaA]], "gestion");
      st.dettes.push({ s: s + Math.round(d.delaiFournisseurs / 7), montant: c2(achatHT + tvaA) });
    }
    if (sec.transport && caHT > 0) {
      const t = c2(caHT * sec.transport);
      passer(st, "Frais d’expédition des colis", [["624", t], ["44566", t * 0.2], ["401", null, t * 1.2]], "gestion");
      st.dettes.push({ s: s + 4, montant: c2(t * 1.2) });
    }

    // 8. Encaissements clients et règlements fournisseurs arrivés à échéance
    const enc = c2(st.creances.filter((x) => x.s <= s).reduce((a, x) => a + x.montant, 0));
    st.creances = st.creances.filter((x) => x.s > s);
    if (enc > 0) passer(st, "Encaissement des factures clients arrivées à échéance", [["512", enc], ["411", null, enc]], "gestion");
    const reg = c2(st.dettes.filter((x) => x.s <= s).reduce((a, x) => a + x.montant, 0));
    st.dettes = st.dettes.filter((x) => x.s > s);
    if (reg > 0) passer(st, "Règlement des factures fournisseurs arrivées à échéance", [["401", reg], ["512", null, reg]], "gestion");

    // 9. Notoriété : elle tend vers un niveau qui dépend de la qualité, du service et du marketing
    const service = demande > 0 ? Math.min(1, ventesVol / demande) : 1;
    const cibleNot = pr.eq.qualite * (0.85 + 0.15 * service) * (1 - Math.max(0, d.prix - 1) * 0.3) * (0.93 + 0.12 * mk);
    st.notoriete = borne(st.notoriete + (cibleNot - st.notoriete) * 0.08, 0.2, 1.4);

    // 10. Fin de mois
    st.decouvertMois += Math.max(0, -tresorerie(st));
    if (finDeMois(s)) finMois(st, s, m, pr);

    // 11. Suivi
    const ligne = { s, demande: c2(demande * d.prix * pr.zPrix), capacite: c2(capacite * d.prix * pr.zPrix), ca: caHT, achats: achatHT, tresorerie: tresorerie(st), notoriete: c2(st.notoriete), effectif: actifs(st).length, service: c2(service) };
    st.historique.push(ligne);
    st.derniers.push({ demande, capacite });
    if (st.derniers.length > 6) st.derniers.shift();

    // 12. Trésorerie : au-delà du découvert autorisé, l'entreprise ne peut plus payer ses dettes
    const messages = [];
    if (tresorerie(st) < -e.decouvert) {
      if (st.cessationDepuis === null) {
        st.cessationDepuis = s;
        messages.push(`La trésorerie (${fmt(tresorerie(st))}) dépasse le découvert autorisé de ${fmt(e.decouvert)} : l’entreprise est en cessation des paiements. Le dirigeant dispose de 45 jours pour redresser la situation ou déclarer la cessation au tribunal.`);
      } else if (s - st.cessationDepuis >= 6) {
        terminer(st, "liquidation", `La société est restée en cessation des paiements pendant ${s - st.cessationDepuis} semaines. Le tribunal des activités économiques prononce sa liquidation judiciaire : l’activité s’arrête, les salariés sont licenciés et un liquidateur vend les actifs pour payer les créanciers.`);
      } else messages.push(`Cessation des paiements depuis ${s - st.cessationDepuis} semaine(s). Sans retour sous le découvert autorisé, la liquidation judiciaire sera prononcée en semaine ${st.cessationDepuis + 6}.`);
    } else if (st.cessationDepuis !== null) {
      messages.push("La trésorerie est revenue dans la limite du découvert autorisé : la cessation des paiements est levée.");
      st.cessationDepuis = null;
    }
    messages.forEach((t) => st.alertes.push({ s, texte: t }));
    if (s >= 52 && !st.fin) cloturer(st);
    return { ok: true, evenement, ligne, messages, variation: c2(tresorerie(st) - debut.tresorerie) };
  }

  function finMois(st, s, m, pr) {
    const e = st.entreprise, d = st.decisions, sec = pr.sec;
    const mois = D.mois[m], nbSem = semainesDuMois(m);
    // Paie des salariés
    let brut = 0, primes = 0, indemn = 0, patronal = 0;
    st.personnel.forEach((x) => {
      let sem = 0;
      for (let k = 1; k <= 52; k++) if (moisDe(k) === m && present(x, k) && k <= s) sem++;
      const ind = st.paieExtra.filter((y) => y.id === x.id).reduce((a, y) => a + y.montant, 0);
      if (!sem && !ind) return;
      const b = c2(x.brut * sem / nbSem * (d.heuresSup ? 1 + 0.1 * 1.25 : 1));
      const pri = d.prime > 0 && present(x, s) ? d.prime : 0;
      x.brutCumule = c2(x.brutCumule + b + pri);
      brut += b; primes += pri; indemn += ind;
      patronal += (b + pri + ind) * D.tauxPatronal(x.brut, D.SMIC_MENSUEL);
    });
    st.paieExtra = [];
    d.prime = 0;
    // Rémunération du dirigeant
    const rem = d.remuneration || 0;
    const lignesPaie = [];
    let salarial = c2((brut + primes + indemn) * H.cotisSalariales);
    if (brut + primes + indemn > 0) {
      lignesPaie.push(["6411", brut], ["6413", primes], ["6414", indemn]);
    }
    let cotisDirigeant = 0, netDirigeant = 0;
    if (rem > 0) {
      if (estTNS(e)) { netDirigeant = rem; cotisDirigeant = c2(rem * H.cotisTNS); lignesPaie.push(["6411", rem]); }
      else { const sal = c2(rem * H.cotisSalariales); salarial = c2(salarial + sal); netDirigeant = c2(rem - sal); cotisDirigeant = c2(rem * H.cotisAssimile); lignesPaie.push(["6411", rem]); }
    }
    const totalBrut = c2(brut + primes + indemn + rem);
    if (totalBrut > 0) {
      const net = c2(totalBrut - salarial);
      // regroupe les lignes 6411
      const l6411 = lignesPaie.filter((x) => x[0] === "6411").reduce((a, x) => a + x[1], 0);
      const lignes = [["6411", l6411], ["6413", primes], ["6414", indemn], ["431", null, salarial], ["421", null, net]];
      passer(st, `Salaires de ${mois}${rem > 0 ? `, dont la rémunération du ${D.formes[e.forme].dirigeant}` : ""}`, lignes, "gestion");
      const pat = c2(patronal + (estTNS(e) ? 0 : cotisDirigeant));
      if (pat > 0) passer(st, `Cotisations patronales de ${mois}`, [["6451", pat], ["431", null, pat]], "gestion");
      if (estTNS(e) && cotisDirigeant > 0) passer(st, `Cotisations sociales personnelles du gérant majoritaire, ${mois}`, [["646", cotisDirigeant], ["431", null, cotisDirigeant]], "gestion");
      passer(st, `Virement des salaires de ${mois}`, [["421", net], ["512", null, net]], "gestion");
      const urssaf = c2(salarial + pat + (estTNS(e) ? cotisDirigeant : 0));
      st.planning.push({ s: Math.min(52, s + 2), libelle: `Paiement des cotisations sociales de ${mois}`, lignes: [["431", urssaf], ["512", null, urssaf]] });
    }
    // Loyer et charges du mois
    const loyer = c2(pr.loyer * mod(st, "loyer"));
    const ch = sec.charges;
    const energie = c2(ch.energie * mod(st, "energie") * pr.loc.loyer);
    const formation = d.formation ? 1500 : 0;
    const lignesCharges = [["6132", loyer], ["6061", energie], ["616", ch.assurance], ["6226", ch.honoraires], ["626", ch.telecom], ["627", ch.banque], ["623", d.marketing], ["6228", formation]];
    const tvaCharges = c2((loyer + energie + ch.honoraires + ch.telecom + d.marketing + formation) * 0.2);
    const totalCharges = c2(lignesCharges.reduce((a, x) => a + x[1], 0) + tvaCharges);
    passer(st, `Loyer et charges de ${mois}${d.marketing ? ", dont marketing" : ""}${formation ? ", dont formation" : ""}`, [...lignesCharges, ["44566", tvaCharges], ["512", null, totalCharges]], "gestion");
    if (formation) { actifs(st).forEach((x) => { x.forme = Math.min(2, x.forme + 1); }); d.formation = false; }
    // Emprunts
    st.emprunts.forEach((x) => {
      if (x.restant <= 0.01) return;
      const interets = c2(x.restant * x.taux / 12);
      const capital = c2(Math.min(x.restant, x.mensualite - interets));
      x.restant = c2(x.restant - capital);
      passer(st, `Échéance de l’emprunt n° ${x.id}`, [["164", capital], ["6611", interets], ["512", null, capital + interets]], "gestion");
    });
    // Agios
    const agios = c2(st.decouvertMois / nbSem * st.tauxDecouvert / 12);
    st.decouvertMois = 0;
    if (agios > 0.5) passer(st, `Agios du découvert bancaire de ${mois}`, [["6616", agios], ["512", null, agios]], "gestion");
    // TVA du mois
    const coll = c2(-(st.soldes["44571"] || 0)), d66 = c2(st.soldes["44566"] || 0), d62 = c2(st.soldes["44562"] || 0), d67 = c2(st.soldes["44567"] || 0);
    const diff = c2(coll - d66 - d62 - d67);
    if (coll + d66 + d62 + d67 > 0) {
      passer(st, `Déclaration de TVA de ${mois}`, [["44571", coll], ["44566", null, d66], ["44562", null, d62], ["44567", null, d67], ...(diff >= 0 ? [["44551", null, diff]] : [["44567", -diff]])], "gestion",
        { texte: diff >= 0 ? `TVA collectée moins TVA déductible : ${fmt(diff)} à reverser à l’État.` : `La TVA déductible dépasse la TVA collectée : crédit de TVA de ${fmt(-diff)}, imputé sur les déclarations suivantes.` });
      if (diff > 0) st.planning.push({ s: Math.min(52, s + 2), libelle: `Paiement de la TVA de ${mois}`, lignes: [["44551", diff], ["512", null, diff]] });
    }
  }

  // ---------- Écritures d'inventaire ----------
  function inventaire(st, semaine) {
    const sec = D.secteurs[st.entreprise.secteur];
    const lignes = [];
    st.immobilisations.forEach((x) => {
      const prorata = Math.max(0, semaine - x.s + 1) / 52;
      const dot = c2(x.montant / x.duree * prorata);
      const amort = { "2135": "2813", "2154": "2815", "205": "2805" }[x.compte] || "2818";
      if (dot > 0) lignes.push({ libelle: `Dotation aux amortissements : ${x.libelle}`, lignes: [["6811", dot], [amort, null, dot]] });
    });
    if (sec.stockable && st.stock.valeur > 0) lignes.push({ libelle: "Stock final de marchandises (inventaire)", lignes: [["37", st.stock.valeur], ["6037", null, st.stock.valeur]] });
    return lignes;
  }

  function terminer(st, type, texte) {
    st.fin = { type, s: st.semaine, texte };
  }

  function cloturer(st) {
    inventaire(st, 52).forEach((x) => passer(st, x.libelle, x.lignes, "cloture"));
    const e = st.entreprise;
    const res = resultat(st.soldes);
    const nonDeductibles = st.soldes["6582"] || 0;
    const fiscal = res + nonDeductibles;
    let is = 0;
    const tauxReduitOk = e.liberation === 1;
    if (fiscal > 0) is = c2(tauxReduitOk ? Math.min(fiscal, H.isPlafondReduit) * H.isTauxReduit + Math.max(0, fiscal - H.isPlafondReduit) * H.isTaux : fiscal * H.isTaux);
    if (is > 0) passer(st, "Impôt sur les sociétés de l’exercice", [["695", is], ["444", null, is]], "cloture",
      { texte: `Résultat fiscal : ${fmt(fiscal)}${nonDeductibles ? ` (les amendes de ${fmt(nonDeductibles)} ne sont pas déductibles et sont réintégrées)` : ""}. ${tauxReduitOk ? "Taux réduit de 15 % jusqu’à 42 500 €, 25 % au-delà." : "Le capital n’est pas entièrement libéré : le taux réduit ne s’applique pas, tout le bénéfice est imposé à 25 %."}` });
    terminer(st, "termine", "L’exercice de 52 semaines est terminé. Les écritures d’inventaire ont été passées : amortissements, stock final et impôt sur les sociétés.");
  }

  // Affectation du résultat par l'assemblée des associés. L'écriture appartient à
  // l'exercice suivant (après virement du résultat au compte 120 ou 129) : elle est
  // conservée à part et ne modifie pas les comptes de l'exercice clos.
  function affecter(st, dividendes) {
    const e = st.entreprise;
    if (!st.fin || st.fin.type !== "termine") return { ok: false, message: "L’assemblée se réunit après la clôture de l’exercice." };
    if (st.affectation) return { ok: false, message: "Le résultat a déjà été affecté." };
    const res = resultat(st.soldes);
    if (res <= 0) {
      st.affectation = { reserveLegale: 0, dividendes: 0, report: res,
        ecriture: { libelle: "Affectation de la perte en report à nouveau (décision des associés)", lignes: [["119", c2(-res), null], ["129", null, c2(-res)]] } };
      return { ok: true, message: "La perte est inscrite en report à nouveau débiteur : elle s’imputera sur les bénéfices des années suivantes. Aucun dividende ne peut être versé." };
    }
    const reserve = c2(Math.min(res * 0.05, e.capital * 0.1));
    const distribuable = c2(res - reserve);
    const div = c2(borne(dividendes || 0, 0, distribuable));
    const report = c2(distribuable - div);
    st.affectation = { reserveLegale: reserve, dividendes: div, report,
      ecriture: { libelle: "Affectation du bénéfice (décision des associés)", lignes: [["120", res, null], ["1061", null, reserve], ["457", null, div], ["110", null, report]].filter((x) => (x[1] || x[2]) > 0) } };
    return { ok: true, message: `Bénéfice de ${fmt(res)} affecté : ${fmt(reserve)} en réserve légale, ${fmt(div)} de dividendes, ${fmt(report)} en report à nouveau.` };
  }

  // ---------- Décisions ponctuelles ----------
  function investissementsPossibles(st) {
    const e = st.entreprise, sec = D.secteurs[e.secteur];
    const niveaux = ["basique", "standard", "haut"];
    const i = niveaux.indexOf(e.equipement);
    const liste = [];
    if (i < 2) {
      const suivant = niveaux[i + 1];
      liste.push({ id: "equipement", libelle: `Passer à l’équipement ${D.equipements[suivant].nom.toLowerCase()}`, detail: `${sec.equipement.libelle}. Capacité et qualité améliorées.`, compte: sec.equipement.compte, montant: sec.equipement.prix[suivant] - sec.equipement.prix[e.equipement], duree: sec.equipement.duree });
    }
    if (!sec.b2b || e.secteur === "batiment") liste.push({ id: "renovation", libelle: e.secteur === "batiment" ? "Aménager un espace d’accueil et d’exposition" : "Rénover la devanture et l’aménagement", detail: "Image de l’entreprise améliorée, notoriété en hausse.", compte: "2135", montant: 15000, duree: 10 });
    if (e.secteur === "batiment") liste.push({ id: "vehicule", libelle: "Acheter un utilitaire supplémentaire", detail: "Indispensable pour envoyer plus d’équipes en chantier : capacité en hausse.", compte: "2182", montant: 25000, duree: 5 });
    liste.push({ id: "logiciel", libelle: "Logiciel de gestion et de caisse", detail: "Moins de temps perdu en tâches administratives : capacité légèrement en hausse.", compte: "205", montant: 4000, duree: 3 });
    return liste.filter((x) => !(st.investis || []).includes(x.id) || x.id === "equipement");
  }

  function investir(st, id) {
    const inv = investissementsPossibles(st).find((x) => x.id === id);
    if (!inv) return { ok: false, message: "Investissement indisponible." };
    const s = Math.max(1, st.semaine + 1);
    passer(st, `Acquisition : ${inv.libelle.toLowerCase()}`, [[inv.compte, inv.montant], ["44562", inv.montant * 0.2], ["404", null, inv.montant * 1.2]], "gestion");
    st.planning.push({ s: Math.min(52, s + 3), libelle: `Règlement du fournisseur d’immobilisation (${inv.libelle.toLowerCase()})`, lignes: [["404", inv.montant * 1.2], ["512", null, inv.montant * 1.2]] });
    st.immobilisations.push({ compte: inv.compte, libelle: inv.libelle, montant: inv.montant, duree: inv.duree, s });
    st.investis = (st.investis || []).concat(id);
    if (id === "equipement") st.entreprise.equipement = ["basique", "standard", "haut"][["basique", "standard", "haut"].indexOf(st.entreprise.equipement) + 1];
    if (id === "renovation") st.notoriete = borne(st.notoriete + 0.06, 0.2, 1.4);
    if (id === "vehicule") st.modificateurs.push({ type: "capacite", mult: 1.12, jusqua: 99, source: "vehicule" });
    if (id === "logiciel") st.modificateurs.push({ type: "capacite", mult: 1.03, jusqua: 99, source: "logiciel" });
    return { ok: true, message: `${inv.libelle} : ${fmt(inv.montant)} HT, inscrit à l’actif (compte ${inv.compte}) et amorti sur ${inv.duree} ans. Le fournisseur est payé dans 3 semaines.` };
  }

  function capaciteEmprunt(st) {
    const cp = capitauxPropres(st.soldes, st);
    const dettes = st.emprunts.reduce((a, x) => a + x.restant, 0);
    return Math.max(0, Math.floor((2.5 * cp - dettes) / 1000) * 1000);
  }

  function emprunter(st, montant, mois) {
    if (st.cessationDepuis !== null) return { ok: false, message: "La banque refuse : l’entreprise est en cessation des paiements." };
    if (!(montant >= 1000)) return { ok: false, message: "Indiquez un montant d’au moins 1 000 €." };
    const max = capaciteEmprunt(st);
    if (montant > max) return { ok: false, message: max > 0 ? `La banque refuse ce montant : avec vos capitaux propres et vos dettes actuelles, elle prête au plus ${fmt(max)}.` : "La banque refuse : les capitaux propres sont trop faibles par rapport aux dettes déjà contractées." };
    const taux = H.tauxEmprunt + (resultat(st.soldes) < 0 ? 0.01 : 0);
    const id = st.emprunts.length + 1;
    passer(st, `Emprunt bancaire n° ${id} de ${fmt(montant)} sur ${mois} mois`, [["512", montant], ["164", null, montant]], "gestion");
    st.emprunts.push({ id, montant, taux, mois, restant: montant, mensualite: c2(montant * (taux / 12) / (1 - Math.pow(1 + taux / 12, -mois))) });
    return { ok: true, message: `Emprunt accordé au taux de ${(taux * 100).toLocaleString("fr-FR")} % : mensualité de ${fmt(st.emprunts[id - 1].mensualite)}.` };
  }

  function apporter(st, montant) {
    if (!(montant >= 100 && montant <= 500000)) return { ok: false, message: "Indiquez un montant entre 100 € et 500 000 €." };
    passer(st, `Apport en compte courant d’associé`, [["512", montant], ["455", null, montant]], "gestion",
      { texte: "L’associé prête de l’argent à la société. Ce n’est pas du capital : la société devra le lui rembourser." });
    return { ok: true, message: `${fmt(montant)} apportés en compte courant d’associé (compte 455). C’est une dette de la société envers vous.` };
  }

  // ---------- États financiers ----------
  function resultat(soldes) {
    return c2(-Object.entries(soldes).reduce((a, [c, v]) => a + (c[0] === "6" || c[0] === "7" ? v : 0), 0));
  }
  function capitauxPropres(soldes, st) {
    // classes 10, 11, 12 et résultat non encore viré
    const cp = -Object.entries(soldes).reduce((a, [c, v]) => a + (/^1[0-2]/.test(c) ? v : 0), 0);
    return c2(cp + resultat(soldes) - (soldes["109"] || 0));
  }

  // Soldes avec les écritures d'inventaire simulées à la date du jour (amortissements, stock)
  function soldesProvisoires(st) {
    const so = Object.assign({}, st.soldes);
    if (!st.fin || st.fin.type === "liquidation") inventaire(st, st.semaine).forEach((x) => x.lignes.forEach(([c, d, cr]) => { so[c] = c2((so[c] || 0) + (d || 0) - (cr || 0)); }));
    return so;
  }

  function etats(st) {
    const so = soldesProvisoires(st);
    const S = (p) => Object.entries(so).reduce((a, [c, v]) => a + (c.startsWith(p) ? v : 0), 0);
    const sec = D.secteurs[st.entreprise.secteur];
    const ca = -S("70");
    const achats = S("60") - S("603");
    const variation = S("603");
    const servicesExt = S("61") + S("62");
    const impots = S("63");
    const personnel = S("64");
    const subv = -S("74");
    const autresProduits = -S("75");
    const autresCharges = S("65");
    const dotations = S("68");
    const reprises = -S("78");
    const va = ca - achats - variation - servicesExt;
    const ebe = va + subv - impots - personnel;
    const rex = ebe + autresProduits - autresCharges - dotations + reprises;
    const financier = -S("76") - S("66");
    const exceptionnel = -S("77") - S("67");
    const is = S("69");
    const res = resultat(so);
    // Bilan
    const immoBrut = Object.entries(so).filter(([c]) => /^2[0-7]/.test(c)).reduce((a, [, v]) => a + v, 0);
    const amort = -S("28");
    const stock = S("3");
    const tiers = {};
    Object.entries(so).forEach(([c, v]) => { if (c[0] === "4") { const k = c.slice(0, 3); tiers[k] = (tiers[k] || 0) + v; } });
    let creancesClients = 0, autresCreances = 0, dettesFourn = 0, dettesFiscSoc = 0, autresDettes = 0;
    Object.entries(tiers).forEach(([k, v]) => {
      if (k === "411" || k === "416") { if (v >= 0) creancesClients += v; else autresDettes -= v; return; }
      if (k === "445") return;
      if (v >= 0) autresCreances += v;
      else if (k === "401" || k === "404") dettesFourn -= v;
      else if (/^4(2|3|44)/.test(k)) dettesFiscSoc -= v;
      else autresDettes -= v;
    });
    const tvaNette = S("445");
    if (tvaNette >= 0) autresCreances += tvaNette; else dettesFiscSoc -= tvaNette;
    const capNonAppele = S("109");
    const banque = S("512");
    const dispo = Math.max(0, banque), concours = Math.max(0, -banque);
    const capital = -S("101"), reserves = -S("106"), report = -S("11");
    const cp = capital + reserves + report + (-S("12")) + res;
    const provisions = -S("15");
    const emprunts = -S("16");
    const actif = [
      ["Capital souscrit non appelé", capNonAppele],
      ["Immobilisations (valeur nette)", immoBrut - amort],
      ["Stocks", stock], ["Créances clients", creancesClients], ["Autres créances", autresCreances], ["Disponibilités", dispo]
    ];
    const passif = [
      ["Capital", capital], ["Réserves et report à nouveau", reserves + report], ["Résultat de l’exercice", res + (-S("12"))],
      ["Provisions pour risques", provisions], ["Emprunts bancaires", emprunts], ["Concours bancaires (découvert)", concours],
      ["Dettes fournisseurs", dettesFourn], ["Dettes fiscales et sociales", dettesFiscSoc], ["Autres dettes (associés…)", autresDettes]
    ];
    const totalActif = actif.reduce((a, x) => a + x[1], 0), totalPassif = passif.reduce((a, x) => a + x[1], 0);
    const caf = res + dotations - reprises;
    const semaines = Math.max(1, st.semaine);
    const caAnnuel = ca * 52 / semaines;
    const actifCirculant = stock + creancesClients + autresCreances + dispo;
    const dettesCT = dettesFourn + dettesFiscSoc + autresDettes + concours;
    const pr = profil(st.entreprise);
    // Repères du secteur dans le jeu, à maturité et avec des choix standard
    const persRef = (sec.effRef - 1) * sec.salaireRef * 12 * 1.25 + 2000 * 12 * 1.42;
    const chargesRef = sec.loyerRef * 12 + Object.values(sec.charges).reduce((a, b) => a + b, 0) * 12 + 0.015 * sec.caRef + (sec.transport || 0) * sec.caRef;
    const ebeRef = (sec.caRef * (1 - sec.tauxAchat) - chargesRef - persRef) / sec.caRef;
    const ratios = [
      { id: "ebe", nom: "Taux d’EBE", formule: "EBE ÷ chiffre d’affaires", valeur: ca ? ebe / ca : null, format: "%", repere: `${Math.round(ebeRef * 100)} % pour une entreprise du secteur à maturité`, etat: ca ? (ebe / ca >= ebeRef * 0.7 ? "bon" : ebe / ca >= 0 ? "moyen" : "mauvais") : null },
      { id: "marge", nom: "Rentabilité commerciale", formule: "Résultat ÷ chiffre d’affaires", valeur: ca ? res / ca : null, format: "%", repere: "Positive ; 3 à 8 % dans la plupart des petites entreprises", etat: ca ? (res / ca >= 0.03 ? "bon" : res / ca >= 0 ? "moyen" : "mauvais") : null },
      { id: "personnel", nom: "Poids des charges de personnel", formule: "Charges de personnel ÷ valeur ajoutée", valeur: va > 0 ? personnel / va : null, format: "%", repere: "Moins de 80 % : au-delà, il reste peu pour investir et rembourser", etat: va > 0 ? (personnel / va <= 0.8 ? "bon" : personnel / va <= 0.95 ? "moyen" : "mauvais") : "mauvais" },
      { id: "autonomie", nom: "Autonomie financière", formule: "Capitaux propres ÷ total du passif", valeur: totalPassif ? cp / totalPassif : null, format: "%", repere: "Au moins 20 à 25 %", etat: totalPassif ? (cp / totalPassif >= 0.2 ? "bon" : cp / totalPassif >= 0.1 ? "moyen" : "mauvais") : null },
      { id: "endettement", nom: "Endettement", formule: "Dettes financières ÷ capitaux propres", valeur: cp > 0 ? (emprunts + concours) / cp : null, format: "x", repere: "Au plus 1 ; la banque prête rarement au-delà de 2,5", etat: cp > 0 ? ((emprunts + concours) / cp <= 1 ? "bon" : (emprunts + concours) / cp <= 2.5 ? "moyen" : "mauvais") : "mauvais" },
      { id: "liquidite", nom: "Liquidité générale", formule: "Actif circulant ÷ dettes à court terme", valeur: dettesCT ? actifCirculant / dettesCT : null, format: "x", repere: "Au moins 1", etat: dettesCT ? (actifCirculant / dettesCT >= 1.2 ? "bon" : actifCirculant / dettesCT >= 1 ? "moyen" : "mauvais") : "bon" },
      { id: "remboursement", nom: "Capacité de remboursement", formule: "Dettes financières ÷ CAF annualisée", valeur: caf > 0 ? (emprunts + concours) / (caf * 52 / semaines) : null, format: "ans", repere: "Moins de 3 à 4 ans", etat: caf > 0 ? ((emprunts + concours) / (caf * 52 / semaines) <= 3 ? "bon" : (emprunts + concours) / (caf * 52 / semaines) <= 5 ? "moyen" : "mauvais") : "mauvais" }
    ];
    if (sec.b2b) ratios.push({ id: "clients", nom: "Délai de paiement des clients", formule: "Créances clients ÷ CA TTC × 365", valeur: caAnnuel ? creancesClients / (caAnnuel * (1 + sec.tva)) * 365 : null, format: "j", repere: "60 jours au maximum selon la loi, sauf exceptions", etat: caAnnuel ? (creancesClients / (caAnnuel * (1 + sec.tva)) * 365 <= 45 ? "bon" : creancesClients / (caAnnuel * (1 + sec.tva)) * 365 <= 60 ? "moyen" : "mauvais") : null });
    if (sec.stockable) ratios.push({ id: "stock", nom: "Durée de stockage", formule: "Stock ÷ achats consommés × 365", valeur: achats + variation > 0 ? stock / ((achats + variation) * 52 / semaines) * 365 : null, format: "j", repere: `Environ ${sec.stockCibleDefaut * 7} jours dans ce secteur`, etat: achats + variation > 0 ? (stock / ((achats + variation) * 52 / semaines) * 365 <= sec.stockCibleDefaut * 7 * 1.5 ? "bon" : "moyen") : null });
    // Seuil de rentabilité : charges fixes ÷ taux de marge sur coûts variables
    const variables = achats + variation + S("624");
    const fixes = servicesExt - S("624") + impots + personnel + autresCharges + dotations + S("66");
    const tmcv = ca ? (ca - variables) / ca : 0;
    const seuil = tmcv > 0 ? fixes / tmcv : null;
    return {
      provisoire: !st.fin || st.fin.type === "liquidation",
      sig: { ca, achats: achats + variation, va, ebe, rex, financier, exceptionnel, is, resultat: res, caf, personnel, servicesExt, impots, subv, dotations, autresProduits, autresCharges, reprises },
      bilan: { actif, passif, totalActif, totalPassif, cp },
      ratios, seuil: seuil === null ? null : seuil * 52 / semaines, caAnnuel, tresorerie: tresorerie(st), pr
    };
  }

  window.JeuMoteur = {
    creer, valeursAuto, valider, besoins, avancer, recruter, rompre, investir, investissementsPossibles, emprunter, capaciteEmprunt, apporter,
    affecter, etats, profil, estTNS, libelleSemaine, moisDe, hasard, actifs, present, ancienneteMois, tresorerie, fmt, resultat, capitauxPropres, solde
  };
})();
