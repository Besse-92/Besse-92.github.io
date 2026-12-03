/* ==========================================================================
   Module Comptabilité
   COMPTES : intitulés du plan comptable général (version applicable depuis
   le 1er janvier 2025, règlement ANC 2022-06) utilisés dans le module.
   COMPTA  : liste des modules. Le premier (« principes ») est un cours rédigé
   en sections ; les suivants regroupent les écritures courantes.

   Une écriture d'exemple : { date, libelle, lignes: [[compte, débit, crédit]] }
   Un schéma vierge      : liste d'écritures, chacune liste de [sens, compte]
   ========================================================================== */
window.COMPTES = {
  "101": "Capital",
  "1013": "Capital souscrit, appelé, versé",
  "1061": "Réserve légale",
  "1068": "Autres réserves",
  "120": "Résultat de l’exercice (bénéfice)",
  "1511": "Provisions pour litiges",
  "164": "Emprunts auprès des établissements de crédit",
  "1688": "Intérêts courus sur emprunts",
  "2135": "Installations générales, agencements des constructions",
  "2154": "Matériel industriel",
  "2182": "Matériel de transport",
  "2183": "Matériel de bureau et matériel informatique",
  "28182": "Amortissements du matériel de transport",
  "28183": "Amortissements du matériel de bureau et informatique",
  "31": "Stocks de matières premières",
  "355": "Stocks de produits finis",
  "37": "Stocks de marchandises",
  "397": "Dépréciations des stocks de marchandises",
  "401": "Fournisseurs",
  "404": "Fournisseurs d’immobilisations",
  "408": "Fournisseurs, factures non parvenues",
  "411": "Clients",
  "416": "Clients douteux ou litigieux",
  "418": "Clients, produits non encore facturés",
  "4191": "Clients, avances et acomptes reçus sur commandes",
  "421": "Personnel, rémunérations dues",
  "425": "Personnel, avances et acomptes",
  "4282": "Dettes provisionnées pour congés à payer",
  "431": "Sécurité sociale",
  "437": "Autres organismes sociaux",
  "4382": "Charges sociales sur congés à payer",
  "4421": "Prélèvement à la source (impôt sur le revenu)",
  "444": "État, impôt sur les bénéfices",
  "4452": "TVA due intracommunautaire",
  "44551": "TVA à décaisser",
  "44562": "TVA déductible sur immobilisations",
  "44566": "TVA déductible sur autres biens et services",
  "44567": "Crédit de TVA à reporter",
  "44571": "TVA collectée",
  "44586": "TVA sur factures non parvenues",
  "44587": "TVA sur factures à établir",
  "455": "Associés, comptes courants",
  "4561": "Associés, comptes d’apport en société",
  "457": "Associés, dividendes à payer",
  "462": "Créances sur cessions d’immobilisations",
  "486": "Charges constatées d’avance",
  "487": "Produits constatés d’avance",
  "491": "Dépréciations des comptes clients",
  "512": "Banques",
  "530": "Caisse",
  "580": "Virements internes",
  "601": "Achats stockés, matières premières",
  "6031": "Variation des stocks de matières premières",
  "6037": "Variation des stocks de marchandises",
  "6061": "Fournitures non stockables (eau, énergie)",
  "6064": "Fournitures administratives",
  "607": "Achats de marchandises",
  "6097": "Rabais, remises et ristournes obtenus sur achats de marchandises",
  "6132": "Locations immobilières",
  "616": "Primes d’assurances",
  "6226": "Honoraires",
  "627": "Services bancaires et assimilés",
  "63511": "Cotisation foncière des entreprises",
  "641": "Rémunérations du personnel",
  "645": "Charges de sécurité sociale et de prévoyance",
  "654": "Pertes sur créances irrécouvrables",
  "657": "Valeurs comptables des immobilisations incorporelles et corporelles cédées",
  "6611": "Intérêts des emprunts et dettes",
  "665": "Escomptes accordés",
  "6811": "Dotations aux amortissements des immobilisations incorporelles et corporelles",
  "6815": "Dotations aux provisions d’exploitation",
  "6817": "Dotations aux dépréciations des actifs circulants",
  "695": "Impôts sur les bénéfices",
  "701": "Ventes de produits finis",
  "706": "Prestations de services",
  "707": "Ventes de marchandises",
  "7085": "Ports et frais accessoires facturés",
  "709": "Rabais, remises et ristournes accordés par l’entreprise",
  "7135": "Variation des stocks de produits",
  "722": "Production immobilisée, immobilisations corporelles",
  "757": "Produits des cessions d’immobilisations incorporelles et corporelles",
  "765": "Escomptes obtenus",
  "7817": "Reprises sur dépréciations des actifs circulants"
};

window.COMPTA = [
  /* ======================================================================
     LES BASES
     ====================================================================== */
  {
    id: "principes",
    titre: "Les bases",
    resume: "Actif, passif, charges, produits, débit, crédit, partie double, plan comptable, circuit comptable et principes comptables.",
    intro: "Ce chapitre part de zéro. Il explique ce que la comptabilité enregistre, ce que signifient les mots actif, passif, débit et crédit, puis déroule un exemple complet, de la première écriture jusqu’au bilan.",
    sections: [
      {
        titre: "À quoi sert la comptabilité",
        blocs: [
          { t: "p", x: "La comptabilité enregistre, en euros, toutes les opérations de l’entreprise : achats, ventes, salaires, emprunts, investissements, encaissements et paiements. Chaque opération laisse une trace écrite, la pièce justificative (facture, relevé bancaire, bulletin de paie, contrat), et c’est cette pièce que le comptable traduit en écriture." },
          { t: "p", x: "À partir de ces enregistrements, l’entreprise établit chaque année ses comptes annuels : le bilan, le compte de résultat et l’annexe. Ils renseignent les associés, les banques, l’administration fiscale, les salariés et les fournisseurs sur la situation de l’entreprise. Ils servent aussi de base au calcul de l’impôt sur les bénéfices et à toutes les analyses financières présentées dans la partie Documents de ce site." },
          { t: "p", x: "En France, les règles sont fixées par le plan comptable général (PCG), publié par l’Autorité des normes comptables (ANC). Il donne la liste des comptes, leur numéro, leur fonctionnement et le modèle des états financiers." }
        ]
      },
      {
        titre: "Le patrimoine : actif et passif",
        blocs: [
          { t: "p", x: "Le bilan décrit le patrimoine de l’entreprise à un instant t. Il se lit en deux colonnes, qui répondent à deux questions différentes." },
          { t: "dl", items: [
            ["L’actif : ce que l’entreprise possède ou ce qu’on lui doit", "On y trouve les biens durables (terrains, bâtiments, machines, véhicules, logiciels), les stocks, les créances sur les clients et l’argent disponible en banque ou en caisse. L’actif représente les emplois : l’usage qui a été fait des fonds dont l’entreprise dispose."],
            ["Le passif : d’où viennent les fonds", "On y trouve les capitaux propres (apports des associés, bénéfices conservés) et les dettes (emprunts bancaires, dettes envers les fournisseurs, l’État, les organismes sociaux). Le passif représente les ressources : il indique qui a financé l’actif."],
            ["Les capitaux propres", "C’est la partie du passif qui appartient aux associés. Elle comprend le capital apporté, les réserves (bénéfices des années passées laissés dans l’entreprise) et le résultat de l’exercice."],
            ["Les dettes", "C’est la partie du passif qui devra être remboursée à des tiers. Une dette fournisseur se règle en quelques semaines, un emprunt bancaire sur plusieurs années."]
          ] },
          { t: "p", x: "Tout ce que l’entreprise possède a forcément été financé par quelqu’un, les associés ou des créanciers. Les deux colonnes ont donc toujours le même total. Cette égalité est la base de toute la comptabilité :" },
          { t: "formule", x: "Actif = Capitaux propres + Dettes" },
          { t: "p", x: "Exemple : une boutique possède un local de 120 000 €, un stock de 15 000 € et 5 000 € en banque, soit un actif de 140 000 €. Elle a été financée par 40 000 € d’apports des associés, un emprunt de 90 000 € et 10 000 € de factures fournisseurs non encore payées. Le passif vaut aussi 140 000 €." }
        ]
      },
      {
        titre: "Charges, produits et résultat",
        blocs: [
          { t: "p", x: "Le bilan donne une image à un instant t. Le compte de résultat, lui, raconte l’année écoulée : il additionne ce que l’activité a rapporté et ce qu’elle a coûté." },
          { t: "dl", items: [
            ["Les produits", "Ce sont les ressources gagnées par l’activité : ventes de marchandises, ventes de produits fabriqués, prestations de services, intérêts reçus, subventions d’exploitation. Un produit enrichit l’entreprise."],
            ["Les charges", "Ce sont les ressources consommées pour exercer l’activité : achats, loyers, salaires, cotisations sociales, impôts et taxes, intérêts payés, amortissements. Une charge appauvrit l’entreprise."],
            ["Le résultat", "C’est la différence entre les produits et les charges de l’exercice. Positif, c’est un bénéfice ; négatif, c’est une perte."]
          ] },
          { t: "formule", x: "Résultat = Produits − Charges" },
          { t: "p", x: "Le résultat fait le lien entre les deux documents. Un bénéfice appartient aux associés : il vient augmenter les capitaux propres au passif du bilan. Une perte les diminue." },
          { t: "p", x: "Une charge n’est pas forcément un décaissement, et un produit n’est pas forcément un encaissement. L’achat d’une machine est un décaissement mais n’est pas une charge : la machine reste à l’actif et seul son amortissement annuel est une charge. Une vente à crédit est un produit dès la facturation, même si le client paie deux mois plus tard." }
        ]
      },
      {
        titre: "Le compte et sa forme en T",
        blocs: [
          { t: "p", x: "Pour suivre chaque élément (la banque, les clients, le capital, les ventes, les salaires…), la comptabilité utilise un compte par élément. Un compte est un tableau à deux colonnes. On le dessine souvent sous la forme d’un T : le nom et le numéro du compte en haut, la colonne de gauche s’appelle le débit, la colonne de droite s’appelle le crédit." },
          { t: "comptesT", comptes: [
            { compte: "512", debit: [["Apport des associés", 20000], ["Vente encaissée", 5000]], credit: [["Paiement du loyer", 1200]] }
          ] },
          { t: "p", x: "Le solde d’un compte est la différence entre le total du débit et le total du crédit. Dans l’exemple ci-dessus, le total du débit vaut 25 000 € et celui du crédit 1 200 €. Le solde est débiteur de 23 800 € : c’est l’argent présent sur le compte bancaire. Un compte dont le crédit dépasse le débit a un solde créditeur." }
        ]
      },
      {
        titre: "Débit et crédit : ce que ces deux mots signifient",
        blocs: [
          { t: "p", x: "En comptabilité, débit veut dire « colonne de gauche » et crédit veut dire « colonne de droite ». Ce sont des positions dans un compte. Ils ne signifient ni « bien » ni « mal », ni « entrée » ni « sortie » en général : l’effet d’un débit dépend de la nature du compte." },
          { t: "dl", items: [
            ["Débiter un compte", "Inscrire un montant dans sa colonne de gauche. Pour un compte d’actif ou de charge, c’est une augmentation. Pour un compte de passif ou de produit, c’est une diminution."],
            ["Créditer un compte", "Inscrire un montant dans sa colonne de droite. Pour un compte de passif ou de produit, c’est une augmentation. Pour un compte d’actif ou de charge, c’est une diminution."],
            ["Le piège du relevé bancaire", "Sur votre relevé, la banque écrit « crédit » quand vous recevez de l’argent. Elle tient ses comptes de son propre point de vue : l’argent que vous déposez est une dette de la banque envers vous, donc un compte de passif chez elle, qui augmente au crédit. Dans la comptabilité de l’entreprise, le compte 512 Banques est un compte d’actif : un encaissement s’inscrit au débit du 512. Les deux présentations sont inversées."],
            ["Débit ne veut pas dire dépense", "L’achat de marchandises se débite au compte 607 (une charge augmente). L’encaissement d’une vente se débite aussi au compte 512 (un actif augmente). Les deux sont des débits, et pourtant l’un coûte de l’argent et l’autre en rapporte."]
          ] }
        ]
      },
      {
        titre: "La partie double",
        blocs: [
          { t: "p", x: "Toute opération touche au moins deux comptes, car elle a toujours une contrepartie. Quand l’entreprise achète un ordinateur payé par virement, elle gagne un ordinateur (un compte d’immobilisation augmente) et perd de l’argent en banque (le compte 512 diminue)." },
          { t: "p", x: "La règle de la partie double impose que, pour chaque écriture, le total des montants inscrits au débit soit égal au total des montants inscrits au crédit. Une écriture peut toucher deux comptes ou davantage, mais elle est toujours équilibrée. Par conséquent, la somme de tous les débits de la comptabilité est égale à la somme de tous les crédits, et le bilan est toujours équilibré." }
        ]
      },
      {
        titre: "Les règles de fonctionnement des comptes",
        blocs: [
          { t: "p", x: "Il suffit de retenir la position de chaque famille de comptes dans l’équation du bilan. L’actif est à gauche du bilan et augmente à gauche du compte, c’est-à-dire au débit. Le passif est à droite et augmente à droite, au crédit. Les charges diminuent le résultat, donc les capitaux propres : elles fonctionnent à l’inverse du passif et augmentent au débit. Les produits augmentent le résultat et fonctionnent comme le passif : ils augmentent au crédit." },
          { t: "table", entetes: ["Nature du compte", "Augmente au", "Diminue au", "Solde habituel", "Exemples"], lignes: [
            ["Actif", "Débit", "Crédit", "Débiteur", "2183 Matériel informatique, 37 Stocks, 411 Clients, 512 Banques"],
            ["Passif (capitaux propres et dettes)", "Crédit", "Débit", "Créditeur", "101 Capital, 164 Emprunts, 401 Fournisseurs, 44571 TVA collectée"],
            ["Charges", "Débit", "Crédit", "Débiteur", "607 Achats de marchandises, 6132 Loyers, 641 Salaires"],
            ["Produits", "Crédit", "Débit", "Créditeur", "707 Ventes de marchandises, 706 Prestations de services"]
          ] },
          { t: "p", x: "Un compte d’actif peut exceptionnellement présenter un solde créditeur : le compte 512 devient créditeur quand le compte bancaire est à découvert. L’entreprise doit alors de l’argent à sa banque, et le solde est présenté au passif du bilan." }
        ]
      },
      {
        titre: "Une méthode pour passer n’importe quelle écriture",
        blocs: [
          { t: "p", x: "Face à une pièce justificative, posez-vous les questions suivantes, dans cet ordre." },
          { t: "dl", items: [
            ["Que se passe-t-il pour l’entreprise ?", "Décrivez l’opération en une phrase : « l’entreprise achète des marchandises à crédit au fournisseur Dumas pour 3 000 € »."],
            ["Quels comptes sont touchés ?", "Cherchez ce qui change. Ici, l’entreprise consomme un achat (compte 607) et contracte une dette envers un fournisseur (compte 401)."],
            ["Quelle est la nature de chaque compte ?", "607 est un compte de charge, 401 est un compte de passif."],
            ["Le compte augmente-t-il ou diminue-t-il ?", "La charge augmente, la dette augmente aussi."],
            ["Quel est le sens de l’inscription ?", "Une charge qui augmente se débite : débit 607 pour 3 000 €. Un passif qui augmente se crédite : crédit 401 pour 3 000 €."],
            ["L’écriture est-elle équilibrée ?", "Total du débit 3 000 €, total du crédit 3 000 €. L’écriture peut être enregistrée."]
          ] }
        ]
      },
      {
        titre: "Le plan comptable général",
        blocs: [
          { t: "p", x: "Chaque compte porte un numéro. Le premier chiffre indique la classe, c’est-à-dire la grande famille du compte. Les chiffres suivants précisent le compte : plus le numéro est long, plus le compte est détaillé. Ainsi 4 désigne les comptes de tiers, 44 l’État, 445 la TVA, 4456 la TVA déductible et 44566 la TVA déductible sur autres biens et services." },
          { t: "table", entetes: ["Classe", "Contenu", "Place dans les comptes annuels", "Exemples"], lignes: [
            ["1", "Comptes de capitaux : capital, réserves, résultat, provisions pour risques, emprunts", "Passif du bilan", "101 Capital, 1061 Réserve légale, 164 Emprunts"],
            ["2", "Comptes d’immobilisations : biens et droits destinés à rester durablement dans l’entreprise", "Actif du bilan", "2154 Matériel industriel, 2182 Matériel de transport"],
            ["3", "Comptes de stocks et en-cours", "Actif du bilan", "31 Matières premières, 355 Produits finis, 37 Marchandises"],
            ["4", "Comptes de tiers : clients, fournisseurs, personnel, organismes sociaux, État, associés", "Actif ou passif selon le solde", "401 Fournisseurs, 411 Clients, 421 Personnel, 44571 TVA collectée"],
            ["5", "Comptes financiers : banques, caisse, placements de trésorerie", "Actif du bilan, ou passif en cas de découvert", "512 Banques, 530 Caisse"],
            ["6", "Comptes de charges", "Compte de résultat", "607 Achats de marchandises, 641 Rémunérations, 6811 Dotations"],
            ["7", "Comptes de produits", "Compte de résultat", "701 Ventes de produits finis, 706 Prestations, 707 Ventes de marchandises"]
          ] },
          { t: "p", x: "Les classes 1 à 5 forment les comptes de bilan : leur solde est reporté d’un exercice à l’autre. Les classes 6 et 7 forment les comptes de gestion : ils repartent de zéro au début de chaque exercice, car ils mesurent l’activité d’une seule année. La classe 8 regroupe des comptes spéciaux, peu utilisés en cours." }
        ]
      },
      {
        titre: "Le circuit comptable",
        blocs: [
          { t: "p", x: "Les informations circulent toujours dans le même ordre, de la pièce justificative jusqu’aux comptes annuels." },
          { t: "dl", items: [
            ["La pièce justificative", "Facture d’achat ou de vente, relevé bancaire, bulletin de paie, contrat de prêt, ticket de caisse. Aucune écriture ne peut être passée sans pièce, qui doit être conservée dix ans."],
            ["Le journal", "Il enregistre les opérations au jour le jour, dans l’ordre chronologique, sous forme d’écritures datées. En pratique, on tient plusieurs journaux auxiliaires : achats, ventes, banque, caisse, opérations diverses."],
            ["Le grand livre", "Il regroupe les écritures compte par compte. On y voit, pour chaque compte, tous les mouvements de l’exercice et le solde. C’est le recueil de tous les comptes en T."],
            ["La balance", "C’est la liste de tous les comptes avec le total de leurs débits, le total de leurs crédits et leur solde. La partie double garantit que le total des soldes débiteurs est égal au total des soldes créditeurs : la balance permet de le contrôler."],
            ["Les comptes annuels", "À partir de la balance, les comptes de classes 1 à 5 alimentent le bilan, les comptes de classes 6 et 7 alimentent le compte de résultat. L’annexe complète les deux documents par des explications chiffrées."]
          ] }
        ]
      },
      {
        titre: "Présenter une écriture au journal",
        blocs: [
          { t: "p", x: "Une écriture au journal comporte une date, le numéro et l’intitulé de chaque compte, les montants au débit et au crédit, et un libellé qui rappelle la pièce. On inscrit d’abord le ou les comptes débités, puis le ou les comptes crédités. Le numéro du compte débité est placé dans la première colonne, celui du compte crédité dans la deuxième." },
          { t: "journal", ecritures: [
            { date: "15/03/N", libelle: "Facture n° 2045, fournisseur Dumas", lignes: [["607", 3000, null], ["401", null, 3000]] }
          ] },
          { t: "p", x: "Le schéma comptable d’une opération est la même grille sans les montants. Il montre quels comptes on débite et quels comptes on crédite. Chaque module de ce chapitre présente d’abord le schéma vierge, puis un exemple chiffré où l’écriture est passée." }
        ]
      },
      {
        titre: "Un exemple complet : Atelier Lumen",
        blocs: [
          { t: "p", x: "Atelier Lumen est une petite entreprise de vente de luminaires créée au début du mois de janvier. Pour ce premier exemple, la TVA est laissée de côté ; elle fait l’objet du module TVA. Voici les opérations du mois." },
          { t: "dl", items: [
            ["2 janvier", "Les associés apportent 20 000 € sur le compte bancaire de l’entreprise."],
            ["4 janvier", "L’entreprise achète un ordinateur de 1 500 €, payé par virement."],
            ["5 janvier", "La banque accorde un emprunt de 10 000 €, versé sur le compte bancaire."],
            ["10 janvier", "Achat de luminaires pour 3 000 € au fournisseur Dumas, payable dans 30 jours."],
            ["25 janvier", "Vente de la totalité des luminaires achetés pour 5 000 €, encaissée par virement."]
          ] },
          { t: "h", x: "Le journal" },
          { t: "journal", ecritures: [
            { date: "02/01/N", libelle: "Apport des associés", lignes: [["512", 20000, null], ["101", null, 20000]] },
            { date: "04/01/N", libelle: "Achat d’un ordinateur", lignes: [["2183", 1500, null], ["512", null, 1500]] },
            { date: "05/01/N", libelle: "Déblocage de l’emprunt", lignes: [["512", 10000, null], ["164", null, 10000]] },
            { date: "10/01/N", libelle: "Facture fournisseur Dumas", lignes: [["607", 3000, null], ["401", null, 3000]] },
            { date: "25/01/N", libelle: "Vente de luminaires", lignes: [["512", 5000, null], ["707", null, 5000]] }
          ] },
          { t: "p", x: "Le raisonnement de la première écriture : la banque est un actif qui augmente, on la débite ; le capital est un passif qui augmente, on le crédite. Pour la deuxième, l’ordinateur est un actif qui augmente (débit 2183) et la banque un actif qui diminue (crédit 512). Pour la cinquième, la banque augmente (débit 512) et la vente est un produit qui augmente (crédit 707)." },
          { t: "h", x: "Le grand livre, sous forme de comptes en T" },
          { t: "comptesT", comptes: [
            { compte: "512", debit: [["02/01 Apport", 20000], ["05/01 Emprunt", 10000], ["25/01 Vente", 5000]], credit: [["04/01 Ordinateur", 1500]] },
            { compte: "101", debit: [], credit: [["02/01 Apport", 20000]] },
            { compte: "2183", debit: [["04/01 Ordinateur", 1500]], credit: [] },
            { compte: "164", debit: [], credit: [["05/01 Emprunt", 10000]] },
            { compte: "607", debit: [["10/01 Dumas", 3000]], credit: [] },
            { compte: "401", debit: [], credit: [["10/01 Dumas", 3000]] },
            { compte: "707", debit: [], credit: [["25/01 Vente", 5000]] }
          ] },
          { t: "h", x: "La balance" },
          { t: "table", num: true, entetes: ["Compte", "Total débit", "Total crédit", "Solde débiteur", "Solde créditeur"], lignes: [
            ["101 Capital", null, 20000, null, 20000],
            ["164 Emprunts", null, 10000, null, 10000],
            ["2183 Matériel informatique", 1500, null, 1500, null],
            ["401 Fournisseurs", null, 3000, null, 3000],
            ["512 Banques", 35000, 1500, 33500, null],
            ["607 Achats de marchandises", 3000, null, 3000, null],
            ["707 Ventes de marchandises", null, 5000, null, 5000],
            ["Totaux", 39500, 39500, 38000, 38000]
          ] },
          { t: "p", x: "Les totaux sont égaux deux à deux : 39 500 € de débits pour 39 500 € de crédits, 38 000 € de soldes débiteurs pour 38 000 € de soldes créditeurs. La partie double a été respectée." },
          { t: "h", x: "Le compte de résultat et le bilan" },
          { t: "p", x: "Les comptes de gestion donnent le résultat : 5 000 € de ventes moins 3 000 € d’achats, soit un bénéfice de 2 000 €. Les luminaires ont tous été vendus, il n’y a donc pas de stock en fin de mois. Les comptes de bilan, complétés par le résultat, donnent le bilan." },
          { t: "bilan", actif: [["Matériel informatique", 1500], ["Banque", 33500], ["Total de l’actif", 35000]], passif: [["Capital", 20000], ["Résultat (bénéfice)", 2000], ["Emprunt bancaire", 10000], ["Dettes fournisseurs", 3000], ["Total du passif", 35000]] },
          { t: "p", x: "Le bilan est équilibré à 35 000 €. Le bénéfice de 2 000 € apparaît au passif, dans les capitaux propres : il explique pourquoi la banque contient 2 000 € de plus que ce que les associés, le prêteur et le fournisseur ont financé." }
        ]
      },
      {
        titre: "Les principes comptables",
        blocs: [
          { t: "p", x: "Le Code de commerce et le PCG fixent des principes que toute comptabilité doit respecter. Ils expliquent de nombreuses écritures de fin d’exercice." },
          { t: "dl", items: [
            ["Image fidèle", "Les comptes doivent être réguliers, sincères et donner une image fidèle du patrimoine, de la situation financière et du résultat de l’entreprise."],
            ["Continuité d’exploitation", "Les comptes sont établis en supposant que l’entreprise poursuivra son activité. C’est ce qui justifie d’étaler le coût d’une machine sur sa durée d’utilisation."],
            ["Permanence des méthodes", "Les mêmes méthodes d’évaluation et de présentation sont appliquées d’un exercice à l’autre, pour que les comptes restent comparables."],
            ["Indépendance des exercices", "Chaque exercice ne supporte que les charges et les produits qui le concernent, quelle que soit la date de paiement. C’est l’origine des charges constatées d’avance, des charges à payer et des produits à recevoir."],
            ["Coût historique", "Les biens sont enregistrés à leur coût d’acquisition ou de production, sans réévaluation à la hausse lorsque leur valeur de marché augmente."],
            ["Prudence", "Les pertes probables sont comptabilisées dès qu’elles sont connues, par des dépréciations ou des provisions. Les gains latents ne sont pas enregistrés."],
            ["Non-compensation", "On ne compense pas une dette avec une créance, ni une charge avec un produit. Les deux sont présentés séparément."],
            ["Intangibilité du bilan d’ouverture", "Le bilan d’ouverture d’un exercice est identique au bilan de clôture de l’exercice précédent."],
            ["Importance relative", "Les informations dont l’omission ne fausserait pas le jugement des lecteurs peuvent être présentées de façon regroupée."]
          ] }
        ]
      },
      {
        titre: "Le plan comptable applicable depuis 2025",
        blocs: [
          { t: "p", x: "Le règlement ANC 2022-06, applicable aux exercices ouverts depuis le 1er janvier 2025, a modernisé le PCG. Le résultat exceptionnel est désormais réservé aux événements majeurs et inhabituels, les comptes de transferts de charges ont été supprimés et les cessions d’immobilisations incorporelles et corporelles sont enregistrées en résultat d’exploitation, aux comptes 657 et 757, à la place des anciens comptes 675 et 775. Les écritures de ce module suivent cette version. Les manuels plus anciens utilisent encore les comptes 675 et 775 : le raisonnement reste identique." }
        ]
      }
    ]
  },

  /* ======================================================================
     TVA
     ====================================================================== */
  {
    id: "tva",
    titre: "TVA",
    resume: "TVA collectée, TVA déductible, déclaration, crédit de TVA, acquisitions intracommunautaires.",
    intro: "La taxe sur la valeur ajoutée est un impôt payé par le consommateur final. L’entreprise la collecte sur ses ventes, récupère celle qu’elle a payée sur ses achats et reverse la différence à l’État. Elle ne constitue donc ni une charge ni un produit pour l’entreprise : elle transite par des comptes de tiers.",
    notions: [
      ["Hors taxes, TVA, toutes taxes comprises", "Le prix hors taxes (HT) est le prix de l’entreprise. La TVA s’obtient en multipliant le HT par le taux. Le prix toutes taxes comprises (TTC) est la somme des deux : TTC = HT × (1 + taux). Pour retrouver le HT à partir du TTC, on divise : HT = TTC ÷ (1 + taux)."],
      ["Les taux en France métropolitaine", "Taux normal de 20 % (la plupart des biens et services), taux intermédiaire de 10 % (restauration, transport de voyageurs, travaux de rénovation), taux réduit de 5,5 % (produits alimentaires de base, énergie), taux particulier de 2,1 % (médicaments remboursables, presse)."],
      ["La TVA collectée", "C’est la TVA facturée aux clients. L’entreprise la doit à l’État : c’est une dette, enregistrée au crédit du compte 44571."],
      ["La TVA déductible", "C’est la TVA payée aux fournisseurs. L’État la rembourse en la déduisant de la TVA collectée : c’est une créance, enregistrée au débit du compte 44566 pour les achats de biens et de services, et du compte 44562 pour les immobilisations."],
      ["La TVA à décaisser", "Chaque mois (ou chaque trimestre), l’entreprise calcule : TVA collectée − TVA déductible. Si le résultat est positif, elle le verse à l’État (compte 44551). S’il est négatif, elle dispose d’un crédit de TVA (compte 44567), imputable sur les déclarations suivantes ou remboursable sous conditions."],
      ["L’exigibilité", "Pour les ventes de biens, la TVA est due à la livraison. Pour les prestations de services, elle est due à l’encaissement, sauf option pour les débits. Un acompte reçu sur une vente de biens n’entraîne donc pas de TVA, alors qu’un acompte sur une prestation de services en entraîne."]
    ],
    postes: ["dettes_fiscales_sociales", "autres_creances", "chiffre_affaires"],
    ecritures: [
      {
        titre: "Achat avec TVA déductible",
        quand: "À la réception d’une facture d’achat de biens ou de services destinés à l’activité. La charge est enregistrée hors taxes, la TVA est isolée dans un compte de créance sur l’État.",
        schema: [[["D", "6xx"], ["D", "44566"], ["C", "401"]]],
        exemple: {
          enonce: "Le 3 février, la boulangerie Fournil Martin reçoit une facture de farine de la minoterie Garnaud : 800 € HT, TVA à 5,5 %.",
          ecritures: [{ date: "03/02/N", libelle: "Facture minoterie Garnaud", lignes: [["601", 800, null], ["44566", 44, null], ["401", null, 844]] }],
          commentaire: "TVA = 800 × 5,5 % = 44 €, TTC = 844 €. La farine est une matière première (601). La dette envers le fournisseur porte sur le montant TTC, car c’est ce que la boulangerie paiera."
        }
      },
      {
        titre: "Vente avec TVA collectée",
        quand: "À l’émission d’une facture de vente. Le produit est enregistré hors taxes, la TVA facturée au client est une dette envers l’État.",
        schema: [[["D", "411"], ["C", "7xx"], ["C", "44571"]]],
        exemple: {
          enonce: "Le 12 février, le cabinet Orbe Conseil facture une mission d’audit à son client Delta Logistique : 2 500 € HT, TVA à 20 %.",
          ecritures: [{ date: "12/02/N", libelle: "Facture n° 2026-018, Delta Logistique", lignes: [["411", 3000, null], ["706", null, 2500], ["44571", null, 500]] }],
          commentaire: "TVA = 2 500 × 20 % = 500 €. Le client doit le TTC, soit 3 000 € (débit 411). Le chiffre d’affaires du cabinet est de 2 500 € seulement : les 500 € reviennent à l’État."
        }
      },
      {
        titre: "Achat d’une immobilisation",
        quand: "À l’achat d’un bien durable. La TVA est enregistrée dans un compte distinct, 44562, et la dette dans le compte 404, réservé aux fournisseurs d’immobilisations.",
        schema: [[["D", "2xx"], ["D", "44562"], ["C", "404"]]],
        exemple: {
          enonce: "Le 20 février, l’imprimerie Vasseur achète une plieuse automatique : 6 000 € HT, TVA à 20 %, payable à 60 jours.",
          ecritures: [{ date: "20/02/N", libelle: "Facture plieuse, fournisseur Graphimat", lignes: [["2154", 6000, null], ["44562", 1200, null], ["404", null, 7200]] }],
          commentaire: "Le matériel entre à l’actif pour son coût hors taxes. La TVA de 1 200 € est récupérable ; elle figure sur une ligne spécifique de la déclaration, d’où le compte 44562."
        }
      },
      {
        titre: "Déclaration de TVA à décaisser",
        quand: "À la fin de chaque période de déclaration. On solde les comptes de TVA collectée et déductible et on fait apparaître la dette nette envers l’État.",
        schema: [[["D", "44571"], ["C", "44566"], ["C", "44562"], ["C", "44551"]]],
        exemple: {
          enonce: "Pour le mois de mars, les comptes de l’entreprise Électra présentent : TVA collectée 9 600 €, TVA déductible sur biens et services 4 300 €, TVA déductible sur immobilisations 1 200 €.",
          ecritures: [{ date: "31/03/N", libelle: "Déclaration de TVA de mars", lignes: [["44571", 9600, null], ["44566", null, 4300], ["44562", null, 1200], ["44551", null, 4100]] }],
          commentaire: "TVA à décaisser = 9 600 − 4 300 − 1 200 = 4 100 €. Les comptes 44571, 44566 et 44562 sont soldés : ils repartent de zéro pour le mois suivant."
        }
      },
      {
        titre: "Paiement de la TVA",
        quand: "Au versement de la TVA due au Trésor public, à la date limite de la déclaration.",
        schema: [[["D", "44551"], ["C", "512"]]],
        exemple: {
          enonce: "Le 19 avril, l’entreprise Électra télérègle les 4 100 € de TVA de mars.",
          ecritures: [{ date: "19/04/N", libelle: "Télérèglement TVA de mars", lignes: [["44551", 4100, null], ["512", null, 4100]] }],
          commentaire: "La dette envers l’État disparaît (débit 44551) et la banque diminue (crédit 512). Aucune charge n’apparaît : la TVA n’a fait que transiter par l’entreprise."
        }
      },
      {
        titre: "Crédit de TVA puis imputation",
        quand: "Lorsque la TVA déductible du mois dépasse la TVA collectée, souvent après un gros investissement. Le crédit est reporté sur la déclaration suivante.",
        schema: [
          [["D", "44571"], ["D", "44567"], ["C", "44566"], ["C", "44562"]],
          [["D", "44571"], ["C", "44566"], ["C", "44567"], ["C", "44551"]]
        ],
        exemple: {
          enonce: "En avril, Vélos Électra a collecté 3 000 € de TVA et payé 2 200 € de TVA sur ses achats et 1 800 € sur une machine. En mai, la TVA collectée vaut 5 000 € et la TVA déductible sur achats 2 500 €.",
          ecritures: [
            { date: "30/04/N", libelle: "Déclaration de TVA d’avril", lignes: [["44571", 3000, null], ["44567", 1000, null], ["44566", null, 2200], ["44562", null, 1800]] },
            { date: "31/05/N", libelle: "Déclaration de TVA de mai", lignes: [["44571", 5000, null], ["44566", null, 2500], ["44567", null, 1000], ["44551", null, 1500]] }
          ],
          commentaire: "Avril : 3 000 − 2 200 − 1 800 = −1 000 €, soit un crédit de TVA, créance sur l’État (débit 44567). Mai : 5 000 − 2 500 − 1 000 de crédit reporté = 1 500 € à décaisser."
        }
      },
      {
        titre: "Acquisition intracommunautaire",
        quand: "Lors d’un achat auprès d’un fournisseur d’un autre pays de l’Union européenne. La facture est établie hors taxes ; l’acheteur calcule lui-même la TVA française, la déclare comme due et la déduit en même temps (autoliquidation).",
        schema: [[["D", "607"], ["D", "44566"], ["C", "401"], ["C", "4452"]]],
        exemple: {
          enonce: "Le 6 mai, la boutique Linnea achète à un grossiste allemand des flacons de parfum pour 2 000 € hors taxes.",
          ecritures: [{ date: "06/05/N", libelle: "Facture grossiste allemand", lignes: [["607", 2000, null], ["44566", 400, null], ["401", null, 2000], ["4452", null, 400]] }],
          commentaire: "La dette fournisseur reste de 2 000 €, car le fournisseur n’a pas facturé de TVA. La TVA de 400 € est à la fois due (4452) et déductible (44566) : l’opération ne coûte rien en trésorerie à l’entreprise."
        }
      }
    ]
  },

  /* ======================================================================
     ACHATS ET CHARGES
     ====================================================================== */
  {
    id: "charges",
    titre: "Achats et charges",
    resume: "Achats de marchandises, charges externes, avoirs, règlements fournisseurs, escomptes, frais bancaires, impôts.",
    intro: "Les charges sont enregistrées en classe 6, toujours au débit et toujours hors taxes lorsque la TVA est récupérable. La contrepartie est le compte fournisseur si la facture est payée plus tard, ou un compte de trésorerie si elle est payée immédiatement.",
    notions: [
      ["Les principaux comptes de charges", "60 Achats (601 matières premières, 6061 eau et énergie, 6064 fournitures administratives, 607 marchandises), 61 et 62 Services extérieurs (6132 loyers, 615 entretien, 616 assurances, 6226 honoraires, 6241 transports, 626 téléphone, 627 frais bancaires), 63 Impôts et taxes, 64 Charges de personnel, 66 Charges financières, 68 Dotations."],
      ["Réductions commerciales", "Une remise ou un rabais accordé directement sur la facture d’achat n’est pas enregistré à part : l’achat est comptabilisé pour son montant net. Une réduction accordée après coup fait l’objet d’un avoir, enregistré au compte 609."],
      ["Escompte", "L’escompte est une réduction pour paiement anticipé. C’est une réduction financière : obtenue d’un fournisseur, elle est un produit financier (765)."],
      ["Le fournisseur", "Le compte 401 enregistre les dettes envers les fournisseurs de biens et de services courants. Il est crédité à la réception de la facture et débité lors du paiement."]
    ],
    postes: ["achats_marchandises", "autres_achats_charges_externes", "dettes_fournisseurs", "impots_taxes", "charges_financieres"],
    ecritures: [
      {
        titre: "Achat de marchandises avec remise",
        quand: "À la réception d’une facture de marchandises destinées à être revendues en l’état. La remise figurant sur la facture est déduite avant de calculer la TVA.",
        schema: [[["D", "607"], ["D", "44566"], ["C", "401"]]],
        exemple: {
          enonce: "Le 8 mars, la boutique Cosmétiques Linnea reçoit une facture de coffrets de soins destinés à la revente : prix catalogue 5 000 € HT, remise de 10 %, TVA à 20 %.",
          ecritures: [{ date: "08/03/N", libelle: "Facture n° F-781, Laboratoire Selva", lignes: [["607", 4500, null], ["44566", 900, null], ["401", null, 5400]] }],
          commentaire: "Net commercial = 5 000 − 10 % = 4 500 €. TVA = 4 500 × 20 % = 900 €. La remise n’apparaît pas dans les comptes : l’achat est enregistré directement pour 4 500 €."
        }
      },
      {
        titre: "Charge externe : loyer, énergie, honoraires",
        quand: "À la réception de la facture d’un service consommé par l’entreprise. On choisit le compte de la classe 61 ou 62 correspondant à la nature du service.",
        schema: [[["D", "61x / 62x"], ["D", "44566"], ["C", "401"]]],
        exemple: {
          enonce: "Le 1er avril, la société Logipro reçoit la facture du loyer d’avril de son entrepôt : 1 200 € HT, TVA à 20 %.",
          ecritures: [{ date: "01/04/N", libelle: "Loyer d’avril, SCI Les Docks", lignes: [["6132", 1200, null], ["44566", 240, null], ["401", null, 1440]] }],
          commentaire: "Le loyer d’un local est une location immobilière (6132). Si le loyer est prélevé directement sans facture préalable, on crédite le compte 512 à la place du compte 401."
        }
      },
      {
        titre: "Avoir reçu d’un fournisseur",
        quand: "Lorsque le fournisseur accorde une réduction après la facture, par exemple pour un défaut de qualité. L’avoir est l’inverse d’une facture : on reprend la dette, la charge et la TVA.",
        schema: [[["D", "401"], ["C", "609x"], ["C", "44566"]]],
        exemple: {
          enonce: "Le 15 mars, le Laboratoire Selva accorde à Cosmétiques Linnea un rabais de 300 € HT sur la livraison du 8 mars, dont une partie des emballages était abîmée.",
          ecritures: [{ date: "15/03/N", libelle: "Avoir n° A-112, Laboratoire Selva", lignes: [["401", 360, null], ["6097", null, 300], ["44566", null, 60]] }],
          commentaire: "La dette envers le fournisseur diminue de 360 € TTC. Le rabais est enregistré au compte 6097, qui vient en déduction des achats de marchandises ; la TVA déductible diminue de 60 €."
        }
      },
      {
        titre: "Règlement d’un fournisseur",
        quand: "Au paiement d’une facture déjà enregistrée. La dette est soldée et la trésorerie diminue.",
        schema: [[["D", "401"], ["C", "512"]]],
        exemple: {
          enonce: "Le 7 avril, Cosmétiques Linnea vire au Laboratoire Selva le solde dû : 5 400 € de facture moins 360 € d’avoir.",
          ecritures: [{ date: "07/04/N", libelle: "Virement Laboratoire Selva", lignes: [["401", 5040, null], ["512", null, 5040]] }],
          commentaire: "Le compte 401 Selva, crédité de 5 400 € puis débité de 360 € et de 5 040 €, est soldé. Le paiement n’a aucun effet sur le résultat : la charge a été enregistrée à la réception de la facture."
        }
      },
      {
        titre: "Paiement avec escompte obtenu",
        quand: "Lorsque le fournisseur accorde un escompte pour paiement comptant. L’escompte, calculé sur le HT, est un produit financier et réduit la TVA déductible.",
        schema: [[["D", "401"], ["C", "765"], ["C", "44566"], ["C", "512"]]],
        exemple: {
          enonce: "Le 22 avril, la Menuiserie Morel règle comptant une facture de 2 400 € TTC (2 000 € HT et 400 € de TVA) déjà enregistrée. Le fournisseur accorde un escompte de 2 %.",
          ecritures: [{ date: "22/04/N", libelle: "Règlement Scierie Durand, escompte 2 %", lignes: [["401", 2400, null], ["765", null, 40], ["44566", null, 8], ["512", null, 2352]] }],
          commentaire: "Escompte = 2 000 × 2 % = 40 € HT, TVA correspondante = 8 €. Montant versé = 2 400 − 48 = 2 352 €. La dette de 2 400 € est entièrement soldée."
        }
      },
      {
        titre: "Frais bancaires",
        quand: "À la lecture du relevé bancaire : commissions, frais de tenue de compte, cotisation de carte. Ces services financiers sont en général exonérés de TVA.",
        schema: [[["D", "627"], ["C", "512"]]],
        exemple: {
          enonce: "Le relevé de juin de la Brasserie des Volcans fait apparaître 38 € de frais de tenue de compte et de commissions.",
          ecritures: [{ date: "30/06/N", libelle: "Frais bancaires de juin", lignes: [["627", 38, null], ["512", null, 38]] }],
          commentaire: "Les frais bancaires sont une charge externe (627). Les intérêts d’un découvert, eux, seraient une charge financière (6615)."
        }
      },
      {
        titre: "Impôts et taxes",
        quand: "Au paiement d’un impôt qui n’est pas calculé sur le bénéfice : cotisation foncière des entreprises, taxe sur les véhicules, taxe d’apprentissage. Ces impôts sont des charges d’exploitation.",
        schema: [[["D", "63x"], ["C", "512"]]],
        exemple: {
          enonce: "Le 15 décembre, l’Hôtel du Port paie sa cotisation foncière des entreprises : 1 100 €.",
          ecritures: [{ date: "15/12/N", libelle: "CFE de l’année N", lignes: [["63511", 1100, null], ["512", null, 1100]] }],
          commentaire: "La CFE est un impôt local, sans TVA. L’impôt sur les sociétés, lui, n’est pas une charge d’exploitation : il est enregistré au compte 695 (module Fin d’exercice)."
        }
      }
    ]
  },

  /* ======================================================================
     VENTES ET PRODUITS
     ====================================================================== */
  {
    id: "produits",
    titre: "Ventes et produits",
    resume: "Ventes de marchandises et de services, frais de port, avoirs accordés, encaissements, escomptes, acomptes, ventes au comptant.",
    intro: "Les produits sont enregistrés en classe 7, au crédit et hors taxes. Le compte client 411 est débité du montant TTC à la facturation, puis crédité lors de l’encaissement.",
    notions: [
      ["Les principaux comptes de produits", "701 Ventes de produits finis, 706 Prestations de services, 707 Ventes de marchandises, 7085 Ports et frais accessoires facturés, 709 Rabais, remises et ristournes accordés. Ces comptes forment le chiffre d’affaires."],
      ["Le fait générateur", "La vente est enregistrée à la livraison du bien ou à l’exécution du service, matérialisée par la facture, même si le client paie plus tard."],
      ["Réductions accordées", "Une remise accordée sur la facture n’est pas enregistrée à part. Une réduction accordée après la facture fait l’objet d’un avoir, enregistré au débit du compte 709. Un escompte accordé est une charge financière (665)."],
      ["Le client", "Le compte 411 enregistre les créances sur les clients. Son solde, toujours débiteur, figure à l’actif du bilan dans les créances clients."]
    ],
    postes: ["chiffre_affaires", "ventes_marchandises", "production_vendue", "creances_clients"],
    ecritures: [
      {
        titre: "Vente de marchandises avec frais de port",
        quand: "À l’émission d’une facture de vente qui inclut des frais de transport refacturés au client. Les frais de port facturés sont un produit distinct.",
        schema: [[["D", "411"], ["C", "707"], ["C", "7085"], ["C", "44571"]]],
        exemple: {
          enonce: "Le 4 mai, Atelier Lumen facture à un décorateur des suspensions pour 640 € HT et 60 € HT de frais de livraison, TVA à 20 %.",
          ecritures: [{ date: "04/05/N", libelle: "Facture n° V-052, Studio Ardoise", lignes: [["411", 840, null], ["707", null, 640], ["7085", null, 60], ["44571", null, 140]] }],
          commentaire: "Total HT = 700 €, TVA = 140 €, TTC = 840 €. Les frais de port facturés font partie du chiffre d’affaires."
        }
      },
      {
        titre: "Prestation de services",
        quand: "À la facturation d’un service : conseil, maintenance, transport, formation. Le produit est enregistré au compte 706.",
        schema: [[["D", "411"], ["C", "706"], ["C", "44571"]]],
        exemple: {
          enonce: "Le 18 mai, Transports Lebrun facture une tournée de livraisons à un supermarché : 4 000 € HT, TVA à 20 %.",
          ecritures: [{ date: "18/05/N", libelle: "Facture n° T-311, Hyper Ouest", lignes: [["411", 4800, null], ["706", null, 4000], ["44571", null, 800]] }],
          commentaire: "La TVA sur une prestation de services n’est exigible qu’à l’encaissement. Dans la pratique, beaucoup d’entreprises l’enregistrent d’abord dans un compte d’attente (44574) puis la virent au 44571 lors du paiement du client."
        }
      },
      {
        titre: "Avoir accordé à un client",
        quand: "Lorsque l’entreprise accorde une réduction après la facture : rabais pour retard, ristourne de fin d’année. L’avoir annule une partie de la créance, du chiffre d’affaires et de la TVA collectée.",
        schema: [[["D", "709"], ["D", "44571"], ["C", "411"]]],
        exemple: {
          enonce: "Le 25 mai, Transports Lebrun accorde à Hyper Ouest un rabais de 150 € HT pour un retard de livraison.",
          ecritures: [{ date: "25/05/N", libelle: "Avoir n° AV-14, Hyper Ouest", lignes: [["709", 150, null], ["44571", 30, null], ["411", null, 180]] }],
          commentaire: "La créance diminue de 180 € TTC. Le compte 709 vient en déduction du chiffre d’affaires : il est débité, contrairement aux comptes de ventes."
        }
      },
      {
        titre: "Encaissement d’un client",
        quand: "À la réception du paiement d’une facture déjà enregistrée.",
        schema: [[["D", "512"], ["C", "411"]]],
        exemple: {
          enonce: "Le 17 juin, Hyper Ouest vire 4 620 € à Transports Lebrun, soit la facture du 18 mai diminuée de l’avoir du 25 mai.",
          ecritures: [{ date: "17/06/N", libelle: "Virement Hyper Ouest", lignes: [["512", 4620, null], ["411", null, 4620]] }],
          commentaire: "4 800 − 180 = 4 620 €. Le compte client est soldé. L’encaissement ne modifie pas le résultat : le produit a été enregistré à la facturation."
        }
      },
      {
        titre: "Encaissement avec escompte accordé",
        quand: "Lorsque l’entreprise accorde un escompte à un client qui paie comptant. L’escompte est une charge financière et réduit la TVA collectée.",
        schema: [[["D", "512"], ["D", "665"], ["D", "44571"], ["C", "411"]]],
        exemple: {
          enonce: "Le 3 juillet, un client de Cosmétiques Linnea règle une facture de 3 600 € TTC (3 000 € HT) en profitant d’un escompte de 1 %.",
          ecritures: [{ date: "03/07/N", libelle: "Règlement Parfumerie Iris, escompte 1 %", lignes: [["512", 3564, null], ["665", 30, null], ["44571", 6, null], ["411", null, 3600]] }],
          commentaire: "Escompte = 3 000 × 1 % = 30 € HT, TVA correspondante = 6 €. Montant encaissé = 3 600 − 36 = 3 564 €."
        }
      },
      {
        titre: "Acompte reçu puis facture",
        quand: "Lorsqu’un client verse une avance avant la livraison. Tant que le bien n’est pas livré, l’entreprise doit soit livrer, soit rembourser : l’acompte est une dette (4191).",
        schema: [
          [["D", "512"], ["C", "4191"]],
          [["D", "4191"], ["D", "411"], ["C", "70x"], ["C", "44571"]]
        ],
        exemple: {
          enonce: "Le 2 septembre, Vélos Électra reçoit un acompte de 1 000 € pour la commande de vélos fabriqués sur mesure. Le 30 septembre, les vélos sont livrés et facturés 2 500 € HT, TVA à 20 %.",
          ecritures: [
            { date: "02/09/N", libelle: "Acompte reçu, commande C-77", lignes: [["512", 1000, null], ["4191", null, 1000]] },
            { date: "30/09/N", libelle: "Facture n° E-205, commande C-77", lignes: [["4191", 1000, null], ["411", 2000, null], ["701", null, 2500], ["44571", null, 500]] }
          ],
          commentaire: "Il s’agit d’une vente de biens : la TVA est due à la livraison, pas à l’encaissement de l’acompte. À la facture, le TTC de 3 000 € est couvert par l’acompte de 1 000 € et le client doit encore 2 000 €."
        }
      },
      {
        titre: "Vente au comptant en caisse",
        quand: "Pour les ventes encaissées immédiatement en espèces ou par carte, enregistrées en général en fin de journée à partir du ticket Z de la caisse.",
        schema: [[["D", "530 / 512"], ["C", "707"], ["C", "44571"]]],
        exemple: {
          enonce: "Le 14 octobre, la caisse de la boutique Atelier Lumen enregistre 120 € de ventes de petits luminaires en espèces, TVA à 20 % comprise.",
          ecritures: [{ date: "14/10/N", libelle: "Ventes en espèces, ticket Z du 14/10", lignes: [["530", 120, null], ["707", null, 100], ["44571", null, 20]] }],
          commentaire: "Sans facture à crédit, le compte client n’est pas utilisé : la trésorerie est débitée directement. HT = 120 ÷ 1,2 = 100 €."
        }
      }
    ]
  },

  /* ======================================================================
     IMMOBILISATIONS
     ====================================================================== */
  {
    id: "immobilisations",
    titre: "Immobilisations",
    resume: "Acquisition, frais accessoires, paiement, amortissement linéaire au prorata, cession et production immobilisée.",
    intro: "Une immobilisation est un bien ou un droit destiné à servir durablement l’activité, sur plus d’un exercice. Son achat n’est pas une charge : le bien est inscrit à l’actif, puis sa consommation est étalée sur sa durée d’utilisation par l’amortissement.",
    notions: [
      ["Coût d’acquisition", "Prix d’achat net de remises, augmenté des frais accessoires nécessaires à la mise en service : transport, installation, droits de douane. La TVA récupérable n’en fait pas partie."],
      ["Amortissement linéaire", "Dotation annuelle = base amortissable ÷ durée d’utilisation. La première année, la dotation est calculée au prorata du temps écoulé depuis la mise en service : dotation × nombre de mois ÷ 12."],
      ["Valeur nette comptable", "VNC = valeur brute − amortissements cumulés. C’est la valeur du bien au bilan. Elle sert au calcul du résultat de cession : prix de cession − VNC."],
      ["Comptes d’amortissement", "Ils portent le numéro du compte d’immobilisation précédé de 28 (2182 donne 28182). Ils ont un solde créditeur et viennent en déduction de l’actif."],
      ["Cessions depuis 2025", "Le prix de cession est un produit au compte 757 et la VNC du bien cédé une charge au compte 657. Ces deux comptes relèvent du résultat d’exploitation (ils remplacent les anciens 775 et 675)."]
    ],
    postes: ["immo_corp", "immo_incorp", "dotations_amortissements", "amortissements_cumules", "valeur_nette_comptable", "produits_cession", "vnc_cedes", "plus_moins_values", "production_immobilisee"],
    ecritures: [
      {
        titre: "Acquisition d’une immobilisation",
        quand: "À la réception de la facture d’un bien durable. Les frais d’installation facturés en même temps s’ajoutent au coût du bien.",
        schema: [[["D", "2xx"], ["D", "44562"], ["C", "404"]]],
        exemple: {
          enonce: "Le 1er avril, les Bâtiments Garnier achètent une bétonnière industrielle : prix 18 000 € HT, frais d’installation 1 000 € HT, TVA à 20 %.",
          ecritures: [{ date: "01/04/N", libelle: "Facture n° 9841, Matériaux Pro", lignes: [["2154", 19000, null], ["44562", 3800, null], ["404", null, 22800]] }],
          commentaire: "Coût d’acquisition = 18 000 + 1 000 = 19 000 €. TVA = 19 000 × 20 % = 3 800 €. La dette est enregistrée au compte 404, distinct du compte 401, pour suivre à part les dettes sur immobilisations."
        }
      },
      {
        titre: "Paiement du fournisseur d’immobilisation",
        quand: "Au règlement de la facture d’immobilisation.",
        schema: [[["D", "404"], ["C", "512"]]],
        exemple: {
          enonce: "Le 30 avril, les Bâtiments Garnier virent 22 800 € à Matériaux Pro.",
          ecritures: [{ date: "30/04/N", libelle: "Virement Matériaux Pro", lignes: [["404", 22800, null], ["512", null, 22800]] }],
          commentaire: "Ce décaissement apparaît dans les flux d’investissement du tableau des flux de trésorerie, et non dans les flux liés à l’activité."
        }
      },
      {
        titre: "Dotation aux amortissements",
        quand: "À la clôture de chaque exercice, pour constater la consommation du bien sur l’année. La charge est enregistrée en 6811, l’amortissement cumulé dans un compte 28.",
        schema: [[["D", "6811"], ["C", "28xx"]]],
        exemple: {
          enonce: "Le 31 décembre, Transports Lebrun amortit une camionnette achetée 24 000 € HT et mise en service le 1er avril. Durée d’utilisation : 5 ans, amortissement linéaire.",
          ecritures: [{ date: "31/12/N", libelle: "Dotation aux amortissements, camionnette", lignes: [["6811", 3600, null], ["28182", null, 3600]] }],
          commentaire: "Annuité pleine = 24 000 ÷ 5 = 4 800 €. Prorata du 1er avril au 31 décembre = 9 mois. Dotation N = 4 800 × 9 ÷ 12 = 3 600 €. VNC au 31/12/N = 24 000 − 3 600 = 20 400 €. La dotation est une charge qui ne se décaisse pas : elle est réintégrée dans le calcul de la CAF."
        }
      },
      {
        titre: "Cession d’une immobilisation",
        quand: "À la vente d’un bien. On enregistre la vente (le prix, avec TVA si le bien y est soumis), puis la sortie du bien de l’actif en soldant son compte et ses amortissements, après avoir passé la dotation complémentaire jusqu’à la date de cession.",
        schema: [
          [["D", "462 / 512"], ["C", "757"], ["C", "44571"]],
          [["D", "28xx"], ["D", "657"], ["C", "2xx"]]
        ],
        exemple: {
          enonce: "Le 30 juin, l’Imprimerie Vasseur vend 400 € HT (TVA à 20 %) un ordinateur acheté 2 000 €. Les amortissements cumulés à la date de cession, dotation complémentaire comprise, s’élèvent à 1 500 €.",
          ecritures: [
            { date: "30/06/N", libelle: "Cession ordinateur, facture n° C-03", lignes: [["462", 480, null], ["757", null, 400], ["44571", null, 80]] },
            { date: "30/06/N", libelle: "Sortie de l’ordinateur cédé", lignes: [["28183", 1500, null], ["657", 500, null], ["2183", null, 2000]] }
          ],
          commentaire: "VNC = 2 000 − 1 500 = 500 €. Résultat de cession = 757 − 657 = 400 − 500 = −100 €, soit une moins-value. Le compte 462 sera soldé à l’encaissement du prix (débit 512, crédit 462)."
        }
      },
      {
        titre: "Production immobilisée",
        quand: "Lorsque l’entreprise réalise elle-même une immobilisation avec son personnel et ses matériaux. Les charges ont déjà été enregistrées en classe 6 ; on les neutralise par un produit et on inscrit le bien à l’actif.",
        schema: [[["D", "2xx"], ["C", "72x"]]],
        exemple: {
          enonce: "Au 31 décembre, les équipes de l’Hôtel du Port ont aménagé une salle de séminaire. Le coût de production (matériaux et heures de travail) s’élève à 45 000 €.",
          ecritures: [{ date: "31/12/N", libelle: "Aménagement de la salle de séminaire", lignes: [["2135", 45000, null], ["722", null, 45000]] }],
          commentaire: "Les achats de matériaux et les salaires sont déjà dans les charges. Le produit de 45 000 € les compense : l’aménagement ne réduit pas le résultat de l’année. Il sera amorti sur sa durée d’utilisation."
        }
      }
    ]
  },

  /* ======================================================================
     SALAIRES
     ====================================================================== */
  {
    id: "salaires",
    titre: "Salaires",
    resume: "Bulletin de paie, cotisations salariales et patronales, paiement des salaires et des organismes, acompte.",
    intro: "Le bulletin de paie distingue trois montants : le salaire brut, ce que le salarié reçoit (le net à payer) et ce que l’employeur paie en plus du brut (les cotisations patronales). La comptabilisation suit cette logique en deux écritures.",
    notions: [
      ["Salaire brut", "Rémunération prévue au contrat, primes comprises. C’est une charge de l’entreprise, enregistrée au débit du compte 641."],
      ["Cotisations salariales", "Retenues sur le brut au profit de l’URSSAF (431), des caisses de retraite complémentaire (437) et d’autres organismes. Elles ne coûtent rien de plus à l’employeur : il les retient et les reverse."],
      ["Prélèvement à la source", "L’impôt sur le revenu du salarié est retenu par l’employeur et reversé à l’administration fiscale (compte 4421)."],
      ["Net à payer", "Brut − cotisations salariales − prélèvement à la source. C’est la dette envers le salarié (compte 421)."],
      ["Cotisations patronales", "Cotisations à la charge de l’employeur, calculées sur le brut. Elles s’ajoutent au salaire brut dans le coût du travail (compte 645)."],
      ["Coût total pour l’employeur", "Salaire brut + cotisations patronales. Les comptes 641 et 645 forment les charges de personnel du compte de résultat."]
    ],
    postes: ["salaires", "charges_sociales", "charges_personnel", "dettes_fiscales_sociales"],
    ecritures: [
      {
        titre: "Comptabilisation de la paie",
        quand: "À la fin de chaque mois, à partir du livre de paie. Une écriture pour le salaire et les retenues, une autre pour les cotisations patronales.",
        schema: [
          [["D", "641"], ["C", "431"], ["C", "437"], ["C", "4421"], ["C", "421"]],
          [["D", "645"], ["C", "431"], ["C", "437"]]
        ],
        exemple: {
          enonce: "Pour le mois de janvier, le salarié de Logipro a un brut de 3 000 €. Cotisations salariales : URSSAF 420 €, retraite complémentaire 240 €. Prélèvement à la source : 150 €. Cotisations patronales : URSSAF 900 €, retraite complémentaire 360 €.",
          ecritures: [
            { date: "31/01/N", libelle: "Paie de janvier, part salariale", lignes: [["641", 3000, null], ["431", null, 420], ["437", null, 240], ["4421", null, 150], ["421", null, 2190]] },
            { date: "31/01/N", libelle: "Paie de janvier, part patronale", lignes: [["645", 1260, null], ["431", null, 900], ["437", null, 360]] }
          ],
          commentaire: "Net à payer = 3 000 − 420 − 240 − 150 = 2 190 €. Coût total pour l’employeur = 3 000 + 1 260 = 4 260 €. L’entreprise doit 2 190 € au salarié, 1 320 € à l’URSSAF, 600 € à la caisse de retraite et 150 € à l’administration fiscale."
        }
      },
      {
        titre: "Paiement des salaires",
        quand: "Au virement du net à payer aux salariés.",
        schema: [[["D", "421"], ["C", "512"]]],
        exemple: {
          enonce: "Le 31 janvier, Logipro vire le salaire net du mois.",
          ecritures: [{ date: "31/01/N", libelle: "Virement des salaires de janvier", lignes: [["421", 2190, null], ["512", null, 2190]] }],
          commentaire: "Le compte 421 est soldé : l’entreprise ne doit plus rien au salarié pour janvier."
        }
      },
      {
        titre: "Paiement des organismes sociaux et du prélèvement à la source",
        quand: "Aux échéances de la déclaration sociale nominative (DSN), en général le mois suivant la paie.",
        schema: [[["D", "431"], ["D", "437"], ["D", "4421"], ["C", "512"]]],
        exemple: {
          enonce: "Le 15 février, Logipro règle les cotisations et le prélèvement à la source de la paie de janvier.",
          ecritures: [{ date: "15/02/N", libelle: "Règlement DSN de janvier", lignes: [["431", 1320, null], ["437", 600, null], ["4421", 150, null], ["512", null, 2070]] }],
          commentaire: "URSSAF : 420 + 900 = 1 320 €. Retraite : 240 + 360 = 600 €. Les comptes 431, 437 et 4421 sont soldés."
        }
      },
      {
        titre: "Acompte sur salaire",
        quand: "Lorsqu’un salarié demande une avance sur le salaire du mois. L’acompte est une créance sur le salarié, déduite du net à payer en fin de mois.",
        schema: [
          [["D", "425"], ["C", "512"]],
          [["D", "641"], ["C", "431"], ["C", "437"], ["C", "4421"], ["C", "425"], ["C", "421"]]
        ],
        exemple: {
          enonce: "Le 15 mars, une salariée de la Brasserie des Volcans reçoit un acompte de 600 €. Sa paie de mars : brut 2 400 €, URSSAF salariale 336 €, retraite complémentaire 192 €, prélèvement à la source 60 €.",
          ecritures: [
            { date: "15/03/N", libelle: "Acompte sur salaire de mars", lignes: [["425", 600, null], ["512", null, 600]] },
            { date: "31/03/N", libelle: "Paie de mars, part salariale", lignes: [["641", 2400, null], ["431", null, 336], ["437", null, 192], ["4421", null, 60], ["425", null, 600], ["421", null, 1212]] }
          ],
          commentaire: "Net avant acompte = 2 400 − 336 − 192 − 60 = 1 812 €. Reste à verser = 1 812 − 600 = 1 212 €. Les cotisations patronales s’enregistrent comme dans l’exemple de la paie."
        }
      }
    ]
  },

  /* ======================================================================
     CAPITAUX, EMPRUNTS ET TRÉSORERIE
     ====================================================================== */
  {
    id: "financement",
    titre: "Capitaux et emprunts",
    resume: "Constitution du capital, apport en compte courant, emprunt, échéance, virements internes, affectation du résultat.",
    intro: "L’entreprise se finance par les apports de ses associés, par ses bénéfices conservés et par l’endettement. Ces ressources sont enregistrées en classe 1 (capitaux propres et emprunts) ou en classe 4 (comptes courants d’associés), et leur contrepartie est le plus souvent la banque.",
    notions: [
      ["Capital social", "Montant des apports des associés lors de la création ou d’une augmentation de capital. Il figure au passif, dans les capitaux propres, et ne se rembourse pas tant que la société existe."],
      ["Compte courant d’associé", "Somme prêtée par un associé à la société, en dehors du capital. C’est une dette (compte 455), remboursable selon les conditions convenues."],
      ["Emprunt", "Le capital emprunté est une dette (164). Chaque échéance comprend un remboursement de capital, qui diminue la dette, et des intérêts, qui sont une charge financière (6611)."],
      ["Affectation du résultat", "L’assemblée des associés décide, dans les six mois de la clôture, de la répartition du bénéfice : réserve légale (5 % du bénéfice jusqu’à ce qu’elle atteigne 10 % du capital), dividendes, autres réserves, report à nouveau."]
    ],
    postes: ["capital", "reserves", "capitaux_propres", "dettes_financieres", "emissions_emprunts", "remboursements_emprunts", "interets_emprunt", "amortissement_emprunt", "dividendes", "disponibilites"],
    ecritures: [
      {
        titre: "Constitution du capital",
        quand: "À la création de la société, lorsque les associés souscrivent et versent la totalité de leurs apports en numéraire. La souscription crée une créance sur les associés, le versement la solde.",
        schema: [
          [["D", "4561"], ["C", "1013"]],
          [["D", "512"], ["C", "4561"]]
        ],
        exemple: {
          enonce: "Le 2 janvier, les trois associés de Cosmétiques Linnea SAS souscrivent un capital de 30 000 € et le versent intégralement sur le compte bancaire de la société.",
          ecritures: [
            { date: "02/01/N", libelle: "Souscription du capital", lignes: [["4561", 30000, null], ["1013", null, 30000]] },
            { date: "02/01/N", libelle: "Versement des apports", lignes: [["512", 30000, null], ["4561", null, 30000]] }
          ],
          commentaire: "Au bilan, le capital de 30 000 € figure au passif et la banque à l’actif. Lorsque le capital n’est que partiellement versé, la partie non appelée est suivie au compte 1011 et la partie appelée non versée au compte 4562."
        }
      },
      {
        titre: "Apport en compte courant d’associé",
        quand: "Lorsqu’un associé prête de l’argent à la société, par exemple pour financer un besoin de trésorerie ponctuel.",
        schema: [[["D", "512"], ["C", "455"]]],
        exemple: {
          enonce: "Le 10 mars, le dirigeant de la Brasserie des Volcans verse 15 000 € en compte courant pour financer l’achat de fûts.",
          ecritures: [{ date: "10/03/N", libelle: "Apport en compte courant, M. Roux", lignes: [["512", 15000, null], ["455", null, 15000]] }],
          commentaire: "Contrairement au capital, cet apport est une dette envers l’associé. Les intérêts éventuels sont une charge financière (6615)."
        }
      },
      {
        titre: "Obtention d’un emprunt",
        quand: "Au déblocage des fonds par la banque, à partir du contrat de prêt.",
        schema: [[["D", "512"], ["C", "164"]]],
        exemple: {
          enonce: "Le 1er février, la banque verse à Primeurs du Sud un prêt de 50 000 € destiné à l’achat d’une chambre froide.",
          ecritures: [{ date: "01/02/N", libelle: "Déblocage du prêt n° 7712", lignes: [["512", 50000, null], ["164", null, 50000]] }],
          commentaire: "La dette est enregistrée pour le capital emprunté. Les intérêts ne sont pas enregistrés à ce moment : ils sont une charge des périodes au cours desquelles l’argent est utilisé."
        }
      },
      {
        titre: "Paiement d’une échéance d’emprunt",
        quand: "À chaque échéance, en lisant la ligne correspondante du tableau d’amortissement : la part de capital remboursée diminue la dette, les intérêts sont une charge.",
        schema: [[["D", "164"], ["D", "6611"], ["C", "512"]]],
        exemple: {
          enonce: "Les Bâtiments Garnier ont emprunté 500 000 € au taux de 4 %, remboursables en 5 annuités constantes. Ils paient la première annuité de 112 313,56 €.",
          ecritures: [{ date: "31/12/N", libelle: "Échéance n° 1 du prêt", lignes: [["164", 92313.56, null], ["6611", 20000, null], ["512", null, 112313.56]] }],
          commentaire: "Intérêts = 500 000 × 4 % = 20 000 €. Amortissement du capital = 112 313,56 − 20 000 = 92 313,56 €. Capital restant dû = 407 686,44 €. Le document Tableau d’emprunt permet de retrouver ces montants."
        }
      },
      {
        titre: "Virement interne : retrait d’espèces",
        quand: "Pour un transfert de fonds entre deux comptes de trésorerie de l’entreprise (banque vers caisse). Le compte 580 évite d’enregistrer deux fois la même opération lorsque la banque et la caisse sont tenues dans deux journaux différents.",
        schema: [
          [["D", "580"], ["C", "512"]],
          [["D", "530"], ["C", "580"]]
        ],
        exemple: {
          enonce: "Le 5 août, le gérant de l’Hôtel du Port retire 300 € à la banque pour alimenter la caisse de la réception.",
          ecritures: [
            { date: "05/08/N", libelle: "Retrait bancaire (journal de banque)", lignes: [["580", 300, null], ["512", null, 300]] },
            { date: "05/08/N", libelle: "Alimentation de la caisse (journal de caisse)", lignes: [["530", 300, null], ["580", null, 300]] }
          ],
          commentaire: "Le compte 580 est débité puis crédité du même montant : il est soldé. Au total, la banque a diminué de 300 € et la caisse a augmenté de 300 €."
        }
      },
      {
        titre: "Affectation du résultat",
        quand: "Après la décision de l’assemblée générale d’approbation des comptes, au cours de l’exercice suivant. Le compte 120 est soldé et le bénéfice est réparti.",
        schema: [[["D", "120"], ["C", "1061"], ["C", "457"], ["C", "1068"]]],
        exemple: {
          enonce: "Le 15 mai N+1, l’assemblée de la Menuiserie Morel répartit le bénéfice de 40 000 € de l’exercice N : réserve légale de 5 %, dividendes de 25 000 €, le solde en autres réserves.",
          ecritures: [{ date: "15/05/N+1", libelle: "Affectation du résultat N", lignes: [["120", 40000, null], ["1061", null, 2000], ["457", null, 25000], ["1068", null, 13000]] }],
          commentaire: "Réserve légale = 40 000 × 5 % = 2 000 €. Autres réserves = 40 000 − 2 000 − 25 000 = 13 000 €. Les dividendes sont une dette envers les associés (457) jusqu’à leur paiement (débit 457, crédit 512). Les réserves restent dans les capitaux propres et financent l’entreprise."
        }
      }
    ]
  },

  /* ======================================================================
     STOCKS
     ====================================================================== */
  {
    id: "stocks",
    titre: "Stocks",
    resume: "Inventaire intermittent, variation des stocks de marchandises et de produits finis, dépréciation et reprise.",
    intro: "Dans la méthode la plus répandue, l’inventaire intermittent, les achats sont enregistrés directement en charges pendant l’année et les comptes de stocks ne bougent pas. À la clôture, on constate l’inventaire physique : on annule le stock initial et on enregistre le stock final.",
    notions: [
      ["Stock initial et stock final", "Le stock initial (SI) est le stock à l’ouverture de l’exercice, égal au stock final de l’exercice précédent. Le stock final (SF) est déterminé par l’inventaire physique à la clôture."],
      ["Variation de stock de marchandises ou de matières", "Variation = SI − SF, enregistrée au compte 6037 (marchandises) ou 6031 (matières). Elle corrige les achats pour obtenir les achats consommés : coût d’achat des marchandises vendues = achats + SI − SF."],
      ["Production stockée", "Pour les produits fabriqués par l’entreprise, la variation est enregistrée au compte 7135, en produit : SF − SI. Une hausse du stock de produits finis augmente le résultat."],
      ["Dépréciation", "Lorsque la valeur actuelle d’un stock (prix de vente probable moins frais de vente) devient inférieure à son coût, on constate une dépréciation (compte 39). C’est une application du principe de prudence."]
    ],
    postes: ["stocks", "variation_stock_marchandises", "variation_stock_mp", "production_stockee", "cout_achat_mv", "rotation_stocks"],
    ecritures: [
      {
        titre: "Variation du stock de marchandises",
        quand: "À la clôture, pour une entreprise commerciale. Deux écritures : l’annulation du stock initial, puis la constatation du stock final. Le même schéma s’applique aux matières premières avec les comptes 31 et 6031.",
        schema: [
          [["D", "6037"], ["C", "37"]],
          [["D", "37"], ["C", "6037"]]
        ],
        exemple: {
          enonce: "Atelier Lumen avait un stock de luminaires de 8 000 € au 1er janvier N. L’inventaire du 31 décembre N l’évalue à 9 500 €.",
          ecritures: [
            { date: "31/12/N", libelle: "Annulation du stock initial", lignes: [["6037", 8000, null], ["37", null, 8000]] },
            { date: "31/12/N", libelle: "Constatation du stock final", lignes: [["37", 9500, null], ["6037", null, 9500]] }
          ],
          commentaire: "Le compte 6037 présente un solde créditeur de 1 500 € (SI − SF = −1 500). Le stock a augmenté : une partie des achats de l’année n’a pas été consommée, ce qui réduit les charges et augmente le résultat de 1 500 €."
        }
      },
      {
        titre: "Variation du stock de produits finis",
        quand: "À la clôture, pour une entreprise industrielle. Le stock est évalué au coût de production.",
        schema: [
          [["D", "7135"], ["C", "355"]],
          [["D", "355"], ["C", "7135"]]
        ],
        exemple: {
          enonce: "Les Vélos Électra avaient en stock 12 000 € de vélos terminés au 1er janvier N. Au 31 décembre N, le stock de produits finis vaut 10 000 €.",
          ecritures: [
            { date: "31/12/N", libelle: "Annulation du stock initial de produits finis", lignes: [["7135", 12000, null], ["355", null, 12000]] },
            { date: "31/12/N", libelle: "Constatation du stock final de produits finis", lignes: [["355", 10000, null], ["7135", null, 10000]] }
          ],
          commentaire: "Production stockée = SF − SI = 10 000 − 12 000 = −2 000 €. Le compte 7135 a un solde débiteur : l’entreprise a vendu plus qu’elle n’a produit et a déstocké, ce qui diminue le résultat de 2 000 €."
        }
      },
      {
        titre: "Dépréciation d’un stock et reprise",
        quand: "À la clôture, lorsque des articles ne pourront être vendus qu’en dessous de leur coût. L’exercice suivant, la dépréciation est reprise lorsque le stock a été vendu.",
        schema: [
          [["D", "6817"], ["C", "39x"]],
          [["D", "39x"], ["C", "7817"]]
        ],
        exemple: {
          enonce: "Dans le stock final d’Atelier Lumen figure une collection démodée achetée 3 000 €, qui ne se vendra pas plus de 1 200 € net de frais. Elle est vendue en N+1.",
          ecritures: [
            { date: "31/12/N", libelle: "Dépréciation de la collection démodée", lignes: [["6817", 1800, null], ["397", null, 1800]] },
            { date: "31/12/N+1", libelle: "Reprise de la dépréciation", lignes: [["397", 1800, null], ["7817", null, 1800]] }
          ],
          commentaire: "Dépréciation = 3 000 − 1 200 = 1 800 €. Le stock reste inscrit à son coût de 3 000 € au compte 37 ; le compte 397 vient en déduction à l’actif du bilan, qui présente un stock net de 7 700 € (9 500 − 1 800)."
        }
      }
    ]
  },

  /* ======================================================================
     FIN D'EXERCICE
     ====================================================================== */
  {
    id: "cloture",
    titre: "Fin d’exercice",
    resume: "Charges et produits constatés d’avance, charges à payer, produits à recevoir, provisions, créances douteuses, congés payés, intérêts courus, impôt sur les sociétés.",
    intro: "Avant d’établir les comptes annuels, on passe les écritures d’inventaire. Elles appliquent le principe d’indépendance des exercices (chaque année supporte ses propres charges et produits) et le principe de prudence (les pertes probables sont constatées).",
    notions: [
      ["Charge constatée d’avance (CCA)", "Charge enregistrée en N mais qui concerne N+1 (assurance ou loyer payé d’avance). On la retire des charges de N par le compte 486, à l’actif."],
      ["Produit constaté d’avance (PCA)", "Produit facturé en N mais qui concerne N+1. On le retire des produits de N par le compte 487, au passif."],
      ["Charge à payer", "Charge qui concerne N mais dont la facture n’est pas encore arrivée. On l’ajoute aux charges de N avec une dette (408, 4282, 1688)."],
      ["Produit à recevoir", "Produit acquis en N mais pas encore facturé. On l’ajoute aux produits de N avec une créance (418)."],
      ["Provision pour risques", "Passif dont le montant ou l’échéance est incertain, comme un litige en cours. Elle est enregistrée au compte 15 par une dotation."],
      ["Dépréciation des créances", "Lorsqu’un client risque de ne pas payer, sa créance est isolée en 416 et une dépréciation est constatée sur le montant hors taxes, seul montant perdu pour l’entreprise (la TVA est récupérable si la créance devient irrécouvrable)."],
      ["Extourne", "Au début de l’exercice suivant, les écritures de CCA, PCA, charges à payer et produits à recevoir sont contre-passées (écritures inversées), pour que la facture réelle puisse être enregistrée normalement."]
    ],
    postes: ["cca", "pca", "provisions_rc", "dotations", "reprises_provisions", "creances_clients", "impot_benefices", "autres_dettes"],
    ecritures: [
      {
        titre: "Charge constatée d’avance",
        quand: "À la clôture, pour une charge payée en N qui couvre en partie l’exercice N+1.",
        schema: [[["D", "486"], ["C", "6xx"]]],
        exemple: {
          enonce: "Le 1er octobre N, Logipro a payé et comptabilisé une prime d’assurance annuelle de 2 400 € couvrant la période du 1er octobre N au 30 septembre N+1. L’exercice est clos le 31 décembre.",
          ecritures: [{ date: "31/12/N", libelle: "CCA sur assurance", lignes: [["486", 1800, null], ["616", null, 1800]] }],
          commentaire: "La période de janvier à septembre N+1 représente 9 mois sur 12 : 2 400 × 9 ÷ 12 = 1 800 €. La charge de N n’est plus que de 600 €, soit 3 mois d’assurance."
        }
      },
      {
        titre: "Produit constaté d’avance",
        quand: "À la clôture, pour un produit facturé en N qui rémunère une prestation à réaliser en partie en N+1.",
        schema: [[["D", "7xx"], ["C", "487"]]],
        exemple: {
          enonce: "Le 1er août N, l’Imprimerie Vasseur a facturé un contrat de maintenance annuel de 1 200 € HT, couvrant août N à juillet N+1.",
          ecritures: [{ date: "31/12/N", libelle: "PCA sur contrat de maintenance", lignes: [["706", 700, null], ["487", null, 700]] }],
          commentaire: "De janvier à juillet N+1 : 7 mois, soit 1 200 × 7 ÷ 12 = 700 €. Le chiffre d’affaires de N n’en retient que 500 €. Le PCA est enregistré hors taxes, car la TVA a été facturée et reste due."
        }
      },
      {
        titre: "Charge à payer : facture non parvenue",
        quand: "À la clôture, lorsqu’un bien ou un service a été reçu en N mais que la facture arrivera en N+1.",
        schema: [[["D", "6xx"], ["D", "44586"], ["C", "408"]]],
        exemple: {
          enonce: "Au 31 décembre, la Brasserie des Volcans n’a pas reçu la facture d’électricité de décembre, estimée à 900 € HT, TVA à 20 %.",
          ecritures: [{ date: "31/12/N", libelle: "Électricité de décembre, facture non parvenue", lignes: [["6061", 900, null], ["44586", 180, null], ["408", null, 1080]] }],
          commentaire: "La consommation de décembre appartient à l’exercice N : elle doit figurer dans ses charges. La TVA n’est pas encore déductible, d’où le compte d’attente 44586."
        }
      },
      {
        titre: "Produit à recevoir : facture à établir",
        quand: "À la clôture, lorsqu’une prestation a été réalisée en N mais sera facturée en N+1.",
        schema: [[["D", "418"], ["C", "7xx"], ["C", "44587"]]],
        exemple: {
          enonce: "Orbe Conseil a terminé le 28 décembre une mission de 2 000 € HT qui ne sera facturée qu’en janvier, TVA à 20 %.",
          ecritures: [{ date: "31/12/N", libelle: "Mission Kappa, facture à établir", lignes: [["418", 2400, null], ["706", null, 2000], ["44587", null, 400]] }],
          commentaire: "Le travail a été réalisé en N : le produit lui revient. La créance est enregistrée dans un compte distinct du 411, car aucune facture n’a encore été émise."
        }
      },
      {
        titre: "Dettes provisionnées pour congés payés",
        quand: "À la clôture, pour les congés acquis par les salariés en N et qui seront pris en N+1. Ils représentent une charge de N, avec les cotisations correspondantes.",
        schema: [
          [["D", "641"], ["C", "4282"]],
          [["D", "645"], ["C", "4382"]]
        ],
        exemple: {
          enonce: "Au 31 décembre, les congés acquis et non pris par les salariés de l’Hôtel du Port représentent 4 000 € de salaires. Le taux de cotisations patronales est de 42 %.",
          ecritures: [
            { date: "31/12/N", libelle: "Congés payés à payer", lignes: [["641", 4000, null], ["4282", null, 4000]] },
            { date: "31/12/N", libelle: "Charges sociales sur congés payés", lignes: [["645", 1680, null], ["4382", null, 1680]] }
          ],
          commentaire: "Charges sociales = 4 000 × 42 % = 1 680 €. Ces montants seront payés en N+1, mais ils rémunèrent le travail de N."
        }
      },
      {
        titre: "Intérêts courus sur emprunt",
        quand: "À la clôture, lorsque la prochaine échéance d’un emprunt tombe en N+1 mais qu’une partie des intérêts correspond à N.",
        schema: [[["D", "6611"], ["C", "1688"]]],
        exemple: {
          enonce: "Vélos Électra a emprunté 100 000 € au taux de 3 %, avec une échéance annuelle chaque 30 septembre. L’exercice est clos le 31 décembre.",
          ecritures: [{ date: "31/12/N", libelle: "Intérêts courus du 1er octobre au 31 décembre", lignes: [["6611", 750, null], ["1688", null, 750]] }],
          commentaire: "Intérêts courus = 100 000 × 3 % × 3 ÷ 12 = 750 €. Ils seront payés avec l’échéance du 30 septembre N+1 mais concernent les trois derniers mois de N."
        }
      },
      {
        titre: "Provision pour litige",
        quand: "À la clôture, lorsqu’un événement rend probable une sortie de ressources dont le montant est estimable : procès, garantie, amende.",
        schema: [[["D", "6815"], ["C", "151x"]]],
        exemple: {
          enonce: "Un ancien salarié des Bâtiments Garnier conteste son licenciement. L’avocat estime le risque de condamnation à 10 000 €.",
          ecritures: [{ date: "31/12/N", libelle: "Provision pour litige prud’homal", lignes: [["6815", 10000, null], ["1511", null, 10000]] }],
          commentaire: "La provision réduit le résultat de N, année où le risque est apparu. Si l’entreprise est condamnée en N+1, elle paie l’indemnité et reprend la provision (débit 1511, crédit 7815) ; les deux effets se compensent."
        }
      },
      {
        titre: "Client douteux et dépréciation",
        quand: "À la clôture, lorsqu’un client est en difficulté (retards répétés, procédure collective). La créance est isolée, puis dépréciée sur son montant hors taxes.",
        schema: [
          [["D", "416"], ["C", "411"]],
          [["D", "6817"], ["C", "491"]]
        ],
        exemple: {
          enonce: "Le client Bistrot du Marché doit 3 600 € TTC (3 000 € HT) à la Brasserie des Volcans et vient d’être placé en redressement judiciaire. La perte probable est estimée à 40 %.",
          ecritures: [
            { date: "31/12/N", libelle: "Transfert en clients douteux", lignes: [["416", 3600, null], ["411", null, 3600]] },
            { date: "31/12/N", libelle: "Dépréciation de la créance", lignes: [["6817", 1200, null], ["491", null, 1200]] }
          ],
          commentaire: "Dépréciation = 3 000 × 40 % = 1 200 €, calculée sur le HT. La créance de 3 600 € reste au bilan, diminuée de la dépréciation."
        }
      },
      {
        titre: "Créance devenue irrécouvrable",
        quand: "Lorsque la perte est certaine (clôture de la liquidation judiciaire, par exemple). La créance est annulée, la TVA récupérée et la dépréciation reprise.",
        schema: [
          [["D", "654"], ["D", "44571"], ["C", "416"]],
          [["D", "491"], ["C", "7817"]]
        ],
        exemple: {
          enonce: "En N+1, le liquidateur du Bistrot du Marché annonce qu’aucun paiement ne sera effectué sur la créance de 3 600 € TTC.",
          ecritures: [
            { date: "15/06/N+1", libelle: "Créance irrécouvrable, Bistrot du Marché", lignes: [["654", 3000, null], ["44571", 600, null], ["416", null, 3600]] },
            { date: "15/06/N+1", libelle: "Reprise de la dépréciation", lignes: [["491", 1200, null], ["7817", null, 1200]] }
          ],
          commentaire: "La perte HT de 3 000 € est une charge de N+1 (654). La TVA collectée sur une vente jamais payée est récupérée par le débit du compte 44571. La reprise de 1 200 € compense la dépréciation déjà passée en N : la charge nette de N+1 est de 1 800 €."
        }
      },
      {
        titre: "Impôt sur les sociétés",
        quand: "À la clôture, une fois le résultat fiscal déterminé. Les acomptes versés pendant l’année ont été débités au compte 444 ; l’impôt de l’exercice est porté au crédit du même compte.",
        schema: [[["D", "695"], ["C", "444"]]],
        exemple: {
          enonce: "Le bénéfice imposable de Logipro pour l’exercice N est de 48 000 €, imposé au taux de 25 %. Des acomptes de 10 000 € ont été versés en cours d’année.",
          ecritures: [{ date: "31/12/N", libelle: "Impôt sur les sociétés de l’exercice N", lignes: [["695", 12000, null], ["444", null, 12000]] }],
          commentaire: "IS = 48 000 × 25 % = 12 000 €. Le compte 444, débité de 10 000 € d’acomptes et crédité de 12 000 €, présente un solde créditeur de 2 000 € : c’est le solde d’impôt à payer en N+1. Le taux réduit de 15 % applicable aux PME sur leurs premiers bénéfices est laissé de côté ici."
        }
      }
    ]
  }
];
