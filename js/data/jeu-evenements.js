/* ==========================================================================
   Jeu de gestion : événements exceptionnels.
   Chaque partie tire un ordre différent parmi ces événements (graine propre au
   joueur) et les montants varient d'une partie à l'autre. Un événement par
   semaine, jamais deux fois le même. Les écritures sont passées
   automatiquement et expliquées au joueur.
   effet(ctx) renvoie { texte, ecritures, effets, planning, sansEcriture }.
   ========================================================================== */
(function () {
  "use strict";
  const c2 = (x) => Math.round(x * 100) / 100;
  // Charge payée par banque, avec TVA déductible
  const charge = (libelle, compte, ht, tva, contre) => ({ libelle, lignes: [[compte, c2(ht)], ["44566", c2(ht * (tva || 0))], [contre || "512", null, c2(ht * (1 + (tva || 0)))]] });
  const encaissement = (libelle, compte, montant) => ({ libelle, lignes: [["512", c2(montant)], [compte, null, c2(montant)]] });
  const B2C_LOCAL = ["boulangerie", "restaurant", "commerce", "coiffure"];
  const avecSalaries = (ctx) => ctx.employes.length > 0;
  const unSalarie = (ctx) => ctx.employes[Math.floor(ctx.r() * ctx.employes.length)];

  window.JEU_EVENEMENTS = [
    // ------------------------------------------------------------------ Sinistres
    {
      id: "degat-eaux", titre: "Dégât des eaux", categorie: "Sinistre",
      effet(ctx) {
        const ht = ctx.montant(0.008, 0.02), franchise = 500, indemnite = Math.max(0, ht - franchise);
        return {
          texte: `Une canalisation a cédé chez le voisin du dessus et l’eau a envahi ${ctx.mots.lieu}. Les réparations coûtent ${ctx.fmt(ht)} HT. L’assurance multirisque rembourse le montant hors taxe, moins une franchise de ${ctx.fmt(franchise)}, dans environ un mois. En attendant, l’indemnité est une créance sur l’assureur (compte 467). L’activité tourne au ralenti pendant une semaine.`,
          ecritures: [charge("Réparations après le dégât des eaux", "615", ht, 0.2),
            { libelle: "Indemnité d’assurance à recevoir", lignes: [["467", indemnite], ["7587", null, indemnite]] }],
          planning: [{ dans: 4, libelle: "Versement de l’indemnité d’assurance (dégât des eaux)", lignes: [["512", indemnite], ["467", null, indemnite]] }],
          effets: [{ type: "capacite", mult: 0.75, semaines: 1 }]
        };
      }
    },
    {
      id: "incendie", titre: "Début d’incendie", categorie: "Sinistre",
      effet(ctx) {
        const ht = ctx.montant(0.015, 0.03), indemnite = c2(ht * 0.8);
        return {
          texte: `Un court-circuit a provoqué un début d’incendie. Personne n’est blessé, mais ${ctx.mots.machine} et une partie de ${ctx.mots.lieu} sont endommagés : ${ctx.fmt(ht)} HT de réparations. L’entreprise reste fermée presque toute la semaine. L’assurance prend en charge 80 % des réparations, soit ${ctx.fmt(indemnite)}. La perte de chiffre d’affaires, elle, ne s’enregistre pas : on ne comptabilise que ce qui s’est produit, pas ce qu’on aurait pu gagner.`,
          ecritures: [charge("Remise en état après l’incendie", "615", ht, 0.2),
            { libelle: "Indemnité d’assurance à recevoir (incendie)", lignes: [["467", indemnite], ["7587", null, indemnite]] }],
          planning: [{ dans: 5, libelle: "Versement de l’indemnité d’assurance (incendie)", lignes: [["512", indemnite], ["467", null, indemnite]] }],
          effets: [{ type: "capacite", mult: 0.3, semaines: 1 }, { type: "capacite", mult: 0.85, semaines: 3 }]
        };
      }
    },
    {
      id: "cambriolage", titre: "Cambriolage", categorie: "Sinistre", secteurs: ["boulangerie", "restaurant", "commerce", "coiffure", "agence", "batiment"],
      effet(ctx) {
        const porte = ctx.montant(0.003, 0.008);
        const perte = ctx.stockable ? c2(ctx.stockValeur * 0.08) : 0;
        const indemnite = c2(porte + perte - 300);
        const ecritures = [charge("Remplacement de la porte forcée", "615", porte, 0.2)];
        if (indemnite > 0) ecritures.push({ libelle: "Indemnité d’assurance à recevoir (vol)", lignes: [["467", indemnite], ["7587", null, indemnite]] });
        return {
          texte: `${ctx.mots.lieu[0].toUpperCase() + ctx.mots.lieu.slice(1)} a été cambriolé${ctx.mots.lieu.startsWith("la") ? "e" : ""} pendant la nuit. La porte doit être remplacée (${ctx.fmt(porte)} HT).${perte ? ` Des marchandises d’une valeur de ${ctx.fmt(perte)} ont été volées : aucune écriture n’est nécessaire pour elles, car leur achat est déjà en charges ; le stock compté à l’inventaire sera simplement plus faible.` : ""} Après dépôt de plainte, l’assurance indemnise ${ctx.fmt(indemnite)} (franchise de 300 € déduite).`,
          ecritures,
          planning: indemnite > 0 ? [{ dans: 4, libelle: "Versement de l’indemnité d’assurance (vol)", lignes: [["512", indemnite], ["467", null, indemnite]] }] : [],
          effets: perte ? [{ type: "stockPerte", part: 0.08 }] : []
        };
      }
    },
    {
      id: "panne", titre: "Panne d’un équipement essentiel", categorie: "Sinistre",
      effet(ctx) {
        const ht = ctx.montant(0.004, 0.012);
        return {
          texte: `Panne de ${ctx.mots.machine}. Le technicien intervient en urgence pour ${ctx.fmt(ht)} HT. L’entretien et les réparations sont des charges (compte 6155) : elles remettent le matériel en état sans augmenter sa valeur. La production est réduite pendant une semaine.`,
          ecritures: [charge(`Réparation en urgence de ${ctx.mots.machine}`, "6155", ht, 0.2)],
          effets: [{ type: "capacite", mult: 0.6, semaines: 1 }]
        };
      }
    },
    {
      id: "coupure-courant", titre: "Coupure de courant", categorie: "Sinistre", secteurs: ["boulangerie", "restaurant"],
      effet(ctx) {
        const ht = ctx.montant(0.002, 0.005);
        return {
          texte: `Une coupure de courant de plusieurs heures a fait perdre une partie de ${ctx.mots.stock}. Il faut en racheter en urgence pour ${ctx.fmt(ht)} HT. Les denrées perdues étaient déjà comptées en achats : seul le rachat s’ajoute aux charges.`,
          ecritures: [charge("Rachat en urgence de denrées après la coupure", ctx.compteAchat, ht, ctx.tva)],
          effets: [{ type: "capacite", mult: 0.8, semaines: 1 }]
        };
      }
    },
    {
      id: "rancongiciel", titre: "Attaque informatique", categorie: "Sinistre", secteurs: ["agence", "ecommerce", "commerce", "batiment"],
      effet(ctx) {
        const ht = ctx.montant(0.005, 0.012);
        return {
          texte: `Un logiciel malveillant a chiffré les fichiers de l’entreprise. Un prestataire spécialisé restaure les sauvegardes pour ${ctx.fmt(ht)} HT. La rançon n’est pas payée, comme le recommandent les autorités. L’activité est très ralentie pendant une semaine.`,
          ecritures: [charge("Intervention d’un prestataire après l’attaque informatique", "6228", ht, 0.2)],
          effets: [{ type: "capacite", mult: 0.5, semaines: 1 }, ...(ctx.e.secteur === "ecommerce" ? [{ type: "demande", mult: 0.6, semaines: 1 }] : [])]
        };
      }
    },
    {
      id: "accrochage", titre: "Accrochage avec l’utilitaire", categorie: "Sinistre", secteurs: ["batiment"],
      effet(ctx) {
        const ht = ctx.montant(0.004, 0.009), franchise = 400, indemnite = Math.max(0, ht - franchise);
        return {
          texte: `Un salarié a accroché un poteau en manœuvrant l’utilitaire : ${ctx.fmt(ht)} HT de carrosserie. L’assurance rembourse tout sauf la franchise de ${ctx.fmt(franchise)}. Le véhicule est immobilisé deux semaines, ce qui ralentit les chantiers.`,
          ecritures: [charge("Réparation de l’utilitaire", "6155", ht, 0.2),
            { libelle: "Indemnité d’assurance à recevoir (véhicule)", lignes: [["467", indemnite], ["7587", null, indemnite]] }],
          planning: [{ dans: 3, libelle: "Versement de l’indemnité d’assurance (véhicule)", lignes: [["512", indemnite], ["467", null, indemnite]] }],
          effets: [{ type: "capacite", mult: 0.85, semaines: 2 }]
        };
      }
    },
    {
      id: "vitrine", titre: "Vitrine brisée", categorie: "Sinistre", secteurs: ["boulangerie", "restaurant", "commerce", "coiffure"],
      effet(ctx) {
        const ht = ctx.montant(0.004, 0.01), franchise = 350, indemnite = Math.max(0, ht - franchise);
        return {
          texte: `La vitrine a été brisée pendant la nuit. Remplacement : ${ctx.fmt(ht)} HT. L’assurance bris de glace rembourse ${ctx.fmt(indemnite)} dans quelques semaines.`,
          ecritures: [charge("Remplacement de la vitrine", "615", ht, 0.2),
            { libelle: "Indemnité d’assurance à recevoir (bris de glace)", lignes: [["467", indemnite], ["7587", null, indemnite]] }],
          planning: [{ dans: 3, libelle: "Versement de l’indemnité d’assurance (bris de glace)", lignes: [["512", indemnite], ["467", null, indemnite]] }]
        };
      }
    },
    {
      id: "orage", titre: "Violent orage", categorie: "Climat", secteurs: B2C_LOCAL.concat("batiment"),
      effet() {
        return {
          texte: "Des alertes météo ont vidé les rues pendant deux jours : la fréquentation baisse cette semaine.",
          sansEcriture: "Aucune écriture : un manque à gagner n’est pas une opération. La baisse se voit seulement dans le chiffre d’affaires de la semaine.",
          effets: [{ type: "demande", mult: 0.72, semaines: 1 }]
        };
      }
    },
    {
      id: "canicule", titre: "Épisode de canicule", categorie: "Climat",
      effet(ctx) {
        const plus = ctx.e.secteur === "restaurant";
        return {
          texte: `Trois semaines de fortes chaleurs. ${plus ? "La terrasse ne désemplit pas le soir." : "La clientèle se fait plus rare aux heures chaudes."} La climatisation fait grimper la facture d’énergie, qui sera comptabilisée avec les charges du mois.`,
          sansEcriture: "Pas d’écriture immédiate : la hausse de consommation apparaîtra dans la facture d’énergie du mois (compte 6061).",
          effets: [{ type: "demande", mult: plus ? 1.1 : 0.92, semaines: 3 }, { type: "energie", mult: 1.25, semaines: 4 }]
        };
      }
    },
    {
      id: "grand-froid", titre: "Vague de grand froid", categorie: "Climat",
      effet(ctx) {
        const bat = ctx.e.secteur === "batiment";
        return {
          texte: bat ? "Le gel multiplie les pannes de chaudières et les canalisations éclatées : les demandes d’intervention explosent." : "Le froid intense éloigne une partie de la clientèle et alourdit la facture de chauffage.",
          sansEcriture: "Pas d’écriture immédiate : l’effet se lit dans le chiffre d’affaires et dans la facture d’énergie du mois.",
          effets: [{ type: "demande", mult: bat ? 1.3 : 0.94, semaines: 3 }, { type: "energie", mult: 1.3, semaines: 4 }]
        };
      }
    },
    {
      id: "infiltration-stock", titre: "Infiltration d’eau dans la réserve", categorie: "Sinistre", secteurs: ["commerce", "ecommerce"],
      condition: (ctx) => ctx.stockValeur > 2000,
      effet(ctx) {
        const perte = c2(ctx.stockValeur * 0.06);
        return {
          texte: `Une infiltration a abîmé une partie du stock, d’une valeur d’achat de ${ctx.fmt(perte)}. Les articles sont détruits : le stock final sera plus faible, ce qui augmente le coût des ventes. L’assurance indemnise la valeur d’achat.`,
          ecritures: [{ libelle: "Indemnité d’assurance à recevoir (stock abîmé)", lignes: [["467", perte], ["7587", null, perte]] }],
          planning: [{ dans: 4, libelle: "Versement de l’indemnité d’assurance (stock)", lignes: [["512", perte], ["467", null, perte]] }],
          effets: [{ type: "stockPerte", part: 0.06 }]
        };
      }
    },
    {
      id: "colis-abimes", titre: "Colis abîmés par le transporteur", categorie: "Commercial", secteurs: ["ecommerce"],
      effet(ctx) {
        const ht = ctx.montant(0.002, 0.005), rembourse = c2(ht * 0.5);
        return {
          texte: `Une série de colis est arrivée abîmée. Il faut réexpédier les commandes (${ctx.fmt(ht)} HT de transport). Le contrat prévoit que le transporteur verse une pénalité de ${ctx.fmt(rembourse)}.`,
          ecritures: [charge("Réexpédition des colis abîmés", "624", ht, 0.2), encaissement("Pénalité versée par le transporteur", "7581", rembourse)],
          effets: [{ type: "notoriete", delta: -0.02 }]
        };
      }
    },

    // ------------------------------------------------------------------ Aides et bonnes nouvelles
    {
      id: "subvention-region", titre: "Subvention exceptionnelle de la région", categorie: "Aide",
      effet(ctx) {
        const m = ctx.montant(0.008, 0.02, 100);
        return {
          texte: `La région accorde ${ctx.fmt(m)} aux entreprises créées dans l’année qui maintiennent leurs emplois. La subvention est acquise dès la notification : c’est un produit (compte 741) et une créance sur l’État (compte 441), payée trois semaines plus tard.`,
          ecritures: [{ libelle: "Subvention de la région accordée", lignes: [["441", m], ["741", null, m]] }],
          planning: [{ dans: 3, libelle: "Versement de la subvention de la région", lignes: [["512", m], ["441", null, m]] }]
        };
      }
    },
    {
      id: "aide-energie", titre: "Aide exceptionnelle sur l’énergie", categorie: "Aide", secteurs: ["boulangerie", "restaurant"],
      effet(ctx) {
        const m = ctx.montant(0.004, 0.01, 100);
        return {
          texte: `Un dispositif d’aide aux entreprises grosses consommatrices d’énergie vous rembourse une partie de vos factures : ${ctx.fmt(m)}. C’est une subvention d’exploitation.`,
          ecritures: [{ libelle: "Aide sur l’énergie accordée", lignes: [["441", m], ["741", null, m]] }],
          planning: [{ dans: 4, libelle: "Versement de l’aide sur l’énergie", lignes: [["512", m], ["441", null, m]] }]
        };
      }
    },
    {
      id: "degrevement", titre: "Dégrèvement de cotisation foncière", categorie: "Aide",
      effet(ctx) {
        const m = Math.round(300 + ctx.r() * 600);
        return {
          texte: `L’administration fiscale vous accorde un dégrèvement de ${ctx.fmt(m)} sur la cotisation foncière des entreprises (CFE). Le remboursement est un produit (compte 7584).`,
          ecritures: [encaissement("Dégrèvement de CFE", "7584", m)]
        };
      }
    },
    {
      id: "concours", titre: "Prix à un concours", categorie: "Bonne nouvelle",
      effet(ctx) {
        const m = Math.round(1000 + ctx.r() * 2000);
        const concours = { boulangerie: "concours départemental de la meilleure baguette", restaurant: "concours des jeunes restaurateurs du département", coiffure: "concours régional de coiffure", agence: "prix de la création graphique de la région", batiment: "trophée des artisans de la chambre de métiers", commerce: "trophée du commerce de centre-ville", ecommerce: "trophée du commerce en ligne de la région" }[ctx.e.secteur];
        return {
          texte: `Votre entreprise remporte le ${concours}, avec un prix de ${ctx.fmt(m)} (compte 7586, lots). La presse locale en parle : la notoriété progresse.`,
          ecritures: [encaissement("Prix remporté au concours", "7586", m)],
          effets: [{ type: "notoriete", delta: 0.07 }, { type: "demande", mult: 1.12, semaines: 6 }]
        };
      }
    },
    {
      id: "presse", titre: "Article dans la presse", categorie: "Bonne nouvelle",
      effet() {
        return {
          texte: "Un journal consacre un article élogieux à votre entreprise. De nouveaux clients arrivent pendant plusieurs semaines.",
          sansEcriture: "Aucune écriture : la notoriété a de la valeur, mais elle ne s’achète pas et ne figure donc pas au bilan.",
          effets: [{ type: "demande", mult: 1.2, semaines: 3 }, { type: "notoriete", delta: 0.05 }]
        };
      }
    },
    {
      id: "viral", titre: "Une vidéo devient virale", categorie: "Bonne nouvelle",
      effet(ctx) {
        const fort = ctx.e.secteur === "ecommerce";
        return {
          texte: "Une cliente publie une vidéo sur votre entreprise qui dépasse le million de vues. L’afflux est massif mais retombe vite : tout l’enjeu est de pouvoir servir tout le monde.",
          sansEcriture: "Aucune écriture : seules les ventes réalisées seront enregistrées.",
          effets: [{ type: "demande", mult: fort ? 1.6 : 1.35, semaines: 2 }, { type: "notoriete", delta: 0.03 }]
        };
      }
    },
    {
      id: "grosse-commande", titre: "Commande exceptionnelle", categorie: "Commercial",
      effet(ctx) {
        const ht = ctx.montant(0.015, 0.035, 100), tva = c2(ht * ctx.tva), achat = c2(ht * ctx.sec.tauxAchat);
        const qui = { boulangerie: "un traiteur pour un mariage de 300 invités", restaurant: "une entreprise qui privatise la salle pour son séminaire", coiffure: "une agence de mannequins pour un défilé", commerce: "le comité social et économique d’une entreprise voisine, qui offre des bons d’achat", ecommerce: "une entreprise qui offre vos articles à ses clients", agence: "une collectivité pour une campagne de communication", batiment: "un bailleur social pour remplacer des chaudières" }[ctx.e.secteur];
        const delai = ctx.b2b ? Math.max(4, Math.round(ctx.partie.decisions.delaiClients / 7)) : 4;
        const ecritures = [{ libelle: "Facture de la commande exceptionnelle", lignes: [["411", ht + tva], [ctx.compteVente, null, ht], ["44571", null, tva]] }];
        if (achat > 0) ecritures.push({ libelle: "Achats pour la commande exceptionnelle", lignes: [[ctx.compteAchat, achat], ["44566", c2(achat * ctx.tva)], ["401", null, c2(achat * (1 + ctx.tva))]] });
        return {
          texte: `Commande exceptionnelle de ${qui} : ${ctx.fmt(ht)} HT. La facture est émise tout de suite (compte 411) et sera payée dans ${delai} semaines. Les fournitures nécessaires coûtent ${ctx.fmt(achat)} HT.`,
          ecritures,
          planning: [{ dans: delai, libelle: "Encaissement de la commande exceptionnelle", lignes: [["512", ht + tva], ["411", null, ht + tva]] },
            ...(achat > 0 ? [{ dans: 4, libelle: "Paiement des achats de la commande exceptionnelle", lignes: [["401", c2(achat * (1 + ctx.tva))], ["512", null, c2(achat * (1 + ctx.tva))]] }] : [])],
          effets: [{ type: "capacite", mult: 0.9, semaines: 1 }]
        };
      }
    },
    {
      id: "ristourne", titre: "Ristourne du fournisseur", categorie: "Bonne nouvelle", secteurs: ["boulangerie", "restaurant", "commerce", "ecommerce", "batiment", "coiffure"],
      condition: (ctx) => (ctx.partie.soldes[ctx.compteAchat] || 0) > 5000,
      effet(ctx) {
        const achats = ctx.partie.soldes[ctx.compteAchat] || 0;
        const ht = c2(achats * 0.02), tva = c2(ht * ctx.tva);
        return {
          texte: `Votre fournisseur principal vous accorde une ristourne de 2 % sur vos achats depuis le début de l’année, soit ${ctx.fmt(ht)} HT, sous forme d’avoir. Une ristourne obtenue diminue les achats (compte 609) et la TVA déductible.`,
          ecritures: [{ libelle: "Avoir de ristourne du fournisseur", lignes: [["401", ht + tva], ["609", null, ht], ["44566", null, tva]] }]
        };
      }
    },
    {
      id: "trop-percu-urssaf", titre: "Remboursement de l’URSSAF", categorie: "Bonne nouvelle", condition: avecSalaries,
      effet(ctx) {
        const m = Math.round(200 + ctx.r() * 700);
        return {
          texte: `Après vérification de vos déclarations, l’URSSAF constate un trop-versé de cotisations et vous rembourse ${ctx.fmt(m)}. Le remboursement vient diminuer la charge de cotisations de l’exercice.`,
          ecritures: [encaissement("Remboursement d’un trop-versé de cotisations", "6451", m)]
        };
      }
    },
    {
      id: "penalites-fournisseur", titre: "Pénalités de retard d’un fournisseur", categorie: "Bonne nouvelle",
      effet(ctx) {
        const m = Math.round(300 + ctx.r() * 900);
        return {
          texte: `Un fournisseur a livré avec trois semaines de retard. Le contrat prévoyait des pénalités : il vous verse ${ctx.fmt(m)} (compte 7581).`,
          ecritures: [encaissement("Pénalités de retard reçues d’un fournisseur", "7581", m)]
        };
      }
    },
    {
      id: "contrat-cadre", titre: "Contrat-cadre avec un client important", categorie: "Commercial", secteurs: ["agence", "batiment"],
      effet() {
        return {
          texte: "Un groupe régional vous confie ses travaux pour les deux prochains mois. Le carnet de commandes se remplit : vérifiez que l’équipe peut suivre.",
          sansEcriture: "Pas d’écriture à la signature : un contrat ne devient une vente qu’une fois la prestation réalisée et facturée.",
          effets: [{ type: "demande", mult: 1.18, semaines: 8 }]
        };
      }
    },
    {
      id: "salon", titre: "Salon professionnel", categorie: "Commercial",
      effet(ctx) {
        const stand = ctx.montant(0.004, 0.008), dep = Math.round(300 + ctx.r() * 500);
        return {
          texte: `Vous exposez sur un salon de votre secteur : ${ctx.fmt(stand)} HT de stand (compte 6233) et ${ctx.fmt(dep)} de déplacements (compte 625). Les contacts noués amènent de nouveaux clients pendant six semaines.`,
          ecritures: [charge("Location du stand au salon", "6233", stand, 0.2), { libelle: "Frais de déplacement au salon", lignes: [["625", dep], ["512", null, dep]] }],
          effets: [{ type: "demande", mult: 1.1, semaines: 6 }]
        };
      }
    },
    {
      id: "label", titre: "Obtention d’un label qualité", categorie: "Bonne nouvelle",
      effet(ctx) {
        const ht = Math.round(800 + ctx.r() * 1200);
        return {
          texte: `Après un audit, votre entreprise obtient un label de qualité reconnu dans le secteur. L’audit coûte ${ctx.fmt(ht)} HT (compte 6226). Le label rassure les clients.`,
          ecritures: [charge("Audit de labellisation", "6226", ht, 0.2)],
          effets: [{ type: "notoriete", delta: 0.05 }, { type: "demande", mult: 1.08, semaines: 8 }]
        };
      }
    },
    {
      id: "tournage", titre: "Tournage d’un film", categorie: "Bonne nouvelle", secteurs: ["boulangerie", "restaurant", "commerce", "coiffure"],
      effet(ctx) {
        const m = Math.round(1500 + ctx.r() * 2500);
        return {
          texte: `Une société de production loue ${ctx.mots.lieu} pendant deux jours pour tourner des scènes d’un film. Elle verse ${ctx.fmt(m)} : c’est un produit des activités annexes (compte 7083, locations diverses). L’activité habituelle est réduite pendant le tournage.`,
          ecritures: [encaissement("Location du local pour un tournage", "7083", m)],
          effets: [{ type: "capacite", mult: 0.7, semaines: 1 }, { type: "notoriete", delta: 0.02 }]
        };
      }
    },
    {
      id: "tram", titre: "Nouvelle station de tramway", categorie: "Marché", secteurs: ["boulangerie", "restaurant", "commerce", "coiffure"],
      condition: (ctx) => ctx.e.zone !== "rurale",
      effet() {
        return {
          texte: "Une station de tramway ouvre à deux pas. Le passage devant votre entreprise augmente durablement.",
          sansEcriture: "Aucune écriture : l’environnement de l’entreprise change, pas son patrimoine.",
          effets: [{ type: "demande", mult: 1.1, semaines: 30 }]
        };
      }
    },
    {
      id: "fermeture-concurrent", titre: "Un concurrent ferme", categorie: "Marché",
      effet() {
        return {
          texte: "Votre principal concurrent ferme ses portes. Une partie de ses clients se tourne vers vous.",
          sansEcriture: "Aucune écriture : les clients d’un concurrent ne s’achètent pas, ils se gagnent.",
          effets: [{ type: "demande", mult: 1.15, semaines: 15 }]
        };
      }
    },
    {
      id: "marche-public", titre: "Marché public remporté", categorie: "Commercial", secteurs: ["agence", "batiment"],
      effet() {
        return {
          texte: "Vous remportez un appel d’offres d’une collectivité. Les acheteurs publics doivent payer dans un délai de 30 jours : un client sûr, à condition de tenir les délais.",
          sansEcriture: "Pas d’écriture à l’attribution du marché : les factures seront enregistrées au fur et à mesure des travaux.",
          effets: [{ type: "demande", mult: 1.22, semaines: 10 }]
        };
      }
    },
    {
      id: "apport-associe", titre: "Un associé apporte des fonds", categorie: "Financement",
      condition: (ctx) => ctx.associes > 1,
      effet(ctx) {
        const m = Math.round((5000 + ctx.r() * 10000) / 500) * 500;
        return {
          texte: `Un de vos associés prête ${ctx.fmt(m)} à la société en compte courant d’associé. Ce n’est pas une augmentation de capital : la société devra le rembourser, et il peut être rémunéré par des intérêts.`,
          ecritures: [{ libelle: "Apport d’un associé en compte courant", lignes: [["512", m], ["455", null, m]] }]
        };
      }
    },
    {
      id: "cession-parts", titre: "Un associé vend ses titres", categorie: "Juridique",
      condition: (ctx) => ctx.associes > 1,
      effet(ctx) {
        const sarl = ctx.e.forme === "SARL";
        return {
          texte: `Un associé minoritaire vend ses ${sarl ? "parts sociales" : "actions"} à un investisseur. ${sarl ? "En SARL, la cession à un tiers doit être agréée par la majorité des associés représentant au moins la moitié des parts." : "En SAS, les statuts peuvent prévoir une clause d’agrément ou de préemption."} L’acheteur paie des droits d’enregistrement.`,
          sansEcriture: "Aucune écriture dans les comptes de la société : la vente se fait entre l’associé et l’acheteur. Le capital de la société ne change pas, seul son propriétaire change."
        };
      }
    },
    {
      id: "frais-bancaires-rembourses", titre: "Frais bancaires remboursés", categorie: "Financier",
      effet(ctx) {
        const m = Math.round(80 + ctx.r() * 200);
        return {
          texte: `Vous contestez des frais bancaires prélevés par erreur. La banque les rembourse : ${ctx.fmt(m)}. Le remboursement annule la charge (compte 627).`,
          ecritures: [encaissement("Remboursement de frais bancaires contestés", "627", m)]
        };
      }
    },

    // ------------------------------------------------------------------ Mauvaises nouvelles commerciales
    {
      id: "client-defaillant", titre: "Un client fait faillite", categorie: "Commercial", secteurs: ["agence", "batiment"],
      condition: (ctx) => ctx.creancesClients > 2000,
      effet(ctx) {
        const ttc = c2(Math.min(ctx.creancesClients * 0.35, ctx.montant(0.006, 0.015))), ht = c2(ttc / (1 + ctx.tva)), tva = c2(ttc - ht);
        return {
          texte: `Un client est placé en liquidation judiciaire. Sa facture de ${ctx.fmt(ttc)} TTC ne sera jamais payée : la créance est irrécouvrable. La perte HT va en charge (compte 6541) et la TVA collectée sur cette facture est récupérée auprès de l’État.`,
          ecritures: [{ libelle: "Créance irrécouvrable sur un client en liquidation", lignes: [["6541", ht], ["44571", tva], ["411", null, ttc]] }],
          effets: [{ type: "creancePerdue", montant: ttc }]
        };
      }
    },
    {
      id: "cheques-impayes", titre: "Moyens de paiement impayés", categorie: "Commercial", secteurs: ["boulangerie", "restaurant", "commerce", "coiffure"],
      effet(ctx) {
        const ttc = Math.round(200 + ctx.r() * 500), ht = c2(ttc / (1 + ctx.tva)), tva = c2(ttc - ht);
        return {
          texte: `Plusieurs chèques encaissés reviennent impayés, pour ${ctx.fmt(ttc)}. Les clients sont introuvables : la perte HT est une charge (compte 6541) et la TVA est récupérée.`,
          ecritures: [{ libelle: "Chèques impayés irrécouvrables", lignes: [["6541", ht], ["44571", tva], ["512", null, ttc]] }]
        };
      }
    },
    {
      id: "fraude-carte", titre: "Fraude à la carte bancaire", categorie: "Commercial", secteurs: ["ecommerce"],
      effet(ctx) {
        const m = ctx.montant(0.002, 0.005);
        return {
          texte: `Des commandes payées avec des cartes volées sont contestées par les titulaires des cartes : la banque reprend ${ctx.fmt(m)}, et la marchandise est partie. Une vérification renforcée des paiements est mise en place.`,
          ecritures: [{ libelle: "Paiements frauduleux contestés", lignes: [["658", m], ["512", null, m]] }]
        };
      }
    },
    {
      id: "nouveau-concurrent", titre: "Un concurrent s’installe", categorie: "Marché",
      effet(ctx) {
        return {
          texte: `Un concurrent ${ctx.e.secteur === "ecommerce" ? "lance une campagne publicitaire agressive sur vos produits" : "ouvre à proximité avec des prix d’appel"}. Une partie de la clientèle va le tester pendant quelques mois.`,
          sansEcriture: "Aucune écriture : l’effet se lira dans le chiffre d’affaires des semaines suivantes.",
          effets: [{ type: "demande", mult: 0.86, semaines: 12 }]
        };
      }
    },
    {
      id: "travaux-voirie", titre: "Travaux dans la rue", categorie: "Marché", secteurs: ["boulangerie", "restaurant", "commerce", "coiffure"],
      effet(ctx) {
        const m = ctx.montant(0.003, 0.008, 100);
        return {
          texte: `La rue est éventrée pendant un mois pour des travaux de réseaux. La fréquentation chute. Vous saisissez la commission d’indemnisation de la ville, qui vous versera ${ctx.fmt(m)} dans dix semaines.`,
          sansEcriture: "Pas d’écriture tout de suite : l’indemnité ne sera enregistrée qu’une fois accordée.",
          planning: [{ dans: 10, libelle: "Indemnisation de la ville pour les travaux de voirie", lignes: [["512", m], ["758", null, m]] }],
          effets: [{ type: "demande", mult: 0.72, semaines: 4 }]
        };
      }
    },
    {
      id: "avis-negatifs", titre: "Avis négatifs en ligne", categorie: "Marché",
      effet() {
        return {
          texte: "Une série d’avis négatifs est publiée en ligne après un service raté. Répondre calmement et corriger le problème limite les dégâts.",
          sansEcriture: "Aucune écriture : la réputation ne figure pas dans les comptes.",
          effets: [{ type: "notoriete", delta: -0.06 }]
        };
      }
    },
    {
      id: "avis-positifs", titre: "Avalanche d’avis positifs", categorie: "Bonne nouvelle",
      effet() {
        return {
          texte: "Vos clients publient de nombreux avis très favorables. Votre entreprise remonte dans les résultats de recherche.",
          sansEcriture: "Aucune écriture : la réputation ne figure pas dans les comptes.",
          effets: [{ type: "notoriete", delta: 0.05 }]
        };
      }
    },
    {
      id: "rappel-lot", titre: "Rappel d’un lot par le fournisseur", categorie: "Commercial", secteurs: ["commerce", "ecommerce"],
      condition: (ctx) => ctx.stockValeur > 2000,
      effet(ctx) {
        const ht = c2(ctx.stockValeur * 0.04), tva = c2(ht * ctx.tva);
        return {
          texte: `Le fournisseur rappelle un lot défectueux, d’une valeur de ${ctx.fmt(ht)} HT. Les articles lui sont retournés et il émet un avoir : vos achats et votre TVA déductible diminuent d’autant.`,
          ecritures: [{ libelle: "Avoir du fournisseur pour le lot rappelé", lignes: [["401", ht + tva], ["609", null, ht], ["44566", null, tva]] }],
          effets: [{ type: "stockPerte", part: 0.04 }]
        };
      }
    },
    {
      id: "reclamation", titre: "Réclamation d’un client", categorie: "Commercial",
      effet(ctx) {
        const ht = Math.round(ctx.montant(0.001, 0.003)), tva = c2(ht * ctx.tva);
        return {
          texte: `Un client mécontent obtient un geste commercial de ${ctx.fmt(ht)} HT. Un rabais accordé après la vente diminue le chiffre d’affaires (compte ${ctx.rabaisVente}) et la TVA collectée.`,
          ecritures: [{ libelle: "Rabais accordé à un client mécontent", lignes: [[ctx.rabaisVente, ht], ["44571", tva], ["512", null, ht + tva]] }],
          effets: [{ type: "notoriete", delta: 0.01 }]
        };
      }
    },
    {
      id: "hausse-matieres", titre: "Flambée du prix des matières", categorie: "Marché", secteurs: ["boulangerie", "restaurant", "batiment", "commerce", "ecommerce"],
      effet(ctx) {
        const quoi = { boulangerie: "du beurre et de la farine", restaurant: "des produits frais", batiment: "du cuivre et des équipements de chauffage", commerce: "du coton et du transport maritime", ecommerce: "du transport maritime et des matières premières" }[ctx.e.secteur];
        return {
          texte: `Le prix ${quoi} augmente de 10 % pour trois mois. Si vous ne relevez pas vos prix de vente, votre marge diminue.`,
          sansEcriture: "Pas d’écriture : les achats futurs seront simplement enregistrés à un prix plus élevé.",
          effets: [{ type: "coutAchat", mult: 1.1, semaines: 12 }]
        };
      }
    },
    {
      id: "fournisseur-defaillant", titre: "Votre fournisseur cesse son activité", categorie: "Marché", secteurs: ["boulangerie", "restaurant", "batiment", "commerce", "ecommerce", "coiffure"],
      effet() {
        return {
          texte: "Votre fournisseur principal arrête son activité. Il faut en trouver un autre en urgence, un peu plus cher, et les livraisons sont perturbées pendant deux semaines.",
          sansEcriture: "Pas d’écriture : seuls les achats auprès du nouveau fournisseur seront enregistrés, à leur prix.",
          effets: [{ type: "coutAchat", mult: 1.05, semaines: 8 }, { type: "capacite", mult: 0.88, semaines: 2 }]
        };
      }
    },
    {
      id: "greve", titre: "Grève des transports", categorie: "Marché",
      effet(ctx) {
        return {
          texte: ctx.e.secteur === "ecommerce" ? "Une grève perturbe les livraisons : les délais s’allongent et des clients annulent." : "Une grève des transports réduit la fréquentation et les retards de salariés désorganisent le travail.",
          sansEcriture: "Aucune écriture : l’effet se lit dans l’activité de la période.",
          effets: [{ type: "demande", mult: ctx.e.secteur === "ecommerce" ? 0.8 : 0.9, semaines: 2 }, { type: "capacite", mult: 0.95, semaines: 2 }]
        };
      }
    },
    {
      id: "indexation-loyer", titre: "Révision du loyer", categorie: "Juridique",
      effet() {
        return {
          texte: "Le propriétaire applique la révision prévue au bail commercial, indexée sur l’indice des loyers commerciaux : le loyer augmente de 3,5 % à partir de maintenant.",
          sansEcriture: "Pas d’écriture immédiate : la hausse apparaîtra dans les loyers mensuels (compte 6132).",
          effets: [{ type: "loyer", mult: 1.035, semaines: 60 }]
        };
      }
    },
    {
      id: "retard-paiements", titre: "Des clients paient en retard", categorie: "Commercial", secteurs: ["agence", "batiment"],
      condition: (ctx) => ctx.creancesClients > 0,
      effet() {
        return {
          texte: "Plusieurs clients, eux-mêmes en difficulté, repoussent leurs paiements de trois semaines. Votre trésorerie en souffre alors que votre chiffre d’affaires ne change pas : c’est tout l’enjeu du besoin en fonds de roulement.",
          sansEcriture: "Aucune écriture : les créances restent au compte 411 plus longtemps.",
          effets: [{ type: "retardClients", semaines: 3 }]
        };
      }
    },
    {
      id: "faux-fournisseur", titre: "Escroquerie au faux fournisseur", categorie: "Financier",
      effet(ctx) {
        const m = ctx.montant(0.003, 0.008);
        return {
          texte: `Un escroc se faisant passer pour un fournisseur obtient un virement de ${ctx.fmt(m)} sur un faux RIB. La banque ne parvient pas à récupérer les fonds. La perte est enregistrée en autres charges (compte 658). Une procédure de double vérification des changements de RIB est mise en place.`,
          ecritures: [{ libelle: "Perte sur virement frauduleux", lignes: [["658", m], ["512", null, m]] }]
        };
      }
    },
    {
      id: "hausse-energie", titre: "Hausse des tarifs de l’énergie", categorie: "Marché",
      effet() {
        return {
          texte: "Votre contrat d’électricité arrive à échéance et le nouveau tarif est 15 % plus cher.",
          sansEcriture: "Pas d’écriture immédiate : la hausse apparaîtra dans les factures mensuelles (compte 6061).",
          effets: [{ type: "energie", mult: 1.15, semaines: 30 }]
        };
      }
    },
    {
      id: "fete-quartier", titre: "Fête de quartier", categorie: "Marché", secteurs: ["boulangerie", "restaurant", "commerce", "coiffure"],
      effet() {
        return {
          texte: "Une grande fête de quartier attire du monde toute la journée de samedi.",
          sansEcriture: "Aucune écriture particulière : les ventes supplémentaires seront enregistrées avec celles de la semaine.",
          effets: [{ type: "demande", mult: 1.25, semaines: 1 }]
        };
      }
    },
    {
      id: "collection-boudee", titre: "Une collection ne se vend pas", categorie: "Marché", secteurs: ["commerce", "ecommerce"],
      condition: (ctx) => ctx.stockValeur > 3000,
      effet(ctx) {
        const m = c2(ctx.stockValeur * 0.1);
        return {
          texte: `Une partie de la collection ne plaît pas : ces articles ne se vendront qu’avec une forte remise. Leur valeur d’achat (${ctx.fmt(m)}) est dépréciée par prudence : la dotation (compte 6817) réduit le résultat sans sortie d’argent, et la dépréciation (compte 397) vient en moins du stock à l’actif.`,
          ecritures: [{ libelle: "Dépréciation d’articles invendables", lignes: [["6817", m], ["397", null, m]] }],
          effets: [{ type: "demande", mult: 0.93, semaines: 6 }]
        };
      }
    },
    {
      id: "panne-site", titre: "Le site internet tombe en panne", categorie: "Sinistre", secteurs: ["ecommerce", "agence"],
      effet(ctx) {
        const ht = Math.round(600 + ctx.r() * 1400);
        return {
          texte: `Une mise à jour ratée rend ${ctx.e.secteur === "ecommerce" ? "le site marchand" : "les sites de plusieurs clients"} inaccessible pendant deux jours. Le prestataire de maintenance intervient pour ${ctx.fmt(ht)} HT (compte 6156).`,
          ecritures: [charge("Intervention de maintenance sur le site", "6156", ht, 0.2)],
          effets: [{ type: ctx.e.secteur === "ecommerce" ? "demande" : "capacite", mult: 0.7, semaines: 1 }]
        };
      }
    },

    // ------------------------------------------------------------------ Personnel
    {
      id: "arret-maladie", titre: "Arrêt maladie", categorie: "Personnel", condition: avecSalaries,
      effet(ctx) {
        const x = unSalarie(ctx), sem = 2 + Math.floor(ctx.r() * 2), ij = c2(x.brut * 0.5 * sem / 4.33);
        return {
          titre: `Arrêt maladie de ${ctx.nomComplet(x)}`,
          texte: `${ctx.nomComplet(x)} est en arrêt maladie pendant ${sem} semaines. La convention collective impose de maintenir son salaire ; en échange, l’employeur perçoit directement les indemnités journalières de la sécurité sociale (subrogation), soit ${ctx.fmt(ij)}, qui viennent en remboursement de charges de personnel (compte 649). Pendant cet arrêt, le salarié continue d’acquérir des congés payés.`,
          ecritures: [encaissement(`Indemnités journalières reçues pour ${ctx.nomComplet(x)}`, "649", ij)],
          effets: [{ type: "absence", id: x.id, semaines: sem }]
        };
      }
    },
    {
      id: "accident-travail", titre: "Accident du travail", categorie: "Personnel", condition: avecSalaries,
      effet(ctx) {
        const x = unSalarie(ctx), ij = c2(x.brut * 0.6);
        return {
          titre: `Accident du travail de ${ctx.nomComplet(x)}`,
          texte: `${ctx.nomComplet(x)} se blesse au poste de travail et doit s’arrêter un mois. L’accident est déclaré à la caisse primaire dans les 48 heures et le document unique d’évaluation des risques est mis à jour. Le salaire est maintenu ; les indemnités journalières (${ctx.fmt(ij)}) sont versées à l’employeur.`,
          ecritures: [encaissement(`Indemnités journalières d’accident du travail (${ctx.nomComplet(x)})`, "649", ij)],
          effets: [{ type: "absence", id: x.id, semaines: 4 }]
        };
      }
    },
    {
      id: "demission", titre: "Démission d’un salarié", categorie: "Personnel",
      condition: (ctx) => ctx.employes.some((x) => x.contrat === "CDI" && x.depart === null && x.essaiFin < ctx.s),
      effet(ctx) {
        const liste = ctx.employes.filter((x) => x.contrat === "CDI" && x.depart === null && x.essaiFin < ctx.s);
        const x = liste[Math.floor(ctx.r() * liste.length)];
        const cp = c2(x.brut * 0.1 * Math.min(1, (ctx.s - x.arrivee) / 52) * 1.0);
        return {
          titre: `Démission de ${ctx.nomComplet(x)}`,
          texte: `${ctx.nomComplet(x)} démissionne pour rejoindre une autre entreprise. Après un préavis de deux semaines, il ou elle quitte l’entreprise : pensez à le remplacer. Avec le dernier salaire, l’employeur verse l’indemnité compensatrice des congés payés non pris (${ctx.fmt(cp)}) et remet le certificat de travail, l’attestation France Travail et le reçu pour solde de tout compte.`,
          planning: [{ dans: 2, libelle: `Indemnité compensatrice de congés payés (${ctx.nomComplet(x)})`, lignes: [["6412", cp], ["512", null, cp]] }],
          effets: [{ type: "depart", id: x.id, dans: 2, motif: "Démission" }]
        };
      }
    },
    {
      id: "conge-naissance", titre: "Congé de naissance", categorie: "Personnel", condition: avecSalaries,
      effet(ctx) {
        const x = unSalarie(ctx), ij = c2(x.brut * 0.9);
        return {
          titre: `Congé de naissance de ${ctx.nomComplet(x)}`,
          texte: `${ctx.nomComplet(x)} devient parent et prend un congé d’un mois. L’entreprise maintient le salaire et reçoit les indemnités de la sécurité sociale (${ctx.fmt(ij)}). Le poste doit être réorganisé pendant l’absence.`,
          ecritures: [encaissement(`Indemnités journalières reçues (${ctx.nomComplet(x)})`, "649", ij)],
          effets: [{ type: "absence", id: x.id, semaines: 4 }]
        };
      }
    },
    {
      id: "conflit-equipe", titre: "Conflit dans l’équipe", categorie: "Personnel",
      condition: (ctx) => ctx.employes.length >= 2,
      effet() {
        return {
          texte: "Deux salariés ne se parlent plus et l’ambiance se dégrade. Le modèle de Thomas et Kilmann (cours de management) aide à choisir l’attitude adaptée : ici, la collaboration, car les deux sont indispensables.",
          sansEcriture: "Aucune écriture : un conflit coûte en productivité, pas en factures.",
          effets: [{ type: "capacite", mult: 0.92, semaines: 4 }]
        };
      }
    },
    {
      id: "formation-opco", titre: "Formation prise en charge par l’OPCO", categorie: "Personnel", condition: avecSalaries,
      effet() {
        return {
          texte: "L’opérateur de compétences de votre branche (OPCO) finance une formation pour votre équipe. Les salariés gagnent en efficacité.",
          sansEcriture: "Aucune écriture : la formation est payée directement par l’OPCO à l’organisme de formation.",
          effets: [{ type: "formation" }]
        };
      }
    },
    {
      id: "epidemie", titre: "Épidémie de grippe", categorie: "Personnel",
      effet() {
        return {
          texte: "Une épidémie de grippe touche la région : des salariés sont absents quelques jours et la clientèle se fait plus rare.",
          sansEcriture: "Aucune écriture particulière : l’effet se lit dans l’activité de la période.",
          effets: [{ type: "capacite", mult: 0.85, semaines: 2 }, { type: "demande", mult: 0.92, semaines: 2 }]
        };
      }
    },
    {
      id: "controle-urssaf", titre: "Contrôle de l’URSSAF", categorie: "Juridique", condition: avecSalaries,
      effet(ctx) {
        const rappel = ctx.montant(0.002, 0.006), maj = c2(rappel * 0.1);
        return {
          texte: `Un contrôle de l’URSSAF révèle qu’une prime a été oubliée dans l’assiette des cotisations. Rappel de cotisations : ${ctx.fmt(rappel)} (compte 6451), plus ${ctx.fmt(maj)} de majorations de retard (compte 6582). À payer sous un mois.`,
          ecritures: [{ libelle: "Redressement URSSAF : rappel de cotisations et majorations", lignes: [["6451", rappel], ["6582", maj], ["431", null, rappel + maj]] }],
          planning: [{ dans: 4, libelle: "Paiement du redressement URSSAF", lignes: [["431", rappel + maj], ["512", null, rappel + maj]] }]
        };
      }
    },
    {
      id: "inspection-travail", titre: "Visite de l’inspection du travail", categorie: "Juridique",
      effet(ctx) {
        const m = Math.round(450 + ctx.r() * 1000);
        return {
          texte: `L’inspection du travail constate que des affichages obligatoires manquent et que le document unique d’évaluation des risques n’est pas à jour. Amende : ${ctx.fmt(m)} (compte 6582). Les amendes ne sont pas déductibles : elles seront réintégrées dans le résultat fiscal pour le calcul de l’impôt sur les sociétés.`,
          ecritures: [{ libelle: "Amende de l’inspection du travail", lignes: [["6582", m], ["512", null, m]] }]
        };
      }
    },

    // ------------------------------------------------------------------ Juridique et réglementation
    {
      id: "opposition-marque", titre: "Mise en demeure pour atteinte à une marque", categorie: "Juridique",
      effet(ctx) {
        const avocat = Math.round(1500 + ctx.r() * 2000), enseigne = ctx.montant(0.003, 0.008);
        return {
          texte: `Une entreprise titulaire d’une marque proche de « ${ctx.e.marque} » vous met en demeure de cesser de l’utiliser. Votre avocat négocie (${ctx.fmt(avocat)} HT d’honoraires) et vous adaptez votre logo et vos supports (${ctx.fmt(enseigne)} HT). D’où l’intérêt de vérifier sur data.inpi.fr, avant la création, que le nom et la marque sont disponibles.`,
          ecritures: [charge("Honoraires d’avocat (litige de marque)", "6226", avocat, 0.2), charge("Nouveaux supports de communication", "623", enseigne, 0.2)],
          effets: [{ type: "notoriete", delta: -0.03 }]
        };
      }
    },
    {
      id: "controle-sanitaire", titre: "Contrôle sanitaire", categorie: "Juridique", secteurs: ["boulangerie", "restaurant"],
      effet(ctx) {
        const ht = ctx.montant(0.01, 0.02, 100);
        return {
          texte: `Les services vétérinaires imposent de remplacer une vitrine réfrigérée devenue non conforme. Le nouveau matériel (${ctx.fmt(ht)} HT) sera utilisé plusieurs années : c’est une immobilisation (compte 2154), amortie sur 5 ans, et non une charge.`,
          ecritures: [{ libelle: "Achat d’une vitrine réfrigérée", lignes: [["2154", ht], ["44562", c2(ht * 0.2)], ["404", null, c2(ht * 1.2)]] }],
          planning: [{ dans: 4, libelle: "Paiement de la vitrine réfrigérée", lignes: [["404", c2(ht * 1.2)], ["512", null, c2(ht * 1.2)]] }],
          effets: [{ type: "immobilisation", compte: "2154", libelle: "Vitrine réfrigérée", montant: ht, duree: 5 }]
        };
      }
    },
    {
      id: "accessibilite", titre: "Mise en accessibilité du local", categorie: "Juridique", secteurs: ["boulangerie", "restaurant", "commerce", "coiffure"],
      effet(ctx) {
        const ht = ctx.montant(0.008, 0.015, 100);
        return {
          texte: `Votre local reçoit du public : il doit être accessible aux personnes handicapées. Vous faites installer une rampe et élargir la porte pour ${ctx.fmt(ht)} HT. Ces travaux améliorent durablement le local : ce sont des agencements (compte 2135), amortis sur 10 ans.`,
          ecritures: [{ libelle: "Travaux d’accessibilité du local", lignes: [["2135", ht], ["44562", c2(ht * 0.2)], ["404", null, c2(ht * 1.2)]] }],
          planning: [{ dans: 4, libelle: "Paiement des travaux d’accessibilité", lignes: [["404", c2(ht * 1.2)], ["512", null, c2(ht * 1.2)]] }],
          effets: [{ type: "immobilisation", compte: "2135", libelle: "Travaux d’accessibilité", montant: ht, duree: 10 }]
        };
      }
    },
    {
      id: "facture-electronique", titre: "Passage à la facturation électronique", categorie: "Juridique",
      effet(ctx) {
        const ht = Math.round(400 + ctx.r() * 600);
        return {
          texte: `Depuis le 1er septembre 2026, toutes les entreprises doivent pouvoir recevoir des factures électroniques, et les PME devront en émettre à partir du 1er septembre 2027. Vous vous abonnez à une plateforme agréée et paramétrez vos outils : ${ctx.fmt(ht)} HT.`,
          ecritures: [charge("Mise en place de la facturation électronique", "6228", ht, 0.2)]
        };
      }
    },
    {
      id: "controle-tva", titre: "Contrôle fiscal sur la TVA", categorie: "Juridique",
      effet(ctx) {
        const rappel = ctx.montant(0.002, 0.005), interets = c2(rappel * 0.05);
        return {
          texte: `Un contrôle révèle qu’un taux de TVA trop faible a été appliqué sur certaines ventes. Vous devez reverser ${ctx.fmt(rappel)} de TVA, que vous ne pouvez plus facturer aux clients : c’est donc une charge (compte 635). S’ajoutent ${ctx.fmt(interets)} d’intérêts de retard (compte 6582).`,
          ecritures: [{ libelle: "Rappel de TVA après contrôle fiscal", lignes: [["635", rappel], ["6582", interets], ["44551", null, rappel + interets]] }],
          planning: [{ dans: 4, libelle: "Paiement du rappel de TVA", lignes: [["44551", rappel + interets], ["512", null, rappel + interets]] }]
        };
      }
    },
    {
      id: "donnees-personnelles", titre: "Plainte sur les données personnelles", categorie: "Juridique",
      effet(ctx) {
        const ht = Math.round(1200 + ctx.r() * 1500);
        return {
          texte: `Un client se plaint de recevoir vos offres sans avoir donné son accord. Pour respecter le règlement général sur la protection des données (RGPD), vous faites auditer vos fichiers et vos formulaires par un conseil : ${ctx.fmt(ht)} HT.`,
          ecritures: [charge("Audit de conformité RGPD", "6226", ht, 0.2)]
        };
      }
    },
    {
      id: "litige-gagne", titre: "Litige gagné contre un fournisseur", categorie: "Juridique",
      effet(ctx) {
        const m = Math.round(800 + ctx.r() * 2200);
        return {
          texte: `Le tribunal condamne un ancien fournisseur, qui n’avait pas respecté son contrat, à vous verser ${ctx.fmt(m)} de dommages et intérêts (compte 7581).`,
          ecritures: [encaissement("Dommages et intérêts obtenus", "7581", m)]
        };
      }
    },

    // ------------------------------------------------------------------ Financier
    {
      id: "hausse-taux", titre: "Hausse du taux du découvert", categorie: "Financier",
      effet() {
        return {
          texte: "La banque relève d’un point le taux de votre découvert autorisé. Rester durablement à découvert coûte désormais plus cher.",
          sansEcriture: "Pas d’écriture : les agios futurs seront calculés au nouveau taux (compte 6616).",
          effets: [{ type: "tauxDecouvert", delta: 0.01 }]
        };
      }
    },
    {
      id: "frais-incident", titre: "Frais bancaires exceptionnels", categorie: "Financier",
      effet(ctx) {
        const m = Math.round(90 + ctx.r() * 200);
        return {
          texte: ctx.tresorerie < 0 ? `Des paiements ont été présentés alors que le compte était à découvert : la banque prélève ${ctx.fmt(m)} de commissions d’intervention.` : `La banque facture ${ctx.fmt(m)} pour la mise en place d’un nouveau terminal de paiement et d’une carte professionnelle.`,
          ecritures: [{ libelle: "Frais bancaires exceptionnels", lignes: [["627", m], ["512", null, m]] }]
        };
      }
    },
    {
      id: "assurance", titre: "Révision de la prime d’assurance", categorie: "Financier",
      effet(ctx) {
        const m = Math.round(200 + ctx.r() * 500);
        return {
          texte: `Votre assureur réévalue les risques de l’activité et réclame un complément de prime de ${ctx.fmt(m)} (compte 616). Les primes d’assurance ne sont pas soumises à la TVA.`,
          ecritures: [{ libelle: "Complément de prime d’assurance", lignes: [["616", m], ["512", null, m]] }]
        };
      }
    },
    {
      id: "sponsoring", titre: "Sponsoring du club local", categorie: "Commercial",
      effet(ctx) {
        const ht = Math.round(500 + ctx.r() * 1000);
        return {
          texte: `Le club de sport de la ville vous propose d’afficher votre logo sur les maillots contre ${ctx.fmt(ht)} HT. Vous acceptez : c’est une dépense de publicité (compte 623), qui améliore votre image localement.`,
          ecritures: [charge("Parrainage du club sportif local", "623", ht, 0.2)],
          effets: [{ type: "notoriete", delta: 0.03 }]
        };
      }
    },
    {
      id: "materiel-vole-chantier", titre: "Vol sur un chantier", categorie: "Sinistre", secteurs: ["batiment"],
      effet(ctx) {
        const ht = ctx.montant(0.003, 0.007);
        return {
          texte: `De l’outillage a été volé sur un chantier pendant la nuit. Il faut le racheter (${ctx.fmt(ht)} HT). Comme il s’agit de petit outillage de faible valeur, il est passé directement en charge (compte 6063). L’assurance ne couvre pas les vols sur chantier non clos.`,
          ecritures: [charge("Rachat de l’outillage volé", "6063", ht, 0.2)],
          effets: [{ type: "capacite", mult: 0.9, semaines: 1 }]
        };
      }
    },
    {
      id: "nouvelle-reglementation-chauffage", titre: "Nouvelle réglementation sur le chauffage", categorie: "Marché", secteurs: ["batiment"],
      effet() {
        return {
          texte: "Une évolution des aides publiques à la rénovation énergétique pousse les ménages à remplacer leurs chaudières. Les demandes de devis affluent.",
          sansEcriture: "Pas d’écriture : seuls les travaux réalisés et facturés seront enregistrés.",
          effets: [{ type: "demande", mult: 1.15, semaines: 10 }]
        };
      }
    },
    {
      id: "client-fidele-agence", titre: "Un client historique part", categorie: "Commercial", secteurs: ["agence"],
      effet() {
        return {
          texte: "Un client important internalise sa communication et met fin à votre collaboration. Il faut prospecter pour compenser.",
          sansEcriture: "Aucune écriture : un client perdu ne se comptabilise pas, ses futures commandes n’existent tout simplement plus.",
          effets: [{ type: "demande", mult: 0.85, semaines: 10 }]
        };
      }
    },
    {
      id: "appli-livraison", titre: "Référencement sur une plateforme de livraison", categorie: "Commercial", secteurs: ["restaurant", "boulangerie"],
      effet(ctx) {
        const ht = Math.round(300 + ctx.r() * 400);
        return {
          texte: `Vous rejoignez une plateforme de livraison de repas. Frais de mise en service : ${ctx.fmt(ht)} HT (compte 6228). Les commandes à emporter augmentent, mais la plateforme prélève une commission sur chaque vente.`,
          ecritures: [charge("Frais d’inscription à la plateforme de livraison", "6228", ht, 0.2)],
          effets: [{ type: "demande", mult: 1.12, semaines: 12 }, { type: "coutAchat", mult: 1.04, semaines: 12 }]
        };
      }
    },
    {
      id: "mariage-saison", titre: "Saison des mariages", categorie: "Commercial", secteurs: ["coiffure"],
      effet() {
        return {
          texte: "Plusieurs mariages réservent coiffures et essais : l’agenda est plein pendant un mois.",
          sansEcriture: "Pas d’écriture à la réservation : les prestations seront enregistrées une fois réalisées.",
          effets: [{ type: "demande", mult: 1.15, semaines: 4 }]
        };
      }
    },
    {
      id: "produits-revendus", titre: "Rayon de produits de soin", categorie: "Commercial", secteurs: ["coiffure"],
      effet(ctx) {
        const ht = ctx.montant(0.01, 0.02, 10);
        return {
          texte: `Vous lancez la vente de produits de soin. Un premier lot est acheté pour ${ctx.fmt(ht)} HT : c’est un achat de marchandises (compte 607), distinct de vos produits utilisés pour les prestations.`,
          ecritures: [{ libelle: "Achat d’un lot de produits de soin", lignes: [["607", ht], ["44566", c2(ht * 0.2)], ["401", null, c2(ht * 1.2)]] }],
          planning: [{ dans: 4, libelle: "Paiement du lot de produits de soin", lignes: [["401", c2(ht * 1.2)], ["512", null, c2(ht * 1.2)]] }],
          effets: [{ type: "demande", mult: 1.08, semaines: 20 }]
        };
      }
    },
    {
      id: "soldes-flottantes", titre: "Soldes anticipées des concurrents", categorie: "Marché", secteurs: ["commerce", "ecommerce"],
      effet() {
        return {
          texte: "Les grandes enseignes lancent des promotions massives avant la période des soldes. Vos clients attendent ou partent ailleurs.",
          sansEcriture: "Aucune écriture : l’effet se lira dans vos ventes.",
          effets: [{ type: "demande", mult: 0.85, semaines: 3 }]
        };
      }
    },
    {
      id: "marketplace", titre: "Ouverture sur une place de marché", categorie: "Commercial", secteurs: ["ecommerce", "commerce"],
      effet(ctx) {
        const ht = Math.round(400 + ctx.r() * 600);
        return {
          texte: `Vous ouvrez une boutique sur une grande place de marché en ligne. Frais d’ouverture : ${ctx.fmt(ht)} HT. Les ventes augmentent, mais la commission prélevée sur chaque vente renchérit vos coûts.`,
          ecritures: [charge("Frais d’ouverture sur la place de marché", "6228", ht, 0.2)],
          effets: [{ type: "demande", mult: 1.15, semaines: 16 }, { type: "coutAchat", mult: 1.05, semaines: 16 }]
        };
      }
    },
    {
      id: "influenceur", titre: "Partenariat avec une créatrice de contenu", categorie: "Commercial", secteurs: ["ecommerce", "commerce", "coiffure", "restaurant"],
      effet(ctx) {
        const ht = Math.round(800 + ctx.r() * 1500);
        return {
          texte: `Une créatrice de contenu présente vos produits à sa communauté contre ${ctx.fmt(ht)} HT. C’est une dépense de publicité (compte 623). Depuis la loi du 9 juin 2023, la mention de la collaboration commerciale est obligatoire dans ses publications.`,
          ecritures: [charge("Partenariat avec une créatrice de contenu", "623", ht, 0.2)],
          effets: [{ type: "demande", mult: 1.2, semaines: 3 }]
        };
      }
    },
    {
      id: "avance-client", titre: "Acompte d’un client important", categorie: "Commercial", secteurs: ["agence", "batiment"],
      effet(ctx) {
        const m = ctx.montant(0.005, 0.012, 100), tva = c2(m * ctx.tva);
        return {
          texte: `Un client vous verse un acompte de ${ctx.fmt(m + tva)} TTC à la commande d’un projet. Ce n’est pas encore une vente : tant que le travail n’est pas fait, c’est une dette envers le client (compte 419). La TVA est due dès l’encaissement de l’acompte sur les prestations de services.`,
          ecritures: [{ libelle: "Acompte reçu d’un client", lignes: [["512", m + tva], ["419", null, m], ["44571", null, tva]] }],
          planning: [{ dans: 6, libelle: "Facture finale : imputation de l’acompte", lignes: [["419", m], [ctx.compteVente, null, m]] }]
        };
      }
    }
  ];
})();
