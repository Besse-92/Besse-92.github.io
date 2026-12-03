/* ==========================================================================
   Fiches des postes
   Chaque poste : nom, comptes (PCG), definition, formule, exemple, objectif,
   relations : [ [id d'un autre poste, explication du lien], ... ]
   Les exemples chiffrés reprennent les comptes de la Société Exemple SA (k€).
   ========================================================================== */

window.POSTES = {

  /* ======================= BILAN — ACTIF ======================= */

  immo_incorp: {
    nom: "Immobilisations incorporelles",
    comptes: "Comptes 20 (nets des comptes 280 et 290)",
    definition: "Actifs non physiques destinés à rester durablement dans l’entreprise : fonds commercial, brevets, marques, licences, logiciels, frais de développement immobilisés.",
    formule: "Valeur brute − Amortissements − Dépréciations",
    exemple: "Valeur nette inscrite au bilan : 300 k€.",
    objectif: "Mesurer l’investissement immatériel (savoir-faire, propriété intellectuelle, clientèle) qui soutient l’activité future. Souvent sous-évalué car beaucoup d’actifs immatériels créés en interne ne sont pas inscrits au bilan.",
    relations: [
      ["total_actif_immo", "Composante de l’actif immobilisé."],
      ["dotations", "Les amortissements de l’exercice passent en charge au compte de résultat."],
      ["emplois_stables", "Repris en valeur brute dans le bilan fonctionnel."]
    ]
  },

  immo_corp: {
    nom: "Immobilisations corporelles",
    comptes: "Comptes 21 et 23 (nets des comptes 281, 291, 293)",
    definition: "Biens physiques utilisés durablement pour produire ou vendre : terrains, constructions, installations techniques, matériel et outillage, matériel de transport, mobilier, immobilisations en cours.",
    formule: "Valeur brute − Amortissements cumulés − Dépréciations",
    exemple: "Valeur nette : 3 200 k€.",
    objectif: "Représenter l’outil de production. Le rapport valeur nette / valeur brute renseigne sur l’âge (et donc le besoin de renouvellement) des équipements.",
    relations: [
      ["acquisitions_immo", "Les achats de l’exercice augmentent la valeur brute."],
      ["dotations_amortissements", "L’usure est constatée par l’amortissement annuel."],
      ["valeur_nette_comptable", "Le tableau des immobilisations détaille le passage du brut au net."],
      ["total_actif_immo", "Composante de l’actif immobilisé."]
    ]
  },

  immo_fin: {
    nom: "Immobilisations financières",
    comptes: "Comptes 26 et 27 (nets des comptes 296, 297)",
    definition: "Placements et créances à long terme : titres de participation dans des filiales, autres titres immobilisés, prêts accordés, dépôts et cautionnements versés. Elles ne s’amortissent pas mais peuvent être dépréciées.",
    exemple: "Valeur nette : 200 k€.",
    objectif: "Traduire la stratégie de croissance externe et les liens avec d’autres sociétés (groupe, partenaires).",
    relations: [
      ["produits_financiers", "Génèrent des dividendes et intérêts reçus."],
      ["total_actif_immo", "Composante de l’actif immobilisé."]
    ]
  },

  total_actif_immo: {
    nom: "Total de l’actif immobilisé",
    definition: "Ensemble des biens et créances destinés à rester durablement (plus d’un an) dans l’entreprise.",
    formule: "Immobilisations incorporelles + corporelles + financières",
    exemple: "300 + 3 200 + 200 = 3 700 k€.",
    objectif: "Mesurer le capital investi à long terme, qui doit en principe être financé par des ressources elles-mêmes stables (règle de l’équilibre financier minimum).",
    relations: [
      ["emplois_stables", "Pris en valeur brute (5 200 k€) dans le bilan fonctionnel."],
      ["valeur_nette_comptable", "Égal à la valeur nette du tableau des immobilisations."],
      ["rentabilite_economique", "Entre dans l’actif économique avec le BFRE."],
      ["total_actif", "Première masse de l’actif."]
    ]
  },

  stocks: {
    nom: "Stocks et en-cours",
    comptes: "Comptes 31 à 37 (nets des comptes 39)",
    definition: "Biens détenus pour être vendus ou consommés : marchandises, matières premières, en-cours de production, produits finis. Évalués au coût d’acquisition ou de production, dépréciés si leur valeur actuelle est inférieure.",
    exemple: "900 k€ à la clôture.",
    objectif: "Assurer la continuité de la production et des ventes. Un stock trop important immobilise de la trésorerie, un stock trop faible risque la rupture.",
    relations: [
      ["variation_stock_marchandises", "La variation de stock corrige les achats au compte de résultat."],
      ["production_stockee", "La variation des stocks de produits fabriqués est un produit."],
      ["actif_circ_exploitation", "Classés en actif circulant d’exploitation."],
      ["rotation_stocks", "La durée de stockage se mesure en jours."]
    ]
  },

  creances_clients: {
    nom: "Créances clients et comptes rattachés",
    comptes: "Comptes 411, 413, 416, 418 (nets du compte 491)",
    definition: "Sommes dues par les clients au titre des ventes à crédit, toutes taxes comprises. Y figurent aussi les effets à recevoir et les factures à établir.",
    exemple: "1 600 k€, soit 60 jours de CA TTC.",
    objectif: "Le crédit client est un outil commercial, mais il pèse sur la trésorerie : chaque jour de délai supplémentaire est un besoin de financement.",
    relations: [
      ["chiffre_affaires", "Les ventes non encore encaissées alimentent ce poste."],
      ["delai_clients", "Rapportées au CA TTC, elles donnent le délai de paiement moyen."],
      ["actif_circ_exploitation", "Élément majeur du BFR d’exploitation."]
    ]
  },

  autres_creances: {
    nom: "Autres créances",
    comptes: "Comptes 409, 425, 44 débiteurs (TVA déductible, crédit d’IS), 45, 46",
    definition: "Créances qui ne proviennent pas directement des ventes : TVA déductible, crédits d’impôt, avances au personnel, créances sur cessions d’immobilisations, débiteurs divers.",
    exemple: "200 k€.",
    objectif: "Isoler les créances non commerciales, souvent classées hors exploitation dans l’analyse fonctionnelle.",
    relations: [
      ["actif_circ_hors_exploitation", "Classées en actif circulant hors exploitation (dans notre exemple)."]
    ]
  },

  vmp: {
    nom: "Valeurs mobilières de placement",
    comptes: "Compte 50 (net du compte 590)",
    definition: "Titres (actions, obligations, OPCVM) acquis pour réaliser un gain à brève échéance. Très liquides, ils sont assimilés à de la trésorerie dans l’analyse financière.",
    exemple: "100 k€.",
    objectif: "Placer temporairement les excédents de trésorerie.",
    relations: [
      ["tresorerie_active", "Font partie de la trésorerie active."],
      ["produits_financiers", "Génèrent des revenus et plus-values financières."],
      ["gearing", "Déduites des dettes pour calculer la dette nette."]
    ]
  },

  disponibilites: {
    nom: "Disponibilités",
    comptes: "Comptes 51 (soldes débiteurs) et 53",
    definition: "Soldes positifs des comptes bancaires et de la caisse à la date de clôture.",
    exemple: "300 k€.",
    objectif: "Constituer la liquidité immédiatement mobilisable pour faire face aux échéances.",
    relations: [
      ["tresorerie_active", "Composante principale de la trésorerie active."],
      ["tresorerie_cloture", "Se retrouve dans la trésorerie de clôture du tableau des flux."],
      ["tresorerie_nette", "Trésorerie nette = trésorerie active − trésorerie passive."]
    ]
  },

  cca: {
    nom: "Charges constatées d’avance",
    comptes: "Compte 486",
    definition: "Charges comptabilisées pendant l’exercice mais qui se rapportent à l’exercice suivant (ex. : loyer du premier trimestre N+1 payé en décembre N). Elles sont retirées du résultat de N et inscrites à l’actif.",
    exemple: "50 k€.",
    objectif: "Respecter le principe d’indépendance des exercices : chaque exercice ne supporte que ses propres charges.",
    relations: [
      ["autres_achats_charges_externes", "Régularisent principalement les charges externes."],
      ["actif_circ_exploitation", "Rattachées à l’exploitation dans le bilan fonctionnel."]
    ]
  },

  total_actif_circ: {
    nom: "Total de l’actif circulant",
    definition: "Ensemble des actifs liés au cycle d’exploitation ou destinés à être transformés en liquidités à court terme.",
    formule: "Stocks + Créances clients + Autres créances + VMP + Disponibilités + Charges constatées d’avance",
    exemple: "900 + 1 600 + 200 + 100 + 300 + 50 = 3 150 k€.",
    objectif: "Apprécier les actifs mobilisables à moins d’un an pour faire face aux dettes à court terme.",
    relations: [
      ["liquidite_generale", "Numérateur du ratio de liquidité générale."],
      ["total_actif", "Seconde masse de l’actif."]
    ]
  },

  total_actif: {
    nom: "Total de l’actif",
    definition: "Somme de tous les emplois de l’entreprise à la clôture.",
    formule: "Actif immobilisé + Actif circulant",
    exemple: "3 700 + 3 150 = 6 850 k€.",
    objectif: "Mesurer la taille du patrimoine. Il est toujours égal au total du passif (principe de la partie double).",
    relations: [
      ["total_passif", "Égalité fondamentale : Actif = Passif."],
      ["autonomie_financiere", "Dénominateur du ratio d’autonomie financière."]
    ]
  },

  /* ======================= BILAN — PASSIF ======================= */

  capital: {
    nom: "Capital social",
    comptes: "Compte 101",
    definition: "Valeur des apports (en numéraire ou en nature) consentis par les associés lors de la création ou des augmentations de capital. En contrepartie, ils reçoivent des titres (actions ou parts sociales).",
    exemple: "1 500 k€, dont 100 k€ apportés pendant l’exercice.",
    objectif: "Constituer le socle des fonds propres et le gage des créanciers.",
    relations: [
      ["augmentation_capital", "Les apports nouveaux augmentent le capital."],
      ["capitaux_propres", "Première composante des capitaux propres."]
    ]
  },

  reserves: {
    nom: "Réserves et report à nouveau",
    comptes: "Comptes 106 et 11",
    definition: "Bénéfices des exercices antérieurs conservés dans l’entreprise : réserve légale (obligatoire jusqu’à 10 % du capital), réserves statutaires, réserves facultatives, report à nouveau.",
    exemple: "1 200 k€.",
    objectif: "Traduire l’autofinancement accumulé : l’entreprise renforce ses fonds propres sans faire appel aux associés.",
    relations: [
      ["resultat_net", "Le résultat non distribué est affecté en réserves l’année suivante."],
      ["dividendes", "Ce qui est distribué ne va pas en réserves."],
      ["capitaux_propres", "Composante des capitaux propres."]
    ]
  },

  capitaux_propres: {
    nom: "Capitaux propres",
    comptes: "Comptes 10 à 14",
    definition: "Ressources appartenant aux associés : capital, primes, réserves, report à nouveau, résultat de l’exercice, subventions d’investissement et provisions réglementées.",
    formule: "Capital + Réserves + Résultat de l’exercice (+ Subventions d’investissement + Provisions réglementées)",
    exemple: "1 500 + 1 200 + 585 = 3 285 k€.",
    objectif: "Mesurer la richesse revenant aux actionnaires et leur engagement financier. Des capitaux propres solides rassurent les prêteurs.",
    relations: [
      ["autonomie_financiere", "Rapportés au total du passif."],
      ["gearing", "Dénominateur du taux d’endettement."],
      ["rentabilite_financiere", "Base de calcul de la rentabilité pour l’actionnaire."],
      ["ressources_propres", "Forment l’essentiel des ressources propres du bilan fonctionnel."]
    ]
  },

  provisions_rc: {
    nom: "Provisions pour risques et charges",
    comptes: "Compte 15",
    definition: "Passifs dont l’échéance ou le montant est incertain mais dont la sortie de ressources est probable : litiges, garanties données aux clients, restructurations, grosses réparations.",
    exemple: "165 k€.",
    objectif: "Appliquer le principe de prudence : anticiper une charge future probable dès qu’elle naît.",
    relations: [
      ["dotations", "Constituées par une dotation aux provisions."],
      ["reprises_provisions", "Reprises lorsque le risque disparaît ou se réalise."],
      ["ressources_propres", "Assimilées à des ressources propres dans le bilan fonctionnel."]
    ]
  },

  dettes_financieres: {
    nom: "Emprunts et dettes financières",
    comptes: "Comptes 16 et 519",
    definition: "Dettes contractées auprès des banques et prêteurs : emprunts à moyen et long terme et concours bancaires courants (découverts).",
    exemple: "1 800 k€, dont 200 k€ de concours bancaires courants.",
    objectif: "Financer l’investissement par l’effet de levier. La dette coûte des intérêts et doit être remboursée : son niveau doit rester compatible avec la CAF.",
    relations: [
      ["charges_financieres", "Génèrent des intérêts au compte de résultat."],
      ["emissions_emprunts", "Augmentent par les nouveaux emprunts."],
      ["remboursements_emprunts", "Diminuent par les remboursements."],
      ["dettes_financieres_stables", "Hors découverts, elles forment les dettes financières stables."],
      ["capacite_remboursement", "Rapportées à la CAF pour mesurer la solvabilité."]
    ]
  },

  cbc: {
    nom: "Concours bancaires courants",
    comptes: "Comptes 512 (soldes créditeurs) et 519",
    definition: "Financements bancaires à très court terme : découverts autorisés, facilités de caisse, escompte. Ils sont inclus dans les dettes financières du bilan comptable.",
    exemple: "200 k€.",
    objectif: "Couvrir les besoins ponctuels de trésorerie. Un recours permanent au découvert est un signal de fragilité.",
    relations: [
      ["tresorerie_passive", "Constituent la trésorerie passive du bilan fonctionnel."],
      ["dettes_financieres", "Inclus dans les dettes financières du bilan comptable."]
    ]
  },

  dettes_fournisseurs: {
    nom: "Dettes fournisseurs et comptes rattachés",
    comptes: "Comptes 401, 403, 408",
    definition: "Sommes dues aux fournisseurs pour les achats de biens et services d’exploitation, toutes taxes comprises.",
    exemple: "1 100 k€, soit environ 70 jours d’achats TTC.",
    objectif: "Le crédit fournisseur est une ressource de financement gratuite du cycle d’exploitation.",
    relations: [
      ["delai_fournisseurs", "Rapportées aux achats TTC, elles donnent le délai fournisseurs."],
      ["passif_circ_exploitation", "Principal élément du passif circulant d’exploitation."],
      ["achats_marchandises", "Naissent des achats à crédit."]
    ]
  },

  dettes_fiscales_sociales: {
    nom: "Dettes fiscales et sociales",
    comptes: "Comptes 42, 43, 44 créditeurs",
    definition: "Sommes dues à l’État et aux organismes sociaux : TVA collectée à reverser, impôt sur les sociétés restant dû, salaires et cotisations sociales à payer.",
    exemple: "450 k€.",
    objectif: "Identifier les dettes nées de l’exploitation envers l’État et le personnel, à régler à brève échéance.",
    relations: [
      ["passif_circ_exploitation", "Classées en passif circulant d’exploitation (hors IS en analyse fine)."],
      ["charges_personnel", "Les salaires et charges sociales non encore payés y figurent."],
      ["impot_benefices", "L’IS restant dû y figure."]
    ]
  },

  autres_dettes: {
    nom: "Autres dettes",
    comptes: "Comptes 404, 457, 467",
    definition: "Dettes non liées à l’exploitation courante : dettes envers les fournisseurs d’immobilisations, dividendes à payer, créditeurs divers.",
    exemple: "30 k€.",
    objectif: "Isoler les dettes hors exploitation.",
    relations: [
      ["passif_circ_hors_exploitation", "Classées en passif circulant hors exploitation."]
    ]
  },

  pca: {
    nom: "Produits constatés d’avance",
    comptes: "Compte 487",
    definition: "Produits facturés pendant l’exercice mais qui se rapportent à l’exercice suivant (ex. : abonnement annuel facturé d’avance).",
    exemple: "20 k€.",
    objectif: "Respecter l’indépendance des exercices côté produits.",
    relations: [
      ["chiffre_affaires", "Diminuent le chiffre d’affaires de l’exercice."],
      ["passif_circ_exploitation", "Rattachés à l’exploitation dans le bilan fonctionnel."]
    ]
  },

  total_passif: {
    nom: "Total du passif",
    definition: "Somme de toutes les ressources de l’entreprise : capitaux propres, provisions et dettes.",
    formule: "Capitaux propres + Provisions pour risques et charges + Dettes",
    exemple: "3 285 + 165 + 1 800 + 1 100 + 450 + 30 + 20 = 6 850 k€.",
    objectif: "Montrer l’origine des financements. Il est toujours égal au total de l’actif.",
    relations: [
      ["total_actif", "Égalité fondamentale : Actif = Passif."]
    ]
  },

  /* ======================= COMPTE DE RÉSULTAT ======================= */

  ventes_marchandises: {
    nom: "Ventes de marchandises",
    comptes: "Compte 707",
    definition: "Chiffre d’affaires hors taxes provenant de la revente en l’état de biens achetés (activité de négoce).",
    exemple: "2 000 k€.",
    objectif: "Mesurer l’activité commerciale de l’entreprise.",
    relations: [
      ["marge_commerciale", "Point de départ du calcul de la marge commerciale."],
      ["chiffre_affaires", "Composante du chiffre d’affaires."]
    ]
  },

  production_vendue: {
    nom: "Production vendue (biens et services)",
    comptes: "Comptes 701 à 706, 708",
    definition: "Ventes hors taxes des produits fabriqués par l’entreprise et des prestations de services réalisées.",
    exemple: "6 000 k€.",
    objectif: "Mesurer l’activité industrielle ou de service.",
    relations: [
      ["production_exercice", "Principale composante de la production de l’exercice."],
      ["chiffre_affaires", "Composante du chiffre d’affaires."]
    ]
  },

  chiffre_affaires: {
    nom: "Chiffre d’affaires (CA)",
    comptes: "Comptes 70",
    definition: "Montant hors taxes des ventes de biens et de services réalisées avec les tiers dans le cadre de l’activité normale.",
    formule: "Ventes de marchandises + Production vendue",
    exemple: "2 000 + 6 000 = 8 000 k€.",
    objectif: "Indicateur du volume d’activité et de la part de marché. Il sert de dénominateur à la plupart des ratios de marge.",
    relations: [
      ["creances_clients", "Les ventes à crédit créent des créances clients."],
      ["taux_marge_ebe", "Dénominateur du taux de marge d’EBE."],
      ["delai_clients", "Sert au calcul du délai clients (en TTC)."],
      ["produits_exploitation", "Principale composante des produits d’exploitation."]
    ]
  },

  production_stockee: {
    nom: "Production stockée",
    comptes: "Compte 713",
    definition: "Variation des stocks de produits finis et d’en-cours au cours de l’exercice (stock final − stock initial), valorisée au coût de production. Elle peut être négative (déstockage).",
    formule: "Stock final − Stock initial (produits finis et en-cours)",
    exemple: "+100 k€ : l’entreprise a produit plus qu’elle n’a vendu.",
    objectif: "Neutraliser le décalage entre production et ventes : les charges engagées pour produire des biens non vendus sont compensées par ce produit.",
    relations: [
      ["production_exercice", "Composante de la production de l’exercice."],
      ["stocks", "Correspond à la variation des stocks de produits au bilan."]
    ]
  },

  production_immobilisee: {
    nom: "Production immobilisée",
    comptes: "Compte 72",
    definition: "Coût des travaux réalisés par l’entreprise pour elle-même (ex. : construction d’un bâtiment par ses propres équipes, développement d’un logiciel interne).",
    exemple: "50 k€.",
    objectif: "Transférer en immobilisation des charges qui ont servi à créer un actif durable.",
    relations: [
      ["production_exercice", "Composante de la production de l’exercice."],
      ["acquisitions_immo", "L’actif créé figure parmi les investissements de l’exercice."]
    ]
  },

  subventions_exploitation: {
    nom: "Subventions d’exploitation",
    comptes: "Compte 74",
    definition: "Aides reçues de l’État ou des collectivités pour compenser l’insuffisance de certains produits ou faire face à certaines charges d’exploitation.",
    exemple: "30 k€.",
    objectif: "Identifier les ressources publiques qui soutiennent l’exploitation.",
    relations: [
      ["ebe", "Ajoutées à la valeur ajoutée pour obtenir l’EBE."]
    ]
  },

  reprises_provisions: {
    nom: "Reprises sur amortissements, dépréciations et provisions",
    comptes: "Comptes 781, 791",
    definition: "Annulation de dépréciations ou de provisions devenues sans objet, et transferts de charges. Ce sont des produits calculés : ils n’entraînent aucune entrée d’argent.",
    exemple: "20 k€.",
    objectif: "Corriger le résultat quand un risque provisionné disparaît.",
    relations: [
      ["caf", "Retranchées du résultat net dans le calcul de la CAF (non encaissables)."],
      ["dotations", "Opération inverse de la dotation."],
      ["dotations_nettes", "Dotations nettes = dotations − reprises."],
      ["resultat_exploitation", "S’ajoutent à l’EBE pour obtenir le résultat d’exploitation."]
    ]
  },

  produits_exploitation: {
    nom: "Total des produits d’exploitation",
    formule: "CA + Production stockée + Production immobilisée + Subventions d’exploitation + Reprises et transferts de charges + Autres produits",
    definition: "Ensemble des produits générés par l’activité normale et courante.",
    exemple: "8 000 + 100 + 50 + 30 + 20 = 8 200 k€.",
    objectif: "Mesurer l’ensemble des ressources issues de l’exploitation.",
    relations: [
      ["resultat_exploitation", "Produits d’exploitation − charges d’exploitation."]
    ]
  },

  achats_marchandises: {
    nom: "Achats de marchandises",
    comptes: "Compte 607",
    definition: "Achats hors taxes de biens destinés à être revendus en l’état, nets des rabais, remises et ristournes obtenus.",
    exemple: "1 200 k€.",
    objectif: "Identifier le coût de l’activité de négoce.",
    relations: [
      ["cout_achat_mv", "Corrigés de la variation de stock, ils donnent le coût d’achat des marchandises vendues."],
      ["dettes_fournisseurs", "Les achats à crédit créent des dettes fournisseurs."]
    ]
  },

  variation_stock_marchandises: {
    nom: "Variation de stock de marchandises",
    comptes: "Compte 6037",
    definition: "Différence entre le stock initial et le stock final de marchandises. Positive si le stock a diminué (on a vendu des marchandises achetées l’an passé), négative s’il a augmenté.",
    formule: "Stock initial − Stock final",
    exemple: "+50 k€ : le stock de marchandises a baissé de 50 k€.",
    objectif: "Passer des achats de l’exercice aux marchandises effectivement consommées (vendues).",
    relations: [
      ["cout_achat_mv", "S’ajoute aux achats pour obtenir le coût d’achat des marchandises vendues."],
      ["stocks", "Reflète l’évolution du stock au bilan."]
    ]
  },

  achats_mp: {
    nom: "Achats de matières premières et approvisionnements",
    comptes: "Comptes 601, 602",
    definition: "Achats hors taxes de matières et fournitures destinées à être transformées ou consommées dans la production.",
    exemple: "2 000 k€.",
    objectif: "Mesurer le coût des intrants de la production.",
    relations: [
      ["consommations_tiers", "Composante des consommations en provenance des tiers."]
    ]
  },

  variation_stock_mp: {
    nom: "Variation de stock de matières premières",
    comptes: "Comptes 6031, 6032",
    definition: "Stock initial − stock final de matières et approvisionnements.",
    formule: "Stock initial − Stock final",
    exemple: "+30 k€ (déstockage).",
    objectif: "Passer des achats aux matières réellement consommées.",
    relations: [
      ["consommations_tiers", "Corrige les achats dans les consommations en provenance des tiers."],
      ["stocks", "Reflète l’évolution des stocks de matières."]
    ]
  },

  autres_achats_charges_externes: {
    nom: "Autres achats et charges externes",
    comptes: "Comptes 604 à 606, 61, 62",
    definition: "Services et fournitures consommés auprès de tiers : sous-traitance, loyers, crédit-bail, énergie, entretien, assurances, honoraires, transports, publicité, télécommunications, intérim.",
    exemple: "1 500 k€.",
    objectif: "Identifier ce que l’entreprise achète à l’extérieur et qui ne fait donc pas partie de sa propre création de richesse.",
    relations: [
      ["consommations_tiers", "Composante des consommations en provenance des tiers."],
      ["valeur_ajoutee", "Diminuent la valeur ajoutée."]
    ]
  },

  impots_taxes: {
    nom: "Impôts, taxes et versements assimilés",
    comptes: "Compte 63",
    definition: "Impôts autres que l’impôt sur les bénéfices : contribution économique territoriale, taxe foncière, taxe d’apprentissage, taxe sur les véhicules, etc.",
    exemple: "120 k€.",
    objectif: "Isoler la part de valeur ajoutée prélevée par l’État et les collectivités.",
    relations: [
      ["ebe", "Retranchés de la valeur ajoutée pour obtenir l’EBE."]
    ]
  },

  salaires: {
    nom: "Salaires et traitements",
    comptes: "Compte 641",
    definition: "Rémunérations brutes versées au personnel : salaires, primes, congés payés, indemnités.",
    exemple: "1 400 k€.",
    objectif: "Mesurer la rémunération du facteur travail.",
    relations: [
      ["charges_personnel", "Composante des charges de personnel."],
      ["dettes_fiscales_sociales", "Les salaires non encore payés y figurent."]
    ]
  },

  charges_sociales: {
    nom: "Charges sociales",
    comptes: "Comptes 645 à 648",
    definition: "Cotisations patronales versées aux organismes sociaux (sécurité sociale, retraite, chômage, mutuelle).",
    exemple: "600 k€.",
    objectif: "Compléter le coût du travail supporté par l’employeur.",
    relations: [
      ["charges_personnel", "Composante des charges de personnel."]
    ]
  },

  charges_personnel: {
    nom: "Charges de personnel",
    comptes: "Compte 64",
    definition: "Coût total du travail pour l’entreprise.",
    formule: "Salaires et traitements + Charges sociales",
    exemple: "1 400 + 600 = 2 000 k€.",
    objectif: "Mesurer la part de la valeur ajoutée qui rémunère les salariés (environ 59 % ici).",
    relations: [
      ["ebe", "Retranchées de la valeur ajoutée pour obtenir l’EBE."],
      ["valeur_ajoutee", "Charges de personnel / VA = part de la VA revenant aux salariés."],
      ["salaires", "Entre directement dans le calcul de ce poste."],
      ["charges_sociales", "Entre directement dans le calcul de ce poste."]
    ]
  },

  dotations: {
    nom: "Dotations aux amortissements, dépréciations et provisions",
    comptes: "Compte 681",
    definition: "Constatation de la perte de valeur des immobilisations (amortissements), des dépréciations d’actifs et des provisions pour risques. Ce sont des charges calculées : elles réduisent le résultat sans provoquer de sortie d’argent.",
    exemple: "400 k€ = 360 k€ d’amortissements + 40 k€ de provisions.",
    objectif: "Répartir le coût des investissements sur leur durée d’utilisation et anticiper les risques (prudence).",
    relations: [
      ["caf", "Réintégrées au résultat net pour calculer la CAF."],
      ["dotations_amortissements", "Partie « amortissements » détaillée dans le tableau des immobilisations."],
      ["provisions_rc", "La part « provisions » alimente le passif."],
      ["resultat_exploitation", "Retranchées de l’EBE pour obtenir le résultat d’exploitation."],
      ["dotations_nettes", "Dotations − reprises dans le tableau des flux."]
    ]
  },

  autres_charges: {
    nom: "Autres charges d’exploitation",
    comptes: "Compte 65",
    definition: "Charges de gestion courante diverses : redevances pour brevets et licences, pertes sur créances irrécouvrables, jetons de présence.",
    exemple: "20 k€.",
    objectif: "Compléter les charges d’exploitation.",
    relations: [
      ["resultat_exploitation", "Retranchées pour passer de l’EBE au résultat d’exploitation."],
      ["caf", "Décaissables : retranchées de l’EBE dans la méthode soustractive."]
    ]
  },

  charges_exploitation: {
    nom: "Total des charges d’exploitation",
    definition: "Ensemble des charges liées à l’activité normale et courante.",
    formule: "Achats ± Variations de stocks + Autres achats et charges externes + Impôts et taxes + Charges de personnel + Dotations + Autres charges",
    exemple: "1 200 + 50 + 2 000 + 30 + 1 500 + 120 + 1 400 + 600 + 400 + 20 = 7 320 k€.",
    objectif: "Mesurer le coût total du fonctionnement de l’entreprise.",
    relations: [
      ["resultat_exploitation", "Produits d’exploitation − charges d’exploitation."]
    ]
  },

  resultat_exploitation: {
    nom: "Résultat d’exploitation",
    definition: "Résultat dégagé par l’activité normale de l’entreprise, après prise en compte de l’usure des équipements, mais avant les éléments financiers, exceptionnels et l’impôt.",
    formule: "Produits d’exploitation − Charges d’exploitation\n= EBE + Reprises et transferts + Autres produits − Dotations − Autres charges",
    exemple: "8 200 − 7 320 = 880 k€ (ou 1 280 + 20 − 400 − 20).",
    objectif: "Mesurer la performance économique de l’outil de production, indépendamment de la manière dont il est financé. Proche de l’EBIT anglo-saxon.",
    relations: [
      ["ebe", "Le résultat d’exploitation se déduit de l’EBE."],
      ["rcai", "Ajouté au résultat financier, il donne le RCAI."],
      ["rentabilite_economique", "Numérateur de la rentabilité économique."]
    ]
  },

  produits_financiers: {
    nom: "Produits financiers",
    comptes: "Comptes 76, 786, 796",
    definition: "Revenus des placements et participations : dividendes reçus, intérêts de prêts, revenus des VMP, gains de change, escomptes obtenus.",
    exemple: "40 k€.",
    objectif: "Mesurer ce que rapporte la gestion financière de l’entreprise.",
    relations: [
      ["resultat_financier", "Produits financiers − charges financières."],
      ["immo_fin", "Proviennent notamment des immobilisations financières."],
      ["caf", "Encaissables : ajoutés dans la méthode soustractive."]
    ]
  },

  charges_financieres: {
    nom: "Charges financières",
    comptes: "Comptes 66, 686",
    definition: "Coût du financement externe : intérêts des emprunts et découverts, escomptes accordés, pertes de change, dotations financières.",
    exemple: "120 k€.",
    objectif: "Mesurer le coût de l’endettement, à comparer à la rentabilité économique (effet de levier).",
    relations: [
      ["dettes_financieres", "Proportionnelles au niveau et au taux de l’endettement."],
      ["resultat_financier", "Diminuent le résultat financier."],
      ["caf", "Décaissables : retranchées dans la méthode soustractive."]
    ]
  },

  resultat_financier: {
    nom: "Résultat financier",
    formule: "Produits financiers − Charges financières",
    definition: "Solde des opérations de financement et de placement.",
    exemple: "40 − 120 = −80 k€.",
    objectif: "Mesurer l’impact de la politique financière. Il est souvent négatif dans une entreprise endettée.",
    relations: [
      ["rcai", "S’ajoute au résultat d’exploitation pour former le RCAI."]
    ]
  },

  rcai: {
    nom: "Résultat courant avant impôts (RCAI)",
    definition: "Résultat de l’activité normale (exploitation + financier), avant éléments exceptionnels, participation et impôt.",
    formule: "Résultat d’exploitation + Résultat financier",
    exemple: "880 − 80 = 800 k€.",
    objectif: "Mesurer la performance récurrente, en intégrant le coût du financement. C’est le résultat que l’entreprise peut espérer reproduire.",
    relations: [
      ["resultat_exploitation", "Entre directement dans le calcul de ce poste."],
      ["resultat_financier", "Entre directement dans le calcul de ce poste."],
      ["resultat_net", "Base de calcul du résultat net."]
    ]
  },

  produits_exceptionnels: {
    nom: "Produits exceptionnels",
    comptes: "Comptes 77, 787, 797",
    definition: "Produits ne relevant pas de l’activité courante, notamment les prix de cession des immobilisations, les subventions d’investissement virées au résultat, les reprises exceptionnelles.",
    exemple: "60 k€, intégralement constitués de produits de cession.",
    objectif: "Isoler les éléments non récurrents pour ne pas fausser l’analyse de la performance courante.",
    relations: [
      ["produits_cession", "Contiennent les produits de cession d’immobilisations."],
      ["resultat_exceptionnel", "Composante du résultat exceptionnel."]
    ]
  },

  charges_exceptionnelles: {
    nom: "Charges exceptionnelles",
    comptes: "Comptes 67, 687",
    definition: "Charges non courantes : valeur comptable des immobilisations cédées, pénalités et amendes, dotations exceptionnelles.",
    exemple: "50 k€, dont 40 k€ de VNC des éléments cédés et 10 k€ d’amendes (décaissables).",
    objectif: "Isoler les éléments non récurrents.",
    relations: [
      ["vnc_cedes", "Contiennent la valeur comptable des éléments d’actif cédés."],
      ["resultat_exceptionnel", "Composante du résultat exceptionnel."],
      ["caf", "Seule la part décaissable (10 k€) est retenue dans la méthode soustractive."]
    ]
  },

  resultat_exceptionnel: {
    nom: "Résultat exceptionnel",
    formule: "Produits exceptionnels − Charges exceptionnelles",
    definition: "Solde des opérations non courantes de l’exercice.",
    exemple: "60 − 50 = 10 k€.",
    objectif: "Identifier la part du résultat qui ne se reproduira pas nécessairement.",
    relations: [
      ["resultat_net", "S’ajoute au RCAI dans le calcul du résultat net."],
      ["plus_moins_values", "Inclut le résultat des cessions d’immobilisations."]
    ]
  },

  participation: {
    nom: "Participation des salariés aux résultats",
    comptes: "Compte 691",
    definition: "Part du bénéfice obligatoirement redistribuée aux salariés dans les entreprises d’au moins 50 salariés.",
    exemple: "30 k€.",
    objectif: "Associer les salariés aux résultats de l’entreprise.",
    relations: [
      ["resultat_net", "Diminue le résultat net."],
      ["caf", "Décaissable : retranchée dans la méthode soustractive."]
    ]
  },

  impot_benefices: {
    nom: "Impôt sur les bénéfices",
    comptes: "Compte 695",
    definition: "Impôt sur les sociétés (IS) dû au titre de l’exercice, calculé sur le résultat fiscal (taux normal de 25 % en France).",
    exemple: "195 k€.",
    objectif: "Mesurer le prélèvement de l’État sur le bénéfice.",
    relations: [
      ["resultat_net", "Dernière charge avant le résultat net."],
      ["dettes_fiscales_sociales", "L’IS restant dû figure au passif."],
      ["caf", "Décaissable : retranché dans la méthode soustractive."]
    ]
  },

  resultat_net: {
    nom: "Résultat net de l’exercice",
    comptes: "Compte 12",
    definition: "Différence entre l’ensemble des produits et l’ensemble des charges de l’exercice : bénéfice s’il est positif, perte s’il est négatif.",
    formule: "Total des produits − Total des charges\n= RCAI + Résultat exceptionnel − Participation − Impôt sur les bénéfices",
    exemple: "800 + 10 − 30 − 195 = 585 k€.",
    objectif: "Mesurer l’enrichissement des actionnaires sur l’exercice. Il est soit distribué (dividendes), soit mis en réserve.",
    relations: [
      ["capitaux_propres", "Inscrit au passif du bilan, dans les capitaux propres."],
      ["caf", "Point de départ de la méthode additive."],
      ["rentabilite_financiere", "Numérateur de la rentabilité financière."],
      ["dividendes", "Une partie est distribuée aux actionnaires."],
      ["mba", "Point de départ du tableau des flux (méthode indirecte)."]
    ]
  },

  /* ======================= SIG ======================= */

  cout_achat_mv: {
    nom: "Coût d’achat des marchandises vendues",
    definition: "Valeur d’achat des marchandises effectivement revendues pendant l’exercice.",
    formule: "Achats de marchandises + Variation de stock de marchandises (SI − SF)",
    exemple: "1 200 + 50 = 1 250 k€.",
    objectif: "Rapprocher les ventes du coût des marchandises réellement vendues.",
    relations: [
      ["marge_commerciale", "Retranché des ventes pour obtenir la marge commerciale."],
      ["achats_marchandises", "Entre directement dans le calcul de ce poste."],
      ["variation_stock_marchandises", "Entre directement dans le calcul de ce poste."]
    ]
  },

  marge_commerciale: {
    nom: "Marge commerciale",
    definition: "Supplément de valeur apporté par l’entreprise aux marchandises qu’elle revend.",
    formule: "Ventes de marchandises − Coût d’achat des marchandises vendues",
    exemple: "2 000 − 1 250 = 750 k€ (taux de marque : 37,5 %).",
    objectif: "Mesurer la performance de l’activité de négoce. Indicateur essentiel pour les entreprises commerciales.",
    relations: [
      ["valeur_ajoutee", "Première composante de la valeur ajoutée."],
      ["ventes_marchandises", "Point de départ du calcul."]
    ]
  },

  production_exercice: {
    nom: "Production de l’exercice",
    definition: "Valeur de tout ce que l’entreprise a produit pendant l’exercice, que ce soit vendu, stocké ou conservé comme immobilisation.",
    formule: "Production vendue + Production stockée + Production immobilisée",
    exemple: "6 000 + 100 + 50 = 6 150 k€.",
    objectif: "Mesurer l’activité réelle de production, indépendamment du rythme des ventes.",
    relations: [
      ["valeur_ajoutee", "Composante de la valeur ajoutée."],
      ["production_vendue", "Entre directement dans le calcul de ce poste."],
      ["production_stockee", "Entre directement dans le calcul de ce poste."],
      ["production_immobilisee", "Entre directement dans le calcul de ce poste."]
    ]
  },

  consommations_tiers: {
    nom: "Consommations en provenance des tiers",
    definition: "Biens et services achetés à l’extérieur et consommés pour produire.",
    formule: "Achats de matières premières ± Variation de stocks de matières + Autres achats et charges externes",
    exemple: "2 000 + 30 + 1 500 = 3 530 k€.",
    objectif: "Identifier la richesse créée par d’autres entreprises et seulement intégrée par celle-ci.",
    relations: [
      ["valeur_ajoutee", "Retranchées pour obtenir la valeur ajoutée."],
      ["achats_mp", "Entre directement dans le calcul de ce poste."],
      ["autres_achats_charges_externes", "Entre directement dans le calcul de ce poste."]
    ]
  },

  valeur_ajoutee: {
    nom: "Valeur ajoutée (VA)",
    definition: "Richesse créée par l’entreprise grâce à son activité, au-delà de ce qu’elle consomme auprès des tiers.",
    formule: "Marge commerciale + Production de l’exercice − Consommations en provenance des tiers",
    exemple: "750 + 6 150 − 3 530 = 3 370 k€.",
    objectif: "Mesurer la création de richesse et son partage entre les parties prenantes : personnel (charges de personnel), État (impôts), prêteurs (intérêts), actionnaires et entreprise (résultat, amortissements).",
    relations: [
      ["ebe", "L’EBE est ce qui reste de la VA après rémunération du personnel et de l’État."],
      ["taux_va", "Rapportée au CA, elle mesure le degré d’intégration."],
      ["charges_personnel", "Principal poste de répartition de la VA."]
    ]
  },

  ebe: {
    nom: "Excédent brut d’exploitation (EBE)",
    definition: "Ressource dégagée par l’exploitation, avant prise en compte des politiques d’amortissement, de financement et de la fiscalité sur les bénéfices. Équivalent français de l’EBITDA.",
    formule: "Valeur ajoutée + Subventions d’exploitation − Impôts et taxes − Charges de personnel",
    exemple: "3 370 + 30 − 120 − 2 000 = 1 280 k€.",
    objectif: "Mesurer la performance économique « pure » de l’activité. Indicateur clé pour comparer des entreprises aux structures financières différentes et pour valoriser une entreprise (multiple d’EBITDA).",
    relations: [
      ["caf", "Point de départ de la méthode soustractive."],
      ["resultat_exploitation", "On en déduit les dotations pour obtenir le résultat d’exploitation."],
      ["taux_marge_ebe", "Rapporté au CA : taux de marge d’EBE."],
      ["valeur_ajoutee", "Se calcule à partir de la VA."]
    ]
  },

  plus_moins_values: {
    nom: "Plus ou moins-values de cession",
    definition: "Gain ou perte réalisé lors de la vente d’une immobilisation.",
    formule: "Produit de cession − Valeur nette comptable de l’élément cédé",
    exemple: "60 − 40 = +20 k€ (plus-value).",
    objectif: "Isoler le résultat des cessions, qui relève du cycle d’investissement et non de l’exploitation.",
    relations: [
      ["produits_cession", "Entre directement dans le calcul de ce poste."],
      ["vnc_cedes", "Entre directement dans le calcul de ce poste."],
      ["mba", "Retranchée du résultat net dans le tableau des flux : le prix de cession est classé en investissement."]
    ]
  },

  /* ======================= CAF ======================= */

  produits_cession: {
    nom: "Produits de cession d’immobilisations",
    comptes: "Compte 775",
    definition: "Prix de vente des immobilisations cédées pendant l’exercice.",
    exemple: "60 k€.",
    objectif: "Mesurer les ressources tirées des désinvestissements.",
    relations: [
      ["caf", "Retranchés dans la méthode additive : ils relèvent de l’investissement, pas de l’activité."],
      ["flux_investissement", "Encaissement classé en flux d’investissement."],
      ["total_ressources", "Ressource du tableau de financement."],
      ["plus_moins_values", "Comparés à la VNC pour obtenir la plus ou moins-value."]
    ]
  },

  vnc_cedes: {
    nom: "Valeur comptable des éléments d’actif cédés (VNC)",
    comptes: "Compte 675",
    definition: "Valeur nette comptable des immobilisations vendues ou mises au rebut : valeur brute − amortissements cumulés à la date de cession. Charge calculée, sans décaissement.",
    formule: "Valeur brute cédée − Amortissements cumulés sur l’élément cédé",
    exemple: "80 − 40 = 40 k€.",
    objectif: "Sortir du bilan l’actif vendu et constater la plus ou moins-value.",
    relations: [
      ["caf", "Réintégrée dans la méthode additive (charge non décaissable)."],
      ["cessions_valeur_brute", "Valeur brute sortie du tableau des immobilisations."],
      ["amort_cessions", "Les amortissements correspondants sortent du tableau avec le bien."]
    ]
  },

  caf: {
    nom: "Capacité d’autofinancement (CAF)",
    definition: "Surplus monétaire potentiel dégagé par l’activité de l’exercice : c’est le résultat net débarrassé des charges et produits calculés (dotations, reprises) et du résultat des cessions. Elle ne tient pas compte des décalages de paiement (BFR).",
    formule: "Méthode additive : Résultat net + Dotations − Reprises − Produits de cession + VNC des éléments cédés\nMéthode soustractive : EBE + Produits encaissables − Charges décaissables (hors exploitation calculée)",
    exemple: "585 + 400 − 20 − 60 + 40 = 945 k€ ; ou 1 280 − 20 + 40 − 120 − 10 − 30 − 195 = 945 k€.",
    objectif: "Mesurer la capacité de l’entreprise à financer par elle-même ses investissements, rembourser ses emprunts et rémunérer ses actionnaires.",
    relations: [
      ["autofinancement", "CAF − dividendes = autofinancement."],
      ["total_ressources", "Première ressource du tableau de financement."],
      ["capacite_remboursement", "Dettes financières / CAF = années nécessaires pour rembourser."],
      ["mba", "Équivalent de la marge brute d’autofinancement du tableau des flux."],
      ["ebe", "Point de départ de la méthode soustractive."],
      ["resultat_net", "Point de départ de la méthode additive."]
    ]
  },

  autofinancement: {
    nom: "Autofinancement",
    definition: "Part de la CAF conservée dans l’entreprise après rémunération des actionnaires.",
    formule: "CAF − Dividendes versés au cours de l’exercice",
    exemple: "945 − 200 = 745 k€.",
    objectif: "Mesurer les ressources internes réellement disponibles pour investir et se désendetter.",
    relations: [
      ["caf", "Entre directement dans le calcul de ce poste."],
      ["dividendes", "Entre directement dans le calcul de ce poste."]
    ]
  },

  /* ======================= BILAN FONCTIONNEL ======================= */

  emplois_stables: {
    nom: "Emplois stables (actif immobilisé brut)",
    definition: "Actif immobilisé pris en valeur brute, c’est-à-dire avant amortissements et dépréciations.",
    formule: "Valeur brute d’ouverture + Acquisitions − Valeur brute des cessions",
    exemple: "4 380 + 900 − 80 = 5 200 k€.",
    objectif: "Mesurer l’ensemble des investissements durables à financer. La valeur brute est retenue car l’amortissement est considéré comme une ressource conservée dans l’entreprise.",
    relations: [
      ["frng", "FRNG = Ressources stables − Emplois stables."],
      ["couverture_emplois_stables", "Comparés aux ressources stables."],
      ["amortissements_cumules", "La différence brut − net correspond aux amortissements."],
      ["total_actif_immo", "Version nette du bilan comptable."]
    ]
  },

  actif_circ_exploitation: {
    nom: "Actif circulant d’exploitation",
    definition: "Actifs liés au cycle d’exploitation : stocks, créances clients, charges constatées d’avance d’exploitation (en valeur brute).",
    formule: "Stocks + Créances clients + Charges constatées d’avance d’exploitation",
    exemple: "900 + 1 600 + 50 = 2 550 k€.",
    objectif: "Mesurer les emplois générés par le cycle achat-production-vente.",
    relations: [
      ["bfre", "BFRE = Actif circulant d’exploitation − Passif circulant d’exploitation."],
      ["stocks", "Entre directement dans le calcul de ce poste."],
      ["creances_clients", "Entre directement dans le calcul de ce poste."]
    ]
  },

  actif_circ_hors_exploitation: {
    nom: "Actif circulant hors exploitation",
    definition: "Créances non liées au cycle d’exploitation : créances sur cessions d’immobilisations, créances diverses, capital souscrit appelé non versé.",
    exemple: "200 k€ (autres créances).",
    objectif: "Isoler les besoins de financement non récurrents.",
    relations: [
      ["bfrhe", "Composante du BFR hors exploitation."],
      ["autres_creances", "Correspondent ici aux autres créances du bilan."]
    ]
  },

  tresorerie_active: {
    nom: "Trésorerie active",
    definition: "Liquidités disponibles ou quasi disponibles.",
    formule: "Disponibilités + Valeurs mobilières de placement",
    exemple: "300 + 100 = 400 k€.",
    objectif: "Mesurer l’encaisse de l’entreprise.",
    relations: [
      ["tresorerie_nette", "Trésorerie nette = trésorerie active − trésorerie passive."],
      ["disponibilites", "Entre directement dans le calcul de ce poste."],
      ["vmp", "Entre directement dans le calcul de ce poste."]
    ]
  },

  ressources_propres: {
    nom: "Ressources propres",
    definition: "Ressources qui appartiennent à l’entreprise ou à ses associés : capitaux propres augmentés des amortissements, dépréciations et provisions (qui sont des ressources mises en réserve par l’entreprise).",
    formule: "Capitaux propres + Amortissements et dépréciations cumulés + Provisions pour risques et charges",
    exemple: "3 285 + 1 500 + 165 = 4 950 k€.",
    objectif: "Mesurer le financement durable non issu de l’endettement.",
    relations: [
      ["ressources_stables", "Composante des ressources stables."],
      ["capitaux_propres", "Entre directement dans le calcul de ce poste."],
      ["amortissements_cumules", "Entre directement dans le calcul de ce poste."],
      ["provisions_rc", "Entre directement dans le calcul de ce poste."]
    ]
  },

  dettes_financieres_stables: {
    nom: "Dettes financières stables",
    definition: "Emprunts à moyen et long terme, hors concours bancaires courants (qui sont classés en trésorerie passive).",
    formule: "Emprunts et dettes financières − Concours bancaires courants",
    exemple: "1 800 − 200 = 1 600 k€.",
    objectif: "Isoler l’endettement qui finance le cycle long.",
    relations: [
      ["ressources_stables", "Composante des ressources stables."],
      ["dettes_financieres", "Point de départ du calcul."],
      ["cbc", "Viennent en déduction dans le calcul."]
    ]
  },

  ressources_stables: {
    nom: "Ressources stables",
    definition: "Ensemble des financements durables dont dispose l’entreprise.",
    formule: "Ressources propres + Dettes financières stables",
    exemple: "4 950 + 1 600 = 6 550 k€.",
    objectif: "Financer les emplois stables et, si possible, une partie du BFR.",
    relations: [
      ["frng", "FRNG = Ressources stables − Emplois stables."],
      ["couverture_emplois_stables", "Numérateur du ratio de couverture."]
    ]
  },

  passif_circ_exploitation: {
    nom: "Passif circulant d’exploitation",
    definition: "Dettes nées du cycle d’exploitation : fournisseurs, dettes fiscales et sociales d’exploitation, produits constatés d’avance.",
    formule: "Dettes fournisseurs + Dettes fiscales et sociales + Produits constatés d’avance",
    exemple: "1 100 + 450 + 20 = 1 570 k€.",
    objectif: "Mesurer les ressources spontanément générées par l’exploitation.",
    relations: [
      ["bfre", "Retranché de l’actif circulant d’exploitation."],
      ["dettes_fournisseurs", "En constitue la part la plus importante."]
    ]
  },

  passif_circ_hors_exploitation: {
    nom: "Passif circulant hors exploitation",
    definition: "Dettes à court terme non liées à l’exploitation : dettes sur immobilisations, dividendes à payer, IS (dans une analyse fine), dettes diverses.",
    exemple: "30 k€.",
    objectif: "Isoler les ressources de court terme non récurrentes.",
    relations: [
      ["bfrhe", "Retranché de l’actif circulant hors exploitation."],
      ["autres_dettes", "Correspond ici aux autres dettes du bilan."]
    ]
  },

  tresorerie_passive: {
    nom: "Trésorerie passive",
    definition: "Financements bancaires à très court terme.",
    formule: "Concours bancaires courants + Soldes créditeurs de banque",
    exemple: "200 k€.",
    objectif: "Mesurer la dépendance aux découverts.",
    relations: [
      ["tresorerie_nette", "Retranchée de la trésorerie active."],
      ["cbc", "Correspond aux concours bancaires courants."]
    ]
  },

  total_bilan_fonctionnel: {
    nom: "Total du bilan fonctionnel",
    definition: "Total des emplois (ou des ressources) du bilan fonctionnel. Il est supérieur au total du bilan comptable car l’actif est pris en valeur brute.",
    formule: "Total bilan comptable + Amortissements et dépréciations cumulés",
    exemple: "6 850 + 1 500 = 8 350 k€.",
    objectif: "Vérifier l’équilibre emplois = ressources après reclassement.",
    relations: [
      ["total_actif", "Point de départ du reclassement."],
      ["amortissements_cumules", "Différence entre les deux totaux."]
    ]
  },

  frng: {
    nom: "Fonds de roulement net global (FRNG)",
    definition: "Excédent des ressources stables sur les emplois stables. C’est la part des financements durables disponible pour financer le cycle d’exploitation.",
    formule: "Ressources stables − Emplois stables",
    exemple: "6 550 − 5 200 = 1 350 k€.",
    objectif: "Vérifier la règle de l’équilibre financier minimum : les investissements durables doivent être financés par des ressources durables (FRNG > 0).",
    relations: [
      ["bfr", "Le FRNG finance le BFR ; l’excédent constitue la trésorerie."],
      ["tresorerie_nette", "Trésorerie nette = FRNG − BFR."],
      ["variation_frng", "Sa variation est expliquée par le tableau de financement."],
      ["ressources_stables", "Entre directement dans le calcul de ce poste."],
      ["emplois_stables", "Entre directement dans le calcul de ce poste."]
    ]
  },

  bfre: {
    nom: "Besoin en fonds de roulement d’exploitation (BFRE)",
    definition: "Besoin de financement né du décalage entre les décaissements et les encaissements du cycle d’exploitation (on paie les fournisseurs et on stocke avant d’être payé par les clients).",
    formule: "Actif circulant d’exploitation − Passif circulant d’exploitation",
    exemple: "2 550 − 1 570 = 980 k€ (soit 44 jours de CA HT).",
    objectif: "Mesurer le besoin structurel lié à l’activité. Il évolue avec le chiffre d’affaires : une croissance rapide consomme de la trésorerie.",
    relations: [
      ["bfr", "Composante principale du BFR."],
      ["delai_clients", "Augmente avec le délai clients."],
      ["delai_fournisseurs", "Diminue avec le délai fournisseurs."],
      ["rotation_stocks", "Augmente avec la durée de stockage."],
      ["variation_bfre", "Sa variation figure dans la partie II du tableau de financement."]
    ]
  },

  bfrhe: {
    nom: "Besoin en fonds de roulement hors exploitation (BFRHE)",
    formule: "Actif circulant hors exploitation − Passif circulant hors exploitation",
    definition: "Besoin de financement lié aux opérations non courantes.",
    exemple: "200 − 30 = 170 k€.",
    objectif: "Isoler la part du besoin de financement qui ne dépend pas de l’activité.",
    relations: [
      ["bfr", "Entre dans le calcul du BFR total."],
      ["variation_bfrhe", "Sa variation figure dans le tableau de financement."]
    ]
  },

  bfr: {
    nom: "Besoin en fonds de roulement (BFR)",
    definition: "Besoin total de financement du cycle court de l’entreprise.",
    formule: "BFRE + BFRHE",
    exemple: "980 + 170 = 1 150 k€.",
    objectif: "Mesurer ce que le FRNG doit financer. Si le FRNG est inférieur au BFR, l’entreprise recourt au découvert.",
    relations: [
      ["frng", "Doit être couvert par le FRNG."],
      ["tresorerie_nette", "Trésorerie nette = FRNG − BFR."],
      ["variation_bfr", "Sa variation pèse sur les flux de trésorerie d’activité."]
    ]
  },

  tresorerie_nette: {
    nom: "Trésorerie nette (TN)",
    definition: "Solde de trésorerie de l’entreprise. Elle résulte de l’équilibre entre FRNG et BFR et peut se calculer « par le haut » ou « par le bas » du bilan fonctionnel.",
    formule: "FRNG − BFR = Trésorerie active − Trésorerie passive",
    exemple: "1 350 − 1 150 = 200 k€ ; et 400 − 200 = 200 k€.",
    objectif: "Synthétiser l’équilibre financier : une TN positive signifie que les ressources stables financent entièrement le BFR.",
    relations: [
      ["frng", "Entre directement dans le calcul de ce poste."],
      ["bfr", "Entre directement dans le calcul de ce poste."],
      ["tresorerie_cloture", "Égale à la trésorerie de clôture du tableau des flux."],
      ["variation_tresorerie", "Sa variation est expliquée par les flux de trésorerie."]
    ]
  },

  /* ======================= TABLEAU DES FLUX ======================= */

  dotations_nettes: {
    nom: "Dotations nettes aux amortissements et provisions",
    definition: "Charges calculées nettes des produits calculés : elles n’ont pas d’effet sur la trésorerie et sont donc réintégrées au résultat.",
    formule: "Dotations − Reprises",
    exemple: "400 − 20 = 380 k€.",
    objectif: "Passer d’un résultat comptable à un flux monétaire.",
    relations: [
      ["mba", "Composante de la MBA."],
      ["dotations", "Entre directement dans le calcul de ce poste."],
      ["reprises_provisions", "Entre directement dans le calcul de ce poste."]
    ]
  },

  mba: {
    nom: "Marge brute d’autofinancement (MBA)",
    definition: "Dans le tableau des flux, résultat net corrigé des éléments sans incidence sur la trésorerie et des résultats de cession. Elle correspond à la CAF.",
    formule: "Résultat net + Dotations nettes − Plus-values de cession (+ moins-values)",
    exemple: "585 + 380 − 20 = 945 k€ (= CAF).",
    objectif: "Point d’étape avant de tenir compte des décalages de paiement (variation du BFR).",
    relations: [
      ["caf", "Montant identique à la CAF."],
      ["flux_activite", "On lui retranche la variation du BFR pour obtenir le flux d’activité."]
    ]
  },

  variation_bfr: {
    nom: "Variation du BFR lié à l’activité",
    definition: "Augmentation (−) ou diminution (+) du besoin en fonds de roulement pendant l’exercice. Une hausse du BFR consomme de la trésorerie : des ventes ont été réalisées mais pas encore encaissées, des stocks ont été constitués…",
    formule: "BFR de clôture − BFR d’ouverture (retranchée de la MBA)",
    exemple: "Le BFR a augmenté de 145 k€ (120 d’exploitation + 25 hors exploitation), ce qui se traduit par −145 k€ dans le tableau.",
    objectif: "Expliquer l’écart entre la CAF (potentielle) et la trésorerie réellement générée.",
    relations: [
      ["bfr", "Variation du BFR du bilan fonctionnel."],
      ["flux_activite", "Flux d’activité = MBA − Δ BFR."],
      ["variation_bfre", "Détaillée dans le tableau de financement."]
    ]
  },

  flux_activite: {
    nom: "Flux net de trésorerie lié à l’activité",
    definition: "Trésorerie réellement générée par l’activité de l’exercice. Aussi appelé excédent de trésorerie d’exploitation élargi ou « cash-flow opérationnel ».",
    formule: "MBA (ou CAF) − Variation du BFR",
    exemple: "945 − 145 = 800 k€.",
    objectif: "Vérifier que l’activité génère effectivement de la trésorerie. C’est l’indicateur clé pour juger la capacité à financer la croissance.",
    relations: [
      ["variation_tresorerie", "Premier des trois flux expliquant la variation de trésorerie."],
      ["flux_investissement", "Flux d’activité − flux d’investissement ≈ free cash flow."]
    ]
  },

  acquisitions_immo: {
    nom: "Acquisitions d’immobilisations",
    definition: "Décaissements liés aux investissements de l’exercice : achats d’immobilisations incorporelles, corporelles et financières.",
    exemple: "900 k€.",
    objectif: "Mesurer l’effort d’investissement, à comparer aux dotations aux amortissements (renouvellement ou croissance de l’outil).",
    relations: [
      ["flux_investissement", "Constitue l’essentiel des flux d’investissement."],
      ["total_emplois", "Emploi du tableau de financement."],
      ["emplois_stables", "Augmentent la valeur brute des immobilisations."]
    ]
  },

  flux_investissement: {
    nom: "Flux net de trésorerie lié à l’investissement",
    formule: "− Acquisitions d’immobilisations + Cessions d’immobilisations",
    definition: "Trésorerie consacrée aux investissements, nette des désinvestissements.",
    exemple: "−900 + 60 = −840 k€.",
    objectif: "Mesurer le besoin de financement lié au développement de l’entreprise. Il est normalement négatif.",
    relations: [
      ["variation_tresorerie", "Deuxième des trois flux."],
      ["acquisitions_immo", "Entre directement dans le calcul de ce poste."],
      ["produits_cession", "Entre directement dans le calcul de ce poste."]
    ]
  },

  dividendes: {
    nom: "Dividendes versés",
    definition: "Part du résultat de l’exercice précédent distribuée aux actionnaires pendant l’exercice.",
    exemple: "200 k€.",
    objectif: "Rémunérer les actionnaires. Arbitrage entre distribution et autofinancement.",
    relations: [
      ["flux_financement", "Flux de financement négatif."],
      ["autofinancement", "Retranchés de la CAF pour obtenir l’autofinancement."],
      ["reserves", "Ce qui n’est pas distribué est mis en réserves."],
      ["total_emplois", "Emploi du tableau de financement."]
    ]
  },

  augmentation_capital: {
    nom: "Augmentation de capital en numéraire",
    definition: "Apports nouveaux des associés encaissés pendant l’exercice.",
    exemple: "100 k€.",
    objectif: "Renforcer les fonds propres par un apport externe des actionnaires.",
    relations: [
      ["capital", "Augmente le capital social."],
      ["flux_financement", "Flux de financement positif."],
      ["total_ressources", "Ressource du tableau de financement."]
    ]
  },

  emissions_emprunts: {
    nom: "Émissions d’emprunts",
    definition: "Nouveaux emprunts à moyen et long terme encaissés pendant l’exercice.",
    exemple: "500 k€.",
    objectif: "Financer les investissements par l’endettement.",
    relations: [
      ["dettes_financieres", "Augmentent les dettes financières."],
      ["flux_financement", "Flux de financement positif."],
      ["total_ressources", "Ressource du tableau de financement."]
    ]
  },

  remboursements_emprunts: {
    nom: "Remboursements d’emprunts",
    definition: "Part du capital des emprunts remboursée pendant l’exercice (les intérêts sont, eux, des charges financières).",
    exemple: "310 k€.",
    objectif: "Mesurer l’effort de désendettement.",
    relations: [
      ["dettes_financieres", "Diminuent les dettes financières."],
      ["flux_financement", "Flux de financement négatif."],
      ["total_emplois", "Emploi du tableau de financement."]
    ]
  },

  flux_financement: {
    nom: "Flux net de trésorerie lié au financement",
    formule: "Augmentation de capital + Émissions d’emprunts − Remboursements d’emprunts − Dividendes versés",
    definition: "Trésorerie apportée (ou rendue) par les actionnaires et les prêteurs.",
    exemple: "100 + 500 − 310 − 200 = 90 k€.",
    objectif: "Montrer comment l’entreprise a complété (ou utilisé) les flux d’activité et d’investissement.",
    relations: [
      ["variation_tresorerie", "Troisième des trois flux."]
    ]
  },

  variation_tresorerie: {
    nom: "Variation de trésorerie",
    definition: "Évolution de la trésorerie nette entre l’ouverture et la clôture de l’exercice.",
    formule: "Flux d’activité + Flux d’investissement + Flux de financement\n= Trésorerie de clôture − Trésorerie d’ouverture",
    exemple: "800 − 840 + 90 = 50 k€ ; et 200 − 150 = 50 k€.",
    objectif: "Synthèse du tableau des flux : expliquer pourquoi la trésorerie a augmenté ou diminué.",
    relations: [
      ["tresorerie_nette", "Variation de la trésorerie nette du bilan fonctionnel."],
      ["variation_frng", "Δ FRNG − Δ BFR = Δ Trésorerie."],
      ["flux_activite", "Entre directement dans le calcul de ce poste."],
      ["flux_investissement", "Entre directement dans le calcul de ce poste."],
      ["flux_financement", "Entre directement dans le calcul de ce poste."]
    ]
  },

  tresorerie_ouverture: {
    nom: "Trésorerie d’ouverture",
    definition: "Trésorerie nette (disponibilités + VMP − concours bancaires courants) au début de l’exercice.",
    exemple: "150 k€.",
    objectif: "Point de départ du rapprochement.",
    relations: [
      ["tresorerie_cloture", "Ouverture + variation = clôture."]
    ]
  },

  tresorerie_cloture: {
    nom: "Trésorerie de clôture",
    definition: "Trésorerie nette à la fin de l’exercice.",
    formule: "Trésorerie d’ouverture + Variation de trésorerie\n= Disponibilités + VMP − Concours bancaires courants",
    exemple: "150 + 50 = 200 k€ ; et 300 + 100 − 200 = 200 k€.",
    objectif: "Assurer la concordance entre le tableau des flux et le bilan.",
    relations: [
      ["tresorerie_nette", "Identique à la trésorerie nette du bilan fonctionnel."],
      ["disponibilites", "Entre directement dans le calcul de ce poste."],
      ["cbc", "Viennent en déduction dans le calcul."]
    ]
  },

  /* ======================= TABLEAU DE FINANCEMENT ======================= */

  total_ressources: {
    nom: "Total des ressources durables de l’exercice",
    definition: "Ensemble des ressources stables nouvelles obtenues pendant l’exercice.",
    formule: "CAF + Cessions d’immobilisations + Augmentation de capital + Nouveaux emprunts",
    exemple: "945 + 60 + 100 + 500 = 1 605 k€.",
    objectif: "Recenser l’origine des financements durables de l’année.",
    relations: [
      ["variation_frng", "Ressources − emplois = variation du FRNG."],
      ["caf", "Constitue la principale ressource interne de l’exercice."]
    ]
  },

  total_emplois: {
    nom: "Total des emplois durables de l’exercice",
    definition: "Ensemble des utilisations durables de fonds pendant l’exercice.",
    formule: "Dividendes + Acquisitions d’immobilisations + Remboursements d’emprunts (+ réduction de capital)",
    exemple: "200 + 900 + 310 = 1 410 k€.",
    objectif: "Recenser les besoins durables financés pendant l’année.",
    relations: [
      ["variation_frng", "Ressources − emplois = variation du FRNG."]
    ]
  },

  variation_frng: {
    nom: "Variation du fonds de roulement net global",
    definition: "Écart entre les ressources et les emplois durables de l’exercice. Il est égal à la différence entre le FRNG de clôture et celui d’ouverture.",
    formule: "Total des ressources − Total des emplois\n= Δ BFRE + Δ BFRHE + Δ Trésorerie",
    exemple: "1 605 − 1 410 = 195 k€ ; et 120 + 25 + 50 = 195 k€.",
    objectif: "Faire le lien entre le haut du bilan (cycle long) et le bas du bilan (cycle court et trésorerie).",
    relations: [
      ["frng", "Variation du FRNG du bilan fonctionnel."],
      ["variation_bfre", "Partie II : emploi de la variation du FRNG."],
      ["variation_tresorerie", "Partie II : solde en trésorerie."]
    ]
  },

  variation_bfre: {
    nom: "Variation du BFR d’exploitation",
    definition: "Augmentation (besoin) ou diminution (dégagement) du BFRE entre l’ouverture et la clôture.",
    formule: "BFRE de clôture − BFRE d’ouverture",
    exemple: "+120 k€ (besoin).",
    objectif: "Mesurer la part de la variation du FRNG absorbée par l’exploitation.",
    relations: [
      ["bfre", "Mesure l’évolution du BFRE sur l’exercice."],
      ["variation_bfr", "Composante de la variation du BFR du tableau des flux."]
    ]
  },

  variation_bfrhe: {
    nom: "Variation du BFR hors exploitation",
    formule: "BFRHE de clôture − BFRHE d’ouverture",
    definition: "Évolution du besoin de financement hors exploitation pendant l’exercice.",
    exemple: "+25 k€ (besoin).",
    objectif: "Isoler les variations non liées à l’activité.",
    relations: [
      ["bfrhe", "Mesure l’évolution du BFRHE sur l’exercice."]
    ]
  },

  /* ======================= IMMOBILISATIONS ======================= */

  immo_brutes_debut: {
    nom: "Immobilisations brutes à l’ouverture",
    definition: "Valeur d’origine (coût d’acquisition ou de production) de l’ensemble des immobilisations au début de l’exercice.",
    exemple: "4 380 k€.",
    objectif: "Point de départ du suivi des investissements.",
    relations: [
      ["emplois_stables", "Ouverture + acquisitions − cessions = clôture."]
    ]
  },

  cessions_valeur_brute: {
    nom: "Cessions et mises au rebut (valeur brute)",
    definition: "Valeur d’origine des immobilisations sorties du patrimoine pendant l’exercice.",
    exemple: "80 k€.",
    objectif: "Retirer du tableau les biens qui ne sont plus détenus.",
    relations: [
      ["vnc_cedes", "Valeur brute − amortissements = VNC des éléments cédés."],
      ["emplois_stables", "Diminuent la valeur brute de clôture."]
    ]
  },

  amort_debut: {
    nom: "Amortissements cumulés à l’ouverture",
    definition: "Total des amortissements et dépréciations constatés sur les immobilisations détenues au début de l’exercice.",
    exemple: "1 180 k€.",
    objectif: "Point de départ du suivi de l’usure.",
    relations: [
      ["amortissements_cumules", "Ouverture + dotations − reprises sur cessions = clôture."]
    ]
  },

  dotations_amortissements: {
    nom: "Dotations aux amortissements de l’exercice",
    definition: "Part de la valeur des immobilisations consommée pendant l’exercice. Linéaire : valeur amortissable / durée d’utilisation.",
    formule: "Amortissement linéaire = Valeur brute amortissable ÷ Durée d’utilisation",
    exemple: "360 k€ (sur les 400 k€ de dotations du compte de résultat).",
    objectif: "Constater l’usure et étaler le coût de l’investissement sur sa durée d’utilisation.",
    relations: [
      ["dotations", "Incluses dans les dotations du compte de résultat."],
      ["amortissements_cumules", "Augmentent les amortissements cumulés."]
    ]
  },

  amort_cessions: {
    nom: "Amortissements des éléments cédés",
    definition: "Amortissements cumulés afférents aux immobilisations cédées, qui sortent du tableau avec elles.",
    exemple: "40 k€.",
    objectif: "Solder les amortissements des biens vendus.",
    relations: [
      ["vnc_cedes", "Valeur brute cédée − ces amortissements = VNC."]
    ]
  },

  amortissements_cumules: {
    nom: "Amortissements et dépréciations cumulés à la clôture",
    formule: "Amortissements à l’ouverture + Dotations − Amortissements des éléments cédés",
    definition: "Total de l’usure constatée sur les immobilisations détenues à la clôture.",
    exemple: "1 180 + 360 − 40 = 1 500 k€.",
    objectif: "Permettre le passage de la valeur brute à la valeur nette.",
    relations: [
      ["valeur_nette_comptable", "Valeur brute − amortissements cumulés."],
      ["ressources_propres", "Classés en ressources propres dans le bilan fonctionnel."]
    ]
  },

  valeur_nette_comptable: {
    nom: "Valeur nette comptable (VNC) des immobilisations",
    definition: "Valeur des immobilisations inscrite à l’actif du bilan comptable.",
    formule: "Valeur brute − Amortissements et dépréciations cumulés",
    exemple: "5 200 − 1 500 = 3 700 k€.",
    objectif: "Relier le tableau des immobilisations au bilan.",
    relations: [
      ["total_actif_immo", "Égale au total de l’actif immobilisé du bilan."],
      ["emplois_stables", "Entre directement dans le calcul de ce poste."],
      ["amortissements_cumules", "Entre directement dans le calcul de ce poste."]
    ]
  },

  /* ======================= PROJET D'INVESTISSEMENT ======================= */

  investissement_initial: {
    nom: "Investissement initial (I₀)",
    definition: "Décaissement à la date 0 : prix d’achat du bien, frais d’installation et de mise en service.",
    exemple: "1 000 k€ en année 0.",
    objectif: "Montant que les flux futurs doivent au minimum rembourser, avec la rémunération attendue.",
    relations: [
      ["flux_net_projet", "Flux négatif de l’année 0."],
      ["dotations_projet", "Base de calcul des amortissements."],
      ["van", "Retranché des flux actualisés."]
    ]
  },

  ca_projet: {
    nom: "Chiffre d’affaires additionnel",
    definition: "Ventes supplémentaires générées par le projet (raisonnement différentiel : on ne retient que ce que le projet change).",
    exemple: "900 k€ par an.",
    objectif: "Estimer les recettes du projet.",
    relations: [
      ["chiffre_affaires", "Même notion appliquée à un projet."],
      ["variation_bfr_projet", "Le BFR du projet est souvent exprimé en % du CA."]
    ]
  },

  charges_decaissables_projet: {
    nom: "Charges décaissables additionnelles",
    definition: "Charges supplémentaires entraînées par le projet et qui donnent lieu à un paiement : matières, personnel, énergie, maintenance (hors amortissements).",
    exemple: "500 k€ par an.",
    objectif: "Calculer l’EBE du projet.",
    relations: [
      ["ebe", "CA − charges décaissables = EBE du projet."]
    ]
  },

  dotations_projet: {
    nom: "Dotations aux amortissements du projet",
    definition: "Amortissement de l’investissement. Charge non décaissable qui ne figure dans les flux que par son économie d’impôt.",
    formule: "Investissement ÷ Durée d’amortissement",
    exemple: "1 000 ÷ 5 = 200 k€ par an.",
    objectif: "Calculer l’impôt sur le résultat du projet (l’amortissement réduit l’impôt).",
    relations: [
      ["dotations_amortissements", "Même mécanisme que dans les comptes annuels."],
      ["caf", "Réintégrées : CAF = résultat net + dotations."]
    ]
  },

  resultat_avant_is_projet: {
    nom: "Résultat avant impôt du projet",
    formule: "EBE − Dotations aux amortissements",
    definition: "Résultat comptable supplémentaire généré par le projet.",
    exemple: "400 − 200 = 200 k€.",
    objectif: "Base de calcul de l’IS supplémentaire.",
    relations: [
      ["is_projet", "Sert de base au calcul de l’impôt."]
    ]
  },

  is_projet: {
    nom: "Impôt sur les sociétés du projet",
    formule: "Résultat avant impôt × Taux d’IS",
    definition: "Supplément d’impôt dû en raison du projet.",
    exemple: "200 × 25 % = 50 k€.",
    objectif: "Les flux de trésorerie se raisonnent après impôt.",
    relations: [
      ["impot_benefices", "Même notion que l’IS des comptes annuels."],
      ["resultat_net_projet", "Retranché du résultat avant impôt."]
    ]
  },

  resultat_net_projet: {
    nom: "Résultat net du projet",
    formule: "Résultat avant impôt − IS",
    definition: "Bénéfice supplémentaire généré par le projet.",
    exemple: "200 − 50 = 150 k€.",
    objectif: "Étape intermédiaire vers la CAF du projet.",
    relations: [
      ["caf", "Résultat net + dotations = CAF d’exploitation."]
    ]
  },

  variation_bfr_projet: {
    nom: "Variation du BFR du projet",
    definition: "Le projet crée un besoin en fonds de roulement (stocks, créances) à financer au démarrage, puis récupéré en fin de projet.",
    formule: "BFR = % du CA × CA ; on retient sa variation chaque année",
    exemple: "10 % × 900 = 90 k€ décaissés en année 0, récupérés en année 5.",
    objectif: "Ne pas oublier que la croissance de l’activité mobilise de la trésorerie.",
    relations: [
      ["bfr", "Même notion que le BFR du bilan fonctionnel."],
      ["flux_net_projet", "Composante du flux net."]
    ]
  },

  valeur_residuelle: {
    nom: "Valeur résiduelle nette d’impôt",
    definition: "Prix de revente estimé du bien en fin de projet, diminué de l’impôt sur la plus-value éventuelle.",
    exemple: "80 k€ en année 5.",
    objectif: "Intégrer la valeur récupérable de l’investissement en fin de vie.",
    relations: [
      ["flux_net_projet", "Encaissement de la dernière année."],
      ["plus_moins_values", "La cession génère une plus ou moins-value imposable."]
    ]
  },

  flux_net_projet: {
    nom: "Flux net de trésorerie du projet",
    definition: "Trésorerie générée (ou consommée) par le projet chaque année.",
    formule: "CAF d’exploitation − Investissement − Δ BFR + Valeur résiduelle",
    exemple: "Année 0 : −1 000 − 90 = −1 090 ; années 1 à 4 : 350 ; année 5 : 350 + 90 + 80 = 520 k€.",
    objectif: "Base de tous les critères de choix d’investissement.",
    relations: [
      ["flux_actualises", "Actualisés au coût du capital."],
      ["flux_activite", "Même logique que le tableau des flux de trésorerie."]
    ]
  },

  coef_actualisation: {
    nom: "Coefficient d’actualisation",
    definition: "Facteur qui ramène un flux futur à sa valeur d’aujourd’hui, en tenant compte du coût du capital.",
    formule: "(1 + t)⁻ⁿ  avec t le taux d’actualisation et n l’année",
    exemple: "Année 3 à 10 % : 1,1⁻³ = 0,7513.",
    objectif: "Traduire le fait qu’un euro aujourd’hui vaut plus qu’un euro demain.",
    relations: [
      ["flux_actualises", "Multiplie chaque flux net."]
    ]
  },

  flux_actualises: {
    nom: "Flux nets actualisés",
    formule: "Flux net de l’année n × (1 + t)⁻ⁿ",
    definition: "Valeur d’aujourd’hui de chaque flux futur du projet.",
    exemple: "Année 1 : 350 × 0,9091 = 318,2 k€.",
    objectif: "Rendre comparables des flux perçus à des dates différentes.",
    relations: [
      ["van", "Leur somme donne la VAN."],
      ["cumul_flux_actualises", "Leur cumul donne le délai de récupération."]
    ]
  },

  cumul_flux_actualises: {
    nom: "Cumul des flux actualisés",
    definition: "Somme progressive des flux actualisés depuis l’année 0. Le cumul devient positif l’année où l’investissement est récupéré.",
    exemple: "Négatif jusqu’en année 3 (−219,6), positif en année 4 (+19,5).",
    objectif: "Déterminer le délai de récupération du capital investi.",
    relations: [
      ["drci", "L’année où le cumul devient positif donne le DRCI."],
      ["van", "Le cumul final est égal à la VAN."]
    ]
  },

  van: {
    nom: "Valeur actuelle nette (VAN)",
    definition: "Création de valeur du projet : somme des flux nets actualisés au coût du capital, investissement déduit.",
    formule: "VAN = Σ Flux nets × (1 + t)⁻ⁿ − I₀",
    exemple: "1 432,3 − 1 090 = 342,3 k€. La VAN est positive, le projet est donc rentable.",
    objectif: "Critère de décision principal : un projet est acceptable si VAN > 0 ; entre deux projets exclusifs, on retient la VAN la plus élevée.",
    relations: [
      ["tri", "Le TRI est le taux qui annule la VAN."],
      ["indice_profitabilite", "IP = 1 + VAN / I₀."],
      ["flux_actualises", "Entre directement dans le calcul de ce poste."]
    ]
  },

  tri: {
    nom: "Taux de rentabilité interne (TRI)",
    definition: "Taux d’actualisation pour lequel la VAN est nulle. C’est le rendement intrinsèque du projet.",
    formule: "TRI = t tel que Σ Flux nets × (1 + t)⁻ⁿ = I₀",
    exemple: "Environ 21,0 %, supérieur au coût du capital de 10 %, ce qui rend le projet acceptable.",
    objectif: "Comparer la rentabilité du projet au coût du capital : on investit si TRI > taux d’actualisation.",
    relations: [
      ["van", "Taux qui annule la VAN."]
    ]
  },

  indice_profitabilite: {
    nom: "Indice de profitabilité (IP)",
    definition: "Valeur actuelle créée pour 1 € investi.",
    formule: "IP = Σ Flux actualisés ÷ I₀ = 1 + VAN ÷ I₀",
    exemple: "1 432,3 ÷ 1 090 = 1,31 : chaque euro investi rapporte 1,31 € actualisé.",
    objectif: "Comparer des projets de tailles différentes ; acceptable si IP > 1.",
    relations: [
      ["van", "Se déduit de la VAN."]
    ]
  },

  drci: {
    nom: "Délai de récupération du capital investi (DRCI)",
    definition: "Temps nécessaire pour que le cumul des flux actualisés rembourse l’investissement initial.",
    formule: "Année où le cumul devient positif, interpolée linéairement",
    exemple: "3 + 219,6 ÷ 239,1 ≈ 3,92 ans (environ 3 ans et 11 mois).",
    objectif: "Critère de risque et de liquidité : plus le délai est court, moins le projet est risqué.",
    relations: [
      ["cumul_flux_actualises", "Se lit sur le cumul des flux actualisés."]
    ]
  },

  /* ======================= RATIOS ======================= */

  rentabilite_financiere: {
    nom: "Rentabilité financière (ROE)",
    definition: "Rentabilité des capitaux investis par les actionnaires.",
    formule: "Résultat net ÷ Capitaux propres",
    exemple: "585 ÷ 3 285 = 17,8 %.",
    objectif: "Mesurer ce que rapporte un euro de fonds propres. À comparer au rendement attendu par les actionnaires.",
    relations: [
      ["resultat_net", "Placé au numérateur du ratio."],
      ["capitaux_propres", "Placé au dénominateur du ratio."],
      ["rentabilite_economique", "Effet de levier : Rf > Re si la dette coûte moins que la rentabilité économique."]
    ]
  },

  rentabilite_economique: {
    nom: "Rentabilité économique",
    definition: "Rentabilité de l’ensemble des capitaux investis dans l’exploitation, quel que soit leur mode de financement.",
    formule: "Résultat d’exploitation ÷ Actif économique (Immobilisations + BFRE)",
    exemple: "880 ÷ (3 700 + 980) = 18,8 % avant impôt (14,1 % après IS à 25 %).",
    objectif: "Juger la performance de l’outil économique. Se compare au coût de la dette pour expliquer l’effet de levier.",
    relations: [
      ["resultat_exploitation", "Placé au numérateur du ratio."],
      ["total_actif_immo", "Composante de l’actif économique."],
      ["bfre", "Composante de l’actif économique."],
      ["rentabilite_financiere", "Liée par l’effet de levier financier."]
    ]
  },

  taux_marge_ebe: {
    nom: "Taux de marge d’EBE",
    definition: "Part du chiffre d’affaires qui se transforme en excédent brut d’exploitation.",
    formule: "EBE ÷ Chiffre d’affaires HT",
    exemple: "1 280 ÷ 8 000 = 16,0 %.",
    objectif: "Mesurer la profitabilité opérationnelle ; à comparer aux concurrents du secteur.",
    relations: [
      ["ebe", "Placé au numérateur du ratio."],
      ["chiffre_affaires", "Placé au dénominateur du ratio."]
    ]
  },

  taux_va: {
    nom: "Taux de valeur ajoutée",
    definition: "Part du chiffre d’affaires correspondant à la richesse créée par l’entreprise.",
    formule: "Valeur ajoutée ÷ Chiffre d’affaires HT",
    exemple: "3 370 ÷ 8 000 = 42,1 %.",
    objectif: "Mesurer le degré d’intégration : plus il est élevé, plus l’entreprise réalise elle-même sa production.",
    relations: [
      ["valeur_ajoutee", "Placé au numérateur du ratio."],
      ["chiffre_affaires", "Placé au dénominateur du ratio."]
    ]
  },

  delai_clients: {
    nom: "Délai moyen de paiement des clients",
    definition: "Nombre moyen de jours entre la vente et l’encaissement.",
    formule: "(Créances clients ÷ CA TTC) × 360",
    exemple: "1 600 ÷ (8 000 × 1,2) × 360 = 60 jours.",
    objectif: "Piloter le crédit client et son impact sur le BFR (la loi LME plafonne en général à 60 jours).",
    relations: [
      ["creances_clients", "Placé au numérateur du ratio."],
      ["chiffre_affaires", "Dénominateur (converti en TTC)."],
      ["bfre", "Un allongement augmente le BFRE."]
    ]
  },

  delai_fournisseurs: {
    nom: "Délai moyen de paiement des fournisseurs",
    definition: "Nombre moyen de jours entre l’achat et le paiement au fournisseur.",
    formule: "(Dettes fournisseurs ÷ Achats TTC) × 360",
    exemple: "1 100 ÷ ((1 200 + 2 000 + 1 500) × 1,2) × 360 ≈ 70 jours.",
    objectif: "Un délai fournisseurs long finance le cycle d’exploitation, mais peut dégrader la relation fournisseur.",
    relations: [
      ["dettes_fournisseurs", "Placé au numérateur du ratio."],
      ["bfre", "Un allongement diminue le BFRE."]
    ]
  },

  rotation_stocks: {
    nom: "Durée moyenne de stockage",
    definition: "Nombre moyen de jours pendant lesquels les marchandises et matières restent en stock.",
    formule: "(Stock moyen ÷ Coût des achats consommés) × 360",
    exemple: "900 ÷ (1 250 + 2 030) × 360 ≈ 99 jours.",
    objectif: "Identifier un sur-stockage coûteux en trésorerie ou un risque d’obsolescence.",
    relations: [
      ["stocks", "Placé au numérateur du ratio."],
      ["bfre", "Un stockage plus long augmente le BFRE."]
    ]
  },

  autonomie_financiere: {
    nom: "Ratio d’autonomie financière",
    definition: "Part des capitaux propres dans le financement total de l’entreprise.",
    formule: "Capitaux propres ÷ Total du passif",
    exemple: "3 285 ÷ 6 850 = 48,0 %.",
    objectif: "Mesurer l’indépendance vis-à-vis des créanciers. Un ratio supérieur à 20–30 % est généralement attendu.",
    relations: [
      ["capitaux_propres", "Placé au numérateur du ratio."],
      ["total_passif", "Placé au dénominateur du ratio."]
    ]
  },

  gearing: {
    nom: "Gearing (taux d’endettement net)",
    definition: "Poids de la dette nette par rapport aux fonds propres.",
    formule: "(Dettes financières − Trésorerie active) ÷ Capitaux propres",
    exemple: "(1 800 − 400) ÷ 3 285 = 42,6 %.",
    objectif: "Mesurer le risque financier ; les banques s’inquiètent souvent au-delà de 100 %.",
    relations: [
      ["dettes_financieres", "Base de la dette nette."],
      ["capitaux_propres", "Placé au dénominateur du ratio."]
    ]
  },

  couverture_emplois_stables: {
    nom: "Ratio de couverture des emplois stables",
    definition: "Capacité des ressources stables à financer les emplois stables.",
    formule: "Ressources stables ÷ Emplois stables",
    exemple: "6 550 ÷ 5 200 = 1,26.",
    objectif: "Vérifier l’équilibre financier minimum : le ratio doit être supérieur à 1 (FRNG positif).",
    relations: [
      ["ressources_stables", "Placé au numérateur du ratio."],
      ["emplois_stables", "Placé au dénominateur du ratio."],
      ["frng", "Un ratio supérieur à 1 signifie que le FRNG est positif."]
    ]
  },

  capacite_remboursement: {
    nom: "Capacité de remboursement",
    definition: "Nombre d’années de CAF nécessaires pour rembourser l’ensemble des dettes financières.",
    formule: "Dettes financières ÷ CAF",
    exemple: "1 800 ÷ 945 = 1,9 an.",
    objectif: "Critère bancaire majeur : on considère en général qu’il ne doit pas dépasser 3 à 4 ans.",
    relations: [
      ["dettes_financieres", "Placé au numérateur du ratio."],
      ["caf", "Placé au dénominateur du ratio."]
    ]
  },

  liquidite_generale: {
    nom: "Ratio de liquidité générale",
    definition: "Capacité de l’actif circulant à couvrir les dettes à court terme.",
    formule: "Actif circulant ÷ Dettes à court terme",
    exemple: "3 150 ÷ (1 100 + 450 + 30 + 20 + 200) = 1,75.",
    objectif: "Mesurer la solvabilité à court terme ; un ratio supérieur à 1 est attendu.",
    relations: [
      ["total_actif_circ", "Placé au numérateur du ratio."],
      ["dettes_fournisseurs", "Principale dette à court terme."]
    ]
  },

  /* ======================= TABLEAU D'EMPRUNT ======================= */

  montant_emprunte: {
    nom: "Montant emprunté (capital initial)",
    definition: "Somme mise à disposition par le prêteur à la signature du contrat. C’est le capital que l’entreprise devra rembourser, en plus des intérêts.",
    exemple: "Avec les paramètres par défaut : 500 000 €, qui correspondent aux 500 k€ d’emprunts souscrits par la Société Exemple SA pendant l’exercice.",
    objectif: "Financer un investissement ou un besoin durable sans mobiliser les fonds propres.",
    relations: [
      ["emissions_emprunts", "L’encaissement du capital emprunté figure dans les flux de financement."],
      ["dettes_financieres", "Le capital restant dû est inscrit au passif du bilan."],
      ["crd_debut", "Le capital restant dû de la première période est égal au montant emprunté."]
    ]
  },

  taux_interet: {
    nom: "Taux d’intérêt",
    definition: "Rémunération du prêteur, exprimée en pourcentage annuel du capital restant dû. Pour des remboursements semestriels, trimestriels ou mensuels, on utilise ici le taux proportionnel : taux annuel divisé par le nombre de périodes dans l’année.",
    formule: "Taux par période = Taux annuel ÷ Nombre de périodes par an",
    exemple: "Avec les paramètres par défaut : 4 % par an ; en remboursement mensuel, le taux serait de 4 % ÷ 12 = 0,333 % par mois.",
    objectif: "Déterminer le coût du financement. Il se compare à la rentabilité économique pour juger l’intérêt de s’endetter (effet de levier).",
    relations: [
      ["interets_emprunt", "Les intérêts de chaque période sont calculés avec ce taux."],
      ["rentabilite_financiere", "L’effet de levier dépend de l’écart entre rentabilité économique et taux d’intérêt."]
    ]
  },

  duree_emprunt: {
    nom: "Durée de l’emprunt",
    definition: "Nombre d’années pendant lesquelles l’emprunt est remboursé. Multipliée par le nombre de périodes par an, elle donne le nombre d’échéances.",
    formule: "Nombre d’échéances = Durée en années × Nombre de périodes par an",
    exemple: "Avec les paramètres par défaut : 5 ans en remboursement annuel, soit 5 échéances.",
    objectif: "Adapter le rythme de remboursement à la durée de vie de l’investissement financé et à la capacité de remboursement de l’entreprise.",
    relations: [
      ["capacite_remboursement", "Les banques comparent la dette à la CAF : une durée longue allège les échéances."],
      ["cout_total_credit", "Plus la durée est longue, plus le total des intérêts est élevé."]
    ]
  },

  emprunt_annuites_constantes: {
    nom: "Remboursement par annuités constantes",
    definition: "L’entreprise verse la même somme à chaque échéance. Au début, l’annuité contient surtout des intérêts ; au fil du temps, la part de capital remboursé augmente pendant que les intérêts diminuent. C’est la modalité la plus courante pour les prêts bancaires.",
    formule: "Annuité = C × i ÷ (1 − (1 + i)⁻ⁿ)\nIntérêts = Capital restant dû × i\nAmortissement = Annuité − Intérêts",
    exemple: "Avec les paramètres par défaut : 500 000 × 0,04 ÷ (1 − 1,04⁻⁵) = 112 313,56 € par an ; coût total des intérêts 61 567,78 €.",
    objectif: "Offrir des échéances régulières et prévisibles, faciles à intégrer dans un budget de trésorerie.",
    relations: [
      ["annuite_emprunt", "L’annuité est identique à chaque période."],
      ["amortissement_emprunt", "L’amortissement augmente à chaque période."],
      ["emprunt_amortissement_constant", "Coûte un peu plus d’intérêts que les amortissements constants, car le capital est remboursé plus lentement au début."]
    ]
  },

  emprunt_amortissement_constant: {
    nom: "Remboursement par amortissements constants",
    definition: "L’entreprise rembourse la même part de capital à chaque échéance. Les intérêts, calculés sur un capital restant dû qui diminue, baissent régulièrement : les annuités sont donc décroissantes.",
    formule: "Amortissement = C ÷ n\nIntérêts = Capital restant dû × i\nAnnuité = Amortissement + Intérêts",
    exemple: "Avec les paramètres par défaut : 100 000 € remboursés chaque année ; la première annuité vaut 120 000 €, la dernière 104 000 € ; coût total des intérêts 60 000 €.",
    objectif: "Réduire rapidement l’endettement et le coût total du crédit, au prix d’échéances élevées au début du prêt.",
    relations: [
      ["amortissement_emprunt", "L’amortissement est identique à chaque période."],
      ["annuite_emprunt", "Les annuités diminuent à chaque période."],
      ["emprunt_annuites_constantes", "Modalité la moins coûteuse des deux en intérêts."]
    ]
  },

  emprunt_in_fine: {
    nom: "Remboursement in fine",
    definition: "L’entreprise ne paie que les intérêts pendant toute la durée du prêt et rembourse la totalité du capital à la dernière échéance.",
    formule: "Intérêts = C × i à chaque période\nAmortissement = 0, sauf à la dernière échéance où il est égal à C",
    exemple: "Avec les paramètres par défaut : 20 000 € d’intérêts par an, puis 520 000 € la cinquième année ; coût total des intérêts 100 000 €.",
    objectif: "Préserver la trésorerie pendant la durée du prêt, par exemple lorsque l’investissement financé ne produira ses flux qu’à terme ou sera revendu. C’est la modalité la plus coûteuse en intérêts et la plus risquée, car tout le capital est dû en une fois.",
    relations: [
      ["interets_emprunt", "Les intérêts restent constants puisque le capital restant dû ne baisse pas."],
      ["cout_total_credit", "Coût total le plus élevé des trois modalités."],
      ["remboursements_emprunts", "Aucun remboursement de capital avant la dernière année."]
    ]
  },

  crd_debut: {
    nom: "Capital restant dû en début de période",
    definition: "Partie du capital emprunté qui n’a pas encore été remboursée au début de l’échéance. C’est sur ce montant que sont calculés les intérêts de la période.",
    formule: "Capital restant dû en début de période = Capital restant dû en fin de période précédente",
    exemple: "Avec les paramètres par défaut, en annuités constantes : 500 000 € la première année, 407 686,44 € la deuxième.",
    objectif: "Servir de base au calcul des intérêts.",
    relations: [
      ["interets_emprunt", "Les intérêts sont égaux au capital restant dû multiplié par le taux."],
      ["crd_fin", "Le capital restant dû en fin de période devient celui du début de la période suivante."]
    ]
  },

  interets_emprunt: {
    nom: "Intérêts de la période",
    definition: "Rémunération versée au prêteur pour la période. Ils constituent une charge financière au compte de résultat et sont déductibles du résultat imposable.",
    formule: "Intérêts = Capital restant dû en début de période × Taux par période",
    exemple: "Avec les paramètres par défaut : 500 000 × 4 % = 20 000 € la première année, quelle que soit la modalité.",
    objectif: "Mesurer le coût du financement pour chaque période.",
    relations: [
      ["charges_financieres", "Les intérêts sont comptabilisés en charges financières."],
      ["crd_debut", "Calculés sur le capital restant dû."],
      ["cout_total_credit", "Leur somme forme le coût total du crédit."]
    ]
  },

  amortissement_emprunt: {
    nom: "Amortissement de l’emprunt (capital remboursé)",
    definition: "Part de l’échéance qui rembourse le capital. Ce n’est pas une charge : elle diminue la dette au passif du bilan. Attention à ne pas la confondre avec l’amortissement d’une immobilisation.",
    formule: "Amortissement = Annuité − Intérêts",
    exemple: "Avec les paramètres par défaut, en annuités constantes : 112 313,56 − 20 000 = 92 313,56 € la première année.",
    objectif: "Suivre le rythme de désendettement.",
    relations: [
      ["remboursements_emprunts", "Figure dans les remboursements d’emprunts du tableau de financement et du tableau des flux."],
      ["dettes_financieres", "Diminue les dettes financières du bilan."],
      ["crd_fin", "Capital restant dû en fin de période = début − amortissement."]
    ]
  },

  annuite_emprunt: {
    nom: "Annuité (échéance)",
    definition: "Somme totale versée au prêteur à chaque échéance : intérêts et remboursement de capital. On parle d’annuité pour une échéance annuelle, de mensualité pour une échéance mensuelle.",
    formule: "Annuité = Intérêts + Amortissement",
    exemple: "Avec les paramètres par défaut : 112 313,56 € par an en annuités constantes.",
    objectif: "Connaître le décaissement réel à prévoir dans le budget de trésorerie.",
    relations: [
      ["interets_emprunt", "Première composante de l’annuité."],
      ["amortissement_emprunt", "Seconde composante de l’annuité."],
      ["flux_financement", "Les remboursements de capital et les intérêts pèsent sur la trésorerie."]
    ]
  },

  crd_fin: {
    nom: "Capital restant dû en fin de période",
    definition: "Capital qui reste à rembourser après l’échéance. Il est nul après la dernière échéance.",
    formule: "Capital restant dû en fin de période = Capital restant dû en début de période − Amortissement",
    exemple: "Avec les paramètres par défaut, en annuités constantes : 500 000 − 92 313,56 = 407 686,44 € à la fin de la première année.",
    objectif: "Indiquer la dette envers le prêteur à chaque date ; c’est le montant inscrit au bilan.",
    relations: [
      ["dettes_financieres", "Montant de l’emprunt inscrit au passif à la clôture."],
      ["crd_debut", "Devient le capital restant dû du début de la période suivante."]
    ]
  },

  cout_total_credit: {
    nom: "Coût total du crédit",
    definition: "Somme de tous les intérêts payés sur la durée de l’emprunt (hors frais de dossier et assurance).",
    formule: "Coût total du crédit = Σ Intérêts = Total des annuités − Montant emprunté",
    exemple: "Avec les paramètres par défaut : 61 567,78 € en annuités constantes, 60 000 € en amortissements constants et 100 000 € in fine.",
    objectif: "Comparer le coût de différentes offres de financement ou de différentes modalités de remboursement.",
    relations: [
      ["interets_emprunt", "Somme des intérêts de toutes les périodes."],
      ["total_annuites", "Total des annuités − montant emprunté."]
    ]
  },

  total_annuites: {
    nom: "Total des annuités versées",
    definition: "Montant total décaissé au profit du prêteur sur toute la durée de l’emprunt.",
    formule: "Total des annuités = Montant emprunté + Coût total du crédit",
    exemple: "Avec les paramètres par défaut, en annuités constantes : 5 × 112 313,56 = 561 567,78 €.",
    objectif: "Mesurer l’effort de trésorerie total que représente l’emprunt.",
    relations: [
      ["cout_total_credit", "Total des annuités − capital emprunté."],
      ["montant_emprunte", "Composante du total."]
    ]
  }
};
