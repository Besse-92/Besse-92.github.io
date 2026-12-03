/* ==========================================================================
   Code couleur du site : une couleur par nature de compte.
     actif     bleu            immobilisations, stocks, créances, trésorerie
     amort     bleu atténué    amortissements et dépréciations (diminuent l'actif)
     cp        lavande clair   capitaux propres
     dettes    lavande         provisions et dettes
     charge    orange          classe 6
     rcharge   orange atténué  réductions de charges (609, 619, 629, 649)
     produit   vert            classe 7
     rproduit  vert atténué    réductions de produits (709)
   Les comptes de tiers à double sens (actif ou passif selon le solde), les
   comptes de liaison et la classe 8 restent en blanc.
   Les couleurs sont définies dans css/style.css (variables --c-*), et les
   classes CSS correspondantes sont c-actif, c-amort, etc.
   ========================================================================== */
(function () {
  "use strict";

  // Type de fonctionnement d'un compte, par préfixe le plus long
  const TYPES = {
    "1": "CP", "109": "A", "119": "CPD", "129": "CPD", "1209": "CPD", "139": "CPD", "15": "P", "16": "P", "169": "A", "17": "P", "18": "LIA",
    "2": "A", "28": "AMO", "29": "AMO", "269": "P", "279": "P",
    "3": "A", "39": "AMO",
    "40": "P", "409": "A", "41": "A", "419": "P", "42": "P", "425": "A", "4287": "A", "43": "P", "4387": "A",
    "44": "T", "441": "A", "442": "P", "4452": "P", "4455": "P", "4456": "A", "4457": "P", "44586": "A", "44587": "P", "446": "P", "447": "P", "4486": "P", "4487": "A",
    "45": "T", "455": "P", "456": "A", "457": "P", "46": "T", "462": "A", "464": "P", "465": "A", "4686": "P", "4687": "A",
    "47": "T", "48": "T", "486": "A", "487": "P", "49": "AMO",
    "5": "A", "519": "P", "58": "VI", "59": "AMO",
    "6": "C", "603": "VARC", "609": "RC", "619": "RC", "629": "RC", "649": "RC",
    "7": "PR", "709": "RP", "713": "VARP",
    "8": "SPE"
  };
  const NATURE_DU_TYPE = {
    A: "actif", VI: "actif", AMO: "amort", CP: "cp", CPD: "cp", P: "dettes",
    C: "charge", VARC: "charge", RC: "rcharge", PR: "produit", VARP: "produit", RP: "rproduit"
  };

  function type(numero) {
    const n = String(numero || "").match(/^\d+/);
    if (!n) return null;
    for (let k = n[0].length; k >= 1; k--) { const t = TYPES[n[0].slice(0, k)]; if (t) return t; }
    return null;
  }
  const nature = (numero) => NATURE_DU_TYPE[type(numero)] || null;
  const classe = (numero) => { const x = nature(numero); return x ? "c-" + x : ""; };

  // Couleur des titres de colonnes et de sections dans les documents
  const TITRES = {
    "Actif": "actif", "Actif immobilisé (net)": "actif", "Actif circulant": "actif",
    "Passif": "cp", "Capitaux propres": "cp", "Provisions": "dettes", "Dettes": "dettes",
    "Produits d’exploitation": "produit", "Charges d’exploitation": "charge",
    "Emplois": "actif", "Emplois stables": "actif", "Ressources": "cp", "Ressources stables": "cp", "Passif circulant": "dettes",
    "Valeurs brutes": "actif", "Amortissements et dépréciations": "amort"
  };
  function titre(t, natureParent) {
    if (TITRES[t]) return TITRES[t];
    if (t === "Trésorerie" && natureParent) return natureParent === "actif" ? "actif" : "dettes";
    return null;
  }

  const LEGENDE = [
    ["actif", "actif"], ["amort", "amortissements et dépréciations"], ["cp", "capitaux propres"], ["dettes", "provisions et dettes"],
    ["charge", "charges"], ["rcharge", "réductions de charges"], ["produit", "produits"], ["rproduit", "réductions de produits"]
  ];
  function legende(court) {
    const mots = LEGENDE.filter(([k]) => !court || !/^r/.test(k)).map(([k, l]) => `<span class="c-${k}">${l}</span>`);
    return `<p class="legende">Code couleur : ${mots.join(", ")}${court ? "" : " ; en blanc, les comptes de tiers à double sens, débiteurs ou créditeurs selon le solde"}.</p>`;
  }

  window.Couleurs = { type, nature, classe, titre, legende };
})();
