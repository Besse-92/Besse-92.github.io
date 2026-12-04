/* ==========================================================================
   Jeu de gestion : secteurs, zones, formes juridiques et hypothèses.
   Les valeurs de référence sont des ordres de grandeur pour une petite
   entreprise du secteur arrivée à maturité dans une ville moyenne. Le jeu les
   ajuste selon la zone, la taille du local, l'équipement et les choix du
   joueur. Elles sont affichées au joueur dans l'écran « Hypothèses ».
   ========================================================================== */
window.JEU_DONNEES = {
  SMIC_MENSUEL: 1867.02,   // brut, 35 h, depuis le 1er juin 2026
  hypotheses: {
    tauxEmprunt: 0.045,          // taux d'un prêt professionnel sur 5 ans (hypothèse du jeu)
    tauxDecouvert: 0.09,         // taux annuel du découvert autorisé (hypothèse du jeu)
    cotisSalariales: 0.22,       // part salariale, ordre de grandeur pour un non-cadre
    cotisTNS: 0.42,              // cotisations d'un gérant majoritaire, en % de sa rémunération
    cotisAssimile: 0.42,         // cotisations patronales d'un président de SAS ou de SA
    isTauxReduit: 0.15, isPlafondReduit: 42500, isTaux: 0.25,
    fraisConstitution: 1200,     // greffe, annonce légale, formalités (ordre de grandeur)
    moisDepotGarantie: 3
  },
  // Taux de cotisations patronales selon le salaire, après réduction générale (ordre de grandeur)
  tauxPatronal(brut, smic) {
    const r = brut / smic;
    if (r <= 1) return 0.10;
    if (r >= 3) return 0.42;
    if (r <= 1.6) return 0.10 + (r - 1) / 0.6 * 0.18;
    return 0.28 + (r - 1.6) / 1.4 * 0.14;
  },

  secteurs: {
    boulangerie: {
      nom: "Boulangerie-pâtisserie", court: "boulangerie",
      description: "Fabrication et vente de pain, viennoiseries et pâtisseries à une clientèle de particuliers.",
      caRef: 380000, effRef: 5, tauxAchat: 0.30, tva: 0.055, elasticite: 1.6,
      stockable: false, b2b: false, delaiClientsDefaut: 0,
      compteVente: "701", compteAchat: "601", libelleVente: "Ventes de pains et pâtisseries", libelleAchat: "Farine, beurre, œufs et autres matières premières",
      saison: [0.95, 0.95, 0.98, 1.02, 1.02, 1.0, 0.92, 0.85, 1.0, 1.02, 1.02, 1.2],
      loyerRef: 2200, salaireRef: 1950,
      equipement: { compte: "2154", libelle: "Fours, pétrin et chambre froide", duree: 8, prix: { basique: 45000, standard: 80000, haut: 130000 } },
      agencement: 40000, vehicule: false,
      charges: { energie: 1500, assurance: 260, honoraires: 380, telecom: 60, banque: 60 },
      postes: ["Boulanger", "Pâtissier", "Vendeur en boulangerie"],
      mots: { lieu: "la boutique", machine: "le four", clients: "les clients", stock: "les matières premières" }
    },
    restaurant: {
      nom: "Restaurant traditionnel", court: "restaurant",
      description: "Restauration assise le midi et le soir, avec une cuisine faite sur place.",
      caRef: 480000, effRef: 6, tauxAchat: 0.30, tva: 0.10, elasticite: 1.4,
      stockable: false, b2b: false, delaiClientsDefaut: 0,
      compteVente: "706", compteAchat: "601", libelleVente: "Repas servis", libelleAchat: "Achats de denrées",
      saison: [0.85, 0.9, 0.98, 1.02, 1.08, 1.1, 1.0, 0.82, 1.02, 1.0, 0.98, 1.15],
      loyerRef: 2800, salaireRef: 2000,
      equipement: { compte: "2154", libelle: "Équipement de cuisine professionnelle", duree: 8, prix: { basique: 60000, standard: 100000, haut: 160000 } },
      agencement: 60000, vehicule: false,
      charges: { energie: 1400, assurance: 300, honoraires: 400, telecom: 60, banque: 80 },
      postes: ["Cuisinier", "Commis de cuisine", "Serveur"],
      mots: { lieu: "la salle", machine: "la chambre froide", clients: "les clients", stock: "les denrées" }
    },
    commerce: {
      nom: "Boutique de vêtements", court: "boutique",
      description: "Achat et revente de vêtements et d’accessoires dans une boutique de centre-ville.",
      caRef: 300000, effRef: 3, tauxAchat: 0.40, tva: 0.20, elasticite: 2.0,
      stockable: true, stockCibleDefaut: 8, b2b: false, delaiClientsDefaut: 0,
      compteVente: "707", compteAchat: "607", libelleVente: "Ventes de vêtements", libelleAchat: "Achats de marchandises",
      saison: [1.15, 0.8, 0.9, 1.0, 1.0, 1.05, 1.15, 0.8, 1.0, 0.95, 1.05, 1.35],
      loyerRef: 2300, salaireRef: 1950,
      equipement: { compte: "2184", libelle: "Mobilier, cabines et caisse", duree: 8, prix: { basique: 20000, standard: 35000, haut: 60000 } },
      agencement: 35000, vehicule: false,
      charges: { energie: 450, assurance: 220, honoraires: 350, telecom: 60, banque: 90 },
      postes: ["Vendeur", "Responsable de rayon"],
      mots: { lieu: "la boutique", machine: "le système d’encaissement", clients: "les clients", stock: "le stock de vêtements" }
    },
    agence: {
      nom: "Agence de communication et web", court: "agence",
      description: "Création de sites, d’identités visuelles et de campagnes pour des entreprises clientes.",
      caRef: 360000, effRef: 5, tauxAchat: 0.15, tva: 0.20, elasticite: 1.2,
      stockable: false, b2b: true, delaiClientsDefaut: 45,
      compteVente: "706", compteAchat: "604", libelleVente: "Prestations facturées aux clients", libelleAchat: "Sous-traitance (développeurs, photographes)",
      saison: [0.9, 1.0, 1.05, 1.05, 1.0, 1.05, 0.9, 0.6, 1.1, 1.1, 1.1, 1.0],
      loyerRef: 1500, salaireRef: 2900,
      equipement: { compte: "2183", libelle: "Ordinateurs, écrans et logiciels", duree: 3, prix: { basique: 12000, standard: 20000, haut: 35000 } },
      agencement: 15000, vehicule: false,
      charges: { energie: 200, assurance: 180, honoraires: 400, telecom: 150, banque: 50 },
      postes: ["Développeur web", "Graphiste", "Chef de projet"],
      mots: { lieu: "les bureaux", machine: "le serveur", clients: "les entreprises clientes", stock: "les projets en cours" }
    },
    batiment: {
      nom: "Plomberie et chauffage", court: "entreprise",
      description: "Installation, dépannage et rénovation de plomberie et de chauffage chez les particuliers et les entreprises.",
      caRef: 480000, effRef: 5, tauxAchat: 0.35, tva: 0.10, elasticite: 1.3,
      stockable: false, b2b: true, delaiClientsDefaut: 30,
      compteVente: "704", compteAchat: "601", libelleVente: "Travaux facturés", libelleAchat: "Achats de matériaux et fournitures",
      saison: [1.15, 1.1, 1.0, 0.95, 0.95, 0.95, 0.9, 0.7, 1.0, 1.05, 1.1, 1.15],
      loyerRef: 1200, salaireRef: 2300,
      equipement: { compte: "2154", libelle: "Outillage et matériel de chantier", duree: 5, prix: { basique: 20000, standard: 35000, haut: 55000 } },
      agencement: 8000, vehicule: true,
      charges: { energie: 300, assurance: 450, honoraires: 380, telecom: 120, banque: 60 },
      postes: ["Plombier chauffagiste", "Apprenti plombier", "Technicien de maintenance"],
      mots: { lieu: "le dépôt", machine: "l’utilitaire", clients: "les clients", stock: "les matériaux" }
    },
    coiffure: {
      nom: "Salon de coiffure", court: "salon",
      description: "Coupe, couleur et soins pour une clientèle de quartier, avec vente de quelques produits.",
      caRef: 190000, effRef: 3, tauxAchat: 0.10, tva: 0.20, elasticite: 1.3,
      stockable: false, b2b: false, delaiClientsDefaut: 0,
      compteVente: "706", compteAchat: "601", libelleVente: "Prestations de coiffure", libelleAchat: "Produits de coiffure",
      saison: [0.9, 0.9, 1.0, 1.0, 1.05, 1.1, 1.05, 0.85, 1.0, 1.0, 1.0, 1.15],
      loyerRef: 1400, salaireRef: 1900,
      equipement: { compte: "2184", libelle: "Fauteuils, bacs et miroirs", duree: 8, prix: { basique: 15000, standard: 25000, haut: 45000 } },
      agencement: 25000, vehicule: false,
      charges: { energie: 350, assurance: 150, honoraires: 300, telecom: 50, banque: 50 },
      postes: ["Coiffeur", "Coloriste"],
      mots: { lieu: "le salon", machine: "le bac à shampoing", clients: "les clients", stock: "les produits" }
    },
    ecommerce: {
      nom: "Boutique en ligne", court: "boutique en ligne",
      description: "Vente d’articles de maison sur un site internet, avec expédition dans toute la France.",
      caRef: 450000, effRef: 3, tauxAchat: 0.45, tva: 0.20, elasticite: 2.2,
      stockable: true, stockCibleDefaut: 6, b2b: false, delaiClientsDefaut: 0, national: true, marketingFort: true,
      compteVente: "707", compteAchat: "607", libelleVente: "Ventes en ligne", libelleAchat: "Achats de marchandises",
      saison: [1.0, 0.85, 0.9, 0.95, 0.95, 0.9, 0.9, 0.85, 0.95, 1.0, 1.35, 1.4],
      loyerRef: 900, salaireRef: 2200, transport: 0.06,
      equipement: { compte: "2183", libelle: "Site marchand, ordinateurs et matériel d’entrepôt", duree: 3, prix: { basique: 15000, standard: 25000, haut: 45000 } },
      agencement: 6000, vehicule: false,
      charges: { energie: 200, assurance: 150, honoraires: 380, telecom: 250, banque: 300 },
      postes: ["Préparateur de commandes", "Chargé de marketing digital", "Service client"],
      mots: { lieu: "l’entrepôt", machine: "le site internet", clients: "les clients", stock: "le stock" }
    }
  },

  zones: {
    idf: { nom: "Île-de-France", demande: 1.15, prix: 1.12, loyer: 2.0, salaire: 1.1 },
    metropole: { nom: "Grande métropole régionale", demande: 1.05, prix: 1.05, loyer: 1.35, salaire: 1.03 },
    moyenne: { nom: "Ville moyenne", demande: 1, prix: 1, loyer: 1, salaire: 1 },
    rurale: { nom: "Bourg ou zone rurale", demande: 0.75, prix: 0.95, loyer: 0.55, salaire: 0.98 }
  },

  locaux: {
    petit: { nom: "Petit local", demande: 0.8, capacite: 0.8, loyer: 0.7 },
    moyen: { nom: "Local moyen", demande: 1, capacite: 1, loyer: 1 },
    grand: { nom: "Grand local", demande: 1.2, capacite: 1.25, loyer: 1.45 }
  },

  equipements: {
    basique: { nom: "Basique", capacite: 0.88, qualite: 0.92 },
    standard: { nom: "Standard", capacite: 1, qualite: 1 },
    haut: { nom: "Haut de gamme", capacite: 1.12, qualite: 1.08 }
  },

  // Règles issues du cours de droit des sociétés
  formes: {
    EURL: { nom: "EURL", titres: "parts sociales", minAssocies: 1, maxAssocies: 1, capitalMin: 1, liberationMin: 0.2, dirigeant: "gérant" },
    SARL: { nom: "SARL", titres: "parts sociales", minAssocies: 2, maxAssocies: 100, capitalMin: 1, liberationMin: 0.2, dirigeant: "gérant" },
    SASU: { nom: "SASU", titres: "actions", minAssocies: 1, maxAssocies: 1, capitalMin: 1, liberationMin: 0.5, dirigeant: "président" },
    SAS: { nom: "SAS", titres: "actions", minAssocies: 2, maxAssocies: 1000, capitalMin: 1, liberationMin: 0.5, dirigeant: "président" },
    SA: { nom: "SA", titres: "actions", minAssocies: 2, maxAssocies: 1000, capitalMin: 37000, liberationMin: 0.5, dirigeant: "directeur général" }
  },

  // Fonctions débloquées par les modules de cours terminés
  deblocages: {
    embauche: { nom: "Recruter vous-même", module: ["droit", "embauche"], titre: "Recruter et embaucher" },
    rupture: { nom: "Mettre fin à un contrat", module: ["droit", "rupture"], titre: "La fin du contrat de travail" },
    heuresSup: { nom: "Heures supplémentaires", module: ["droit", "temps"], titre: "Temps de travail et congés" },
    investissement: { nom: "Investir dans du matériel", module: ["comptabilite", "immobilisations"], titre: "Immobilisations" },
    emprunt: { nom: "Emprunter en cours d’année", module: ["comptabilite", "financement"], titre: "Capitaux et emprunts" },
    delais: { nom: "Délais de paiement", module: ["comptabilite", "produits"], titre: "Ventes et produits" },
    compteCourant: { nom: "Apport en compte courant", module: ["droit", "fonctionnement"], titre: "Faire vivre la société" },
    formation: { nom: "Former l’équipe", module: ["management", "equipe"], titre: "Animer une équipe" },
    primes: { nom: "Primes exceptionnelles", module: ["management", "humaines"], titre: "Relations humaines et motivation" },
    marketing: { nom: "Budget marketing", module: ["management", "strategie"], titre: "Analyse stratégique" }
  },

  noms: {
    debut: ["Atelier", "Maison", "Studio", "Comptoir", "Les Ateliers", "Groupe", "Fabrique"],
    fin: ["Lumen", "Aurore", "Cèdre", "Horizon", "Opale", "Garance", "Boréal", "Sorbier", "Azur", "Ardoise", "Mistral", "Vermeil"]
  },
  prenoms: ["Camille", "Louis", "Inès", "Hugo", "Léa", "Nathan", "Chloé", "Yanis", "Manon", "Théo", "Sarah", "Lucas", "Jade", "Adam", "Emma", "Rayan", "Zoé", "Noah", "Lina", "Gabriel", "Alice", "Sacha", "Nora", "Malik"],
  noms_famille: ["Martin", "Bernard", "Dubois", "Moreau", "Laurent", "Garcia", "Roux", "Fournier", "Girard", "Bonnet", "Mercier", "Benali", "Lefèvre", "Fontaine", "Nguyen", "Perrin", "Morel", "Diallo", "Robin", "Masson"],
  mois: ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"]
};
