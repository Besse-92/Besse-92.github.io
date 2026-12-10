/* ==========================================================================
   Exercices par thème : séries de questions à choix multiples (corrigées
   question par question) et cas pratiques (corrigés avec le bouton CORRECTION).
   Les règles citées sont celles des cours du site, vérifiées au 4 décembre 2026.
   qcm : { q: question, c: [choix], r: indice de la bonne réponse, e: explication }
   cas : { titre, enonce: [paragraphes], questions: [[question, corrigé]] }
   ========================================================================== */
window.EXERCICES_THEMES = {
  comptabilite: {
    titre: "Comptabilité",
    intro: "Des questions corrigées une à une sur les écritures courantes : achats, ventes, TVA, immobilisations, paie et fin d’exercice.",
    series: [
      {
        id: "ecritures",
        titre: "Les écritures courantes",
        intro: "Achats, ventes, TVA, immobilisations, paie et fin d’exercice : reconnaître le bon compte et le bon montant.",
        liens: [["Comptabilité : les bases", "#/comptabilite/principes"], ["TVA", "#/comptabilite/tva"], ["Immobilisations", "#/comptabilite/immobilisations"], ["Fin d’exercice", "#/comptabilite/cloture"]],
        qcm: [
          { q: "Une entreprise achète des marchandises à crédit pour 1 000 € HT, avec une TVA de 20 %. Quel compte est crédité, et de combien ?",
            c: ["401 Fournisseurs, pour 1 200 €", "607 Achats de marchandises, pour 1 000 €", "44566 TVA déductible, pour 200 €", "512 Banque, pour 1 200 €"], r: 0,
            e: "On débite 607 pour 1 000 € et 44566 pour 200 €, puis on crédite le fournisseur (401) du montant TTC, 1 200 €. La banque n’intervient qu’au moment du règlement." },
          { q: "Que signifie le principe de la partie double ?",
            c: ["Dans chaque écriture, le total des débits est égal au total des crédits", "Chaque opération est enregistrée dans deux journaux différents", "L’actif est toujours égal au double des capitaux propres", "Chaque charge doit être compensée par un produit de même montant"], r: 0,
            e: "Toute opération touche au moins deux comptes : l’un est débité, l’autre crédité, pour le même montant total. C’est ce qui garantit l’équilibre du bilan." },
          { q: "Quel est normalement le solde du compte 44571 TVA collectée ?",
            c: ["Créditeur : c’est une dette envers l’État", "Débiteur : c’est une créance sur l’État", "Toujours nul", "Il dépend du taux de TVA appliqué"], r: 0,
            e: "La TVA collectée sur les ventes est due à l’État. Elle est inscrite au crédit et forme une dette jusqu’à la déclaration de TVA." },
          { q: "Une entreprise achète un ordinateur de 1 500 € HT qu’elle utilisera pendant trois ans. Quel compte est débité ?",
            c: ["2183 Matériel de bureau et matériel informatique", "606 Achats non stockés de matières et fournitures", "615 Entretien et réparations", "6811 Dotations aux amortissements"], r: 0,
            e: "Un bien destiné à servir durablement l’entreprise est une immobilisation : il est inscrit à l’actif, puis amorti sur sa durée d’utilisation. Les petits matériels de moins de 500 € HT peuvent, sur option, être passés en charges." },
          { q: "Une machine achetée 12 000 € HT est mise en service le 1er avril N et amortie en linéaire sur 5 ans. L’exercice correspond à l’année civile. Quelle est la dotation de l’exercice N ?",
            c: ["1 800 €", "2 400 €", "1 200 €", "3 000 €"], r: 0,
            e: "L’annuité pleine vaut 12 000 ÷ 5 = 2 400 €. La machine n’a servi que 9 mois en N : 2 400 × 9 ÷ 12 = 1 800 €." },
          { q: "Un salarié a un salaire brut de 2 500 € et des cotisations salariales de 550 €. Quel montant est inscrit au crédit du compte 421 Personnel, rémunérations dues, avant prélèvement à la source ?",
            c: ["1 950 €", "2 500 €", "3 050 €", "550 €"], r: 0,
            e: "Le brut (2 500 €) est débité en 641. Les cotisations salariales (550 €) sont créditées aux organismes sociaux (431, 437), et le net à payer, 1 950 €, au compte 421." },
          { q: "Une entreprise facture une prestation de 2 000 € HT avec une TVA de 20 %, payable à 30 jours. Quelle écriture passe-t-elle ?",
            c: ["Débit 411 pour 2 400 €, crédit 706 pour 2 000 € et crédit 44571 pour 400 €", "Débit 512 pour 2 400 €, crédit 706 pour 2 400 €", "Débit 706 pour 2 000 €, débit 44566 pour 400 €, crédit 411 pour 2 400 €", "Débit 411 pour 2 000 €, crédit 706 pour 2 000 €"], r: 0,
            e: "Le client doit le montant TTC (411 au débit). La vente est un produit HT (706) et la TVA collectée une dette (44571). La banque n’est touchée qu’au paiement." },
          { q: "Le stock initial de marchandises vaut 5 000 € et le stock final 8 000 €. Quel est l’effet de la variation de stock sur le résultat ?",
            c: ["Elle augmente le résultat de 3 000 €", "Elle diminue le résultat de 3 000 €", "Elle augmente le résultat de 8 000 €", "Elle n’a aucun effet sur le résultat"], r: 0,
            e: "Le compte 6037 est débité du stock initial (5 000 €) et crédité du stock final (8 000 €). Son solde créditeur de 3 000 € diminue les charges : une partie des achats de l’année est encore en réserve et n’a pas été consommée." },
          { q: "Qu’est-ce qu’une charge constatée d’avance ?",
            c: ["Une charge comptabilisée dans l’exercice mais qui concerne en partie l’exercice suivant", "Une charge de l’exercice dont la facture n’est pas encore arrivée", "Une provision pour un risque futur", "Un acompte versé à un fournisseur d’immobilisation"], r: 0,
            e: "Par exemple une assurance payée le 1er octobre pour un an : les 9 mois de l’année suivante sont retirés des charges et inscrits à l’actif, au compte 486. Une charge dont la facture n’est pas arrivée est une charge à payer." },
          { q: "Une échéance d’emprunt de 1 000 € comprend 150 € d’intérêts. Quelle écriture constate le paiement ?",
            c: ["Débit 164 pour 850 €, débit 6611 pour 150 €, crédit 512 pour 1 000 €", "Débit 6611 pour 1 000 €, crédit 512 pour 1 000 €", "Débit 164 pour 1 000 €, crédit 512 pour 1 000 €", "Débit 512 pour 1 000 €, crédit 164 pour 850 € et crédit 6611 pour 150 €"], r: 0,
            e: "Seuls les intérêts sont une charge (6611). Le remboursement du capital (850 €) diminue la dette envers la banque (164) sans toucher au résultat." },
          { q: "Une entreprise est soumise à la TVA. Sur un mois, la TVA collectée vaut 9 000 € et la TVA déductible 6 500 €. Que fait-elle ?",
            c: ["Elle verse 2 500 € à l’État", "Elle verse 9 000 € à l’État", "Elle obtient un crédit de TVA de 2 500 €", "Elle verse 15 500 € à l’État"], r: 0,
            e: "La TVA à décaisser est la différence entre la TVA collectée et la TVA déductible : 9 000 − 6 500 = 2 500 €, inscrite au compte 44551 avant paiement. Si la TVA déductible était plus forte, l’entreprise aurait un crédit de TVA." }
        ]
      }
    ]
  },

  finance: {
    titre: "Finance d’entreprise",
    intro: "Des énoncés chiffrés sur les documents financiers, générés pour l’entreprise de votre choix, et des questions sur l’analyse financière.",
    series: [
      {
        id: "analyse",
        titre: "Analyser les documents financiers",
        intro: "Soldes intermédiaires de gestion, capacité d’autofinancement, bilan fonctionnel, ratios et rentabilité des projets.",
        liens: [["Soldes intermédiaires de gestion", "#/doc/sig"], ["Capacité d’autofinancement", "#/doc/caf"], ["Bilan fonctionnel", "#/doc/bilan-fonctionnel"], ["Ratios", "#/doc/ratios"]],
        qcm: [
          { q: "Comment calcule-t-on l’excédent brut d’exploitation (EBE) ?",
            c: ["Valeur ajoutée + subventions d’exploitation − impôts et taxes − charges de personnel", "Chiffre d’affaires − achats consommés", "Résultat net + dotations aux amortissements", "Résultat d’exploitation − charges financières"], r: 0,
            e: "L’EBE mesure ce que dégage l’exploitation avant les choix de financement, d’amortissement et la fiscalité. Le chiffre d’affaires moins les achats consommés donne une marge, et le résultat net plus les dotations se rapproche de la capacité d’autofinancement." },
          { q: "Quelle formule donne le besoin en fonds de roulement d’exploitation ?",
            c: ["Stocks + créances d’exploitation − dettes d’exploitation", "Ressources stables − emplois stables", "Trésorerie active − trésorerie passive", "Capitaux propres − dettes financières"], r: 0,
            e: "Le BFR est l’argent immobilisé par le cycle d’exploitation : stocks et créances clients à financer, diminués de ce que les fournisseurs et l’État financent par leurs délais." },
          { q: "Le fonds de roulement net global (FRNG) vaut 40 000 € et le besoin en fonds de roulement 55 000 €. Quelle est la trésorerie nette ?",
            c: ["− 15 000 €", "95 000 €", "15 000 €", "− 95 000 €"], r: 0,
            e: "Trésorerie nette = FRNG − BFR = 40 000 − 55 000 = − 15 000 €. Les ressources stables ne suffisent pas à financer le cycle d’exploitation : l’entreprise s’appuie sur des concours bancaires courants." },
          { q: "Que mesure la capacité d’autofinancement (CAF) ?",
            c: ["Les ressources dégagées par l’activité, disponibles pour investir, rembourser les emprunts ou distribuer", "La trésorerie présente en banque à la clôture", "Le bénéfice après impôt", "Le montant maximal que la banque accepte de prêter"], r: 0,
            e: "La CAF est un flux potentiel de trésorerie : le résultat, augmenté des charges qui ne se décaissent pas (dotations) et diminué des produits qui ne s’encaissent pas (reprises), hors plus-values de cession." },
          { q: "Les charges fixes annuelles d’une entreprise s’élèvent à 60 000 € et son taux de marge sur coûts variables est de 40 %. Quel est son seuil de rentabilité ?",
            c: ["150 000 €", "100 000 €", "24 000 €", "84 000 €"], r: 0,
            e: "Seuil de rentabilité = charges fixes ÷ taux de marge sur coûts variables = 60 000 ÷ 0,40 = 150 000 € de chiffre d’affaires. En dessous, l’entreprise perd de l’argent." },
          { q: "Les créances clients s’élèvent à 50 000 € TTC pour un chiffre d’affaires annuel de 600 000 € TTC. Quel est le délai moyen de paiement des clients, sur une année de 360 jours ?",
            c: ["30 jours", "12 jours", "60 jours", "50 jours"], r: 0,
            e: "Délai clients = créances clients ÷ chiffre d’affaires TTC × 360 = 50 000 ÷ 600 000 × 360 = 30 jours. Les deux montants doivent être exprimés toutes taxes comprises." },
          { q: "Comment calcule-t-on le ratio d’autonomie financière le plus courant ?",
            c: ["Capitaux propres ÷ total du passif", "Dettes financières ÷ chiffre d’affaires", "Actif circulant ÷ dettes à court terme", "Résultat net ÷ capitaux propres"], r: 0,
            e: "Il indique la part du financement apportée par les associés. Les banques attendent souvent au moins 20 à 25 %. Le résultat net rapporté aux capitaux propres mesure la rentabilité financière." },
          { q: "Quelle entreprise a le plus souvent un besoin en fonds de roulement négatif ?",
            c: ["Une enseigne de grande distribution, payée au comptant et réglant ses fournisseurs à 45 jours", "Un fabricant de machines qui stocke longtemps ses produits", "Un cabinet de conseil qui facture ses clients à 60 jours", "Un viticulteur qui fait vieillir ses vins plusieurs années"], r: 0,
            e: "Le distributeur encaisse ses ventes avant de payer ses fournisseurs : son cycle d’exploitation dégage de la trésorerie au lieu d’en consommer." },
          { q: "Un projet d’investissement a une valeur actuelle nette (VAN) positive au taux de 8 %. Qu’en conclure ?",
            c: ["Il rapporte plus que les 8 % exigés : il crée de la valeur", "Il rapporte exactement 8 %", "Il sera rentable dès la première année", "Son taux de rentabilité interne est inférieur à 8 %"], r: 0,
            e: "La VAN actualise les flux futurs au taux exigé et retranche l’investissement. Positive, elle signifie que le projet rémunère les capitaux au-delà de ce taux ; son TRI est donc supérieur à 8 %." },
          { q: "Un article est acheté 80 € HT et revendu 100 € HT. Quel est son taux de marque ?",
            c: ["20 %", "25 %", "80 %", "125 %"], r: 0,
            e: "Le taux de marque rapporte la marge (20 €) au prix de vente HT (100 €) : 20 %. Le taux de marge la rapporte au coût d’achat (80 €) : 25 %." }
        ],
        cas: [
          {
            titre: "Les soldes intermédiaires de gestion de la boulangerie Lemoine",
            enonce: [
              "La SARL Boulangerie Lemoine clôture son exercice au 31 décembre. Ses comptes font apparaître les montants suivants : chiffre d’affaires 420 000 € ; achats consommés de matières premières 126 000 € ; services extérieurs (loyer, énergie, assurance, honoraires) 54 000 € ; impôts et taxes 6 000 € ; charges de personnel 168 000 € ; dotations aux amortissements 18 000 € ; charges financières 4 000 €. Il n’y a ni subvention, ni autre produit, ni opération exceptionnelle.",
              "Le capital est entièrement libéré et détenu par des personnes physiques : la société bénéficie du taux réduit d’impôt sur les sociétés de 15 % jusqu’à 42 500 € de bénéfice, 25 % au-delà."
            ],
            questions: [
              ["Calculez la valeur ajoutée.", "Valeur ajoutée = 420 000 − 126 000 − 54 000 = 240 000 €."],
              ["Calculez l’excédent brut d’exploitation et le taux d’EBE.", "EBE = 240 000 − 6 000 − 168 000 = 66 000 €. Taux d’EBE = 66 000 ÷ 420 000 = 15,7 % du chiffre d’affaires."],
              ["Calculez le résultat d’exploitation, puis le résultat courant avant impôt.", "Résultat d’exploitation = 66 000 − 18 000 = 48 000 €. Résultat courant avant impôt = 48 000 − 4 000 = 44 000 €."],
              ["Calculez l’impôt sur les sociétés et le résultat net.", "IS = 42 500 × 15 % + (44 000 − 42 500) × 25 % = 6 375 + 375 = 6 750 €. Résultat net = 44 000 − 6 750 = 37 250 €."],
              ["Calculez la capacité d’autofinancement.", "CAF = résultat net + dotations aux amortissements = 37 250 + 18 000 = 55 250 €. Par la méthode soustractive : EBE − charges financières − IS = 66 000 − 4 000 − 6 750 = 55 250 €."],
              ["Que pensez-vous du poids des charges de personnel ?", "Charges de personnel ÷ valeur ajoutée = 168 000 ÷ 240 000 = 70 %. C’est élevé mais habituel dans un métier de fabrication artisanale ; il reste 30 % de la valeur ajoutée pour les impôts, l’amortissement du matériel, les banques et les associés."]
            ]
          },
          {
            titre: "L’équilibre financier de la société Martel",
            enonce: [
              "Le bilan fonctionnel de la société Martel au 31 décembre présente : emplois stables 300 000 € ; ressources stables 340 000 € ; stocks 40 000 € ; créances clients 60 000 € ; dettes fournisseurs 45 000 € ; dettes fiscales et sociales 25 000 € ; disponibilités 10 000 €. La société n’a pas de découvert bancaire."
            ],
            questions: [
              ["Calculez le fonds de roulement net global.", "FRNG = ressources stables − emplois stables = 340 000 − 300 000 = 40 000 €."],
              ["Calculez le besoin en fonds de roulement.", "BFR = stocks + créances − dettes d’exploitation = 40 000 + 60 000 − 45 000 − 25 000 = 30 000 €."],
              ["Calculez la trésorerie nette de deux façons.", "Par le haut : FRNG − BFR = 40 000 − 30 000 = 10 000 €. Par le bas : disponibilités − concours bancaires = 10 000 − 0 = 10 000 €. Les deux calculs concordent."],
              ["Le client principal demande de passer de 30 à 60 jours de délai de paiement, ce qui doublerait les créances clients. Quelles conséquences ?", "Les créances passeraient à 120 000 € et le BFR à 90 000 €. La trésorerie nette deviendrait 40 000 − 90 000 = − 50 000 € : la société devrait négocier un découvert ou renforcer ses ressources stables. Le délai de 60 jours est par ailleurs le maximum légal en principe."]
            ]
          }
        ]
      }
    ]
  },

  droit: {
    titre: "Droit",
    intro: "Des questions corrigées une à une et des cas pratiques sur le droit des sociétés et le droit du travail.",
    series: [
      {
        id: "creer-societe",
        titre: "Créer une société",
        intro: "Formes juridiques, capital, apports, responsabilité des associés et statut du dirigeant.",
        liens: [["Créer une société", "#/droit/creation"], ["SARL et EURL", "#/droit/sarl"], ["SAS et SASU", "#/droit/sas"], ["Entreprendre seul", "#/droit/seul"]],
        qcm: [
          { q: "Quel est le capital minimum d’une SAS ?",
            c: ["Aucun minimum légal : les statuts le fixent librement, 1 € suffit", "37 000 €", "7 500 €", "1 000 €"], r: 0,
            e: "Le capital de la SAS, comme celui de la SARL, est fixé librement par les statuts. Seule la SA impose 37 000 € au minimum." },
          { q: "Quelle fraction des apports en numéraire doit être versée à la constitution d’une SARL ?",
            c: ["Au moins un cinquième", "Au moins la moitié", "La totalité", "Aucune, tout peut être versé plus tard"], r: 0,
            e: "En SARL et en EURL, un cinquième au moins est versé à la constitution, le solde dans les cinq ans. En SAS et en SA, il faut verser au moins la moitié." },
          { q: "Combien une SARL peut-elle compter d’associés au maximum ?",
            c: ["100", "50", "7", "Aucune limite"], r: 0,
            e: "La SARL compte de 2 à 100 associés ; avec un seul associé, c’est une EURL." },
          { q: "Quel est le statut social du président rémunéré d’une SAS ?",
            c: ["Assimilé salarié : régime général de la sécurité sociale, sans assurance chômage", "Travailleur non salarié", "Salarié de plein droit, avec assurance chômage", "Il ne cotise pas"], r: 0,
            e: "Le président de SAS ou de SASU relève du régime général comme un salarié, mais il n’est pas lié par un contrat de travail et ne cotise pas à l’assurance chômage." },
          { q: "Quel gérant de SARL relève du régime des travailleurs non salariés ?",
            c: ["Le gérant qui détient, seul ou avec son conjoint, son partenaire de PACS et ses enfants mineurs, plus de la moitié des parts", "Tout gérant de SARL", "Le gérant qui ne détient aucune part", "Le gérant nommé pour une durée limitée"], r: 0,
            e: "Le gérant majoritaire est travailleur non salarié. Le gérant minoritaire ou égalitaire rémunéré est assimilé salarié." },
          { q: "Comment répondent les associés d’une SNC des dettes de la société ?",
            c: ["Indéfiniment et solidairement, sur leur patrimoine personnel", "Dans la limite de leurs apports", "Dans la limite du double de leurs apports", "Ils n’en répondent jamais"], r: 0,
            e: "Les associés de SNC ont la qualité de commerçant et répondent de tout le passif social. Un créancier peut réclamer la totalité de la dette à l’un d’eux, après avoir mis en demeure la société." },
          { q: "Un associé apporte son savoir-faire et son travail à une SAS. Que dit le droit ?",
            c: ["C’est un apport en industrie : il donne droit à des actions mais ne concourt pas à la formation du capital", "C’est un apport en nature qui augmente le capital", "Cet apport est interdit en SAS", "Il doit être évalué par un commissaire aux apports et ajouté au capital"], r: 0,
            e: "L’apport en industrie est admis en SARL et en SAS. Il donne des droits dans les bénéfices et dans les votes, fixés par les statuts, mais n’entre pas dans le capital social, gage des créanciers." },
          { q: "À quel moment une société acquiert-elle la personnalité morale ?",
            c: ["À son immatriculation au registre du commerce et des sociétés", "À la signature des statuts", "Au dépôt des fonds à la banque", "À la publication de l’annonce légale"], r: 0,
            e: "Avant l’immatriculation, la société est «\u00a0en formation ». Les actes passés pour son compte sont repris par la société une fois immatriculée ; sinon, ceux qui les ont accomplis restent personnellement engagés." },
          { q: "Depuis 2023, par où passent les formalités de création d’une entreprise ?",
            c: ["Par le guichet unique en ligne géré par l’INPI", "Par le centre de formalités des entreprises de la chambre de commerce", "Directement au greffe du tribunal, sur papier", "Par la mairie du siège social"], r: 0,
            e: "Le guichet unique des formalités d’entreprises, sur formalites.entreprises.gouv.fr, remplace les anciens centres de formalités. Il transmet le dossier aux organismes concernés." },
          { q: "Depuis le 15 mai 2022, que risque l’entrepreneur individuel sur son patrimoine personnel ?",
            c: ["En principe rien : seul son patrimoine professionnel répond des dettes professionnelles, sauf renonciation ou fraude", "Tout son patrimoine répond des dettes professionnelles", "Seule sa résidence principale est protégée", "Il doit créer une EIRL pour se protéger"], r: 0,
            e: "La loi du 14 février 2022 sépare automatiquement le patrimoine professionnel et le patrimoine personnel de l’entrepreneur individuel. L’EIRL a été supprimée pour les nouvelles créations." }
        ],
        cas: [
          {
            titre: "Trois associés pour une agence de communication",
            enonce: [
              "Inès, Paul et Mehdi veulent créer une agence de communication. Inès et Paul apportent chacun 15 000 € en numéraire. Mehdi, graphiste reconnu, n’a pas d’argent à apporter mais met son savoir-faire et sa clientèle à disposition de l’agence.",
              "Ils veulent que leur responsabilité soit limitée, que le fonctionnement de la société soit défini librement entre eux, que le dirigeant bénéficie d’une protection sociale proche de celle des salariés et pouvoir faire entrer des investisseurs d’ici trois ans."
            ],
            questions: [
              ["Quelle forme de société leur conseillez-vous ? Justifiez.", "La SAS. La responsabilité des associés est limitée à leurs apports ; les statuts organisent librement la direction et les décisions collectives ; le président rémunéré est assimilé salarié ; l’entrée d’investisseurs est facilitée (actions de préférence, clauses d’agrément, de sortie conjointe, de préemption)."],
              ["Quel montant doivent-ils verser à la constitution ?", "Au moins la moitié des apports en numéraire, soit 15 000 € sur 30 000 €. Le solde sera versé dans les cinq ans, à l’appel du président. Les fonds sont déposés sur un compte bloqué jusqu’à l’immatriculation."],
              ["Comment Mehdi peut-il devenir associé ?", "Par un apport en industrie, admis en SAS. Il reçoit des actions qui ne concourent pas à la formation du capital ; les statuts fixent les droits attachés à ces actions (part dans les bénéfices et votes). Si Mehdi apporte aussi sa clientèle, c’est un apport en nature : il doit être évalué et augmente le capital."],
              ["Les associés pourront-ils perdre plus que leur apport ?", "En principe non. Mais un associé qui se porte caution personnelle d’un emprunt de la société, ou le dirigeant qui commet une faute de gestion, peut être tenu sur ses biens personnels."]
            ]
          },
          {
            titre: "Clara ouvre une boutique de décoration",
            enonce: [
              "Clara, seule, ouvre une boutique de décoration. Elle prévoit un chiffre d’affaires de 150 000 € dès la première année et d’importants achats de marchandises. Elle hésite entre la micro-entreprise, l’entreprise individuelle au régime réel et l’EURL."
            ],
            questions: [
              ["La micro-entreprise est-elle possible ? Est-elle adaptée ?", "Elle est possible : le plafond pour la vente de marchandises est de 203 100 € de chiffre d’affaires annuel hors taxes. Mais elle est peu adaptée : les cotisations sont calculées sur le chiffre d’affaires et aucune charge réelle n’est déduite, alors que Clara aura beaucoup d’achats. De plus, au-delà de 85 000 € de ventes, elle devra facturer la TVA."],
              ["Ses biens personnels sont-ils exposés en entreprise individuelle ?", "Non en principe : depuis le 15 mai 2022, les créanciers professionnels ne peuvent saisir que le patrimoine professionnel, sauf renonciation de Clara à cette protection (souvent demandée par les banques) ou fraude."],
              ["Que lui apporte l’EURL ?", "Une personne morale distincte, avec ses propres comptes, la possibilité d’opter pour l’impôt sur les sociétés et de transmettre ou d’ouvrir le capital plus facilement. En contrepartie : statuts, annonce légale, dépôt des comptes annuels. Gérante associée unique, Clara serait travailleur non salarié."]
            ]
          }
        ]
      },
      {
        id: "vie-societe",
        titre: "La vie de la société",
        intro: "Approbation des comptes, affectation du résultat, contrôles, difficultés et dissolution.",
        liens: [["Faire vivre la société", "#/droit/fonctionnement"], ["Difficultés et fin de la société", "#/droit/difficultes"], ["SA et SCA", "#/droit/sa"]],
        qcm: [
          { q: "Dans quel délai les associés doivent-ils approuver les comptes de l’exercice ?",
            c: ["Dans les six mois de la clôture", "Dans les trois mois de la clôture", "Dans l’année qui suit la clôture", "Avant la clôture"], r: 0,
            e: "L’assemblée d’approbation se tient dans les six mois de la clôture, sauf prolongation accordée par le juge. Les comptes sont ensuite déposés au greffe." },
          { q: "Comment est dotée la réserve légale dans une SARL, une SAS ou une SA ?",
            c: ["5 % du bénéfice, diminué des pertes antérieures, jusqu’à ce qu’elle atteigne 10 % du capital", "10 % du bénéfice, sans limite", "5 % du chiffre d’affaires", "Elle est facultative"], r: 0,
            e: "C’est l’article L. 232-10 du Code de commerce. Une fois les 10 % atteints, la dotation n’est plus obligatoire." },
          { q: "Une société commerciale doit désigner un commissaire aux comptes lorsqu’elle dépasse deux des trois seuils suivants. Lesquels ?",
            c: ["5 M€ de total de bilan, 10 M€ de chiffre d’affaires HT, 50 salariés", "1 M€ de bilan, 2 M€ de chiffre d’affaires, 20 salariés", "10 M€ de bilan, 20 M€ de chiffre d’affaires, 250 salariés", "Toutes les sociétés commerciales y sont tenues"], r: 0,
            e: "Ce sont les seuils applicables depuis les exercices ouverts en 2024. Des seuils plus bas s’appliquent aux têtes de groupe." },
          { q: "Les pertes ont fait tomber les capitaux propres en dessous de la moitié du capital social. Que doivent faire les associés ?",
            c: ["Décider, dans les quatre mois qui suivent l’approbation des comptes, s’il y a lieu de dissoudre la société", "Dissoudre immédiatement la société", "Augmenter le capital dans le mois", "Rien, tant que la trésorerie est positive"], r: 0,
            e: "S’ils ne dissolvent pas, la situation doit être régularisée dans le délai légal, en principe avant la clôture du deuxième exercice suivant. La décision est publiée." },
          { q: "Quand une société est-elle en cessation des paiements ?",
            c: ["Quand elle ne peut plus faire face à son passif exigible avec son actif disponible", "Quand elle réalise une perte", "Quand ses capitaux propres sont négatifs", "Quand son découvert bancaire dépasse un mois de chiffre d’affaires"], r: 0,
            e: "C’est une notion de trésorerie (article L. 631-1 du Code de commerce). Une société rentable peut être en cessation des paiements, et une société en perte peut encore payer ses dettes." },
          { q: "Dans quel délai le dirigeant doit-il déclarer la cessation des paiements au tribunal ?",
            c: ["45 jours, sauf s’il a demandé une conciliation dans ce délai", "8 jours", "3 mois", "Avant la prochaine assemblée"], r: 0,
            e: "Tarder à déclarer la cessation des paiements est souvent retenu comme une faute de gestion, qui peut conduire le dirigeant à supporter une partie des dettes." },
          { q: "Les statuts d’une SARL interdisent au gérant d’emprunter plus de 50 000 € sans l’accord des associés. Il signe un emprunt de 80 000 €. La banque peut-elle s’en prévaloir ?",
            c: ["Oui : les limitations statutaires ne sont pas opposables aux tiers, mais le gérant engage sa responsabilité envers les associés", "Non : l’emprunt est nul", "Oui, mais seulement à hauteur de 50 000 €", "Non, sauf si la banque est associée"], r: 0,
            e: "Pour protéger les tiers, le dirigeant engage la société dans tous les actes qui entrent dans l’objet social. La clause statutaire joue en interne : faute, révocation, dommages et intérêts." },
          { q: "Que sont des dividendes fictifs ?",
            c: ["Des dividendes distribués sans bénéfice distribuable suffisant : c’est un délit", "Des dividendes versés en actions plutôt qu’en argent", "Des dividendes votés mais pas encore payés", "Des dividendes versés aux associés qui ont apporté leur industrie"], r: 0,
            e: "Les dirigeants qui les distribuent commettent un délit, et les associés peuvent être tenus de les restituer s’ils connaissaient l’irrégularité." },
          { q: "Quelle procédure suppose que la société ne soit pas en cessation des paiements ?",
            c: ["Le mandat ad hoc", "Le redressement judiciaire", "La liquidation judiciaire", "Toutes les procédures l’exigent"], r: 0,
            e: "Le mandat ad hoc et la sauvegarde s’adressent aux sociétés en difficulté qui peuvent encore payer. La conciliation reste ouverte jusqu’à 45 jours de cessation des paiements ; au-delà, c’est le redressement ou la liquidation." },
          { q: "Qu’est-ce qu’un boni de liquidation ?",
            c: ["Ce qui reste aux associés après le paiement des dettes et le remboursement des apports", "Une prime versée au liquidateur", "Le bénéfice du dernier exercice", "L’indemnité versée aux salariés licenciés"], r: 0,
            e: "S’il reste moins que les apports, on parle de mali de liquidation : les associés ne récupèrent pas toute leur mise." }
        ],
        cas: [
          {
            titre: "Affecter le bénéfice de la SAS Lumen",
            enonce: [
              "La SAS Lumen a un capital de 100 000 €. Sa réserve légale s’élève à 8 000 €. Le bilan de l’exercice précédent fait apparaître un report à nouveau débiteur de 10 000 € (pertes antérieures). L’exercice qui vient de se clore dégage un bénéfice de 40 000 €. Les associés souhaitent distribuer le maximum possible."
            ],
            questions: [
              ["Calculez la dotation à la réserve légale.", "5 % × (40 000 − 10 000) = 1 500 €. La réserve passera à 9 500 €, sous le plafond de 10 % du capital (10 000 €) : la dotation complète est due."],
              ["Calculez le bénéfice distribuable.", "Bénéfice distribuable = 40 000 − 10 000 − 1 500 = 28 500 €."],
              ["Quelle est l’écriture d’affectation si les associés distribuent tout le bénéfice distribuable ?", "Débit 120 Résultat de l’exercice (bénéfice) 40 000 € ; crédit 119 Report à nouveau débiteur 10 000 € ; crédit 1061 Réserve légale 1 500 € ; crédit 457 Associés, dividendes à payer 28 500 €."],
              ["Que risquent les dirigeants s’ils distribuent 35 000 € ?", "6 500 € seraient des dividendes fictifs : c’est un délit pénal pour les dirigeants, et les associés de mauvaise foi peuvent devoir les restituer."]
            ]
          },
          {
            titre: "Les difficultés de la SARL Bois & Co",
            enonce: [
              "La SARL Bois & Co (capital de 50 000 €) traverse une mauvaise passe. Au 31 décembre, ses capitaux propres ne s’élèvent plus qu’à 20 000 €. En mars, sa trésorerie disponible est de 30 000 € alors que ses dettes échues réclamées par les fournisseurs, l’URSSAF et les impôts atteignent 80 000 €. La gérante espère qu’un gros contrat signé en mai remettra la société à flot."
            ],
            questions: [
              ["Quelle règle s’applique à la situation des capitaux propres ?", "Ils sont inférieurs à la moitié du capital (25 000 €). Dans les quatre mois qui suivent l’approbation des comptes, les associés doivent décider s’il y a lieu de dissoudre la société. S’ils la maintiennent, les capitaux propres doivent être reconstitués, en principe avant la clôture du deuxième exercice suivant."],
              ["La société est-elle en cessation des paiements ?", "Oui : l’actif disponible (30 000 €) ne couvre pas le passif exigible (80 000 €)."],
              ["Que doit faire la gérante, et dans quel délai ?", "Déclarer la cessation des paiements au tribunal dans les 45 jours, ou demander une conciliation dans ce délai pour négocier avec les principaux créanciers. Attendre le contrat de mai sans rien faire l’exposerait, en cas de liquidation, à une action pour faute de gestion."]
            ]
          }
        ]
      },
      {
        id: "embaucher",
        titre: "Embaucher et organiser le travail",
        intro: "Contrats, formalités, période d’essai, durée du travail, heures supplémentaires et congés.",
        liens: [["Recruter et embaucher", "#/droit/embauche"], ["Temps de travail et congés", "#/droit/temps"], ["Santé, sécurité et vie collective", "#/droit/collectif"]],
        qcm: [
          { q: "Quand l’employeur doit-il effectuer la déclaration préalable à l’embauche (DPAE) ?",
            c: ["Dans les huit jours qui précèdent l’embauche, au plus tard avant la prise de poste", "Dans le mois qui suit l’embauche", "À la fin de la période d’essai", "Uniquement pour les CDD"], r: 0,
            e: "La DPAE est adressée à l’URSSAF pour tout salarié. Son absence constitue du travail dissimulé." },
          { q: "Quelle est la durée maximale de la période d’essai d’un cadre en CDI, hors renouvellement ?",
            c: ["4 mois", "2 mois", "3 mois", "6 mois"], r: 0,
            e: "2 mois pour les ouvriers et employés, 3 mois pour les agents de maîtrise et techniciens, 4 mois pour les cadres. Un renouvellement est possible s’il est prévu par un accord de branche étendu et par le contrat." },
          { q: "Quelle est la durée maximale d’un CDD dans le cas général ?",
            c: ["18 mois, renouvellements compris", "6 mois", "24 mois, hors renouvellements", "Il n’y a pas de limite"], r: 0,
            e: "Des durées différentes s’appliquent à certains motifs, mais 18 mois est la règle générale. Le CDD ne peut pas pourvoir durablement un emploi lié à l’activité normale de l’entreprise." },
          { q: "Un CDD est conclu sans écrit. Quelle est la conséquence ?",
            c: ["Le contrat est réputé à durée indéterminée", "Le contrat est nul", "Il est requalifié en contrat d’intérim", "Aucune, l’écrit est facultatif"], r: 0,
            e: "L’écrit, mentionnant le motif précis du recours, doit être remis au salarié dans les deux jours ouvrables suivant l’embauche." },
          { q: "Quel est le montant de l’indemnité de fin de contrat due à la fin d’un CDD, en principe ?",
            c: ["10 % de la rémunération brute totale versée pendant le contrat", "Un mois de salaire", "1/4 de mois par année d’ancienneté", "Rien, sauf clause du contrat"], r: 0,
            e: "Elle n’est pas due notamment si le salarié poursuit en CDI, refuse un CDI pour le même emploi, ou en cas de rupture anticipée à son initiative ou pour faute grave." },
          { q: "Quelle est la durée hebdomadaire maximale absolue du travail ?",
            c: ["48 heures sur une même semaine", "35 heures", "44 heures", "60 heures"], r: 0,
            e: "La limite est de 48 heures sur une semaine et de 44 heures en moyenne sur 12 semaines consécutives. 35 heures est la durée légale, au-delà de laquelle les heures sont supplémentaires." },
          { q: "Sans accord collectif, quelle est la majoration des heures supplémentaires de la 36e à la 43e heure ?",
            c: ["25 %", "10 %", "50 %", "100 %"], r: 0,
            e: "25 % pour les huit premières heures supplémentaires, 50 % au-delà. Un accord peut prévoir un taux différent, d’au moins 10 %." },
          { q: "Combien de jours de congés payés un salarié acquiert-il par mois de travail effectif ?",
            c: ["2,5 jours ouvrables", "2 jours ouvrés", "3 jours ouvrables", "1,5 jour ouvrable"], r: 0,
            e: "Soit 30 jours ouvrables (cinq semaines) par an. En arrêt pour maladie non professionnelle, le salarié acquiert 2 jours ouvrables par mois, dans la limite de 24 jours." },
          { q: "Quelle est la durée minimale du repos quotidien ?",
            c: ["11 heures consécutives", "8 heures", "9 heures", "12 heures"], r: 0,
            e: "S’y ajoute un repos hebdomadaire de 24 heures consécutives, soit au moins 35 heures avec le repos quotidien." },
          { q: "À partir de quel effectif l’entreprise doit-elle mettre en place un comité social et économique (CSE) ?",
            c: ["11 salariés pendant 12 mois consécutifs", "20 salariés", "50 salariés", "Dès le premier salarié"], r: 0,
            e: "À partir de 50 salariés, ses attributions s’élargissent : consultation sur la marche de l’entreprise, budget de fonctionnement et budget des activités sociales et culturelles." }
        ],
        cas: [
          {
            titre: "Un serveur pour l’été au restaurant Le Quai",
            enonce: [
              "Le restaurant Le Quai, à La Rochelle, prévoit une forte hausse de fréquentation l’été. Il embauche Lucas comme serveur du 1er juin au 31 août (13 semaines), pour 35 heures par semaine. Le gérant voudrait prévoir une période d’essai d’un mois. Lucas commence le 1er juin ; le contrat lui est remis signé le 5 juin."
            ],
            questions: [
              ["Quel contrat le restaurant peut-il conclure, et pour quel motif ?", "Un CDD pour accroissement temporaire d’activité (ou un CDD saisonnier si l’activité se répète chaque année à la même période, selon les usages du secteur). Le motif précis doit figurer dans le contrat."],
              ["La période d’essai d’un mois est-elle valable ?", "Non. Pour un CDD de six mois au plus, l’essai est limité à un jour par semaine de contrat, dans la limite de deux semaines : ici 13 jours au plus."],
              ["Le contrat a-t-il été remis à temps ? Quelle formalité aurait dû être faite avant le 1er juin ?", "Non : le CDD écrit doit être remis dans les deux jours ouvrables suivant l’embauche. La DPAE devait être faite à l’URSSAF dans les huit jours précédant l’embauche, au plus tard avant la prise de poste."],
              ["Le 31 août, le gérant propose à Lucas un CDI au même poste. Quelles conséquences ?", "Si Lucas poursuit en CDI immédiatement, l’indemnité de fin de contrat n’est pas due. La durée du CDD est déduite de la période d’essai éventuellement prévue dans le CDI. S’il refuse un CDI pour le même emploi avec une rémunération au moins équivalente, l’indemnité n’est pas due non plus."]
            ]
          },
          {
            titre: "Heures supplémentaires chez Atelier Vert",
            enonce: [
              "Nora est employée chez Atelier Vert, une entreprise sans accord collectif sur les heures supplémentaires. Son salaire est de 2 400 € brut par mois pour 35 heures par semaine (151,67 heures par mois). Pendant la semaine du 12 octobre, elle a travaillé 45 heures, dont une journée de 11 heures."
            ],
            questions: [
              ["Calculez son taux horaire brut.", "2 400 ÷ 151,67 = 15,82 € par heure, arrondi au centime."],
              ["Calculez la rémunération de ses heures supplémentaires de la semaine.", "10 heures supplémentaires : 8 heures majorées de 25 % et 2 heures majorées de 50 %. 8 × 15,82 × 1,25 = 158,20 € ; 2 × 15,82 × 1,5 = 47,46 € ; total 205,66 € brut."],
              ["L’organisation de cette semaine respecte-t-elle les durées maximales ?", "Les 45 heures respectent la limite de 48 heures sur une semaine, sous réserve de la moyenne de 44 heures sur 12 semaines. En revanche, la journée de 11 heures dépasse la durée quotidienne maximale de 10 heures, sauf dérogation prévue par accord ou autorisée."]
            ]
          }
        ]
      },
      {
        id: "rompre",
        titre: "Rémunérer et rompre le contrat",
        intro: "SMIC, égalité salariale, démission, licenciement, rupture conventionnelle et indemnités.",
        liens: [["Rémunération", "#/droit/remuneration"], ["La fin du contrat de travail", "#/droit/rupture"]],
        qcm: [
          { q: "Quelle ancienneté minimale ouvre droit à l’indemnité légale de licenciement ?",
            c: ["8 mois ininterrompus", "1 an", "2 ans", "Aucune"], r: 0,
            e: "Elle est due au salarié en CDI licencié, sauf faute grave ou lourde : 1/4 de mois de salaire par année d’ancienneté jusqu’à 10 ans, puis 1/3 de mois par année au-delà." },
          { q: "Quel délai de rétractation suit la signature d’une rupture conventionnelle ?",
            c: ["15 jours calendaires pour chaque partie", "8 jours ouvrables", "1 mois", "Il n’y en a pas"], r: 0,
            e: "Après ce délai, la demande d’homologation est adressée en ligne à la DREETS, qui dispose de 15 jours ouvrables ; son silence vaut homologation." },
          { q: "Quel délai minimal sépare la présentation de la convocation et l’entretien préalable au licenciement ?",
            c: ["Cinq jours ouvrables", "Deux jours ouvrables", "Un mois", "Aucun délai n’est imposé"], r: 0,
            e: "La lettre de licenciement ne peut ensuite être envoyée moins de deux jours ouvrables après l’entretien." },
          { q: "Un salarié est licencié pour faute grave. Que perçoit-il ?",
            c: ["Son salaire jusqu’au départ et l’indemnité compensatrice de congés payés, mais ni préavis ni indemnité de licenciement", "L’indemnité légale de licenciement et son préavis", "Rien du tout", "Uniquement son préavis"], r: 0,
            e: "La faute grave rend impossible le maintien du salarié dans l’entreprise : le départ est immédiat. Les congés acquis et non pris restent dus." },
          { q: "Quel préavis légal s’applique au licenciement d’un salarié qui a trois ans d’ancienneté, hors faute grave ?",
            c: ["2 mois", "1 mois", "3 mois", "Aucun"], r: 0,
            e: "Moins de 6 mois d’ancienneté : selon la convention collective ou les usages ; de 6 mois à 2 ans : 1 mois ; à partir de 2 ans : 2 mois. Une convention plus favorable s’applique." },
          { q: "Un salarié démissionne. Qu’en est-il de l’indemnité de rupture ?",
            c: ["Aucune indemnité de rupture n’est due", "Il perçoit l’indemnité légale de licenciement", "Il perçoit 10 % de son salaire de l’année", "Il perçoit un mois de salaire par année d’ancienneté"], r: 0,
            e: "La démission suppose une volonté claire et non équivoque. Le salarié effectue le préavis prévu par la convention et n’a pas droit, en principe, aux allocations chômage." },
          { q: "Quel est le montant du SMIC horaire brut depuis le 1er juin 2026 ?",
            c: ["12,31 €", "11,88 €", "11,65 €", "13,00 €"], r: 0,
            e: "Soit 1 867,02 € brut par mois pour 35 heures par semaine (12,31 × 151,67). Le minimum de la convention collective s’applique s’il est plus élevé." },
          { q: "Quelles entreprises publient chaque année leur index de l’égalité professionnelle ?",
            c: ["Celles d’au moins 50 salariés, au plus tard le 1er mars", "Celles d’au moins 11 salariés, au plus tard le 31 décembre", "Les seules sociétés cotées", "Toutes les entreprises"], r: 0,
            e: "Le principe de l’égalité de rémunération, à travail égal ou de valeur égale, s’applique en revanche à toutes les entreprises." },
          { q: "À quelle situation le barème des indemnités prud’homales s’applique-t-il ?",
            c: ["Au licenciement sans cause réelle et sérieuse", "Au licenciement nul pour discrimination", "Au licenciement pour harcèlement", "À toutes les ruptures du contrat"], r: 0,
            e: "Le barème de l’article L. 1235-3 du Code du travail fixe un minimum et un maximum selon l’ancienneté. Il est écarté en cas de nullité du licenciement." },
          { q: "Quelle indemnité minimale doit prévoir une rupture conventionnelle ?",
            c: ["Au moins l’indemnité légale de licenciement", "Au moins 10 % de la rémunération totale", "Un mois de salaire au minimum", "Aucune indemnité n’est obligatoire"], r: 0,
            e: "Si la convention collective prévoit une indemnité de licenciement plus favorable, c’est en principe elle qui sert de minimum." }
        ],
        cas: [
          {
            titre: "Le licenciement de M. Durand",
            enonce: [
              "M. Durand, employé en CDI depuis 5 ans et 6 mois, perçoit un salaire brut de 2 400 € par mois. Son employeur lui reproche des retards répétés malgré deux avertissements et envisage un licenciement pour motif personnel. La convention collective ne prévoit rien de plus favorable que la loi. Les faits ne constituent pas une faute grave."
            ],
            questions: [
              ["Décrivez la procédure à suivre.", "Convocation par lettre recommandée ou remise en main propre contre décharge, indiquant l’objet, la date, l’heure et le lieu de l’entretien et la possibilité de se faire assister ; entretien au moins cinq jours ouvrables après la présentation de la lettre ; envoi de la lettre de licenciement motivée au moins deux jours ouvrables après l’entretien."],
              ["Quelle est la durée du préavis ?", "Deux mois, puisque M. Durand a plus de deux ans d’ancienneté."],
              ["Calculez l’indemnité légale de licenciement.", "2 400 × 1/4 × 5,5 = 3 300 €. Les années incomplètes sont prises en compte au prorata des mois accomplis, et l’ancienneté s’apprécie à la fin du préavis."],
              ["L’employeur propose plutôt une rupture conventionnelle. Quelles étapes et quelle indemnité minimale ?", "Un ou plusieurs entretiens, la signature de la convention, un délai de rétractation de 15 jours calendaires, puis la demande d’homologation à la DREETS, qui dispose de 15 jours ouvrables. L’indemnité doit être au moins égale à l’indemnité légale : 3 300 €. M. Durand pourra percevoir les allocations chômage s’il remplit les conditions."]
            ]
          }
        ]
      }
    ]
  },

  management: {
    titre: "Management",
    intro: "Des questions corrigées une à une et des cas pratiques sur les théories du management, l’analyse stratégique et la conduite d’une équipe.",
    series: [
      {
        id: "theories",
        titre: "Les grandes théories",
        intro: "De l’organisation scientifique du travail aux théories de la motivation et du leadership.",
        liens: [["L’école classique", "#/management/classique"], ["Relations humaines et motivation", "#/management/humaines"], ["Les théories des organisations", "#/management/organisations"], ["Leadership", "#/management/leadership"]],
        qcm: [
          { q: "Qui a fondé l’organisation scientifique du travail ?",
            c: ["Frederick Taylor", "Henri Fayol", "Max Weber", "Elton Mayo"], r: 0,
            e: "Taylor sépare la conception et l’exécution, décompose les tâches, mesure les temps et rémunère au rendement, à la fin du XIXe et au début du XXe siècle." },
          { q: "Qui définit l’administration par cinq fonctions : prévoir, organiser, commander, coordonner et contrôler ?",
            c: ["Henri Fayol", "Frederick Taylor", "Henry Mintzberg", "Abraham Maslow"], r: 0,
            e: "Fayol (Administration industrielle et générale, 1916) s’intéresse à la direction de l’entreprise, là où Taylor s’intéresse à l’atelier." },
          { q: "Sur quel type d’autorité repose la bureaucratie selon Max Weber ?",
            c: ["L’autorité rationnelle-légale, fondée sur des règles impersonnelles", "L’autorité charismatique du chef", "L’autorité traditionnelle, fondée sur la coutume", "L’autorité de l’expert technique"], r: 0,
            e: "Pour Weber, la bureaucratie est l’organisation la plus efficace : règles écrites, hiérarchie, compétence et impersonnalité des fonctions." },
          { q: "Qu’ont montré les expériences de la Western Electric à Hawthorne, conduites par Elton Mayo ?",
            c: ["Que l’attention portée aux ouvriers et la vie du groupe influencent la productivité", "Que l’éclairage est le premier facteur de productivité", "Que le salaire au rendement suffit à motiver", "Que la division du travail est toujours efficace"], r: 0,
            e: "La productivité augmentait quelles que soient les conditions matérielles testées : c’est l’intérêt porté aux salariés et la cohésion du groupe qui comptaient. C’est l’acte de naissance de l’école des relations humaines." },
          { q: "Pour Frederick Herzberg, que représente le salaire ?",
            c: ["Un facteur d’hygiène : insuffisant, il mécontente, mais il ne motive pas durablement", "Le principal facteur de motivation", "Un besoin d’accomplissement", "Un facteur sans aucune influence"], r: 0,
            e: "Herzberg distingue les facteurs d’hygiène (salaire, conditions de travail, relations) et les facteurs moteurs (reconnaissance, responsabilité, intérêt du travail, progression)." },
          { q: "Quel besoin se situe au sommet de la pyramide de Maslow ?",
            c: ["L’accomplissement de soi", "L’estime", "L’appartenance", "La sécurité"], r: 0,
            e: "De la base au sommet : besoins physiologiques, sécurité, appartenance, estime, accomplissement. Un besoin ne motive que si les besoins inférieurs sont à peu près satisfaits." },
          { q: "Que postule la théorie Y de Douglas McGregor ?",
            c: ["Que l’individu peut aimer travailler et rechercher des responsabilités si les conditions s’y prêtent", "Que l’individu fuit le travail et doit être contrôlé", "Que seul l’argent motive", "Que le groupe compte plus que l’individu"], r: 0,
            e: "La théorie X décrit l’individu paresseux, à contraindre ; la théorie Y, l’individu capable d’autonomie et d’initiative. Le style de management tend à produire le comportement qu’il suppose." },
          { q: "Selon Henry Mintzberg, quelle partie de l’organisation standardise le travail des autres (méthodes, planification, contrôle) ?",
            c: ["La technostructure", "Le sommet stratégique", "Le centre opérationnel", "Les fonctions de support logistique"], r: 0,
            e: "Mintzberg décrit cinq parties : sommet stratégique, ligne hiérarchique, centre opérationnel, technostructure et support logistique. Leur poids relatif donne les différentes configurations." },
          { q: "Selon Hersey et Blanchard, quel style adopter avec un collaborateur compétent et motivé ?",
            c: ["Le style délégatif", "Le style directif", "Le style persuasif", "Le style autoritaire"], r: 0,
            e: "Le style suit la maturité du collaborateur pour la tâche : directif pour un débutant, persuasif puis participatif à mesure qu’il progresse, délégatif quand il est compétent et motivé." },
          { q: "Sur quelles deux dimensions repose la grille de Blake et Mouton ?",
            c: ["L’intérêt pour la production et l’intérêt pour les personnes", "La taille de l’entreprise et son secteur", "Le niveau hiérarchique et l’ancienneté", "Le salaire et les conditions de travail"], r: 0,
            e: "Chaque dimension est notée de 1 à 9. Le style 9.9, qui conjugue les deux, est présenté par les auteurs comme le plus efficace." }
        ],
        cas: [
          {
            titre: "L’atelier de confection Textima",
            enonce: [
              "Textima fabrique des vêtements de travail. Dans l’atelier, chaque opératrice réalise toute la journée une seule opération (poser une poche, coudre un ourlet). Les temps sont chronométrés par le bureau des méthodes et une prime est versée au-delà d’un nombre de pièces par jour. Les opératrices ne participent à aucune décision.",
              "Depuis deux ans, l’absentéisme atteint 9 % et la rotation du personnel est forte. Le nouveau directeur constate que les augmentations de prime n’ont rien changé."
            ],
            questions: [
              ["De quelle école l’organisation de l’atelier relève-t-elle ? Justifiez.", "De l’école classique, et plus précisément de l’organisation scientifique du travail de Taylor : division horizontale (une opération par poste), division verticale (le bureau des méthodes conçoit, les opératrices exécutent), chronométrage et salaire au rendement."],
              ["Pourquoi les hausses de prime n’ont-elles pas réduit l’absentéisme ?", "Selon Herzberg, la rémunération est un facteur d’hygiène : elle limite l’insatisfaction mais ne motive pas durablement. Le problème vient de l’absence de facteurs moteurs : intérêt du travail, responsabilité, reconnaissance."],
              ["Proposez trois mesures.", "Élargir les tâches (rotation entre postes) et les enrichir (contrôle qualité confié aux opératrices) ; constituer des équipes semi-autonomes responsables d’un vêtement entier, dans la lignée de l’école sociotechnique ; associer les opératrices aux choix d’organisation et reconnaître les réussites. Ces mesures s’inspirent de l’école des relations humaines."]
            ]
          }
        ]
      },
      {
        id: "strategie",
        titre: "Stratégie et changement",
        intro: "Diagnostic, choix stratégiques, qualité et conduite du changement.",
        liens: [["Analyse stratégique", "#/management/strategie"], ["Qualité et conduite du changement", "#/management/qualite"]],
        qcm: [
          { q: "Dans une matrice SWOT, que regroupent les forces et les faiblesses ?",
            c: ["Des éléments internes à l’entreprise", "Des éléments de l’environnement", "Les actions des concurrents", "Les évolutions de la réglementation"], r: 0,
            e: "Forces et faiblesses relèvent du diagnostic interne ; opportunités et menaces, du diagnostic externe. La stratégie cherche à s’appuyer sur les forces pour saisir les opportunités." },
          { q: "Lequel de ces éléments ne fait pas partie des cinq forces de Porter ?",
            c: ["La culture d’entreprise", "Le pouvoir de négociation des clients", "La menace des produits de substitution", "La menace des nouveaux entrants"], r: 0,
            e: "Les cinq forces sont : l’intensité de la concurrence entre les entreprises du secteur, la menace des nouveaux entrants, la menace des produits de substitution, le pouvoir de négociation des clients et celui des fournisseurs. La culture d’entreprise est un élément interne." },
          { q: "Quelles sont les stratégies génériques selon Michael Porter ?",
            c: ["La domination par les coûts, la différenciation et la focalisation", "L’intégration, l’externalisation et l’alliance", "La pénétration, le développement et la diversification", "La croissance interne, la croissance externe et la cession"], r: 0,
            e: "L’entreprise obtient un avantage concurrentiel en étant la moins chère, en étant perçue comme différente, ou en se concentrant sur un segment précis du marché." },
          { q: "Dans la matrice du BCG, comment appelle-t-on une activité qui détient une forte part de marché relative sur un marché à faible croissance ?",
            c: ["Une vache à lait", "Une vedette", "Un dilemme", "Un poids mort"], r: 0,
            e: "Elle dégage beaucoup de liquidités sans exiger de gros investissements. Ces liquidités financent les vedettes et certains dilemmes." },
          { q: "Que désigne le S de l’analyse PESTEL ?",
            c: ["Les facteurs socioculturels", "Les facteurs stratégiques", "Les salariés", "La sécurité"], r: 0,
            e: "PESTEL : politique, économique, socioculturel, technologique, écologique, légal. C’est une grille d’analyse de l’environnement général de l’entreprise." },
          { q: "Selon la matrice d’Ansoff, comment s’appelle le lancement de produits nouveaux sur des marchés nouveaux ?",
            c: ["La diversification", "La pénétration du marché", "Le développement de produits", "Le développement de marchés"], r: 0,
            e: "C’est l’option la plus risquée, car l’entreprise ne maîtrise ni le produit ni le marché." },
          { q: "Quelles sont les trois étapes du changement selon Kurt Lewin ?",
            c: ["Décristallisation, déplacement, recristallisation", "Planifier, agir, contrôler", "Informer, former, évaluer", "Diagnostic, décision, sanction"], r: 0,
            e: "Il faut d’abord remettre en cause les habitudes, puis mettre en place les nouvelles pratiques, enfin les stabiliser pour éviter le retour en arrière." },
          { q: "Que signifient les lettres PDCA de la roue de Deming ?",
            c: ["Plan, Do, Check, Act : planifier, réaliser, vérifier, améliorer", "Prévoir, diriger, coordonner, animer", "Produire, distribuer, contrôler, ajuster", "Plan, Design, Control, Audit"], r: 0,
            e: "La roue tourne en continu : chaque cycle améliore le précédent. C’est le principe de l’amélioration continue des démarches qualité." },
          { q: "Quelle est la première des huit étapes de la conduite du changement selon John Kotter ?",
            c: ["Créer un sentiment d’urgence", "Fêter les premières victoires", "Ancrer le changement dans la culture", "Former une coalition"], r: 0,
            e: "Sans conviction partagée que le statu quo est plus risqué que le changement, la transformation s’essouffle. La coalition de pilotage vient juste après." },
          { q: "Une enseigne de bricolage vend uniquement des outils haut de gamme pour artisans, avec des conseils experts. Quelle stratégie générique suit-elle ?",
            c: ["Une focalisation fondée sur la différenciation", "Une domination par les coûts", "Une diversification", "Une stratégie de volume"], r: 0,
            e: "Elle cible un segment précis (les artisans) et s’y distingue par la qualité et le conseil, non par le prix." }
        ],
        cas: [
          {
            titre: "La brasserie artisanale Malt & Houblon",
            enonce: [
              "Malt & Houblon est une brasserie artisanale bretonne de 14 salariés, connue pour ses bières primées dans des concours. Elle vend 70 % de sa production dans les bars et épiceries fines de la région. Ses cuves fonctionnent à pleine capacité et elle n’a pas de service commercial structuré.",
              "La consommation de bières artisanales progresse, et les bières sans alcool connaissent une forte croissance. Mais les microbrasseries se sont multipliées partout en France, les grands groupes rachètent des marques artisanales et le prix du malt a fortement augmenté."
            ],
            questions: [
              ["Présentez le diagnostic SWOT de l’entreprise.", "Forces : qualité reconnue (prix obtenus), image régionale. Faiblesses : capacité de production saturée, dépendance au marché régional, absence de service commercial. Opportunités : croissance des bières artisanales et des bières sans alcool. Menaces : concurrence intense des microbrasseries et des grands groupes, hausse du prix des matières premières."],
              ["Quelles forces de Porter pèsent le plus sur la rentabilité ?", "L’intensité de la concurrence (nombreuses microbrasseries, grands groupes), le pouvoir des fournisseurs (prix du malt) et, dans une moindre mesure, le pouvoir des clients distributeurs qui disposent d’un large choix."],
              ["Quelle stratégie recommandez-vous ?", "Une stratégie de différenciation (qualité, ancrage local, bières primées) plutôt qu’une guerre des prix perdue d’avance face aux grands groupes. Selon Ansoff, un développement de produits avec une gamme sans alcool, financé par un investissement dans la capacité de production, et le recrutement d’un commercial pour sécuriser les débouchés."]
            ]
          }
        ]
      },
      {
        id: "equipe",
        titre: "Manager une équipe",
        intro: "Objectifs, priorités, délégation, entretiens, tableaux de bord et responsabilité sociale.",
        liens: [["Animer une équipe", "#/management/equipe"], ["Recruter, intégrer, évaluer", "#/management/recruter"], ["Piloter l’activité", "#/management/pilotage"], ["Responsabilité sociale", "#/management/tendances"]],
        qcm: [
          { q: "Que signifient les critères SMART d’un objectif ?",
            c: ["Spécifique, mesurable, atteignable, réaliste et défini dans le temps", "Synthétique, motivant, ambitieux, rentable et transversal", "Stratégique, managérial, annuel, rémunéré et tracé", "Suivi, mesuré, approuvé, révisé et testé"], r: 0,
            e: "Proposés par George Doran en 1981. «\u00a0Augmenter les ventes » n’est pas un objectif SMART ; «\u00a0augmenter de 8 % le chiffre d’affaires du rayon d’ici le 31 décembre » en est un." },
          { q: "Dans la matrice d’Eisenhower, que faire d’une tâche importante mais non urgente ?",
            c: ["La planifier", "La faire immédiatement", "La déléguer", "L’abandonner"], r: 0,
            e: "Urgent et important : faire tout de suite. Important et non urgent : planifier. Urgent et peu important : déléguer. Ni urgent ni important : abandonner." },
          { q: "Lorsqu’un manager délègue une mission, qu’est-ce qui reste de sa responsabilité ?",
            c: ["La responsabilité finale du résultat devant sa hiérarchie", "Rien : la responsabilité est transférée", "Uniquement l’exécution matérielle", "Le choix des méthodes de travail du collaborateur"], r: 0,
            e: "On délègue une mission et l’autorité nécessaire pour l’accomplir, pas la responsabilité finale. Le manager fixe l’objectif, les moyens et les points de contrôle, sans dicter chaque geste." },
          { q: "Depuis la loi du 24 octobre 2025, à quel rythme a lieu l’entretien de parcours professionnel ?",
            c: ["En principe tous les quatre ans, avec un bilan récapitulatif tous les huit ans", "Chaque année", "Tous les deux ans, avec un bilan tous les six ans", "Uniquement à la demande du salarié"], r: 0,
            e: "Il porte sur les perspectives d’évolution, les compétences et les besoins de formation. Il ne se confond pas avec l’entretien annuel d’évaluation, qui n’est pas obligatoire." },
          { q: "Qu’est-ce qu’un indicateur de pilotage bien choisi ?",
            c: ["Un indicateur lié à un objectif, mesurable régulièrement et sur lequel l’équipe peut agir", "Le plus grand nombre possible d’indicateurs", "Un indicateur financier annuel", "Un indicateur calculé par la comptabilité à la clôture"], r: 0,
            e: "Un tableau de bord efficace tient sur une page, mêle indicateurs de résultat et de moyens, et est mis à jour assez souvent pour permettre de réagir." },
          { q: "Quel est l’objectif d’un parcours d’intégration (onboarding) ?",
            c: ["Rendre le nouveau salarié autonome et réduire le risque de départ pendant les premiers mois", "Remplacer la période d’essai", "Évaluer le salaire du nouveau salarié", "Respecter une obligation légale de formation de trois mois"], r: 0,
            e: "Accueil préparé, présentation de l’équipe, tuteur, objectifs des premières semaines et points d’étape réguliers : beaucoup de départs précoces viennent d’une intégration négligée." },
          { q: "Deux collaborateurs sont en conflit ouvert sur l’organisation du planning. Quelle est la première étape pour le manager ?",
            c: ["Écouter chacun séparément pour comprendre les faits et les intérêts en jeu", "Sanctionner les deux collaborateurs", "Laisser le conflit se régler seul", "Imposer immédiatement un planning"], r: 0,
            e: "Comprendre avant de trancher : distinguer les faits, les opinions et les besoins, puis réunir les parties pour chercher une solution acceptable, en rappelant les règles communes." },
          { q: "Que demande la directive européenne CSRD ?",
            c: ["La publication d’informations sur les impacts environnementaux et sociaux de l’entreprise", "Une baisse obligatoire des émissions de 50 %", "La création d’un comité RSE dans toutes les entreprises", "La certification ISO 26000"], r: 0,
            e: "Elle impose aux entreprises concernées un rapport de durabilité selon des normes européennes. L’ISO 26000 est une norme volontaire de lignes directrices, sans certification." },
          { q: "Selon Herzberg, quel levier gratuit renforce la motivation d’un collaborateur ?",
            c: ["La reconnaissance d’une réussite devant l’équipe", "Une amélioration de l’éclairage du bureau", "Une révision du règlement intérieur", "Un contrôle plus fréquent du travail"], r: 0,
            e: "Reconnaissance, responsabilité, missions valorisantes : ce sont des facteurs moteurs, qui ne coûtent rien et comptent beaucoup." },
          { q: "En télétravail, que doit prévoir l’employeur selon le droit ?",
            c: ["Les conditions de passage et de retour, les plages où le salarié peut être joint et le contrôle du temps de travail", "Le paiement intégral du loyer du salarié", "Une présence au bureau d’au moins trois jours par semaine", "Rien : le télétravail n’est pas encadré"], r: 0,
            e: "Le télétravail est mis en place par accord collectif, charte ou accord individuel. Le télétravailleur a les mêmes droits que les autres salariés, notamment le droit à la déconnexion." }
        ],
        cas: [
          {
            titre: "Sarah, nouvelle responsable du service client",
            enonce: [
              "Sarah vient d’être promue responsable d’un service client de six personnes. Deux conseillers ont plus de dix ans d’expérience et travaillent de façon très autonome. Une conseillère est arrivée il y a un mois et manque encore de repères. Les trois autres sont compétents mais démotivés depuis un changement de logiciel mal préparé.",
              "La direction fixe à Sarah un objectif : «\u00a0améliorer la satisfaction des clients ». Les réclamations sont actuellement traitées en 6 jours en moyenne."
            ],
            questions: [
              ["Reformulez l’objectif de la direction de façon SMART.", "Par exemple : ramener le délai moyen de traitement des réclamations de 6 à 3 jours ouvrés et atteindre 85 % de clients satisfaits à l’enquête trimestrielle, d’ici le 30 juin. L’objectif est précis, chiffré, atteignable avec les moyens du service et daté."],
              ["Quel style de management adopter avec chaque collaborateur ?", "Selon Hersey et Blanchard : style délégatif avec les deux conseillers expérimentés (leur confier par exemple les dossiers complexes ou le tutorat) ; style directif avec la nouvelle conseillère (consignes claires, suivi rapproché, tuteur) ; style participatif avec les trois conseillers démotivés, qui sont compétents mais doivent retrouver confiance."],
              ["Comment relancer la motivation après le changement de logiciel ?", "Écouter les difficultés rencontrées, organiser une formation complémentaire, associer l’équipe aux améliorations du paramétrage, fixer des étapes visibles et reconnaître les progrès. Le changement a manqué de préparation : il faut maintenant le stabiliser, c’est la recristallisation de Lewin."],
              ["Quels indicateurs suivre dans son tableau de bord ?", "Délai moyen de traitement, nombre de réclamations en attente, taux de résolution au premier contact, taux de satisfaction, absentéisme de l’équipe. Mis à jour chaque semaine, ils permettent de réagir avant l’échéance."]
            ]
          }
        ]
      }
    ]
  }
};
