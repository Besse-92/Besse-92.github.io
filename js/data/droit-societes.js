/* ==========================================================================
   Cours de droit : partie 1, droit des sociétés.
   Les cours (droit, management) partagent la même structure :
     window.COURS.<onglet> = { titre, intro, maj, parties: [{ id, titre, modules }] }
     module = { id, titre, intro, sections: [{ titre, blocs }] }
   Blocs : p (paragraphe), h (sous-titre), dl (définitions), liste, tableau,
   note (point de vigilance), sources (liens officiels).
   Montants et seuils vérifiés au 4 décembre 2026.
   ========================================================================== */
window.COURS = window.COURS || {};
window.COURS.droit = window.COURS.droit || {
  titre: "Droit",
  intro: "Le droit des sociétés, de la création à la disparition d’une société, puis le droit du travail, de l’embauche à la rupture du contrat. Chaque module part des notions générales avant d’entrer dans le détail.",
  maj: "Montants, seuils et règles vérifiés au 4 décembre 2026. Les textes évoluent : avant toute décision, consultez la version en vigueur sur Légifrance ou service-public.fr.",
  parties: []
};

window.COURS.droit.parties.push({
  id: "societes",
  titre: "Droit des sociétés",
  modules: [
    {
      id: "notions",
      titre: "Notions générales",
      intro: "Ce qu’est une société, ce qui la distingue de son dirigeant et de ses associés, et les grandes familles de sociétés.",
      sections: [
        {
          titre: "Qu’est-ce qu’une société ?",
          blocs: [
            { t: "p", x: "Le Code civil définit la société comme un contrat (article 1832) : deux ou plusieurs personnes conviennent d’affecter à une entreprise commune des biens ou leur industrie, en vue de partager le bénéfice ou de profiter de l’économie qui pourra en résulter. La loi permet aussi, dans certains cas, de créer une société avec un seul associé : EURL, SASU, EARL." },
            { t: "p", x: "Les associés s’engagent en contrepartie à contribuer aux pertes. Une clause qui priverait un associé de tout bénéfice, ou qui l’exonérerait de toute perte, est réputée non écrite : c’est la prohibition des clauses léonines (article 1844-1 du Code civil)." },
            { t: "h", x: "Les trois éléments constitutifs" },
            { t: "dl", items: [
              ["Les apports", "Chaque associé apporte quelque chose à la société : de l’argent (apport en numéraire), un bien (apport en nature : local, machine, fonds de commerce, brevet) ou son savoir-faire et son travail (apport en industrie). En échange, il reçoit des titres : parts sociales ou actions."],
              ["L’affectio societatis", "La volonté de collaborer sur un pied d’égalité à l’entreprise commune. Elle distingue l’associé d’un prêteur ou d’un salarié. Si elle disparaît entre associés, la société peut être paralysée et le juge peut prononcer sa dissolution pour mésentente."],
              ["La participation aux résultats", "Les associés ont vocation à partager les bénéfices et à contribuer aux pertes, en principe en proportion de leurs apports, sauf clause contraire des statuts."]
            ] }
          ]
        },
        {
          titre: "La personnalité morale",
          blocs: [
            { t: "p", x: "Une fois immatriculée au registre du commerce et des sociétés (RCS), la société devient une personne morale, distincte de ses associés et de ses dirigeants (article 1842 du Code civil et article L. 210-6 du Code de commerce). Avant l’immatriculation, elle n’existe qu’à l’état de projet : on parle de société en formation." },
            { t: "dl", items: [
              ["Un nom", "La dénomination sociale, librement choisie, qui doit être disponible et ne pas porter atteinte aux droits d’autrui (marque déposée, nom commercial existant)."],
              ["Un domicile", "Le siège social, qui détermine la nationalité de la société, le tribunal compétent et le greffe d’immatriculation."],
              ["Un patrimoine propre", "Les biens de la société ne sont pas ceux des associés. Les créanciers de la société se paient sur son patrimoine ; les créanciers personnels d’un associé ne peuvent saisir que les titres de cet associé."],
              ["Une capacité juridique", "La société conclut des contrats, emprunte, embauche, agit en justice et peut être poursuivie, y compris pénalement, par l’intermédiaire de ses représentants légaux."]
            ] },
            { t: "note", x: "Ne confondez pas la société et son dirigeant : le dirigeant agit au nom de la société, mais c’est la société qui est engagée par les contrats qu’il signe dans la limite de l’objet social et de ses pouvoirs." }
          ]
        },
        {
          titre: "Les grandes familles de sociétés",
          blocs: [
            { t: "h", x: "Sociétés civiles et sociétés commerciales" },
            { t: "p", x: "Certaines sociétés sont commerciales par leur forme, quelle que soit leur activité : SNC, société en commandite, SARL, SA, SAS et SCA (article L. 210-1 du Code de commerce). Les autres sont civiles ou commerciales selon leur objet. Les sociétés civiles exercent des activités non commerciales : gestion immobilière (SCI), professions libérales (SCP, SEL pour les professions réglementées), agriculture." },
            { t: "h", x: "Sociétés de personnes et sociétés de capitaux" },
            { t: "dl", items: [
              ["Sociétés de personnes", "La personne de l’associé compte plus que son apport (intuitu personae). Les parts se cèdent difficilement et les associés répondent souvent des dettes sur leurs biens personnels. Exemples : SNC, société en commandite, société civile."],
              ["Sociétés de capitaux", "Le capital apporté compte plus que l’identité des associés. Les actions circulent plus librement et la responsabilité est limitée aux apports. Exemple type : la SA."],
              ["Formes intermédiaires", "La SARL emprunte aux deux : responsabilité limitée comme une société de capitaux, mais contrôle de l’entrée des tiers comme une société de personnes. La SAS laisse les associés organiser eux-mêmes cet équilibre dans les statuts."]
            ] },
            { t: "h", x: "Responsabilité limitée ou indéfinie" },
            { t: "tableau", entetes: ["Régime", "Ce que risque l’associé", "Formes concernées"], lignes: [
              ["Limitée aux apports", "Au plus le montant de son apport", "SARL, EURL, SAS, SASU, SA, commanditaires"],
              ["Indéfinie et solidaire", "Tout son patrimoine personnel, et chaque associé peut être poursuivi pour la totalité de la dette", "SNC, commandités"],
              ["Indéfinie mais non solidaire", "Son patrimoine personnel, en proportion de sa part dans le capital, après poursuite infructueuse de la société", "Société civile (SCI notamment)"]
            ] },
            { t: "note", x: "La limitation de responsabilité a ses limites : un dirigeant qui se porte caution personnelle d’un prêt de la société engage ses biens propres, et un dirigeant fautif peut être condamné à combler l’insuffisance d’actif en cas de liquidation." }
          ]
        },
        {
          titre: "Capital social, titres et associés",
          blocs: [
            { t: "dl", items: [
              ["Capital social", "Somme des apports en numéraire et en nature. Il figure au passif du bilan dans les capitaux propres (compte 101). Il ne s’agit pas d’argent bloqué : la société peut utiliser les fonds apportés. Il sert de référence pour répartir les droits des associés et de gage minimal aux créanciers."],
              ["Capitaux propres", "Capital, réserves, report à nouveau et résultat de l’exercice. Ils évoluent avec les bénéfices et les pertes, alors que le capital ne change que par une décision des associés."],
              ["Parts sociales", "Titres des SARL, SNC et sociétés civiles. Elles ne sont pas négociables : leur cession suit des formalités et souvent une procédure d’agrément."],
              ["Actions", "Titres des SA, SAS et SCA. Elles sont négociables et se transmettent par virement de compte à compte, sous réserve des clauses statutaires."],
              ["Libération du capital", "Versement effectif des apports promis. Une partie peut être versée plus tard (dans les cinq ans) dans les SARL, SAS et SA ; la fraction non versée reste due par l’associé."]
            ] }
          ]
        },
        {
          titre: "Sources officielles",
          blocs: [
            { t: "sources", items: [
              ["Code civil, articles 1832 et suivants (Légifrance)", "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006070721/LEGISCTA000006136339/"],
              ["Code de commerce, livre II : les sociétés commerciales (Légifrance)", "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000005634379/"],
              ["Choisir le statut juridique de son entreprise (entreprendre.service-public.gouv.fr)", "https://entreprendre.service-public.gouv.fr/vosdroits/N31117"]
            ] }
          ]
        }
      ]
    },
    {
      id: "creation",
      titre: "Créer une société",
      intro: "Les étapes de la création, du choix du nom à l’extrait Kbis, et les points à vérifier avant de signer les statuts.",
      sections: [
        {
          titre: "Les étapes dans l’ordre",
          blocs: [
            { t: "tableau", entetes: ["Étape", "Ce qu’il faut faire"], lignes: [
              ["1. Choisir la forme", "Nombre d’associés, responsabilité, régime social du dirigeant, fiscalité, souplesse des statuts (voir le module Choisir sa forme)."],
              ["2. Choisir le nom et le vérifier", "Vérifier que la dénomination et la marque envisagées sont disponibles : base des marques et registre national des entreprises sur data.inpi.fr, noms de domaine internet."],
              ["3. Fixer le siège social", "Local loué ou acheté, domiciliation chez un prestataire agréé, ou domicile du dirigeant (article L. 123-11-1 du Code de commerce)."],
              ["4. Rédiger les statuts", "Contrat fondateur de la société : mentions obligatoires, organisation des pouvoirs, règles de vote et de cession des titres."],
              ["5. Réunir les apports", "Déposer les fonds sur un compte bloqué (banque, notaire ou Caisse des dépôts), faire évaluer les apports en nature si nécessaire."],
              ["6. Signer et nommer les dirigeants", "Signature des statuts par tous les associés, nomination du premier gérant ou président (dans les statuts ou par acte séparé)."],
              ["7. Publier une annonce légale", "Avis de constitution dans un journal d’annonces légales (JAL) du département du siège."],
              ["8. Immatriculer la société", "Dépôt du dossier sur le guichet unique des formalités d’entreprises, géré par l’INPI, avec la déclaration des bénéficiaires effectifs."],
              ["9. Recevoir le Kbis", "L’extrait Kbis prouve l’existence de la société. Il permet de débloquer les fonds déposés et de commencer l’activité au nom de la société."]
            ] },
            { t: "note", x: "Nom et marque : avant d’adopter un nom ou une marque, vérifiez sur le site officiel de l’INPI (data.inpi.fr) qu’ils ne sont pas déjà déposés ou utilisés pour une activité proche. Utiliser un nom protégé expose à une action en contrefaçon ou en concurrence déloyale et oblige à tout renommer. Le dépôt d’une marque à l’INPI la protège pendant dix ans, durée renouvelable." }
          ]
        },
        {
          titre: "Les statuts",
          blocs: [
            { t: "p", x: "Les statuts sont établis par écrit (article 1835 du Code civil). Ils doivent au minimum indiquer :" },
            { t: "liste", items: [
              "la forme de la société (SARL, SAS…) ;",
              "sa durée, au maximum 99 ans, prorogeable (article 1838 du Code civil) ;",
              "sa dénomination sociale ;",
              "son siège social ;",
              "son objet social, c’est-à-dire les activités qu’elle peut exercer ;",
              "le montant du capital social et la répartition des titres ;",
              "les apports de chaque associé et l’évaluation des apports en nature ;",
              "les règles de fonctionnement : pouvoirs des dirigeants, décisions collectives, cession des titres."
            ] },
            { t: "p", x: "L’objet social mérite une attention particulière : rédigé trop étroitement, il oblige à modifier les statuts pour chaque nouvelle activité ; rédigé trop largement, il perd son sens. Dans une SARL ou une SAS, la société reste engagée envers les tiers même par les actes du dirigeant qui dépassent l’objet social, sauf si elle prouve que le tiers le savait." }
          ]
        },
        {
          titre: "Les apports",
          blocs: [
            { t: "dl", items: [
              ["Apport en numéraire", "Somme d’argent. Les fonds sont déposés sur un compte bloqué au nom de la société en formation. Le dépositaire délivre un certificat joint au dossier d’immatriculation. Les fonds sont débloqués sur présentation du Kbis."],
              ["Apport en nature", "Bien autre que de l’argent : immeuble, matériel, fonds de commerce, droit de propriété intellectuelle. Il doit être évalué, en principe par un commissaire aux apports."],
              ["Apport en industrie", "Travail, compétences, carnet d’adresses. Il donne droit à des parts et à une part des bénéfices, mais n’entre pas dans le capital social. Il est interdit dans les SA."]
            ] },
            { t: "h", x: "Le commissaire aux apports" },
            { t: "p", x: "Dans les SARL et les SAS, les associés peuvent décider à l’unanimité de ne pas recourir à un commissaire aux apports si aucun apport en nature ne dépasse 30 000 € et si le total des apports en nature ne dépasse pas la moitié du capital. Ils sont alors solidairement responsables, pendant cinq ans, de la valeur attribuée aux apports. Dans la SA, l’évaluation par un commissaire aux apports est obligatoire." },
            { t: "h", x: "La libération du capital" },
            { t: "tableau", entetes: ["Forme", "Capital minimum", "Part du numéraire à verser à la constitution", "Solde"], lignes: [
              ["SARL, EURL", "Libre (1 € possible)", "Au moins un cinquième", "Dans les cinq ans"],
              ["SAS, SASU", "Libre (1 € possible)", "Au moins la moitié", "Dans les cinq ans"],
              ["SA", "37 000 €", "Au moins la moitié", "Dans les cinq ans"],
              ["SNC, société civile", "Libre", "Selon les statuts", "Selon les statuts"]
            ] },
            { t: "note", x: "Un capital de 1 € est légal mais fragilise la société : il rassure peu les banques et les fournisseurs, et la moindre perte rend les capitaux propres négatifs. Le capital doit être cohérent avec les besoins de départ (investissements et besoin en fonds de roulement)." }
          ]
        },
        {
          titre: "Les actes passés avant l’immatriculation",
          blocs: [
            { t: "p", x: "Avant son immatriculation, la société n’a pas la personnalité morale. Les personnes qui agissent en son nom (signature d’un bail, commande de matériel) sont tenues personnellement de ces actes. La société, une fois immatriculée, peut les reprendre : ils sont alors réputés avoir été souscrits par elle dès l’origine (article L. 210-6 du Code de commerce)." },
            { t: "liste", items: [
              "reprise automatique des actes listés dans un état annexé aux statuts et signé par les associés ;",
              "reprise des actes accomplis en vertu d’un mandat donné par les associés ;",
              "reprise par une décision des associés prise après l’immatriculation."
            ] }
          ]
        },
        {
          titre: "L’immatriculation",
          blocs: [
            { t: "p", x: "Depuis le 1er janvier 2023, toutes les formalités de création passent par le guichet unique électronique géré par l’INPI. Le dossier comprend notamment les statuts signés, le certificat de dépôt des fonds, l’attestation de parution de l’annonce légale, un justificatif de domiciliation et la déclaration des bénéficiaires effectifs, c’est-à-dire les personnes physiques qui détiennent plus de 25 % du capital ou des droits de vote, ou qui contrôlent la société par un autre moyen." },
            { t: "p", x: "Une fois le dossier validé, la société est inscrite au RCS et au registre national des entreprises (RNE). Elle reçoit son numéro SIREN et l’extrait Kbis." },
            { t: "sources", items: [
              ["Guichet unique des formalités d’entreprises (INPI)", "https://formalites.entreprises.gouv.fr/"],
              ["Vérifier un nom ou une marque : data.inpi.fr", "https://data.inpi.fr/"],
              ["Créer une société : les étapes (entreprendre.service-public.gouv.fr)", "https://entreprendre.service-public.gouv.fr/vosdroits/F31214"]
            ] }
          ]
        }
      ]
    },
    {
      id: "fonctionnement",
      titre: "Faire vivre la société",
      intro: "Qui décide, comment les comptes sont approuvés, comment le bénéfice est réparti, et quels contrôles s’imposent.",
      sections: [
        {
          titre: "Dirigeants et associés",
          blocs: [
            { t: "p", x: "Les dirigeants (gérant, président, directeur général, conseil d’administration) gèrent la société au quotidien et la représentent face aux tiers. Les associés, réunis en assemblée, prennent les décisions les plus importantes : approbation des comptes, affectation du résultat, modification des statuts, nomination et révocation des dirigeants." },
            { t: "dl", items: [
              ["Pouvoirs des dirigeants", "Dans les SARL, SAS et SA, le dirigeant a les pouvoirs les plus étendus pour agir au nom de la société. Les limitations prévues par les statuts s’appliquent en interne mais ne sont pas opposables aux tiers."],
              ["Responsabilité civile", "Le dirigeant répond envers la société et les associés des infractions aux lois, des violations des statuts et des fautes de gestion. Envers les tiers, il n’est responsable que d’une faute séparable de ses fonctions."],
              ["Responsabilité pénale", "Abus de biens sociaux, présentation de comptes inexacts, distribution de dividendes fictifs, défaut de tenue des assemblées : ces infractions visent personnellement le dirigeant."],
              ["Droits des associés", "Droit de vote, droit aux dividendes votés, droit d’information (consultation des comptes et des rapports avant l’assemblée), droit de céder ses titres selon les règles statutaires."]
            ] }
          ]
        },
        {
          titre: "L’approbation des comptes",
          blocs: [
            { t: "tableau", entetes: ["Quand", "Quoi"], lignes: [
              ["Date de clôture", "Fin de l’exercice fixée par les statuts, souvent le 31 décembre. Le premier exercice peut être plus court ou plus long, dans la limite fixée par les statuts."],
              ["Dans les six mois de la clôture", "Les associés approuvent les comptes annuels (bilan, compte de résultat, annexe) et décident de l’affectation du résultat. Le délai peut être prolongé par le président du tribunal de commerce."],
              ["Dans le mois qui suit l’approbation", "Dépôt des comptes au greffe du tribunal de commerce (deux mois en cas de dépôt électronique). Les micro et petites entreprises peuvent demander que leurs comptes ne soient pas rendus publics."]
            ] }
          ]
        },
        {
          titre: "Affecter le résultat",
          blocs: [
            { t: "p", x: "Le bénéfice de l’exercice peut être mis en réserve, laissé en report à nouveau ou distribué aux associés sous forme de dividendes. Avant toute distribution, les SARL, SAS et SA doivent doter la réserve légale : 5 % du bénéfice, diminué des pertes antérieures, jusqu’à ce que cette réserve atteigne 10 % du capital social (article L. 232-10 du Code de commerce)." },
            { t: "formule", x: "Bénéfice distribuable = Bénéfice de l’exercice − Pertes antérieures − Réserves obligatoires + Report à nouveau bénéficiaire" },
            { t: "p", x: "Distribuer des dividendes alors que le bénéfice distribuable est insuffisant, c’est verser des dividendes fictifs : c’est un délit pour les dirigeants, et les associés peuvent devoir les restituer." },
            { t: "p", x: "Le traitement comptable de l’affectation est présenté dans le module Comptabilité, Fin d’exercice." }
          ]
        },
        {
          titre: "Les contrôles",
          blocs: [
            { t: "h", x: "Le commissaire aux comptes" },
            { t: "p", x: "Une société commerciale doit désigner un commissaire aux comptes lorsqu’elle dépasse, à la clôture d’un exercice, deux des trois seuils suivants : 5 millions d’euros de total de bilan, 10 millions d’euros de chiffre d’affaires hors taxes, 50 salariés en moyenne (seuils applicables depuis les exercices ouverts en 2024). Des seuils plus bas s’appliquent aux têtes de groupe et aux sociétés contrôlées. Les associés peuvent aussi en nommer un volontairement." },
            { t: "h", x: "Les conventions réglementées" },
            { t: "p", x: "Un contrat entre la société et l’un de ses dirigeants ou associés importants (un bail consenti par le gérant à la société, un prêt d’un associé) présente un risque de conflit d’intérêts. Selon la forme de la société, il doit être autorisé à l’avance ou soumis à l’approbation des associés sur rapport." },
            { t: "h", x: "Quand les capitaux propres deviennent trop faibles" },
            { t: "p", x: "Si les pertes font tomber les capitaux propres en dessous de la moitié du capital social, les associés doivent décider, dans les quatre mois qui suivent l’approbation des comptes, s’il y a lieu de dissoudre la société. S’ils la maintiennent, la situation doit être régularisée dans le délai fixé par la loi, en principe avant la clôture du deuxième exercice suivant : retour à meilleure fortune, augmentation ou réduction du capital. La décision est publiée au greffe." }
          ]
        },
        {
          titre: "Modifier la société",
          blocs: [
            { t: "dl", items: [
              ["Augmentation de capital", "Apports nouveaux, incorporation de réserves ou conversion de créances. Elle renforce les capitaux propres et peut faire entrer de nouveaux associés."],
              ["Réduction de capital", "Pour absorber des pertes ou rembourser des associés. Les créanciers peuvent s’y opposer lorsqu’elle n’est pas motivée par des pertes."],
              ["Cession de titres", "Vente de parts ou d’actions. Elle peut être soumise à agrément (accord des autres associés), à préemption (priorité d’achat) ou à inaliénabilité temporaire selon la forme et les statuts."],
              ["Transformation", "Changement de forme (de SARL en SAS par exemple) sans création d’une personne morale nouvelle. Elle exige en général l’accord prévu pour modifier les statuts, voire l’unanimité si la responsabilité des associés s’aggrave."],
              ["Transfert de siège", "Modification des statuts, publiée au JAL et déclarée au guichet unique."]
            ] }
          ]
        }
      ]
    },
    {
      id: "sarl",
      titre: "SARL et EURL",
      intro: "La forme la plus répandue pour les petites entreprises à plusieurs : un cadre fixé par la loi, rassurant et encadré.",
      sections: [
        {
          titre: "L’essentiel",
          blocs: [
            { t: "tableau", entetes: ["Point", "Règle"], lignes: [
              ["Associés", "De 1 à 100. Avec un seul associé, la SARL s’appelle EURL."],
              ["Capital", "Librement fixé. Apports en numéraire libérés d’au moins un cinquième à la constitution, solde dans les cinq ans."],
              ["Responsabilité", "Limitée aux apports."],
              ["Titres", "Parts sociales."],
              ["Dirigeant", "Un ou plusieurs gérants, obligatoirement des personnes physiques, associés ou non."],
              ["Fiscalité", "Impôt sur les sociétés. Option possible pour l’impôt sur le revenu : SARL de famille, ou pendant cinq exercices pour une jeune société sous conditions. EURL détenue par une personne physique : impôt sur le revenu par défaut, option pour l’IS."],
              ["Régime social du gérant", "Gérant majoritaire (plus de 50 % des parts, avec son conjoint et ses enfants mineurs, ou avec les autres gérants) : travailleur non salarié. Gérant minoritaire ou égalitaire rémunéré : assimilé salarié."]
            ] }
          ]
        },
        {
          titre: "Les décisions collectives",
          blocs: [
            { t: "tableau", entetes: ["Décision", "Majorité requise"], lignes: [
              ["Décisions ordinaires (comptes, affectation du résultat, nomination du gérant)", "Associés représentant plus de la moitié des parts. Sur seconde consultation, majorité des votes émis, sauf clause contraire."],
              ["Modification des statuts (SARL créées depuis le 3 août 2005)", "Deux tiers des parts détenues par les associés présents ou représentés, avec un quorum d’un quart des parts sur première convocation et d’un cinquième sur seconde."],
              ["Cession de parts à un tiers", "Agrément par la majorité des associés représentant au moins la moitié des parts, sauf majorité plus forte prévue par les statuts."],
              ["Augmentation des engagements des associés, transformation en SNC", "Unanimité."]
            ] },
            { t: "p", x: "Le gérant est révocable par les associés représentant plus de la moitié des parts. Une révocation sans juste motif ouvre droit à des dommages et intérêts au gérant." }
          ]
        },
        {
          titre: "L’EURL",
          blocs: [
            { t: "p", x: "L’EURL est une SARL à associé unique. L’associé exerce seul les pouvoirs de l’assemblée : il approuve les comptes et décide de l’affectation du résultat en consignant ses décisions dans un registre. S’il est aussi gérant, il relève du régime des travailleurs non salariés." },
            { t: "p", x: "Lorsque l’associé unique est une personne physique, le bénéfice est imposé à l’impôt sur le revenu dans la catégorie correspondant à l’activité (BIC, BNC…), sauf option pour l’impôt sur les sociétés." }
          ]
        },
        {
          titre: "Pour qui ?",
          blocs: [
            { t: "liste", items: [
              "Projets familiaux ou entre associés qui veulent garder la main sur l’entrée de nouveaux associés.",
              "Créateurs qui préfèrent un cadre légal précis à des statuts à rédiger entièrement.",
              "Gérants qui veulent un coût social plus faible que celui d’un salarié : les cotisations d’un gérant majoritaire sont en général moins élevées, mais sa protection sociale est moins large."
            ] },
            { t: "note", x: "Pour un gérant majoritaire, la part des dividendes qui dépasse 10 % du capital social, des primes d’émission et des sommes versées en compte courant est soumise aux cotisations sociales. Ce point pèse souvent dans le choix entre SARL et SAS." }
          ]
        }
      ]
    },
    {
      id: "sas",
      titre: "SAS et SASU",
      intro: "La forme la plus utilisée aujourd’hui pour créer une société : les associés écrivent eux-mêmes une grande partie des règles.",
      sections: [
        {
          titre: "L’essentiel",
          blocs: [
            { t: "tableau", entetes: ["Point", "Règle"], lignes: [
              ["Associés", "Un ou plusieurs, sans maximum. Avec un seul associé, on parle de SASU."],
              ["Capital", "Librement fixé. Apports en numéraire libérés d’au moins la moitié à la constitution, solde dans les cinq ans."],
              ["Responsabilité", "Limitée aux apports."],
              ["Titres", "Actions."],
              ["Dirigeant", "Un président obligatoire, personne physique ou morale. Les statuts peuvent prévoir des directeurs généraux et d’autres organes (comité stratégique, conseil)."],
              ["Fiscalité", "Impôt sur les sociétés, avec option possible pour l’impôt sur le revenu pendant cinq exercices pour une jeune société sous conditions."],
              ["Régime social du président", "Assimilé salarié lorsqu’il est rémunéré : régime général de la sécurité sociale, sans assurance chômage."],
              ["Limite", "La SAS ne peut pas offrir ses titres au public, sauf exceptions (offres réservées à des investisseurs qualifiés notamment)."]
            ] }
          ]
        },
        {
          titre: "La liberté statutaire",
          blocs: [
            { t: "p", x: "Les statuts fixent les conditions dans lesquelles les décisions sont prises : majorités, quorum, mode de consultation. Certaines décisions doivent néanmoins être prises collectivement par les associés (article L. 227-9 du Code de commerce) : augmentation, amortissement ou réduction du capital, fusion, scission, dissolution, transformation, nomination des commissaires aux comptes, approbation des comptes annuels et affectation des bénéfices." },
            { t: "dl", items: [
              ["Clause d’agrément", "Toute cession d’actions à un tiers, voire entre associés, doit être approuvée."],
              ["Clause d’inaliénabilité", "Interdiction de céder ses actions pendant une durée limitée, au maximum dix ans."],
              ["Clause d’exclusion", "Un associé peut être contraint de céder ses actions dans des cas prévus (changement de contrôle, faute)."],
              ["Actions de préférence", "Droits de vote multiples, dividende prioritaire, droits d’information renforcés."]
            ] },
            { t: "note", x: "Les clauses d’inaliénabilité, d’agrément, d’exclusion et de cession forcée ne peuvent être adoptées ou modifiées qu’à l’unanimité des associés. Des statuts copiés sans être adaptés sont la première source de conflits en SAS." }
          ]
        },
        {
          titre: "SAS ou SARL ?",
          blocs: [
            { t: "tableau", entetes: ["Critère", "SAS", "SARL"], lignes: [
              ["Règles de fonctionnement", "Fixées par les statuts", "Fixées par la loi pour l’essentiel"],
              ["Dirigeant", "Président, personne physique ou morale", "Gérant, personne physique"],
              ["Régime social du dirigeant", "Assimilé salarié", "Non salarié s’il est majoritaire"],
              ["Coût des cotisations sur une même rémunération", "Plus élevé", "Plus faible pour un gérant majoritaire"],
              ["Dividendes du dirigeant", "Pas de cotisations sociales", "Cotisations sur la part dépassant 10 % du capital pour un gérant majoritaire"],
              ["Entrée d’investisseurs", "Facilitée (actions, clauses sur mesure)", "Plus rigide"]
            ] }
          ]
        }
      ]
    },
    {
      id: "sa",
      titre: "SA et SCA",
      intro: "Les formes conçues pour les grandes entreprises et pour l’appel public à l’épargne.",
      sections: [
        {
          titre: "La société anonyme (SA)",
          blocs: [
            { t: "tableau", entetes: ["Point", "Règle"], lignes: [
              ["Actionnaires", "Au moins 2, et au moins 7 si les actions sont admises sur un marché réglementé."],
              ["Capital", "37 000 € au minimum. Apports en numéraire libérés d’au moins la moitié à la constitution, solde dans les cinq ans. Apports en industrie interdits."],
              ["Responsabilité", "Limitée aux apports."],
              ["Fiscalité", "Impôt sur les sociétés."],
              ["Régime social des dirigeants", "Président du conseil, directeur général et directeurs généraux délégués rémunérés : assimilés salariés."]
            ] },
            { t: "h", x: "Deux modes de gouvernance" },
            { t: "dl", items: [
              ["Conseil d’administration", "De 3 à 18 administrateurs, qui déterminent les orientations de la société. La direction générale est assurée soit par le président du conseil (PDG), soit par un directeur général distinct."],
              ["Directoire et conseil de surveillance", "Le directoire dirige la société ; le conseil de surveillance, de 3 à 18 membres, contrôle sa gestion. Ce modèle sépare nettement direction et contrôle."]
            ] },
            { t: "h", x: "Les assemblées" },
            { t: "tableau", entetes: ["Assemblée", "Quorum", "Majorité"], lignes: [
              ["Ordinaire (comptes, dividendes, nominations)", "Un cinquième des actions sur première convocation, aucun sur seconde", "Majorité des voix exprimées"],
              ["Extraordinaire (modification des statuts)", "Un quart sur première convocation, un cinquième sur seconde", "Deux tiers des voix exprimées"]
            ] }
          ]
        },
        {
          titre: "La société en commandite par actions (SCA)",
          blocs: [
            { t: "p", x: "La SCA réunit au moins un commandité, qui a la qualité de commerçant et répond indéfiniment et solidairement des dettes, et au moins trois commanditaires, actionnaires dont la responsabilité est limitée aux apports. Le capital minimum est de 37 000 €. Ce montage permet aux commandités de garder la direction de la société même s’ils deviennent minoritaires en capital : il protège contre les prises de contrôle." }
          ]
        }
      ]
    },
    {
      id: "personnes",
      titre: "SNC, commandite et sociétés civiles",
      intro: "Les sociétés de personnes : la confiance entre associés y compte davantage, et la responsabilité est plus lourde.",
      sections: [
        {
          titre: "La société en nom collectif (SNC)",
          blocs: [
            { t: "tableau", entetes: ["Point", "Règle"], lignes: [
              ["Associés", "Au moins 2, qui ont tous la qualité de commerçant."],
              ["Capital", "Pas de minimum."],
              ["Responsabilité", "Indéfinie et solidaire : un créancier peut réclamer la totalité de la dette à n’importe quel associé, après une mise en demeure de la société restée sans effet."],
              ["Titres", "Parts sociales, cessibles seulement avec l’accord de tous les associés."],
              ["Fiscalité", "Transparence : chaque associé est imposé sur sa part du bénéfice à l’impôt sur le revenu. Option possible pour l’IS."],
              ["Régime social", "Associés et gérant associé : travailleurs non salariés."]
            ] },
            { t: "p", x: "La SNC est choisie lorsque les associés se connaissent bien et veulent une forme confidentielle et stable, par exemple pour l’exploitation d’un débit de tabac ou d’une pharmacie, ou pour certains montages de groupe." }
          ]
        },
        {
          titre: "La société en commandite (SCS)",
          blocs: [
            { t: "p", x: "Elle réunit des commandités, tenus comme les associés de SNC, et des commanditaires, dont la responsabilité est limitée à leurs apports. Les commanditaires ne peuvent accomplir aucun acte de gestion externe, sous peine d’être tenus des dettes comme des commandités." }
          ]
        },
        {
          titre: "Les sociétés civiles et la SCI",
          blocs: [
            { t: "p", x: "La société civile exerce une activité non commerciale. La plus courante est la société civile immobilière (SCI), utilisée pour acheter et gérer un ou plusieurs immeubles à plusieurs, ou pour préparer une transmission familiale." },
            { t: "tableau", entetes: ["Point", "Règle"], lignes: [
              ["Associés", "Au moins 2."],
              ["Capital", "Pas de minimum."],
              ["Responsabilité", "Indéfinie mais non solidaire, en proportion de la part de chacun dans le capital, après poursuite vaine de la société."],
              ["Cession de parts", "Agrément de tous les associés, sauf clause contraire des statuts."],
              ["Fiscalité", "Impôt sur le revenu (revenus fonciers pour une SCI de location nue). Option possible pour l’IS, en général irrévocable."],
              ["Limite", "Une SCI qui loue en meublé de façon habituelle exerce une activité commerciale et s’expose à l’impôt sur les sociétés."]
            ] }
          ]
        }
      ]
    },
    {
      id: "seul",
      titre: "Entreprendre seul",
      intro: "Entreprise individuelle, micro-entreprise, EURL ou SASU : les options pour une personne qui se lance seule.",
      sections: [
        {
          titre: "L’entreprise individuelle (EI)",
          blocs: [
            { t: "p", x: "L’entrepreneur individuel exerce en son nom propre, sans créer de personne morale. Depuis le 15 mai 2022, son patrimoine professionnel est séparé automatiquement de son patrimoine personnel : les créanciers professionnels ne peuvent saisir que les biens utiles à l’activité, sauf renonciation de l’entrepreneur ou fraude." },
            { t: "p", x: "Le bénéfice est imposé à l’impôt sur le revenu (BIC ou BNC). L’entrepreneur individuel peut opter pour l’impôt sur les sociétés ; il est alors traité fiscalement comme une EURL." }
          ]
        },
        {
          titre: "Le régime de la micro-entreprise",
          blocs: [
            { t: "p", x: "La micro-entreprise (auto-entreprise) est un régime fiscal et social allégé de l’entreprise individuelle : cotisations sociales calculées sur le chiffre d’affaires encaissé, comptabilité réduite à un livre des recettes, option possible pour le versement libératoire de l’impôt." },
            { t: "tableau", entetes: ["Activité", "Plafond de chiffre d’affaires annuel hors taxes (2026 à 2028)"], lignes: [
              ["Vente de marchandises, restauration, hébergement", "203 100 €"],
              ["Prestations de services et professions libérales", "83 600 €"]
            ] },
            { t: "p", x: "Le régime reste applicable tant que ces plafonds ne sont pas dépassés deux années civiles consécutives. Les seuils de la franchise en base de TVA sont distincts : en 2026, 85 000 € pour les ventes et 37 500 € pour les services. Au-delà, le micro-entrepreneur facture la TVA." },
            { t: "note", x: "Le micro-entrepreneur ne déduit aucune charge réelle : une activité qui exige des achats ou des investissements importants devient vite moins avantageuse qu’une société ou qu’une EI au régime réel." }
          ]
        },
        {
          titre: "Comparer les options",
          blocs: [
            { t: "tableau", entetes: ["Critère", "Micro-entreprise", "EI au réel", "EURL", "SASU"], lignes: [
              ["Personnalité morale", "Non", "Non", "Oui", "Oui"],
              ["Protection du patrimoine personnel", "Séparation légale", "Séparation légale", "Limitée aux apports", "Limitée aux apports"],
              ["Formalités et coûts", "Les plus légers", "Légers", "Statuts, annonce légale, comptes annuels", "Statuts, annonce légale, comptes annuels"],
              ["Régime social du dirigeant", "Non salarié", "Non salarié", "Non salarié (gérant associé)", "Assimilé salarié"],
              ["Imposition par défaut", "Impôt sur le revenu", "Impôt sur le revenu", "Impôt sur le revenu (associé personne physique)", "Impôt sur les sociétés"],
              ["Entrée d’associés", "Impossible", "Impossible", "Possible (devient SARL)", "Possible (devient SAS)"]
            ] }
          ]
        },
        {
          titre: "Sources officielles",
          blocs: [
            { t: "sources", items: [
              ["Micro-entrepreneur : seuils de chiffre d’affaires (entreprendre.service-public.gouv.fr)", "https://entreprendre.service-public.gouv.fr/vosdroits/F32353"],
              ["Entrepreneur individuel (entreprendre.service-public.gouv.fr)", "https://entreprendre.service-public.gouv.fr/vosdroits/F36092"]
            ] }
          ]
        }
      ]
    },
    {
      id: "choisir",
      titre: "Choisir sa forme",
      intro: "Un tableau de synthèse et les questions à se poser avant de choisir.",
      sections: [
        {
          titre: "Tableau de synthèse",
          blocs: [
            { t: "tableau", entetes: ["Forme", "Associés", "Capital minimum", "Responsabilité", "Dirigeant", "Imposition par défaut"], lignes: [
              ["EURL", "1", "Libre", "Limitée", "Gérant personne physique", "IR (associé personne physique)"],
              ["SARL", "2 à 100", "Libre", "Limitée", "Gérant personne physique", "IS"],
              ["SASU", "1", "Libre", "Limitée", "Président", "IS"],
              ["SAS", "2 ou plus", "Libre", "Limitée", "Président", "IS"],
              ["SA", "2 ou plus (7 si cotée)", "37 000 €", "Limitée", "Conseil d’administration ou directoire", "IS"],
              ["SNC", "2 ou plus", "Libre", "Indéfinie et solidaire", "Gérant", "IR"],
              ["SCI", "2 ou plus", "Libre", "Indéfinie, non solidaire", "Gérant", "IR"]
            ] }
          ]
        },
        {
          titre: "Les questions à se poser",
          blocs: [
            { t: "liste", items: [
              "Seul ou à plusieurs ? Et faudra-t-il faire entrer des investisseurs plus tard ?",
              "Quel risque l’activité fait-elle peser ? Une activité risquée appelle une responsabilité limitée.",
              "Quel statut social pour le dirigeant ? Assimilé salarié (meilleure protection, coût plus élevé) ou non salarié (coût plus faible, protection moindre).",
              "Comment le dirigeant se rémunère-t-il ? Par un salaire, par des dividendes, ou par un mélange des deux.",
              "Quel niveau de formalisme accepter ? Statuts sur mesure ou cadre légal précis.",
              "Quelle fiscalité ? Impôt sur le revenu si les bénéfices sont faibles ou si l’entrepreneur veut imputer les pertes de démarrage sur ses autres revenus, impôt sur les sociétés pour réinvestir les bénéfices."
            ] },
            { t: "note", x: "Le choix n’est pas définitif : une société peut changer de forme en cours de vie. La transformation coûte toutefois des formalités et parfois des impôts ; mieux vaut anticiper l’arrivée d’associés dès la création." }
          ]
        }
      ]
    },
    {
      id: "difficultes",
      titre: "Difficultés et fin de la société",
      intro: "Prévenir les difficultés, les procédures du tribunal quand elles surviennent, et la disparition de la société.",
      sections: [
        {
          titre: "La cessation des paiements",
          blocs: [
            { t: "p", x: "Une société est en cessation des paiements lorsqu’elle ne peut plus faire face à son passif exigible avec son actif disponible (article L. 631-1 du Code de commerce). Le dirigeant doit la déclarer au tribunal dans les 45 jours, sauf s’il a demandé une conciliation dans ce délai." },
            { t: "formule", x: "Cessation des paiements : Actif disponible < Passif exigible" },
            { t: "p", x: "L’actif disponible comprend la trésorerie et les actifs transformables immédiatement en argent. Le passif exigible regroupe les dettes échues dont le paiement est réclamé. Une société peut être rentable et pourtant en cessation des paiements : c’est un problème de trésorerie avant d’être un problème de résultat." }
          ]
        },
        {
          titre: "Les procédures",
          blocs: [
            { t: "tableau", entetes: ["Procédure", "Situation de la société", "But"], lignes: [
              ["Mandat ad hoc", "Difficultés, sans cessation des paiements", "Négociation confidentielle avec les créanciers, sous l’égide d’un mandataire désigné par le tribunal"],
              ["Conciliation", "Difficultés, ou cessation des paiements depuis moins de 45 jours", "Accord amiable et confidentiel avec les principaux créanciers, qui peut être homologué"],
              ["Sauvegarde", "Difficultés qu’elle ne peut surmonter seule, sans cessation des paiements", "Réorganiser l’entreprise sous protection du tribunal : les poursuites sont suspendues, un plan est adopté"],
              ["Redressement judiciaire", "Cessation des paiements, redressement possible", "Poursuivre l’activité, maintenir l’emploi et apurer le passif par un plan de continuation ou de cession"],
              ["Liquidation judiciaire", "Cessation des paiements, redressement manifestement impossible", "Mettre fin à l’activité et vendre les actifs pour payer les créanciers"]
            ] },
            { t: "note", x: "En cas de liquidation, un dirigeant qui a commis une faute de gestion ayant contribué à l’insuffisance d’actif peut être condamné à supporter tout ou partie des dettes. Une négligence légère ne suffit pas, mais attendre trop longtemps pour déclarer la cessation des paiements est souvent retenu comme faute." }
          ]
        },
        {
          titre: "La dissolution et la liquidation amiable",
          blocs: [
            { t: "p", x: "Une société peut aussi disparaître sans difficulté financière." },
            { t: "liste", items: [
              "arrivée du terme fixé par les statuts, sans prorogation ;",
              "réalisation ou extinction de l’objet social ;",
              "décision des associés (dissolution anticipée) ;",
              "décision du juge pour justes motifs, notamment la mésentente paralysant la société ;",
              "réunion de toutes les parts entre les mains d’un seul associé, dans les formes qui ne l’admettent pas."
            ] },
            { t: "p", x: "Après la dissolution, la société entre en liquidation : sa personnalité morale subsiste pour les besoins de la liquidation, sa dénomination est suivie de la mention « société en liquidation ». Le liquidateur vend les actifs, paie les dettes et partage le solde entre les associés : un boni de liquidation s’il reste de l’argent après remboursement des apports, un mali dans le cas contraire. La clôture de la liquidation est publiée, puis la société est radiée du registre." }
          ]
        },
        {
          titre: "Sources officielles",
          blocs: [
            { t: "sources", items: [
              ["Entreprise en difficulté : les procédures (entreprendre.service-public.gouv.fr)", "https://entreprendre.service-public.gouv.fr/vosdroits/N31141"],
              ["Dissolution et liquidation d’une société (entreprendre.service-public.gouv.fr)", "https://entreprendre.service-public.gouv.fr/vosdroits/F31845"]
            ] }
          ]
        }
      ]
    }
  ]
});
