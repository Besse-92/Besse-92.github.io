/* ==========================================================================
   Contrôle de gestion : données des exercices, trois par méthode.
   Les corrections sont calculées par js/controle.js à partir de ces données.
   ========================================================================== */
window.CONTROLE_EXERCICES = {
  "couts-complets": [
    {
      entreprise: "Chocolaterie Aubert",
      presentation: [
        "La Chocolaterie Aubert fabrique des tablettes de chocolat noir à partir de fèves de cacao. Le responsable souhaite connaître le coût de revient d’une tablette pour le mois de mars.",
        "Données du mois de mars :"
      ],
      matieres: [{ nom: "Fèves de cacao", unite: "kg", si: { q: 500, v: 4200 }, achat: { q: 2500, pu: 8.4 } }],
      appro: { uo: "kg de matière achetée", cout: 0.6 },
      atelier: { nom: "Atelier", uo: "heure machine", cout: 35 },
      distribution: { uo: "100 € de chiffre d’affaires", cout: 4 },
      produits: [
        { nom: "Tablettes", unite: "tablettes", conso: [2400], mod: { h: 1200, taux: 22 }, uoAtelier: 800, production: 47350, si: null, ventes: { q: 47350, pu: 2.5 } }
      ]
    },
    {
      entreprise: "Atelier Fontaine",
      presentation: [
        "L’Atelier Fontaine fabrique des tables et des chaises en chêne. Les deux produits consomment la même matière, le bois, acheté au mètre cube.",
        "Données du trimestre :"
      ],
      matieres: [{ nom: "Bois de chêne", unite: "m³", si: { q: 40, v: 26000 }, achat: { q: 160, pu: 700 } }],
      appro: { uo: "m³ de bois acheté", cout: 50 },
      atelier: { nom: "Atelier", uo: "heure machine", cout: 40 },
      distribution: { uo: "100 € de chiffre d’affaires", cout: 3 },
      produits: [
        { nom: "Tables", unite: "tables", conso: [90], mod: { h: 1500, taux: 25 }, uoAtelier: 600, production: 300, si: { q: 50, v: 20850 }, ventes: { q: 280, pu: 650 } },
        { nom: "Chaises", unite: "chaises", conso: [70], mod: { h: 2000, taux: 25 }, uoAtelier: 900, production: 1200, si: { q: 200, v: 22500 }, ventes: { q: 1100, pu: 180 } }
      ]
    },
    {
      entreprise: "Savonnerie Lavande",
      presentation: [
        "La Savonnerie Lavande fabrique des pains de savon et des pots de crème à partir de deux matières : l’huile d’olive et le beurre de karité.",
        "Données du mois d’avril :"
      ],
      matieres: [
        { nom: "Huile d’olive", unite: "litres", si: { q: 1000, v: 4600 }, achat: { q: 4000, pu: 4.8 } },
        { nom: "Beurre de karité", unite: "kg", si: { q: 200, v: 2300 }, achat: { q: 800, pu: 11.75 } }
      ],
      appro: { uo: "litre ou kg de matière achetée", cout: 0.25 },
      atelier: { nom: "Atelier", uo: "heure machine", cout: 30 },
      distribution: { uo: "100 € de chiffre d’affaires", cout: 5 },
      produits: [
        { nom: "Savon", unite: "pains", conso: [3000, 300], mod: { h: 900, taux: 20 }, uoAtelier: 500, production: 21000, si: { q: 3000, v: 7110 }, ventes: { q: 22000, pu: 4.2 } },
        { nom: "Crème", unite: "pots", conso: [1250, 500], mod: { h: 1100, taux: 20 }, uoAtelier: 400, production: 7100, si: { q: 900, v: 5450 }, ventes: { q: 7500, pu: 12 } }
      ]
    }
  ],

  centres: [
    {
      entreprise: "Imprimerie Vidal",
      presentation: [
        "L’Imprimerie Vidal répartit ses charges indirectes entre deux centres auxiliaires (Personnel et Entretien) et quatre centres principaux. Le contrôleur de gestion vous confie le tableau de répartition du mois de mai."
      ],
      centres: { aux: ["Personnel", "Entretien"], princ: ["Approvisionnement", "Impression", "Façonnage", "Distribution"] },
      charges: [
        { nom: "Charges de personnel", montant: 60000, cles: [10, 10, 10, 40, 20, 10] },
        { nom: "Fournitures et énergie", montant: 30000, cles: [0, 20, 10, 40, 20, 10] },
        { nom: "Services extérieurs", montant: 20000, cles: [10, 10, 20, 20, 20, 20] },
        { nom: "Dotations aux amortissements", montant: 40000, cles: [0, 10, 10, 50, 20, 10] }
      ],
      secondaire: { mode: "cascade", cles: {
        Personnel: [0, 10, 10, 40, 20, 20],
        Entretien: [0, 0, 10, 50, 30, 10]
      } },
      uo: {
        Approvisionnement: { nature: "kg de papier acheté", n: 24600 },
        Impression: { nature: "heure machine", n: 2420 },
        Façonnage: { nature: "heure de main-d’œuvre directe", n: 1520 },
        Distribution: { nature: "100 € de chiffre d’affaires", n: 5120 }
      }
    },
    {
      entreprise: "Brasserie du Moulin",
      presentation: [
        "La Brasserie du Moulin produit une bière blonde et une bière ambrée, vendues en bouteilles. Toute la production du mois est vendue. Les charges indirectes passent par deux centres auxiliaires, Administration et Maintenance."
      ],
      centres: { aux: ["Administration", "Maintenance"], princ: ["Approvisionnement", "Brassage", "Conditionnement", "Distribution"] },
      charges: [
        { nom: "Charges de personnel", montant: 80000, cles: [20, 10, 10, 30, 20, 10] },
        { nom: "Énergie", montant: 40000, cles: [0, 10, 0, 50, 30, 10] },
        { nom: "Autres services extérieurs", montant: 30000, cles: [20, 10, 10, 20, 20, 20] },
        { nom: "Dotations aux amortissements", montant: 50000, cles: [0, 10, 10, 40, 30, 10] }
      ],
      secondaire: { mode: "cascade", cles: {
        Administration: [0, 10, 20, 20, 20, 30],
        Maintenance: [0, 0, 0, 50, 40, 10]
      } },
      uo: {
        Approvisionnement: { nature: "kg de malt acheté", n: 25500 },
        Brassage: { nature: "hectolitre brassé", n: 1900 },
        Conditionnement: { nature: "heure machine", n: 1730 },
        Distribution: { nature: "100 € de chiffre d’affaires", n: 4300 }
      },
      produits: [
        { nom: "Bière blonde", q: 120000, matieres: 66000, mod: 18000, prix: 2, uo: { Approvisionnement: 15000, Brassage: 1100, Conditionnement: 1000, Distribution: 2400 } },
        { nom: "Bière ambrée", q: 76000, matieres: 52000, mod: 14000, prix: 2.5, uo: { Approvisionnement: 10500, Brassage: 800, Conditionnement: 730, Distribution: 1900 } }
      ]
    },
    {
      entreprise: "Laboratoire Iris",
      presentation: [
        "Le Laboratoire Iris fabrique une crème et un sérum. Ses deux centres auxiliaires, Administration et Entretien, se rendent des services l’un à l’autre : ce sont des prestations réciproques. Toute la production du mois est vendue."
      ],
      centres: { aux: ["Administration", "Entretien"], princ: ["Achats", "Fabrication", "Distribution"] },
      charges: [
        { nom: "Charges de personnel", montant: 90000, cles: [20, 10, 10, 40, 20] },
        { nom: "Énergie et fournitures", montant: 36000, cles: [0, 25, 0, 50, 25] },
        { nom: "Services extérieurs", montant: 24000, cles: [15, 25, 10, 25, 25] },
        { nom: "Dotations aux amortissements", montant: 60000, cles: [8, 10, 10, 52, 20] }
      ],
      secondaire: { mode: "reciproque", cles: {
        Administration: [0, 20, 20, 30, 30],
        Entretien: [10, 0, 10, 70, 10]
      } },
      uo: {
        Achats: { nature: "kg de matière achetée", n: 18000 },
        Fabrication: { nature: "heure machine", n: 3800 },
        Distribution: { nature: "produit vendu", n: 24000 }
      },
      produits: [
        { nom: "Crème", q: 16000, matieres: 48000, mod: 28000, prix: 14, uo: { Achats: 12000, Fabrication: 2200, Distribution: 16000 } },
        { nom: "Sérum", q: 8000, matieres: 36000, mod: 22000, prix: 25, uo: { Achats: 6000, Fabrication: 1600, Distribution: 8000 } }
      ]
    }
  ],

  abc: [
    {
      entreprise: "Biscuiterie Morin",
      presentation: [
        "La Biscuiterie Morin fabrique des sablés et des cookies. Elle a identifié cinq activités ; chacune a son propre inducteur de coût. Toute la production du mois est vendue."
      ],
      activites: [
        { nom: "Approvisionner", cout: 24000, inducteur: "Nombre de commandes" },
        { nom: "Régler les machines", cout: 36000, inducteur: "Nombre de lots fabriqués" },
        { nom: "Fabriquer", cout: 90000, inducteur: "Heure machine" },
        { nom: "Contrôler la qualité", cout: 15000, inducteur: "Nombre de contrôles" },
        { nom: "Expédier", cout: 20000, inducteur: "Nombre de livraisons" }
      ],
      produits: [
        { nom: "Sablés", q: 50000, matieres: 40000, mod: 30000, prix: 3.2, conso: { "Nombre de commandes": 60, "Nombre de lots fabriqués": 30, "Heure machine": 1200, "Nombre de contrôles": 50, "Nombre de livraisons": 120 } },
        { nom: "Cookies", q: 60000, matieres: 54000, mod: 36000, prix: 3.6, conso: { "Nombre de commandes": 40, "Nombre de lots fabriqués": 50, "Heure machine": 1800, "Nombre de contrôles": 100, "Nombre de livraisons": 80 } }
      ]
    },
    {
      entreprise: "Cycles Arnaud",
      presentation: [
        "Cycles Arnaud assemble des vélos de ville et des vélos électriques. Plusieurs de ses sept activités ont le même inducteur de coût : elles sont à regrouper avant le calcul. Toute la production du trimestre est vendue."
      ],
      activites: [
        { nom: "Négocier avec les fournisseurs", cout: 22000, inducteur: "Nombre de références de composants" },
        { nom: "Gérer les nomenclatures", cout: 18000, inducteur: "Nombre de références de composants" },
        { nom: "Passer les commandes", cout: 12000, inducteur: "Nombre de commandes" },
        { nom: "Réceptionner les composants", cout: 18000, inducteur: "Nombre de commandes" },
        { nom: "Assembler", cout: 96000, inducteur: "Heure de main-d’œuvre directe" },
        { nom: "Tester", cout: 28000, inducteur: "Nombre de tests" },
        { nom: "Livrer", cout: 25000, inducteur: "Nombre de livraisons" }
      ],
      produits: [
        { nom: "Vélo de ville", q: 1200, matieres: 300000, mod: 50000, prix: 450, conso: { "Nombre de références de composants": 30, "Nombre de commandes": 120, "Heure de main-d’œuvre directe": 2000, "Nombre de tests": 200, "Nombre de livraisons": 150 } },
        { nom: "Vélo électrique", q: 800, matieres: 480000, mod: 70000, prix: 1100, conso: { "Nombre de références de composants": 50, "Nombre de commandes": 180, "Heure de main-d’œuvre directe": 2800, "Nombre de tests": 500, "Nombre de livraisons": 100 } }
      ]
    },
    {
      entreprise: "Chemiserie Berger",
      presentation: [
        "La Chemiserie Berger fabrique des chemises standard en grandes séries et des chemises sur mesure en petites séries. Jusqu’ici, elle répartissait toutes ses charges indirectes selon les heures de main-d’œuvre directe. Le dirigeant se demande si la méthode ABC donnerait des coûts différents. Toute la production du mois est vendue."
      ],
      activites: [
        { nom: "Approvisionner", cout: 20000, inducteur: "Nombre de commandes" },
        { nom: "Préparer les séries", cout: 45000, inducteur: "Nombre de séries lancées" },
        { nom: "Couper et coudre", cout: 60000, inducteur: "Heure de main-d’œuvre directe" },
        { nom: "Contrôler", cout: 15000, inducteur: "Nombre de contrôles" },
        { nom: "Expédier", cout: 20000, inducteur: "Nombre de livraisons" }
      ],
      produits: [
        { nom: "Chemise standard", q: 10000, matieres: 120000, mod: 60000, prix: 30, conso: { "Nombre de commandes": 20, "Nombre de séries lancées": 10, "Heure de main-d’œuvre directe": 3000, "Nombre de contrôles": 40, "Nombre de livraisons": 100 } },
        { nom: "Chemise sur mesure", q: 1000, matieres: 25000, mod: 20000, prix: 95, conso: { "Nombre de commandes": 80, "Nombre de séries lancées": 140, "Heure de main-d’œuvre directe": 1000, "Nombre de contrôles": 260, "Nombre de livraisons": 300 } }
      ],
      comparaison: { cle: "Heures de main-d’œuvre directe", unite: "heure", volumes: { "Chemise standard": 3000, "Chemise sur mesure": 1000 } }
    }
  ]
};
