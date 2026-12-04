/* ==========================================================================
   Cours de management : les grandes théories, puis la pratique.
   ========================================================================== */
window.COURS = window.COURS || {};
window.COURS.management = {
  titre: "Management",
  intro: "Les grandes théories du management, de l’organisation scientifique du travail aux approches actuelles, puis les outils concrets pour animer une équipe, recruter, piloter l’activité et conduire le changement.",
  parties: [
    {
      id: "theories",
      titre: "Les grandes théories",
      modules: [
        {
          id: "classique",
          titre: "L’école classique",
          intro: "Au début du XXe siècle, les premiers penseurs du management cherchent la manière la plus efficace d’organiser le travail dans les grandes usines et les administrations.",
          sections: [
            {
              titre: "Taylor et l’organisation scientifique du travail",
              blocs: [
                { t: "p", x: "Frederick Winslow Taylor, ingénieur américain, publie The Principles of Scientific Management en 1911. Il constate que les ouvriers travaillent selon des habitudes héritées et non selon des méthodes étudiées. Il propose d’analyser chaque tâche, de la chronométrer et d’en déduire la meilleure façon de la réaliser, la one best way." },
                { t: "dl", items: [
                  ["Division verticale du travail", "Les ingénieurs du bureau des méthodes conçoivent le travail ; les ouvriers l’exécutent."],
                  ["Division horizontale du travail", "Chaque tâche est découpée en gestes élémentaires confiés à des ouvriers spécialisés."],
                  ["Salaire au rendement", "La rémunération dépend de la production, pour inciter à l’effort."],
                  ["Sélection et formation", "Chaque ouvrier est choisi et formé pour le poste qui lui correspond."]
                ] },
                { t: "p", x: "Limites : travail répétitif et sans autonomie, ennui, absentéisme, conflits sociaux. L’homme est vu comme motivé uniquement par l’argent." }
              ]
            },
            {
              titre: "Ford et la production de masse",
              blocs: [
                { t: "p", x: "Henry Ford applique ces principes à l’automobile : la chaîne de montage mobile, installée en 1913 pour la Ford T, fait défiler le produit devant des ouvriers postés. Les produits sont standardisés, les coûts baissent et la voiture devient accessible. En 1914, Ford double le salaire journalier de ses ouvriers (le five dollar day) pour réduire le turnover et faire de ses salariés des clients." }
              ]
            },
            {
              titre: "Fayol et l’administration",
              blocs: [
                { t: "p", x: "Henri Fayol, ingénieur et dirigeant d’une société minière française, publie Administration industrielle et générale en 1916. Là où Taylor étudie l’atelier, Fayol s’intéresse à la direction de l’entreprise dans son ensemble." },
                { t: "dl", items: [
                  ["Les six fonctions de l’entreprise", "Technique, commerciale, financière, de sécurité, comptable et administrative."],
                  ["Les cinq composantes de la fonction administrative", "Prévoir, organiser, commander, coordonner et contrôler. Ce découpage est souvent résumé par le sigle POCCC."],
                  ["Les principes d’administration", "Fayol en énonce 14, parmi lesquels l’unité de commandement (un salarié ne reçoit des ordres que d’un seul chef), l’unité de direction, la hiérarchie, la discipline, l’équité, la stabilité du personnel et l’initiative."]
                ] }
              ]
            },
            {
              titre: "Weber et la bureaucratie",
              blocs: [
                { t: "p", x: "Le sociologue allemand Max Weber distingue trois formes d’autorité légitime : traditionnelle (fondée sur la coutume), charismatique (fondée sur les qualités d’un chef) et rationnelle-légale (fondée sur des règles). La bureaucratie est l’organisation qui repose sur l’autorité rationnelle-légale : règles écrites, fonctions définies, hiérarchie, recrutement sur compétences, séparation entre la fonction et la personne. Pour Weber, c’est la forme d’organisation la plus efficace et la plus équitable, car elle protège de l’arbitraire." },
                { t: "note", x: "Dans le langage courant, « bureaucratie » est péjoratif. Chez Weber, le terme décrit un modèle d’organisation, sans jugement négatif." }
              ]
            }
          ]
        },
        {
          id: "humaines",
          titre: "Relations humaines et motivation",
          intro: "À partir des années 1930, les chercheurs découvrent que la productivité dépend aussi de facteurs psychologiques et sociaux.",
          sections: [
            {
              titre: "Mayo et les expériences de Hawthorne",
              blocs: [
                { t: "p", x: "De 1924 à 1932, des expériences sont menées à l’usine Hawthorne de la Western Electric, près de Chicago, avec la participation d’Elton Mayo. On modifie l’éclairage, les pauses ou les horaires d’un groupe d’ouvrières : la productivité augmente presque à chaque changement, même quand les conditions se dégradent." },
                { t: "p", x: "Conclusion : les ouvrières travaillent mieux parce qu’on s’intéresse à elles et qu’elles forment un groupe soudé. C’est l’effet Hawthorne. Le salarié n’est pas seulement motivé par le salaire ; l’attention, la reconnaissance et les relations au sein du groupe comptent." }
              ]
            },
            {
              titre: "Les théories des besoins",
              blocs: [
                { t: "h", x: "Maslow (1943)" },
                { t: "p", x: "Abraham Maslow classe les besoins humains en cinq niveaux. Un besoin d’un niveau supérieur ne devient motivant que lorsque ceux des niveaux inférieurs sont en grande partie satisfaits. La représentation en pyramide a été popularisée après lui." },
                { t: "tableau", entetes: ["Niveau", "Besoin", "Exemple au travail"], lignes: [
                  ["5", "Accomplissement de soi", "Missions qui permettent de progresser, projets ambitieux"],
                  ["4", "Estime", "Reconnaissance, responsabilités, titre"],
                  ["3", "Appartenance", "Intégration dans l’équipe, bonne ambiance"],
                  ["2", "Sécurité", "CDI, conditions de travail sûres, protection sociale"],
                  ["1", "Physiologiques", "Salaire suffisant pour vivre, pauses"]
                ] },
                { t: "h", x: "Herzberg (1959)" },
                { t: "p", x: "Frederick Herzberg distingue deux familles de facteurs. Les facteurs d’hygiène (salaire, conditions de travail, relations avec la hiérarchie, politique de l’entreprise) provoquent l’insatisfaction quand ils manquent, mais ne motivent pas quand ils sont présents. Les facteurs moteurs (intérêt du travail, responsabilités, reconnaissance, possibilités de progresser) créent la motivation. Il en tire l’enrichissement des tâches : donner plus d’autonomie et de responsabilités au salarié." }
              ]
            },
            {
              titre: "McGregor, Likert et la participation",
              blocs: [
                { t: "dl", items: [
                  ["McGregor, théories X et Y (1960)", "Selon la théorie X, l’homme n’aime pas travailler, fuit les responsabilités et doit être contrôlé. Selon la théorie Y, il peut trouver dans le travail une source de satisfaction, rechercher des responsabilités et faire preuve d’initiative. Le style de management du dirigeant dépend de la vision qu’il a de ses salariés, et cette vision tend à se confirmer d’elle-même."],
                  ["Likert, les quatre systèmes de management (1961)", "Autoritaire exploiteur, autoritaire paternaliste, consultatif et participatif. Rensis Likert observe que les équipes les plus performantes sont dirigées selon le système participatif."]
                ] }
              ]
            },
            {
              titre: "Les théories du processus de motivation",
              blocs: [
                { t: "dl", items: [
                  ["Vroom, la théorie des attentes (1964)", "Un salarié s’engage dans un effort s’il pense pouvoir réussir (expectation), si la réussite sera récompensée (instrumentalité) et si cette récompense a de la valeur pour lui (valence). Si l’un des trois termes est nul, la motivation disparaît."],
                  ["Adams, la théorie de l’équité (1963)", "Chacun compare le rapport entre ce qu’il apporte (efforts, compétences) et ce qu’il reçoit (salaire, reconnaissance) avec celui de ses collègues. Un sentiment d’injustice fait baisser l’effort ou pousse au départ."]
                ] },
                { t: "formule", x: "Motivation = Expectation × Instrumentalité × Valence" }
              ]
            }
          ]
        },
        {
          id: "organisations",
          titre: "Les théories des organisations",
          intro: "Comment les personnes décident, comment le pouvoir circule et quelle structure choisir selon l’environnement de l’entreprise.",
          sections: [
            {
              titre: "Simon et la rationalité limitée",
              blocs: [
                { t: "p", x: "Dans Administrative Behavior (1947), Herbert Simon montre que le décideur ne peut ni connaître toutes les solutions possibles ni en prévoir toutes les conséquences : sa rationalité est limitée par l’information disponible, le temps et ses capacités. Il ne cherche donc pas la solution optimale mais la première solution satisfaisante. Simon a reçu le prix Nobel d’économie en 1978." }
              ]
            },
            {
              titre: "Crozier et Friedberg, l’analyse stratégique",
              blocs: [
                { t: "p", x: "Dans L’Acteur et le système (1977), Michel Crozier et Erhard Friedberg expliquent que chaque membre d’une organisation est un acteur qui dispose d’une marge de liberté et poursuit ses propres objectifs. Son pouvoir vient des zones d’incertitude qu’il contrôle : une compétence rare, une information, la relation avec un client important, la maîtrise des règles. Le technicien seul capable de réparer une machine détient un pouvoir que l’organigramme ne montre pas." }
              ]
            },
            {
              titre: "Mintzberg",
              blocs: [
                { t: "h", x: "Le travail du dirigeant (1973)" },
                { t: "p", x: "En observant des dirigeants, Henry Mintzberg constate que leur travail est fragmenté, fait d’interruptions et d’échanges oraux, loin de l’image d’un planificateur. Il identifie dix rôles en trois familles." },
                { t: "tableau", entetes: ["Famille", "Rôles"], lignes: [
                  ["Interpersonnels", "Symbole, leader, agent de liaison"],
                  ["Informationnels", "Observateur actif, diffuseur, porte-parole"],
                  ["Décisionnels", "Entrepreneur, régulateur, répartiteur de ressources, négociateur"]
                ] },
                { t: "h", x: "Les structures (1979)" },
                { t: "p", x: "Toute organisation comporte cinq parties : le sommet stratégique, la ligne hiérarchique, le centre opérationnel, la technostructure (qui standardise le travail : méthodes, contrôle de gestion) et les fonctions de support logistique (paie, juridique, restauration). Selon la partie qui domine, Mintzberg décrit plusieurs configurations." },
                { t: "tableau", entetes: ["Configuration", "Caractéristiques", "Exemple"], lignes: [
                  ["Structure entrepreneuriale", "Peu de hiérarchie, coordination par le dirigeant", "Jeune entreprise, commerce indépendant"],
                  ["Bureaucratie mécaniste", "Procédures standardisées, technostructure puissante", "Grande usine, administration"],
                  ["Bureaucratie professionnelle", "Le pouvoir appartient aux experts qualifiés", "Hôpital, université, cabinet d’expertise comptable"],
                  ["Structure divisionnalisée", "Divisions autonomes par produit ou marché, contrôle par les résultats", "Grand groupe diversifié"],
                  ["Adhocratie", "Équipes de projet pluridisciplinaires, ajustement mutuel", "Agence de conception, laboratoire, start-up technologique"]
                ] }
              ]
            },
            {
              titre: "Les théories de la contingence",
              blocs: [
                { t: "p", x: "Il n’existe pas une seule bonne structure : la meilleure dépend de la situation de l’entreprise." },
                { t: "dl", items: [
                  ["Burns et Stalker (1961)", "Dans un environnement stable, une structure mécaniste (hiérarchique, règles précises) convient. Dans un environnement changeant, une structure organique (communication horizontale, tâches redéfinies en permanence) s’adapte mieux."],
                  ["Woodward (1965)", "La structure dépend de la technologie de production : production à l’unité, en grande série ou en continu."],
                  ["Lawrence et Lorsch (1967)", "Plus l’environnement est complexe, plus les services se différencient (objectifs, horizon de temps) et plus l’entreprise a besoin de mécanismes d’intégration pour les coordonner."]
                ] }
              ]
            }
          ]
        },
        {
          id: "leadership",
          titre: "Leadership et styles de management",
          intro: "Comment le manager exerce son influence, et pourquoi le bon style dépend des personnes et des situations.",
          sections: [
            {
              titre: "Les styles de direction",
              blocs: [
                { t: "p", x: "En 1939, Kurt Lewin, Ronald Lippitt et Ralph White comparent trois styles de direction auprès de groupes d’enfants : autoritaire (le chef décide de tout), démocratique (le groupe participe aux décisions) et laisser-faire (le chef intervient peu). Le style démocratique donne le meilleur climat et un travail de qualité qui se poursuit en l’absence du chef." },
                { t: "tableau", entetes: ["Style", "Le manager…", "Adapté quand…"], lignes: [
                  ["Directif", "décide seul et donne des consignes précises", "l’urgence l’impose ou le collaborateur débute"],
                  ["Persuasif", "décide mais explique et convainc", "le collaborateur manque d’expérience mais il est volontaire"],
                  ["Participatif", "associe l’équipe à la décision", "les collaborateurs sont compétents et la décision demande leur adhésion"],
                  ["Délégatif", "fixe l’objectif et laisse l’équipe organiser le travail", "les collaborateurs sont autonomes et motivés"]
                ] }
              ]
            },
            {
              titre: "La grille de Blake et Mouton (1964)",
              blocs: [
                { t: "p", x: "Robert Blake et Jane Mouton croisent deux dimensions notées de 1 à 9 : l’intérêt pour la production et l’intérêt pour les personnes. Ils décrivent cinq styles : anémique (1,1), social (1,9), autocratique (9,1), compromis (5,5) et intégrateur (9,9), qu’ils jugent le plus efficace." }
              ]
            },
            {
              titre: "Le leadership situationnel",
              blocs: [
                { t: "p", x: "Paul Hersey et Ken Blanchard (1969) proposent d’adapter le style à la maturité du collaborateur, c’est-à-dire à sa compétence et à sa motivation pour une tâche donnée. Le manager passe du style directif au style persuasif, puis participatif, puis délégatif, à mesure que le collaborateur progresse. Un même salarié peut appeler un style délégatif sur une tâche qu’il maîtrise et un style directif sur une tâche nouvelle." }
              ]
            },
            {
              titre: "Leadership transactionnel et transformationnel",
              blocs: [
                { t: "p", x: "James MacGregor Burns (1978) oppose le leader transactionnel, qui obtient l’effort en échange de récompenses ou en évitant des sanctions, au leader transformationnel, qui donne du sens, propose une vision et pousse chacun à dépasser ses intérêts personnels pour le projet commun." },
                { t: "p", x: "Peter Drucker (The Practice of Management, 1954) a de son côté diffusé la direction par objectifs : le manager et son collaborateur fixent ensemble des objectifs, puis le collaborateur choisit les moyens pour les atteindre et il est évalué sur ses résultats." }
              ]
            },
            {
              titre: "Manager dans un contexte international",
              blocs: [
                { t: "p", x: "Geert Hofstede (1980) montre, à partir d’enquêtes menées chez IBM dans des dizaines de pays, que les cultures nationales diffèrent sur plusieurs dimensions : distance hiérarchique, contrôle de l’incertitude, individualisme ou collectivisme, orientation vers la performance ou vers la qualité de vie. D’autres dimensions ont été ajoutées par la suite. Un style de management efficace dans un pays peut être mal reçu dans un autre." }
              ]
            }
          ]
        },
        {
          id: "strategie",
          titre: "Analyse stratégique",
          intro: "Les outils classiques pour analyser l’environnement de l’entreprise, ses forces et ses faiblesses, et choisir une stratégie.",
          sections: [
            {
              titre: "Analyser l’environnement : PESTEL",
              blocs: [
                { t: "tableau", entetes: ["Facteur", "Exemples"], lignes: [
                  ["Politique", "Stabilité du gouvernement, politique fiscale, aides publiques"],
                  ["Économique", "Croissance, inflation, taux d’intérêt, pouvoir d’achat"],
                  ["Socioculturel", "Démographie, modes de vie, attentes des consommateurs"],
                  ["Technologique", "Innovations, numérique, intelligence artificielle"],
                  ["Écologique", "Changement climatique, réglementation environnementale, ressources"],
                  ["Légal", "Droit du travail, normes, protection des données"]
                ] }
              ]
            },
            {
              titre: "Le diagnostic SWOT",
              blocs: [
                { t: "p", x: "Issu du modèle LCAG de la Harvard Business School (Learned, Christensen, Andrews, Guth, 1965), il croise le diagnostic interne et le diagnostic externe." },
                { t: "tableau", entetes: ["", "Positif", "Négatif"], lignes: [
                  ["Interne (l’entreprise)", "Forces (Strengths)", "Faiblesses (Weaknesses)"],
                  ["Externe (l’environnement)", "Opportunités (Opportunities)", "Menaces (Threats)"]
                ] },
                { t: "p", x: "La stratégie cherche à s’appuyer sur les forces pour saisir les opportunités et à corriger les faiblesses qui exposent aux menaces." }
              ]
            },
            {
              titre: "Porter",
              blocs: [
                { t: "h", x: "Les cinq forces de la concurrence (1979)" },
                { t: "p", x: "Michael Porter explique que la rentabilité d’un secteur dépend de cinq forces : l’intensité de la rivalité entre concurrents, la menace de nouveaux entrants, la menace des produits de substitution, le pouvoir de négociation des clients et celui des fournisseurs. Le rôle des pouvoirs publics est parfois ajouté comme sixième force." },
                { t: "h", x: "Les stratégies génériques (1980)" },
                { t: "dl", items: [
                  ["Domination par les coûts", "Produire moins cher que les concurrents pour pratiquer des prix bas ou dégager une marge plus forte."],
                  ["Différenciation", "Proposer une offre perçue comme unique (qualité, marque, service) pour laquelle le client accepte de payer plus."],
                  ["Focalisation", "Se concentrer sur un segment de marché étroit, par les coûts ou par la différenciation."]
                ] },
                { t: "h", x: "La chaîne de valeur (1985)" },
                { t: "p", x: "L’entreprise est découpée en activités principales (logistique d’approvisionnement, production, logistique de distribution, commercialisation, services) et activités de soutien (infrastructure, ressources humaines, développement technologique, achats). L’analyse repère les activités qui créent un avantage concurrentiel." }
              ]
            },
            {
              titre: "Choisir ses activités",
              blocs: [
                { t: "h", x: "La matrice du Boston Consulting Group (vers 1970)" },
                { t: "p", x: "Chaque activité est placée selon le taux de croissance de son marché et sa part de marché relative." },
                { t: "tableau", entetes: ["Activité", "Situation", "Recommandation"], lignes: [
                  ["Vedette", "Forte croissance, forte part de marché", "Investir pour maintenir la position"],
                  ["Vache à lait", "Faible croissance, forte part de marché", "Rentabiliser : elle finance les autres activités"],
                  ["Dilemme", "Forte croissance, faible part de marché", "Investir massivement ou abandonner"],
                  ["Poids mort", "Faible croissance, faible part de marché", "Abandonner ou maintenir sans investir"]
                ] },
                { t: "h", x: "La matrice d’Ansoff (1957)" },
                { t: "tableau", entetes: ["", "Produits actuels", "Produits nouveaux"], lignes: [
                  ["Marchés actuels", "Pénétration du marché", "Développement de produits"],
                  ["Marchés nouveaux", "Développement de marchés", "Diversification"]
                ] }
              ]
            }
          ]
        },
        {
          id: "qualite",
          titre: "Qualité et conduite du changement",
          intro: "Améliorer en continu, produire sans gaspillage et faire accepter les transformations.",
          sections: [
            {
              titre: "La qualité",
              blocs: [
                { t: "dl", items: [
                  ["La roue de Deming (PDCA)", "Popularisée par W. Edwards Deming à partir des travaux de Walter Shewhart : Plan (planifier), Do (réaliser), Check (vérifier), Act (agir pour corriger et améliorer). Le cycle recommence sans fin."],
                  ["Le kaizen", "Démarche japonaise d’amélioration continue par petits pas, à laquelle participent tous les salariés. Masaaki Imai l’a fait connaître en Occident en 1986."],
                  ["Le système de production Toyota", "Développé par Taiichi Ohno : juste-à-temps (produire ce qui est demandé, quand c’est demandé), jidoka (arrêter la production dès qu’un défaut apparaît) et chasse aux gaspillages."],
                  ["Le lean management", "Terme diffusé en 1990 par le livre The Machine That Changed the World (Womack, Jones et Roos), qui étudie le modèle Toyota. Le lean vise à supprimer tout ce qui n’apporte pas de valeur au client."],
                  ["Les normes ISO 9001", "Elles définissent les exigences d’un système de management de la qualité. Une entreprise peut être certifiée par un organisme indépendant."]
                ] }
              ]
            },
            {
              titre: "Conduire le changement",
              blocs: [
                { t: "p", x: "Kurt Lewin (1947) décrit le changement en trois temps : décristallisation (remettre en cause les habitudes), déplacement (mettre en place les nouvelles pratiques) et recristallisation (les stabiliser)." },
                { t: "p", x: "John Kotter (Leading Change, 1996) observe que beaucoup de transformations échouent et propose huit étapes." },
                { t: "tableau", entetes: ["Étape", "Action"], lignes: [
                  ["1", "Créer un sentiment d’urgence"],
                  ["2", "Former une coalition de personnes influentes"],
                  ["3", "Construire une vision et une stratégie"],
                  ["4", "Communiquer la vision"],
                  ["5", "Lever les obstacles et donner aux équipes les moyens d’agir"],
                  ["6", "Obtenir des victoires rapides et visibles"],
                  ["7", "Consolider les progrès pour aller plus loin"],
                  ["8", "Ancrer les changements dans la culture de l’entreprise"]
                ] },
                { t: "p", x: "Face au changement, les salariés peuvent résister par peur de perdre leurs compétences, leur statut ou leurs repères. Informer tôt, expliquer les raisons, associer les personnes concernées et former réduisent ces résistances." }
              ]
            },
            {
              titre: "L’organisation apprenante",
              blocs: [
                { t: "p", x: "Peter Senge (The Fifth Discipline, 1990) décrit l’organisation qui apprend en permanence grâce à cinq disciplines : la maîtrise personnelle, les modèles mentaux, la vision partagée, l’apprentissage en équipe et la pensée systémique, qui relie les quatre autres." }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "pratique",
      titre: "Le management en pratique",
      modules: [
        {
          id: "equipe",
          titre: "Animer une équipe",
          intro: "Fixer des objectifs, déléguer, conduire une réunion, donner un retour et gérer les conflits.",
          sections: [
            {
              titre: "Fixer des objectifs",
              blocs: [
                { t: "p", x: "Un objectif bien formulé répond aux critères SMART, proposés par George Doran en 1981." },
                { t: "tableau", entetes: ["Critère", "Question à se poser"], lignes: [
                  ["Spécifique", "L’objectif est-il précis et compréhensible sans explication ?"],
                  ["Mesurable", "Avec quel indicateur saura-t-on qu’il est atteint ?"],
                  ["Atteignable", "Est-il accepté par le collaborateur et à sa portée ?"],
                  ["Réaliste", "Les moyens (temps, budget, outils) sont-ils suffisants ?"],
                  ["Temporellement défini", "Quelle est l’échéance ?"]
                ] },
                { t: "p", x: "Exemple : « augmenter les ventes » devient « porter le chiffre d’affaires mensuel de la boutique de 40 000 € à 46 000 € d’ici le 30 juin, grâce à deux opérations commerciales »." }
              ]
            },
            {
              titre: "Déléguer",
              blocs: [
                { t: "p", x: "Déléguer, c’est confier une mission à un collaborateur avec l’autorité nécessaire pour la mener, tout en restant responsable du résultat. La délégation fait gagner du temps au manager et développe les compétences de l’équipe." },
                { t: "liste", items: [
                  "Choisir la mission et la personne selon ses compétences et sa charge de travail.",
                  "Préciser l’objectif, le résultat attendu, les moyens, les limites de décision et l’échéance.",
                  "Convenir des points d’étape, sans reprendre la main à chaque difficulté.",
                  "Faire le bilan et reconnaître le travail accompli."
                ] }
              ]
            },
            {
              titre: "Conduire une réunion",
              blocs: [
                { t: "liste", items: [
                  "Avant : définir l’objectif (informer, décider, trouver des idées), inviter uniquement les personnes utiles, envoyer l’ordre du jour.",
                  "Pendant : rappeler l’objectif et la durée, faire circuler la parole, tenir le temps, reformuler les décisions.",
                  "Après : envoyer un compte rendu court avec les décisions, les actions, leurs responsables et leurs échéances."
                ] }
              ]
            },
            {
              titre: "Donner un retour",
              blocs: [
                { t: "p", x: "Un retour utile porte sur des faits observés, et non sur la personne. Il est donné rapidement, en privé lorsqu’il est critique. La méthode DESC aide à formuler une critique sans blesser." },
                { t: "tableau", entetes: ["Étape", "Contenu", "Exemple"], lignes: [
                  ["Décrire", "Les faits, sans jugement", "Le rapport mensuel est arrivé hier avec trois jours de retard."],
                  ["Exprimer", "Les conséquences et ce que l’on ressent", "Je n’ai pas pu préparer le comité de direction et j’en suis gêné."],
                  ["Suggérer", "Une solution, en demandant l’avis de l’autre", "Comment pourrais-tu l’envoyer à la date prévue ? As-tu besoin d’aide sur une partie ?"],
                  ["Conclure", "Les bénéfices pour chacun", "Nous aurons ainsi le temps d’en discuter avant la réunion."]
                ] }
              ]
            },
            {
              titre: "La vie d’une équipe",
              blocs: [
                { t: "p", x: "Bruce Tuckman (1965) décrit les étapes par lesquelles passe une équipe : constitution (forming), tensions (storming), normalisation (norming) et performance (performing). Une phase de dissolution (adjourning) a été ajoutée en 1977. Les tensions sont une étape normale : le manager aide l’équipe à la traverser en clarifiant les rôles et les règles." },
                { t: "p", x: "Meredith Belbin a observé que les équipes efficaces réunissent des profils complémentaires : celui qui propose des idées, celui qui organise, celui qui va au bout des détails, celui qui coordonne, celui qui apaise les tensions, etc. Une équipe composée uniquement de profils semblables fonctionne moins bien." }
              ]
            },
            {
              titre: "Gérer les conflits",
              blocs: [
                { t: "p", x: "Le modèle de Thomas et Kilmann (1974) décrit cinq attitudes, selon que l’on cherche à satisfaire ses propres intérêts ou ceux de l’autre." },
                { t: "tableau", entetes: ["Attitude", "Description", "Utile quand…"], lignes: [
                  ["Compétition", "Imposer sa solution", "Une décision rapide et impopulaire s’impose"],
                  ["Collaboration", "Chercher une solution qui satisfait tout le monde", "L’enjeu est important pour les deux parties"],
                  ["Compromis", "Chacun fait la moitié du chemin", "Le temps manque et les forces sont équilibrées"],
                  ["Évitement", "Repousser le conflit", "Le sujet est mineur ou les esprits doivent se calmer"],
                  ["Accommodation", "Céder à l’autre", "L’enjeu compte davantage pour l’autre que pour soi"]
                ] }
              ]
            }
          ]
        },
        {
          id: "recruter",
          titre: "Recruter, intégrer, évaluer",
          intro: "Les étapes d’un recrutement réussi, l’accueil du nouvel arrivant et le suivi des collaborateurs.",
          sections: [
            {
              titre: "Le processus de recrutement",
              blocs: [
                { t: "tableau", entetes: ["Étape", "Contenu"], lignes: [
                  ["Analyser le besoin", "Remplacement ou création de poste ? Une réorganisation, une formation ou un recours à un prestataire suffiraient-ils ?"],
                  ["Définir le poste et le profil", "Fiche de poste (missions, rattachement, conditions) et profil (compétences, expérience, qualités)."],
                  ["Rédiger et diffuser l’annonce", "Intitulé clair, missions, profil, rémunération, lieu, type de contrat. Diffusion sur les sites d’emploi, les réseaux, auprès de France Travail ou d’un cabinet, ou en interne."],
                  ["Présélectionner", "Tri des candidatures selon les critères du profil, entretien téléphonique."],
                  ["Évaluer", "Entretiens structurés (mêmes questions pour tous les candidats), mises en situation, tests."],
                  ["Décider et proposer", "Comparaison des candidats sur les critères fixés au départ, prise de références avec l’accord du candidat, proposition d’embauche."]
                ] },
                { t: "note", x: "Les questions posées doivent porter uniquement sur les compétences liées au poste. Les règles de non-discrimination et les formalités d’embauche sont détaillées dans le cours de droit du travail." }
              ]
            },
            {
              titre: "Intégrer le nouvel arrivant",
              blocs: [
                { t: "p", x: "Une part importante des départs a lieu pendant les premiers mois. Une intégration préparée, souvent appelée onboarding, réduit ce risque." },
                { t: "liste", items: [
                  "Avant l’arrivée : poste de travail, accès informatiques et badge prêts, équipe prévenue.",
                  "Le premier jour : accueil par le manager, visite, présentation de l’équipe, des règles de sécurité et des outils.",
                  "Les premières semaines : un référent ou parrain pour répondre aux questions, un programme de formation.",
                  "Avant la fin de la période d’essai : un entretien pour faire le point dans les deux sens."
                ] }
              ]
            },
            {
              titre: "Suivre et développer les collaborateurs",
              blocs: [
                { t: "dl", items: [
                  ["L’entretien annuel d’évaluation", "Bilan de l’année écoulée (objectifs atteints ou non, et pourquoi), objectifs de l’année suivante, besoins de formation. Il n’est pas imposé par la loi mais pratiqué dans la plupart des entreprises."],
                  ["L’entretien de parcours professionnel", "Obligatoire, il porte sur l’évolution professionnelle et non sur l’évaluation (voir le cours de droit du travail)."],
                  ["La gestion des emplois et des parcours professionnels (GEPP)", "Anticipe les besoins en compétences de l’entreprise pour former, recruter ou faire évoluer les salariés en conséquence. La négociation sur ce sujet est obligatoire dans les entreprises d’au moins 300 salariés."],
                  ["La reconnaissance", "Remercier, souligner une réussite devant l’équipe, confier une mission valorisante : des leviers qui ne coûtent rien et qui comptent parmi les facteurs moteurs décrits par Herzberg."]
                ] }
              ]
            }
          ]
        },
        {
          id: "pilotage",
          titre: "Piloter l’activité",
          intro: "Tableaux de bord, indicateurs, priorités et organisation des projets.",
          sections: [
            {
              titre: "Le tableau de bord",
              blocs: [
                { t: "p", x: "Le tableau de bord rassemble un petit nombre d’indicateurs clés (KPI, key performance indicators) que le manager suit régulièrement pour vérifier que l’activité avance vers les objectifs et agir vite en cas d’écart. Il est différent du reporting, qui rend compte à la direction." },
                { t: "tableau", entetes: ["Domaine", "Exemples d’indicateurs"], lignes: [
                  ["Commercial", "Chiffre d’affaires, nombre de nouveaux clients, panier moyen, taux de transformation des devis"],
                  ["Financier", "Marge brute, excédent brut d’exploitation, trésorerie, délai de paiement des clients"],
                  ["Production et qualité", "Quantités produites, taux de défauts, délais de livraison, taux de réclamations"],
                  ["Ressources humaines", "Effectif, absentéisme, turnover, heures de formation"]
                ] },
                { t: "formule", x: "Écart = Réalisé − Objectif ; Taux de réalisation = Réalisé ÷ Objectif × 100" },
                { t: "p", x: "Les indicateurs financiers et leurs formules sont détaillés dans l’onglet Documents financiers (ratios, soldes intermédiaires de gestion)." }
              ]
            },
            {
              titre: "Gérer les priorités",
              blocs: [
                { t: "p", x: "La matrice d’Eisenhower classe les tâches selon deux critères : l’urgence et l’importance." },
                { t: "tableau", entetes: ["", "Urgent", "Pas urgent"], lignes: [
                  ["Important", "Faire tout de suite", "Planifier"],
                  ["Pas important", "Déléguer", "Abandonner"]
                ] },
                { t: "p", x: "Les tâches importantes mais pas urgentes (préparer un projet, former un collaborateur) sont souvent repoussées alors que ce sont elles qui préparent l’avenir." }
              ]
            },
            {
              titre: "Organiser un projet",
              blocs: [
                { t: "dl", items: [
                  ["La matrice RACI", "Pour chaque tâche, elle indique qui réalise (Responsible), qui valide et rend des comptes (Accountable, une seule personne), qui est consulté (Consulted) et qui est informé (Informed). Elle évite les tâches sans responsable et les doublons."],
                  ["Le diagramme de Gantt", "Conçu par Henry Gantt au début du XXe siècle, il représente les tâches sous forme de barres sur une échelle de temps, avec leurs dépendances. Il permet de suivre l’avancement et d’identifier les tâches dont le retard décale tout le projet."],
                  ["Les méthodes agiles", "Le projet avance par cycles courts (deux à quatre semaines en général) qui livrent chacun une partie utilisable, avec des ajustements réguliers selon les retours du client. Scrum est la méthode agile la plus répandue."]
                ] }
              ]
            }
          ]
        },
        {
          id: "tendances",
          titre: "Responsabilité sociale et nouvelles organisations",
          intro: "Les attentes nouvelles envers l’entreprise et les formes d’organisation qui remettent en cause la hiérarchie traditionnelle.",
          sections: [
            {
              titre: "La responsabilité sociétale des entreprises (RSE)",
              blocs: [
                { t: "p", x: "La RSE est la prise en compte par l’entreprise des conséquences de son activité sur la société et l’environnement, au-delà de ses obligations légales. La norme ISO 26000 (2010) en définit les lignes directrices." },
                { t: "dl", items: [
                  ["L’intérêt social élargi", "Depuis la loi PACTE (2019), le Code civil prévoit que la société est gérée dans son intérêt social, en prenant en considération les enjeux sociaux et environnementaux de son activité (article 1833)."],
                  ["La raison d’être", "Les statuts peuvent préciser les principes que la société se donne et pour lesquels elle affecte des moyens (article 1835 du Code civil)."],
                  ["La société à mission", "Elle inscrit dans ses statuts une raison d’être et des objectifs sociaux ou environnementaux, dont l’exécution est suivie par un comité de mission et vérifiée par un organisme indépendant."],
                  ["Le reporting de durabilité", "Les grandes entreprises publient des informations sur leurs impacts environnementaux et sociaux, en application de la directive européenne CSRD. Son champ et son calendrier ont été revus par l’Union européenne en 2025."]
                ] }
              ]
            },
            {
              titre: "Qualité de vie et des conditions de travail",
              blocs: [
                { t: "p", x: "La qualité de vie et des conditions de travail (QVCT) regroupe tout ce qui permet de concilier l’amélioration des conditions de travail des salariés et la performance de l’entreprise : contenu du travail, relations, équilibre entre vie professionnelle et vie personnelle, prévention des risques psychosociaux. Elle fait l’objet d’une négociation obligatoire dans les entreprises où existe un délégué syndical." },
                { t: "h", x: "Le télétravail" },
                { t: "p", x: "Il est mis en place par accord collectif, par une charte de l’employeur après avis du CSE ou, à défaut, par accord entre l’employeur et le salarié (article L. 1222-9 du Code du travail). Manager à distance demande de fixer des objectifs clairs, d’organiser des points réguliers, de garder des moments collectifs et de respecter le droit à la déconnexion." }
              ]
            },
            {
              titre: "Les organisations moins hiérarchiques",
              blocs: [
                { t: "dl", items: [
                  ["L’entreprise libérée", "Concept diffusé par Isaac Getz et Brian Carney (Liberté & Cie, 2009) : la direction supprime une grande partie des contrôles et des échelons hiérarchiques et fait confiance aux salariés pour prendre les décisions qui concernent leur travail. L’entreprise FAVI, fonderie picarde dirigée par Jean-François Zobrist, est l’exemple français le plus cité."],
                  ["L’holacratie", "Créée par Brian Robertson en 2007 : l’organisation est découpée en cercles et en rôles, et l’autorité est répartie selon une constitution écrite plutôt que par la hiérarchie."],
                  ["Le management par projet et les organisations matricielles", "Les salariés dépendent à la fois d’un responsable de métier et d’un chef de projet."]
                ] },
                { t: "note", x: "Ces modèles ont aussi leurs limites : flou sur les responsabilités, charge de coordination, pression du groupe, difficulté à les maintenir après le départ du dirigeant qui les a lancés. Ils conviennent mieux à certaines entreprises qu’à d’autres, ce que rappellent les théories de la contingence." }
              ]
            }
          ]
        }
      ]
    }
  ]
};
