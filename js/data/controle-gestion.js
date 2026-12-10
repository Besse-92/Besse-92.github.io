/* ==========================================================================
   Cours de contrôle de gestion : les fondamentaux de la comptabilité de
   gestion, puis trois méthodes de calcul des coûts complets.
   Les exemples chiffrés sont construits pour le cours.
   ========================================================================== */
window.COURS = window.COURS || {};
window.COURS.controle = {
  titre: "Contrôle de gestion",
  intro: "Calculer ce que coûte un produit, du coût d’achat des matières au résultat analytique, avec trois méthodes : les coûts complets, les centres d’analyse et la méthode ABC.",
  parties: [
    {
      id: "fondamentaux",
      titre: "Les fondamentaux",
      modules: [
        {
          id: "comptabilite-gestion",
          titre: "La comptabilité de gestion",
          intro: "La comptabilité générale donne le résultat de toute l’entreprise. La comptabilité de gestion répond à une autre question : combien coûte chaque produit, et lequel rapporte de l’argent ?",
          sections: [
            {
              titre: "À quoi sert le contrôle de gestion",
              blocs: [
                { t: "p", x: "Le contrôle de gestion aide la direction à piloter l’entreprise : fixer des objectifs, mesurer les résultats obtenus et corriger la trajectoire. Son premier outil est la comptabilité de gestion, longtemps appelée comptabilité analytique, qui calcule le coût des produits, des services ou des activités." },
                { t: "liste", items: [
                  "Fixer un prix de vente en connaissant le coût de revient du produit.",
                  "Repérer les produits qui dégagent un bénéfice et ceux qui font perdre de l’argent.",
                  "Évaluer les stocks de matières et de produits finis.",
                  "Préparer les budgets, puis comparer les coûts constatés aux coûts prévus."
                ] },
                { t: "tableau", entetes: ["", "Comptabilité générale", "Comptabilité de gestion"], lignes: [
                  ["Obligation", "Obligatoire pour toutes les entreprises", "Facultative, organisée librement par l’entreprise"],
                  ["Destinataires", "Associés, banques, administration fiscale", "Dirigeants et responsables internes"],
                  ["Classement des charges", "Par nature : achats, salaires, impôts", "Par destination : produit, atelier, activité"],
                  ["Résultat obtenu", "Un résultat global pour l’entreprise", "Un résultat par produit ou par activité"]
                ] }
              ]
            },
            {
              titre: "Charges directes et charges indirectes",
              blocs: [
                { t: "p", x: "Pour calculer le coût d’un produit, on classe chaque charge selon la façon dont elle peut lui être affectée." },
                { t: "dl", items: [
                  ["Charge directe", "Elle concerne un seul produit et lui est affectée sans calcul intermédiaire : la matière consommée par ce produit, les heures de main-d’œuvre passées à le fabriquer."],
                  ["Charge indirecte", "Elle concerne plusieurs produits à la fois : le loyer de l’usine, l’entretien des machines, le salaire du responsable des achats. Elle doit être répartie entre les produits avant d’être imputée à leur coût."]
                ] },
                { t: "p", x: "Toute la difficulté du calcul des coûts tient aux charges indirectes. Les méthodes des centres d’analyse et ABC sont deux façons de les répartir." },
                { t: "note", x: "Ne confondez pas charges directes et charges variables. Une charge directe peut être fixe, comme le salaire mensuel d’un ouvrier affecté à un seul produit." }
              ]
            },
            {
              titre: "Des charges de la comptabilité générale aux charges incorporées",
              blocs: [
                { t: "p", x: "La comptabilité de gestion part des charges de la comptabilité générale, mais elle n’en retient pas toujours la totalité, et elle en ajoute parfois." },
                { t: "dl", items: [
                  ["Charges non incorporables", "Charges de la comptabilité générale écartées du calcul des coûts parce qu’elles ne relèvent pas de l’activité normale : charges exceptionnelles, amendes, certaines dotations aux provisions."],
                  ["Éléments supplétifs", "Charges qui n’apparaissent pas en comptabilité générale mais que l’on ajoute pour obtenir des coûts comparables : la rémunération du travail d’un exploitant individuel qui ne se verse pas de salaire, ou la rémunération des capitaux propres."]
                ] },
                { t: "formule", x: "Charges incorporées = charges de la comptabilité générale − charges non incorporables + éléments supplétifs" },
                { t: "p", x: "L’écart entre les deux comptabilités s’appelle la différence d’incorporation. C’est elle qui explique que le résultat analytique ne soit pas égal au résultat de la comptabilité générale." }
              ]
            },
            {
              titre: "La hiérarchie des coûts",
              blocs: [
                { t: "p", x: "Le coût d’un produit se construit par étapes, en suivant le circuit de l’entreprise : on achète, on produit, on vend." },
                { t: "tableau", entetes: ["Coût", "Ce qu’il comprend"], lignes: [
                  ["Coût d’achat", "Prix d’achat des matières et marchandises, plus les charges d’approvisionnement (transport, réception, service achats)."],
                  ["Coût de production", "Coût d’achat des matières consommées, plus les charges de fabrication : main-d’œuvre directe, charges des ateliers."],
                  ["Coût de revient", "Coût de production des produits vendus, plus les charges de distribution (commerciaux, livraisons, publicité)."],
                  ["Résultat analytique", "Chiffre d’affaires moins coût de revient, pour chaque produit."]
                ] },
                { t: "formule", x: "Coût de revient = coût de production des produits vendus + coût de distribution" },
                { t: "formule", x: "Résultat analytique = chiffre d’affaires − coût de revient" },
                { t: "note", x: "Le coût de production porte sur les produits fabriqués ; le coût de revient porte sur les produits vendus. Entre les deux, il faut passer par les stocks de produits finis." }
              ]
            },
            {
              titre: "Évaluer les stocks : le CMUP",
              blocs: [
                { t: "p", x: "Quand une matière est achetée à des prix différents, il faut choisir à quel coût valoriser ce qui sort du stock. La méthode la plus utilisée dans les exercices est le coût moyen unitaire pondéré (CMUP), calculé sur la période, stock initial compris." },
                { t: "formule", x: "CMUP = (valeur du stock initial + coût des entrées) ÷ (quantité du stock initial + quantité entrée)" },
                { t: "p", x: "Exemple : une boulangerie a en stock 500 kg de farine valant 505 €. Elle en achète 2 000 kg pour un coût d’achat de 2 100 €." },
                { t: "tableau", entetes: ["Élément", "Quantité", "Coût unitaire", "Montant"], lignes: [
                  ["Stock initial", "500 kg", "1,01 €", "505,00 €"],
                  ["Entrées", "2 000 kg", "1,05 €", "2 100,00 €"],
                  ["Total disponible", "2 500 kg", "1,042 €", "2 605,00 €"],
                  ["Sorties", "1 800 kg", "1,042 €", "1 875,60 €"],
                  ["Stock final", "700 kg", "1,042 €", "729,40 €"]
                ] },
                { t: "p", x: "Le suivi des entrées et des sorties s’appelle l’inventaire permanent. Le plan comptable général admet aussi la méthode du premier entré, premier sorti (PEPS)." }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "methodes",
      titre: "Les méthodes de calcul des coûts",
      modules: [
        {
          id: "couts-complets",
          titre: "Les coûts complets",
          intro: "La méthode des coûts complets incorpore toutes les charges au coût des produits, directes comme indirectes, étape par étape jusqu’au résultat analytique.",
          sections: [
            {
              titre: "Le principe",
              blocs: [
                { t: "p", x: "Avec les coûts complets, chaque produit supporte sa part de toutes les charges incorporées. Les charges directes lui sont affectées ; les charges indirectes lui sont imputées à l’aide d’unités d’œuvre, dont le coût est calculé dans les centres d’analyse." },
                { t: "liste", items: [
                  "Calculer le coût d’achat des matières achetées.",
                  "Tenir l’inventaire permanent des matières pour valoriser les consommations.",
                  "Calculer le coût de production des produits fabriqués.",
                  "Tenir l’inventaire permanent des produits finis pour valoriser les sorties.",
                  "Calculer le coût de revient des produits vendus.",
                  "En déduire le résultat analytique de chaque produit."
                ] },
                { t: "p", x: "Le fil rouge de ce module : une boulangerie fabrique des baguettes. Les étapes ci-dessous reprennent ses chiffres." }
              ]
            },
            {
              titre: "Le coût d’achat",
              blocs: [
                { t: "formule", x: "Coût d’achat = prix d’achat + charges d’approvisionnement" },
                { t: "p", x: "La boulangerie achète 2 000 kg de farine à 0,90 € le kilo. Le centre approvisionnement coûte 0,15 € par kilo acheté." },
                { t: "tableau", entetes: ["Élément", "Quantité", "Coût unitaire", "Montant"], lignes: [
                  ["Prix d’achat", "2 000 kg", "0,90 €", "1 800 €"],
                  ["Charges d’approvisionnement", "2 000 kg", "0,15 €", "300 €"],
                  ["Coût d’achat", "2 000 kg", "1,05 €", "2 100 €"]
                ] },
                { t: "p", x: "Ces 2 000 kg entrent ensuite dans l’inventaire permanent ; le CMUP obtenu, 1,042 € le kilo, sert à valoriser la farine consommée (voir La comptabilité de gestion, partie CMUP)." }
              ]
            },
            {
              titre: "Le coût de production",
              blocs: [
                { t: "formule", x: "Coût de production = matières consommées + main-d’œuvre directe + charges indirectes de production" },
                { t: "p", x: "La boulangerie fabrique 5 000 baguettes. Elle consomme 1 800 kg de farine au CMUP de 1,042 €, plus 64,40 € de sel et de levure. Les boulangers travaillent 120 heures à 18 € de l’heure. Le fournil compte 80 heures de four à 25 € l’heure." },
                { t: "tableau", entetes: ["Élément", "Quantité", "Coût unitaire", "Montant"], lignes: [
                  ["Farine consommée", "1 800 kg", "1,042 €", "1 875,60 €"],
                  ["Sel et levure", "", "", "64,40 €"],
                  ["Main-d’œuvre directe", "120 h", "18,00 €", "2 160,00 €"],
                  ["Charges du fournil", "80 h", "25,00 €", "2 000,00 €"],
                  ["Coût de production", "5 000 baguettes", "1,22 €", "6 100,00 €"]
                ] }
              ]
            },
            {
              titre: "Le coût de revient et le résultat analytique",
              blocs: [
                { t: "p", x: "La boulangerie vend 4 800 baguettes à 1,50 €. Les 200 restantes rejoignent le stock de produits finis. Les charges de distribution s’élèvent à 2 € par tranche de 100 € de chiffre d’affaires." },
                { t: "tableau", entetes: ["Élément", "Quantité", "Coût unitaire", "Montant"], lignes: [
                  ["Coût de production des baguettes vendues", "4 800", "1,22 €", "5 856 €"],
                  ["Charges de distribution", "72 (7 200 € ÷ 100)", "2,00 €", "144 €"],
                  ["Coût de revient", "4 800", "1,25 €", "6 000 €"],
                  ["Chiffre d’affaires", "4 800", "1,50 €", "7 200 €"],
                  ["Résultat analytique", "4 800", "0,25 €", "1 200 €"]
                ] },
                { t: "p", x: "Quand l’entreprise a un stock initial de produits finis, on passe d’abord par l’inventaire permanent des produits finis : les sorties sont valorisées au CMUP des produits finis, et non au coût de production de la période." },
                { t: "p", x: "Le total des résultats analytiques, corrigé des différences d’incorporation, permet de retrouver le résultat de la comptabilité générale. C’est le rapprochement des deux comptabilités." }
              ]
            },
            {
              titre: "Les limites de la méthode",
              blocs: [
                { t: "liste", items: [
                  "Le coût obtenu dépend des clés de répartition des charges indirectes : une autre clé donne un autre coût.",
                  "Les charges fixes sont réparties sur les quantités produites : si l’activité baisse, le coût unitaire monte, sans que l’entreprise travaille moins bien.",
                  "Un produit dont le résultat est négatif en coût complet n’est pas forcément à abandonner : s’il couvre ses charges variables, il contribue à absorber les charges fixes."
                ] },
                { t: "note", x: "Avant de supprimer un produit déficitaire, calculez sa marge sur coûts variables. Les charges fixes qu’il supportait ne disparaîtront pas avec lui." }
              ]
            }
          ]
        },
        {
          id: "centres-analyse",
          titre: "Les centres d’analyse",
          intro: "La méthode des centres d’analyse, aussi appelée méthode des sections homogènes, répartit les charges indirectes entre les services de l’entreprise avant de les imputer aux produits.",
          sections: [
            {
              titre: "Centres principaux et centres auxiliaires",
              blocs: [
                { t: "p", x: "Un centre d’analyse est une division de l’entreprise, souvent un service, dont on regroupe les charges indirectes. On en distingue deux sortes." },
                { t: "dl", items: [
                  ["Centre principal", "Il travaille directement pour les produits : approvisionnement, ateliers de production, distribution. Son activité se mesure par une unité d’œuvre."],
                  ["Centre auxiliaire", "Il travaille pour les autres centres : administration, entretien, gestion du personnel. Ses charges sont transférées aux autres centres."]
                ] },
                { t: "p", x: "Le calcul se fait dans un tableau unique, le tableau de répartition des charges indirectes, en trois temps : répartition primaire, répartition secondaire, calcul du coût des unités d’œuvre." }
              ]
            },
            {
              titre: "La répartition primaire",
              blocs: [
                { t: "p", x: "Chaque charge indirecte est ventilée entre tous les centres, auxiliaires et principaux, selon des clés de répartition exprimées en pourcentage : surface occupée, effectif, puissance des machines." },
                { t: "tableau", entetes: ["Charge", "Montant", "Entretien", "Approvisionnement", "Production", "Distribution"], lignes: [
                  ["Personnel", "20 000 €", "10 % : 2 000", "20 % : 4 000", "50 % : 10 000", "20 % : 4 000"],
                  ["Énergie", "8 000 €", "25 % : 2 000", "0", "75 % : 6 000", "0"],
                  ["Total primaire", "28 000 €", "4 000", "4 000", "16 000", "4 000"]
                ] }
              ]
            },
            {
              titre: "La répartition secondaire",
              blocs: [
                { t: "p", x: "Les centres auxiliaires sont ensuite vidés vers les centres qui ont utilisé leurs services. À la fin, le total des centres auxiliaires est nul et toutes les charges se trouvent dans les centres principaux." },
                { t: "p", x: "Dans l’exemple, le centre Entretien (4 000 €) cède 25 % à l’approvisionnement, 50 % à la production et 25 % à la distribution : 1 000 €, 2 000 € et 1 000 €. Les centres principaux totalisent alors 5 000 €, 18 000 € et 5 000 €." },
                { t: "h", x: "En cascade" },
                { t: "p", x: "Quand un centre auxiliaire travaille pour un autre mais pas l’inverse, on les vide l’un après l’autre : le premier se déverse aussi dans le second, puis le second se déverse dans les centres principaux." },
                { t: "h", x: "Les prestations réciproques" },
                { t: "p", x: "Quand deux centres auxiliaires se rendent des services l’un à l’autre, on pose un système d’équations. Exemple : Administration a 9 400 € de charges primaires et cède 20 % de son total à Entretien ; Entretien a 4 000 € et cède 10 % de son total à Administration." },
                { t: "formule", x: "A = 9 400 + 0,10 E et E = 4 000 + 0,20 A" },
                { t: "p", x: "En remplaçant E dans la première équation : A = 9 400 + 400 + 0,02 A, d’où A = 10 000 € et E = 6 000 €. Ce sont ces totaux, et non les montants primaires, que l’on répartit selon les clés." }
              ]
            },
            {
              titre: "Unités d’œuvre et taux de frais",
              blocs: [
                { t: "p", x: "Chaque centre principal mesure son activité par une unité d’œuvre : l’heure machine pour un atelier, le kilo acheté pour l’approvisionnement. Le coût de l’unité d’œuvre est le total du centre après répartition secondaire, divisé par le nombre d’unités d’œuvre." },
                { t: "formule", x: "Coût de l’unité d’œuvre = total du centre après répartition secondaire ÷ nombre d’unités d’œuvre" },
                { t: "tableau", entetes: ["Centre", "Total", "Unité d’œuvre", "Nombre", "Coût de l’unité"], lignes: [
                  ["Approvisionnement", "5 000 €", "kg de matière achetée", "10 000", "0,50 €"],
                  ["Production", "18 000 €", "heure machine", "600", "30,00 €"],
                  ["Distribution", "5 000 €", "100 € de chiffre d’affaires", "2 500", "2,00 €"]
                ] },
                { t: "p", x: "Quand l’activité d’un centre se mesure en euros, par exemple 100 € de chiffre d’affaires, on parle d’assiette de frais. Le coût de l’unité devient un taux de frais : ici, la distribution coûte 2 % du chiffre d’affaires." }
              ]
            },
            {
              titre: "Imputer les charges aux produits",
              blocs: [
                { t: "p", x: "Chaque produit reçoit les charges d’un centre au prorata des unités d’œuvre qu’il a consommées." },
                { t: "formule", x: "Charges imputées = nombre d’unités d’œuvre consommées par le produit × coût de l’unité d’œuvre" },
                { t: "p", x: "Un produit qui a utilisé 250 heures machine dans le centre Production reçoit 250 × 30 € = 7 500 € de charges indirectes de production. Ces montants s’ajoutent aux charges directes pour former le coût d’achat, le coût de production ou le coût de revient." },
                { t: "note", x: "Les coûts d’unité d’œuvre se calculent souvent avec des décimales. Arrondissez-les au centime et utilisez la valeur arrondie dans la suite, en le précisant sur votre copie." }
              ]
            }
          ]
        },
        {
          id: "abc",
          titre: "La méthode ABC",
          intro: "La méthode ABC (Activity-Based Costing) répartit les charges indirectes selon les activités que chaque produit consomme réellement, au lieu de les répartir selon le volume produit.",
          sections: [
            {
              titre: "Pourquoi une autre méthode",
              blocs: [
                { t: "p", x: "La méthode est formalisée à la fin des années 1980 par Robin Cooper et Robert S. Kaplan, professeurs à Harvard. Les charges indirectes pèsent alors de plus en plus lourd et les gammes de produits se diversifient." },
                { t: "p", x: "Avec des clés liées au volume, comme les heures de main-d’œuvre, un produit fabriqué en grandes séries supporte une grosse part des charges de lancement, de réglage ou de contrôle, alors qu’un produit en petites séries en consomme bien davantage par unité. Le premier paraît trop cher, le second trop rentable : c’est le subventionnement croisé." }
              ]
            },
            {
              titre: "Activités et inducteurs",
              blocs: [
                { t: "dl", items: [
                  ["Activité", "Ensemble de tâches qui concourent à un même résultat : passer les commandes, régler les machines, contrôler la qualité, livrer les clients."],
                  ["Inducteur de coût", "Ce qui fait varier le coût d’une activité et permet de mesurer ce qu’en consomme chaque produit : le nombre de commandes, de lots lancés, de contrôles, de livraisons."]
                ] },
                { t: "p", x: "La logique est la suivante : les produits consomment des activités, et les activités consomment des ressources." },
                { t: "tableau", entetes: ["Activité", "Inducteur possible"], lignes: [
                  ["Approvisionner", "Nombre de commandes passées"],
                  ["Régler les machines", "Nombre de lots lancés"],
                  ["Usiner", "Heure machine"],
                  ["Contrôler la qualité", "Nombre de contrôles"],
                  ["Expédier", "Nombre de livraisons"]
                ] }
              ]
            },
            {
              titre: "Regrouper les activités",
              blocs: [
                { t: "p", x: "Quand plusieurs activités ont le même inducteur, on additionne leurs coûts : elles forment un centre de regroupement. On calcule alors un seul coût d’inducteur pour l’ensemble." },
                { t: "p", x: "Exemple : passer les commandes (12 000 €) et réceptionner les composants (18 000 €) dépendent toutes deux du nombre de commandes. Avec 300 commandes dans la période, le coût de l’inducteur est de 30 000 € ÷ 300 = 100 € par commande." }
              ]
            },
            {
              titre: "Calculer le coût d’un produit",
              blocs: [
                { t: "formule", x: "Coût de l’inducteur = coût de l’activité (ou du regroupement) ÷ volume total de l’inducteur" },
                { t: "formule", x: "Charges indirectes d’un produit = somme des volumes d’inducteurs consommés × coût de chaque inducteur" },
                { t: "liste", items: [
                  "Recenser les activités et leur coût.",
                  "Choisir l’inducteur de chaque activité, puis regrouper les activités qui partagent le même inducteur.",
                  "Calculer le coût unitaire de chaque inducteur.",
                  "Imputer à chaque produit les charges indirectes selon les inducteurs qu’il consomme.",
                  "Ajouter les charges directes pour obtenir le coût de revient."
                ] },
                { t: "p", x: "Exemple : l’activité Lancer les séries coûte 30 000 € pour 150 lots, soit 200 € par lot. Un produit fabriqué en 20 lots reçoit 4 000 € de charges de lancement, quel que soit le nombre d’unités par lot." }
              ]
            },
            {
              titre: "Atouts et limites",
              blocs: [
                { t: "liste", items: [
                  "Des coûts plus fidèles quand les produits sont variés et les charges indirectes importantes.",
                  "Une lecture par activité qui aide à réduire les coûts : on agit sur le nombre de commandes ou de réglages, pas seulement sur les prix.",
                  "Une démarche coûteuse à mettre en place : il faut recenser les activités et mesurer les inducteurs.",
                  "Le choix des inducteurs reste une part de jugement, comme le choix des clés dans les centres d’analyse."
                ] },
                { t: "p", x: "Le pilotage de l’entreprise à partir des activités s’appelle l’ABM, Activity-Based Management." }
              ]
            }
          ]
        }
      ]
    }
  ]
};
