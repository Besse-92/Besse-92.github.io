/* ==========================================================================
   Documents financiers
   Tous les documents décrivent la MÊME entreprise fictive : les montants sont
   cohérents d'un document à l'autre (le résultat net du compte de résultat est
   celui du bilan, la CAF du tableau de financement est celle calculée, etc.).

   Structure d'une ligne : { p: id du poste, v: valeur, t: type, label?, f? }
     t : undefined (ligne courante) | "st" (sous-total) | "total" | "dont"
     f : format, "pct" (%), "j" (jours), "x" (coefficient), "ans" (années)
   ========================================================================== */

window.ENTREPRISE = {
  nom: "Société Exemple SA",
  exercice: "Exercice N",
  unite: "k€"
};

window.DOCUMENTS = [
  /* ---------------------------------------------------------------------- */
  {
    id: "bilan",
    tag: "BL",
    groupe: "États financiers de synthèse",
    titre: "Bilan comptable",
    sousTitre: "La photographie du patrimoine à un instant t",
    description: "Le bilan recense ce que l’entreprise possède ou contrôle (l’actif) et la manière dont ces emplois sont financés (le passif). C’est une photographie du patrimoine à un instant t : il peut être établi à n’importe quelle date, mais il l’est obligatoirement à la clôture de chaque exercice pour les comptes annuels. Par construction, total actif = total passif.",
    colonnes: [
      {
        titre: "Actif",
        sections: [
          { titre: "Actif immobilisé (net)", lignes: [
            { p: "immo_incorp", v: 300 },
            { p: "immo_corp", v: 3200 },
            { p: "immo_fin", v: 200 },
            { p: "total_actif_immo", v: 3700, t: "st" }
          ]},
          { titre: "Actif circulant", lignes: [
            { p: "stocks", v: 900 },
            { p: "creances_clients", v: 1600 },
            { p: "autres_creances", v: 200 },
            { p: "vmp", v: 100 },
            { p: "disponibilites", v: 300 },
            { p: "cca", v: 50 },
            { p: "total_actif_circ", v: 3150, t: "st" }
          ]},
          { lignes: [ { p: "total_actif", v: 6850, t: "total" } ] }
        ]
      },
      {
        titre: "Passif",
        sections: [
          { titre: "Capitaux propres", lignes: [
            { p: "capital", v: 1500 },
            { p: "reserves", v: 1200 },
            { p: "resultat_net", v: 585, label: "Résultat de l’exercice" },
            { p: "capitaux_propres", v: 3285, t: "st" }
          ]},
          { titre: "Provisions", lignes: [
            { p: "provisions_rc", v: 165 }
          ]},
          { titre: "Dettes", lignes: [
            { p: "dettes_financieres", v: 1800 },
            { p: "cbc", v: 200, t: "dont" },
            { p: "dettes_fournisseurs", v: 1100 },
            { p: "dettes_fiscales_sociales", v: 450 },
            { p: "autres_dettes", v: 30 },
            { p: "pca", v: 20 }
          ]},
          { lignes: [ { p: "total_passif", v: 6850, t: "total" } ] }
        ]
      }
    ]
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "compte-resultat",
    tag: "CR",
    groupe: "États financiers de synthèse",
    titre: "Compte de résultat",
    sousTitre: "Le film de l’activité sur l’exercice",
    description: "Le compte de résultat récapitule les produits (enrichissements) et les charges (appauvrissements) de l’exercice. Leur différence donne le résultat net : bénéfice ou perte. Il est présenté ici en liste, par niveau : exploitation, financier, exceptionnel.",
    colonnes: [
      {
        sections: [
          { titre: "Produits d’exploitation", lignes: [
            { p: "ventes_marchandises", v: 2000 },
            { p: "production_vendue", v: 6000 },
            { p: "chiffre_affaires", v: 8000, t: "st" },
            { p: "production_stockee", v: 100 },
            { p: "production_immobilisee", v: 50 },
            { p: "subventions_exploitation", v: 30 },
            { p: "reprises_provisions", v: 20 },
            { p: "produits_exploitation", v: 8200, t: "st" }
          ]},
          { titre: "Charges d’exploitation", lignes: [
            { p: "achats_marchandises", v: 1200 },
            { p: "variation_stock_marchandises", v: 50 },
            { p: "achats_mp", v: 2000 },
            { p: "variation_stock_mp", v: 30 },
            { p: "autres_achats_charges_externes", v: 1500 },
            { p: "impots_taxes", v: 120 },
            { p: "salaires", v: 1400 },
            { p: "charges_sociales", v: 600 },
            { p: "dotations", v: 400 },
            { p: "autres_charges", v: 20 },
            { p: "charges_exploitation", v: 7320, t: "st" }
          ]},
          { lignes: [ { p: "resultat_exploitation", v: 880, t: "total" } ] },
          { titre: "Opérations financières", lignes: [
            { p: "produits_financiers", v: 40 },
            { p: "charges_financieres", v: 120 },
            { p: "resultat_financier", v: -80, t: "st" }
          ]},
          { lignes: [ { p: "rcai", v: 800, t: "total" } ] },
          { titre: "Opérations exceptionnelles", lignes: [
            { p: "produits_exceptionnels", v: 60 },
            { p: "produits_cession", v: 60, t: "dont" },
            { p: "charges_exceptionnelles", v: 50 },
            { p: "vnc_cedes", v: 40, t: "dont" },
            { p: "resultat_exceptionnel", v: 10, t: "st" }
          ]},
          { titre: "Résultat de l’exercice", lignes: [
            { p: "participation", v: 30 },
            { p: "impot_benefices", v: 195 },
            { p: "resultat_net", v: 585, t: "total" }
          ]}
        ]
      }
    ]
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "sig",
    tag: "SIG",
    groupe: "Analyse de l’activité et de la rentabilité",
    titre: "Soldes intermédiaires de gestion",
    sousTitre: "Décomposer le résultat en cascade",
    description: "Les SIG découpent le compte de résultat en marges successives, du chiffre d’affaires jusqu’au résultat net. Chaque solde isole une étape de la formation du résultat et permet de localiser où l’entreprise crée (ou perd) de la valeur.",
    colonnes: [
      {
        sections: [
          { titre: "Activité commerciale", lignes: [
            { p: "ventes_marchandises", v: 2000 },
            { p: "cout_achat_mv", v: -1250, label: "− Coût d’achat des marchandises vendues" },
            { p: "marge_commerciale", v: 750, t: "st" }
          ]},
          { titre: "Activité de production", lignes: [
            { p: "production_vendue", v: 6000 },
            { p: "production_stockee", v: 100 },
            { p: "production_immobilisee", v: 50 },
            { p: "production_exercice", v: 6150, t: "st" }
          ]},
          { titre: "Valeur ajoutée", lignes: [
            { p: "marge_commerciale", v: 750 },
            { p: "production_exercice", v: 6150 },
            { p: "consommations_tiers", v: -3530, label: "− Consommations en provenance des tiers" },
            { p: "valeur_ajoutee", v: 3370, t: "st" }
          ]},
          { titre: "Excédent brut d’exploitation", lignes: [
            { p: "valeur_ajoutee", v: 3370 },
            { p: "subventions_exploitation", v: 30, label: "+ Subventions d’exploitation" },
            { p: "impots_taxes", v: -120, label: "− Impôts, taxes et versements assimilés" },
            { p: "charges_personnel", v: -2000, label: "− Charges de personnel" },
            { p: "ebe", v: 1280, t: "st" }
          ]},
          { titre: "Résultat d’exploitation", lignes: [
            { p: "ebe", v: 1280 },
            { p: "reprises_provisions", v: 20, label: "+ Reprises et transferts de charges" },
            { p: "dotations", v: -400, label: "− Dotations aux amortissements et provisions" },
            { p: "autres_charges", v: -20, label: "− Autres charges" },
            { p: "resultat_exploitation", v: 880, t: "st" }
          ]},
          { titre: "Résultat courant avant impôts", lignes: [
            { p: "resultat_exploitation", v: 880 },
            { p: "produits_financiers", v: 40, label: "+ Produits financiers" },
            { p: "charges_financieres", v: -120, label: "− Charges financières" },
            { p: "rcai", v: 800, t: "st" }
          ]},
          { titre: "Résultat exceptionnel", lignes: [
            { p: "produits_exceptionnels", v: 60 },
            { p: "charges_exceptionnelles", v: -50, label: "− Charges exceptionnelles" },
            { p: "resultat_exceptionnel", v: 10, t: "st" }
          ]},
          { titre: "Résultat de l’exercice", lignes: [
            { p: "rcai", v: 800 },
            { p: "resultat_exceptionnel", v: 10 },
            { p: "participation", v: -30, label: "− Participation des salariés" },
            { p: "impot_benefices", v: -195, label: "− Impôt sur les bénéfices" },
            { p: "resultat_net", v: 585, t: "total" }
          ]},
          { titre: "Plus ou moins-values de cession", lignes: [
            { p: "produits_cession", v: 60 },
            { p: "vnc_cedes", v: -40, label: "− Valeur comptable des éléments cédés" },
            { p: "plus_moins_values", v: 20, t: "st" }
          ]}
        ]
      }
    ]
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "caf",
    tag: "CAF",
    groupe: "Analyse de l’activité et de la rentabilité",
    titre: "Capacité d’autofinancement",
    sousTitre: "La ressource interne dégagée par l’activité",
    description: "La CAF mesure le surplus monétaire potentiel dégagé par l’activité de l’exercice. On la calcule de deux façons, qui aboutissent au même montant : à partir du résultat net (méthode additive) ou à partir de l’EBE (méthode soustractive).",
    colonnes: [
      {
        sections: [
          { titre: "Méthode additive — à partir du résultat net", lignes: [
            { p: "resultat_net", v: 585 },
            { p: "dotations", v: 400, label: "+ Dotations aux amortissements et provisions" },
            { p: "reprises_provisions", v: -20, label: "− Reprises sur amortissements et provisions" },
            { p: "produits_cession", v: -60, label: "− Produits de cession d’immobilisations" },
            { p: "vnc_cedes", v: 40, label: "+ Valeur comptable des éléments cédés" },
            { p: "caf", v: 945, t: "total" }
          ]},
          { titre: "Méthode soustractive — à partir de l’EBE", lignes: [
            { p: "ebe", v: 1280 },
            { p: "autres_charges", v: -20, label: "− Autres charges d’exploitation" },
            { p: "produits_financiers", v: 40, label: "+ Produits financiers encaissables" },
            { p: "charges_financieres", v: -120, label: "− Charges financières décaissables" },
            { p: "charges_exceptionnelles", v: -10, label: "− Charges exceptionnelles décaissables (hors VNC)" },
            { p: "participation", v: -30, label: "− Participation des salariés" },
            { p: "impot_benefices", v: -195, label: "− Impôt sur les bénéfices" },
            { p: "caf", v: 945, t: "total" }
          ]},
          { titre: "De la CAF à l’autofinancement", lignes: [
            { p: "caf", v: 945 },
            { p: "dividendes", v: -200, label: "− Dividendes versés" },
            { p: "autofinancement", v: 745, t: "total" }
          ]}
        ]
      }
    ]
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "bilan-fonctionnel",
    tag: "BF",
    groupe: "Équilibre financier et trésorerie",
    titre: "Bilan fonctionnel",
    sousTitre: "Le bilan relu par cycles : investissement, financement, exploitation",
    description: "Le bilan fonctionnel reclasse les postes du bilan comptable selon leur fonction : emplois et ressources stables (cycle long), éléments d’exploitation et hors exploitation (cycle court), trésorerie. Les valeurs sont brutes : amortissements et provisions rejoignent les ressources propres. Il permet de calculer FRNG, BFR et trésorerie nette.",
    colonnes: [
      {
        titre: "Emplois",
        sections: [
          { titre: "Emplois stables", lignes: [
            { p: "emplois_stables", v: 5200 }
          ]},
          { titre: "Actif circulant", lignes: [
            { p: "actif_circ_exploitation", v: 2550 },
            { p: "actif_circ_hors_exploitation", v: 200 }
          ]},
          { titre: "Trésorerie", lignes: [
            { p: "tresorerie_active", v: 400 }
          ]},
          { lignes: [ { p: "total_bilan_fonctionnel", v: 8350, t: "total", label: "Total des emplois" } ] }
        ]
      },
      {
        titre: "Ressources",
        sections: [
          { titre: "Ressources stables", lignes: [
            { p: "ressources_propres", v: 4950 },
            { p: "dettes_financieres_stables", v: 1600 },
            { p: "ressources_stables", v: 6550, t: "st" }
          ]},
          { titre: "Passif circulant", lignes: [
            { p: "passif_circ_exploitation", v: 1570 },
            { p: "passif_circ_hors_exploitation", v: 30 }
          ]},
          { titre: "Trésorerie", lignes: [
            { p: "tresorerie_passive", v: 200 }
          ]},
          { lignes: [ { p: "total_bilan_fonctionnel", v: 8350, t: "total", label: "Total des ressources" } ] }
        ]
      }
    ],
    synthese: [
      { titre: "Équilibre financier — FRNG − BFR = Trésorerie nette", lignes: [
        { p: "frng", v: 1350 },
        { p: "bfre", v: 980 },
        { p: "bfrhe", v: 170 },
        { p: "bfr", v: 1150, t: "st" },
        { p: "tresorerie_nette", v: 200, t: "total" }
      ]}
    ]
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "flux-tresorerie",
    tag: "TFT",
    groupe: "Équilibre financier et trésorerie",
    titre: "Tableau des flux de trésorerie",
    sousTitre: "D’où vient la trésorerie, où est-elle allée ?",
    description: "Le tableau des flux de trésorerie explique la variation de la trésorerie entre l’ouverture et la clôture en distinguant trois sources : l’activité, l’investissement et le financement. Il est présenté ici selon la méthode indirecte, à partir du résultat net.",
    colonnes: [
      {
        sections: [
          { titre: "Flux liés à l’activité", lignes: [
            { p: "resultat_net", v: 585 },
            { p: "dotations_nettes", v: 380 },
            { p: "plus_moins_values", v: -20, label: "− Plus-values de cession" },
            { p: "mba", v: 945, t: "st" },
            { p: "variation_bfr", v: -145 },
            { p: "flux_activite", v: 800, t: "total" }
          ]},
          { titre: "Flux liés à l’investissement", lignes: [
            { p: "acquisitions_immo", v: -900 },
            { p: "produits_cession", v: 60, label: "Cessions d’immobilisations" },
            { p: "flux_investissement", v: -840, t: "total" }
          ]},
          { titre: "Flux liés au financement", lignes: [
            { p: "dividendes", v: -200 },
            { p: "augmentation_capital", v: 100 },
            { p: "emissions_emprunts", v: 500 },
            { p: "remboursements_emprunts", v: -310 },
            { p: "flux_financement", v: 90, t: "total" }
          ]},
          { titre: "Variation de trésorerie", lignes: [
            { p: "variation_tresorerie", v: 50, t: "st" },
            { p: "tresorerie_ouverture", v: 150 },
            { p: "tresorerie_cloture", v: 200, t: "total" }
          ]}
        ]
      }
    ]
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "tableau-financement",
    tag: "TF",
    groupe: "Équilibre financier et trésorerie",
    titre: "Tableau de financement",
    sousTitre: "Emplois et ressources de l’exercice",
    description: "Le tableau de financement (modèle du Plan comptable général) explique la variation du FRNG. La partie I compare les ressources durables nouvelles aux emplois durables de l’exercice ; la partie II montre comment cette variation du FRNG a été absorbée par le BFR et la trésorerie.",
    colonnes: [
      {
        titre: "Partie I — Emplois",
        sections: [
          { lignes: [
            { p: "dividendes", v: 200, label: "Distributions mises en paiement" },
            { p: "acquisitions_immo", v: 900 },
            { p: "remboursements_emprunts", v: 310 },
            { p: "total_emplois", v: 1410, t: "total" }
          ]}
        ]
      },
      {
        titre: "Partie I — Ressources",
        sections: [
          { lignes: [
            { p: "caf", v: 945 },
            { p: "produits_cession", v: 60, label: "Cessions d’immobilisations" },
            { p: "augmentation_capital", v: 100 },
            { p: "emissions_emprunts", v: 500 },
            { p: "total_ressources", v: 1605, t: "total" }
          ]}
        ]
      }
    ],
    synthese: [
      { titre: "Partie I — Résultat", lignes: [
        { p: "variation_frng", v: 195, t: "total", label: "Variation du FRNG (ressources − emplois)" }
      ]},
      { titre: "Partie II — Utilisation de la variation du FRNG", lignes: [
        { p: "variation_bfre", v: 120 },
        { p: "variation_bfrhe", v: 25 },
        { p: "variation_tresorerie", v: 50 },
        { p: "variation_frng", v: 195, t: "total", label: "Total = variation du FRNG" }
      ]}
    ]
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "immobilisations",
    tag: "IMM",
    groupe: "Investissement et financement",
    titre: "Tableau des immobilisations et des amortissements",
    sousTitre: "Le suivi des investissements de l’exercice",
    description: "Ce tableau (annexe des comptes annuels) retrace les mouvements de l’actif immobilisé : valeurs brutes à l’ouverture, acquisitions, cessions, puis amortissements cumulés. Il fait le lien entre l’investissement, la dotation du compte de résultat et la valeur nette du bilan.",
    colonnes: [
      {
        sections: [
          { titre: "Valeurs brutes", lignes: [
            { p: "immo_brutes_debut", v: 4380 },
            { p: "acquisitions_immo", v: 900, label: "+ Acquisitions de l’exercice" },
            { p: "cessions_valeur_brute", v: -80 },
            { p: "emplois_stables", v: 5200, t: "st", label: "Valeur brute à la clôture" }
          ]},
          { titre: "Amortissements et dépréciations", lignes: [
            { p: "amort_debut", v: 1180 },
            { p: "dotations_amortissements", v: 360 },
            { p: "amort_cessions", v: -40 },
            { p: "amortissements_cumules", v: 1500, t: "st" }
          ]},
          { titre: "Valeur nette", lignes: [
            { p: "valeur_nette_comptable", v: 3700, t: "total" }
          ]}
        ]
      }
    ]
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "projet-investissement",
    tag: "INV",
    groupe: "Investissement et financement",
    titre: "Tableau d’un projet d’investissement",
    sousTitre: "Flux prévisionnels, VAN, TRI et délai de récupération",
    description: "Pour décider d’investir, on construit un tableau des flux de trésorerie prévisionnels du projet sur sa durée de vie, puis on les actualise au coût du capital pour calculer la VAN, le TRI et le délai de récupération.",
    exempleNote: "Exemple étudié : une machine de 1 000 k€ amortie en 5 ans, actualisée à 10 %, avec un impôt sur les sociétés à 25 %.",
    tableau: {
      entetes: ["Année 0", "Année 1", "Année 2", "Année 3", "Année 4", "Année 5"],
      lignes: [
        { p: "investissement_initial", v: [-1000, null, null, null, null, null] },
        { p: "ca_projet", v: [null, 900, 900, 900, 900, 900] },
        { p: "charges_decaissables_projet", v: [null, -500, -500, -500, -500, -500] },
        { p: "ebe", v: [null, 400, 400, 400, 400, 400], t: "st", label: "EBE du projet" },
        { p: "dotations_projet", v: [null, -200, -200, -200, -200, -200] },
        { p: "resultat_avant_is_projet", v: [null, 200, 200, 200, 200, 200] },
        { p: "is_projet", v: [null, -50, -50, -50, -50, -50] },
        { p: "resultat_net_projet", v: [null, 150, 150, 150, 150, 150], t: "st" },
        { p: "caf", v: [null, 350, 350, 350, 350, 350], t: "st", label: "CAF d’exploitation (RN + dotations)" },
        { p: "variation_bfr_projet", v: [-90, null, null, null, null, 90] },
        { p: "valeur_residuelle", v: [null, null, null, null, null, 80] },
        { p: "flux_net_projet", v: [-1090, 350, 350, 350, 350, 520], t: "total" },
        { p: "coef_actualisation", v: [1, 0.9091, 0.8264, 0.7513, 0.6830, 0.6209], f: "x4" },
        { p: "flux_actualises", v: [-1090, 318.2, 289.3, 263.0, 239.1, 322.9] },
        { p: "cumul_flux_actualises", v: [-1090, -771.8, -482.6, -219.6, 19.5, 342.3], t: "st" }
      ]
    },
    synthese: [
      { titre: "Critères de décision", lignes: [
        { p: "van", v: 342.3 },
        { p: "tri", v: 21.0, f: "pct" },
        { p: "indice_profitabilite", v: 1.31, f: "x" },
        { p: "drci", v: 3.92, f: "ans" }
      ]}
    ]
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "tableau-emprunt",
    tag: "EMP",
    groupe: "Investissement et financement",
    titre: "Tableau d’emprunt",
    sousTitre: "Intérêts, remboursements et capital restant dû, échéance par échéance",
    description: "Le tableau d’emprunt, ou tableau d’amortissement, détaille pour chaque échéance la part d’intérêts, la part de capital remboursé et le capital qui reste dû. Il dépend de quatre éléments : le montant emprunté, le taux d’intérêt, la durée et la modalité de remboursement.",
    simulateur: "emprunt",
    explications: [
      ["emprunt_annuites_constantes", "L’entreprise paie la même somme à chaque échéance. La part d’intérêts diminue et la part de capital remboursé augmente au fil du temps. C’est la formule la plus répandue, car elle facilite la gestion de la trésorerie."],
      ["emprunt_amortissement_constant", "L’entreprise rembourse la même part de capital à chaque échéance. Les intérêts baissent avec le capital restant dû, donc les échéances diminuent. Les premières échéances sont lourdes, mais le coût total est le plus faible."],
      ["emprunt_in_fine", "L’entreprise ne paie que les intérêts pendant toute la durée du prêt et rembourse tout le capital à la dernière échéance. La trésorerie est préservée pendant le prêt, mais le coût total est le plus élevé et la dernière échéance est très importante."]
    ],
    colonnes: [
      {
        sections: [
          { titre: "Paramètres de l’emprunt", lignes: [
            { p: "montant_emprunte", v: null },
            { p: "taux_interet", v: null },
            { p: "duree_emprunt", v: null }
          ]},
          { titre: "Modalités de remboursement", lignes: [
            { p: "emprunt_annuites_constantes", v: null },
            { p: "emprunt_amortissement_constant", v: null },
            { p: "emprunt_in_fine", v: null }
          ]},
          { titre: "Colonnes du tableau d’emprunt", lignes: [
            { p: "crd_debut", v: null },
            { p: "interets_emprunt", v: null },
            { p: "amortissement_emprunt", v: null },
            { p: "annuite_emprunt", v: null },
            { p: "crd_fin", v: null }
          ]},
          { titre: "Synthèse", lignes: [
            { p: "cout_total_credit", v: null, t: "st" },
            { p: "total_annuites", v: null, t: "total" }
          ]}
        ]
      }
    ]
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "ratios",
    tag: "R",
    groupe: "Diagnostic",
    titre: "Tableau de bord des ratios",
    sousTitre: "Rentabilité, rotation, structure et solvabilité",
    description: "Les ratios rapportent deux grandeurs des documents précédents pour les rendre comparables dans le temps et entre entreprises. Ils servent de base au diagnostic financier.",
    colonnes: [
      {
        titre: "Rentabilité et activité",
        sections: [
          { titre: "Rentabilité", lignes: [
            { p: "rentabilite_financiere", v: 17.8, f: "pct" },
            { p: "rentabilite_economique", v: 18.8, f: "pct" },
            { p: "taux_marge_ebe", v: 16.0, f: "pct" },
            { p: "taux_va", v: 42.1, f: "pct" }
          ]},
          { titre: "Rotation (cycle d’exploitation)", lignes: [
            { p: "delai_clients", v: 60, f: "j" },
            { p: "delai_fournisseurs", v: 70.2, f: "j" },
            { p: "rotation_stocks", v: 98.8, f: "j" }
          ]}
        ]
      },
      {
        titre: "Structure et solvabilité",
        sections: [
          { titre: "Structure financière", lignes: [
            { p: "autonomie_financiere", v: 48.0, f: "pct" },
            { p: "gearing", v: 42.6, f: "pct" },
            { p: "couverture_emplois_stables", v: 1.26, f: "x" }
          ]},
          { titre: "Solvabilité et liquidité", lignes: [
            { p: "capacite_remboursement", v: 1.9, f: "ans" },
            { p: "liquidite_generale", v: 1.75, f: "x" }
          ]}
        ]
      }
    ]
  }
];
