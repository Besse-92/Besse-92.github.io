/* ==========================================================================
   Cours de droit : partie 2, droit du travail.
   Montants et règles vérifiés au 4 décembre 2026.
   ========================================================================== */
window.COURS = window.COURS || {};
window.COURS.droit.parties.push({
  id: "travail",
  titre: "Droit du travail",
  modules: [
    {
      id: "sources",
      titre: "Les règles et les acteurs",
      intro: "D’où viennent les règles qui s’appliquent à un salarié, et qui les fait respecter.",
      sections: [
        {
          titre: "Les sources du droit du travail",
          blocs: [
            { t: "dl", items: [
              ["Le Code du travail", "Il fixe les règles minimales : durée du travail, salaire minimum, congés, rupture du contrat, santé et sécurité."],
              ["La convention collective de branche", "Négociée par les syndicats et les organisations patronales d’un secteur (Syntec, commerce de détail, hôtellerie-restauration…). Elle fixe notamment les salaires minima, les classifications et souvent des règles plus favorables. Elle est mentionnée sur le bulletin de paie."],
              ["L’accord d’entreprise", "Négocié dans l’entreprise. Depuis les ordonnances de 2017, il prime sur l’accord de branche dans de nombreux domaines (organisation du temps de travail, primes), sauf dans ceux que la loi réserve à la branche."],
              ["Le contrat de travail", "Il précise la situation de chaque salarié : poste, rémunération, durée du travail, lieu."],
              ["Les usages et le règlement intérieur", "Pratiques constantes de l’entreprise (une prime versée chaque année) et règles de discipline, d’hygiène et de sécurité."]
            ] },
            { t: "p", x: "Quand plusieurs règles s’appliquent, il faut d’abord identifier le domaine concerné : selon les sujets, c’est la branche ou l’entreprise qui a le dernier mot. Le contrat de travail ne peut pas être moins favorable que la convention collective applicable." }
          ]
        },
        {
          titre: "Les acteurs",
          blocs: [
            { t: "dl", items: [
              ["L’inspection du travail", "Contrôle l’application du droit du travail, peut dresser des procès-verbaux et conseille employeurs et salariés. Elle dépend des DREETS (directions régionales de l’économie, de l’emploi, du travail et des solidarités)."],
              ["Le conseil de prud’hommes", "Juge les litiges individuels entre employeur et salarié. La procédure commence par une phase de conciliation, puis un jugement. Les conseillers sont des juges non professionnels issus des employeurs et des salariés."],
              ["Le comité social et économique (CSE)", "Représente les salariés dans les entreprises d’au moins 11 salariés (voir le module Santé, sécurité et vie collective)."],
              ["Le service de prévention et de santé au travail", "Assure le suivi médical des salariés et conseille l’employeur sur les risques."],
              ["L’URSSAF", "Recouvre les cotisations sociales et reçoit les déclarations d’embauche."]
            ] }
          ]
        },
        {
          titre: "Le contrat de travail",
          blocs: [
            { t: "p", x: "Le contrat de travail existe dès que trois éléments sont réunis : une prestation de travail, une rémunération et un lien de subordination, c’est-à-dire le pouvoir de l’employeur de donner des ordres, d’en contrôler l’exécution et de sanctionner les manquements. Peu importe le nom donné au contrat : un faux travailleur indépendant peut être requalifié en salarié par le juge." }
          ]
        },
        {
          titre: "Sources officielles",
          blocs: [
            { t: "sources", items: [
              ["Code du travail (Légifrance)", "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006072050/"],
              ["Code du travail numérique : trouver sa convention collective", "https://code.travail.gouv.fr/outils/convention-collective"]
            ] }
          ]
        }
      ]
    },
    {
      id: "embauche",
      titre: "Recruter et embaucher",
      intro: "Choisir le bon contrat, faire les déclarations obligatoires et réussir la période d’essai.",
      sections: [
        {
          titre: "Recruter sans discriminer",
          blocs: [
            { t: "p", x: "Aucune candidature ne peut être écartée en raison de l’origine, du sexe, de l’âge, de la situation de famille, de la grossesse, de l’état de santé, du handicap, des opinions, de l’activité syndicale, de l’apparence physique, du lieu de résidence ou d’un autre motif interdit par l’article L. 1132-1 du Code du travail. Les questions posées en entretien doivent servir uniquement à apprécier les compétences du candidat." }
          ]
        },
        {
          titre: "Les contrats",
          blocs: [
            { t: "dl", items: [
              ["Le CDI", "Contrat à durée indéterminée : la forme normale de la relation de travail. Il peut être conclu à temps plein ou à temps partiel. L’écrit n’est pas obligatoire pour un CDI à temps plein, mais l’employeur doit remettre au salarié les informations essentielles sur la relation de travail."],
              ["Le CDD", "Contrat à durée déterminée, réservé à des cas précis : remplacement d’un salarié absent, accroissement temporaire d’activité, emploi saisonnier ou d’usage. Il ne peut pas pourvoir durablement un emploi lié à l’activité normale et permanente de l’entreprise."],
              ["Le temps partiel", "Durée inférieure à la durée légale ou conventionnelle. La durée minimale est de 24 heures par semaine, sauf exceptions (demande du salarié, accord de branche). Le contrat est obligatoirement écrit."],
              ["L’intérim", "Le salarié est employé par une entreprise de travail temporaire et mis à disposition d’une entreprise utilisatrice, dans les mêmes cas de recours que le CDD."],
              ["L’alternance", "Contrat d’apprentissage ou de professionnalisation : le salarié se forme dans un établissement et dans l’entreprise. Des aides publiques à l’embauche existent ; leur montant change souvent."]
            ] },
            { t: "h", x: "Les règles du CDD" },
            { t: "tableau", entetes: ["Point", "Règle générale"], lignes: [
              ["Forme", "Écrit obligatoire, avec le motif précis du recours, remis au salarié dans les deux jours ouvrables suivant l’embauche. Sans écrit, le contrat est réputé à durée indéterminée."],
              ["Durée maximale", "18 mois, renouvellements compris, dans le cas général. Des durées différentes s’appliquent à certains motifs."],
              ["Renouvellements", "Deux au plus, sauf autre nombre fixé par accord de branche."],
              ["Fin du contrat", "Indemnité de fin de contrat de 10 % de la rémunération brute totale, sauf exceptions (emploi saisonnier, CDI proposé à l’issue du contrat, rupture anticipée à l’initiative du salarié)."],
              ["Succession de contrats", "Un délai de carence s’applique en principe avant de conclure un nouveau CDD sur le même poste."],
              ["Interdictions", "Remplacer un salarié gréviste, effectuer certains travaux dangereux."]
            ] }
          ]
        },
        {
          titre: "Les formalités d’embauche",
          blocs: [
            { t: "tableau", entetes: ["Formalité", "Quand"], lignes: [
              ["Déclaration préalable à l’embauche (DPAE) à l’URSSAF", "Dans les huit jours qui précèdent l’embauche, au plus tard avant la prise de poste"],
              ["Inscription au registre unique du personnel", "Dès l’arrivée du salarié"],
              ["Visite d’information et de prévention", "Dans les trois mois suivant la prise de poste (avant l’affectation pour certains postes à risques)"],
              ["Adhésion à la complémentaire santé collective", "Dès l’embauche : l’employeur finance au moins la moitié de la cotisation"],
              ["Affiliation aux caisses de retraite complémentaire et de prévoyance", "Selon la convention collective"]
            ] }
          ]
        },
        {
          titre: "La période d’essai",
          blocs: [
            { t: "p", x: "Elle permet à l’employeur d’évaluer les compétences du salarié et au salarié de vérifier que le poste lui convient. Elle doit être prévue par écrit dans le contrat ou la lettre d’engagement." },
            { t: "tableau", entetes: ["Catégorie (CDI)", "Durée maximale", "Avec renouvellement"], lignes: [
              ["Ouvriers et employés", "2 mois", "4 mois"],
              ["Agents de maîtrise et techniciens", "3 mois", "6 mois"],
              ["Cadres", "4 mois", "8 mois"]
            ] },
            { t: "p", x: "Le renouvellement n’est possible qu’une fois, s’il est prévu par un accord de branche étendu et par le contrat, et avec l’accord exprès du salarié. Pour un CDD, l’essai est limité à un jour par semaine de contrat, dans la limite de deux semaines pour un contrat de six mois au plus et d’un mois au-delà." },
            { t: "p", x: "Chaque partie peut rompre l’essai sans motif, en respectant un délai de prévenance. Celui de l’employeur va de 24 heures (moins de 8 jours de présence) à un mois (plus de 3 mois de présence). La rupture ne doit pas être discriminatoire ni sans lien avec les compétences du salarié." }
          ]
        },
        {
          titre: "Sources officielles",
          blocs: [
            { t: "sources", items: [
              ["Déclaration préalable à l’embauche (URSSAF)", "https://www.urssaf.fr/accueil/employeur/embaucher-gerer-salaries/embaucher-salarie/declaration-prealable-embauche.html"],
              ["Contrat de travail : les règles (Code du travail numérique)", "https://code.travail.gouv.fr/"]
            ] }
          ]
        }
      ]
    },
    {
      id: "temps",
      titre: "Temps de travail et congés",
      intro: "Durées maximales, heures supplémentaires, repos et congés payés.",
      sections: [
        {
          titre: "La durée du travail",
          blocs: [
            { t: "tableau", entetes: ["Règle", "Limite"], lignes: [
              ["Durée légale", "35 heures par semaine. Ce n’est pas un maximum : au-delà, les heures sont des heures supplémentaires."],
              ["Durée quotidienne maximale", "10 heures, sauf dérogations"],
              ["Durée hebdomadaire maximale", "48 heures sur une semaine, 44 heures en moyenne sur 12 semaines consécutives"],
              ["Pause", "20 minutes consécutives dès 6 heures de travail"],
              ["Repos quotidien", "11 heures consécutives"],
              ["Repos hebdomadaire", "24 heures, plus les 11 heures de repos quotidien, soit 35 heures consécutives ; en principe le dimanche"]
            ] }
          ]
        },
        {
          titre: "Les heures supplémentaires",
          blocs: [
            { t: "p", x: "Les heures accomplies au-delà de 35 heures par semaine, à la demande ou avec l’accord de l’employeur, sont majorées. À défaut d’accord collectif, la majoration est de 25 % pour les huit premières heures (de la 36e à la 43e) et de 50 % au-delà. Un accord d’entreprise ou de branche peut prévoir un taux différent, d’au moins 10 %." },
            { t: "formule", x: "Heure supplémentaire à 25 % = Taux horaire brut × 1,25" },
            { t: "p", x: "Le contingent annuel d’heures supplémentaires est fixé par accord ou, à défaut, à 220 heures par salarié. Au-delà, chaque heure ouvre droit à une contrepartie obligatoire en repos. Les cadres au forfait jours ne décomptent pas leurs heures mais un nombre de jours travaillés dans l’année, au plus 218 jours en principe." }
          ]
        },
        {
          titre: "Les congés payés",
          blocs: [
            { t: "p", x: "Le salarié acquiert 2,5 jours ouvrables de congés par mois de travail effectif, soit 30 jours ouvrables (cinq semaines) par an. Depuis la loi du 22 avril 2024, un salarié en arrêt pour maladie non professionnelle acquiert aussi des congés : 2 jours ouvrables par mois, dans la limite de 24 jours par période. En cas d’accident du travail ou de maladie professionnelle, l’acquisition reste de 2,5 jours par mois." },
            { t: "p", x: "L’employeur fixe l’ordre des départs après avis du CSE. Le salarié doit prendre au moins 12 jours ouvrables continus entre le 1er mai et le 31 octobre. Pendant les congés, il perçoit une indemnité égale au plus favorable de deux calculs : le maintien du salaire ou le dixième de la rémunération brute de la période de référence." },
            { t: "h", x: "Les jours fériés" },
            { t: "p", x: "Il existe 11 jours fériés légaux. Seul le 1er mai est obligatoirement chômé et payé pour tous les salariés, sauf dans les établissements qui ne peuvent interrompre leur activité. Pour les autres jours, tout dépend de l’accord collectif ou de la décision de l’employeur." }
          ]
        }
      ]
    },
    {
      id: "remuneration",
      titre: "Rémunération",
      intro: "Salaire minimum, bulletin de paie, cotisations et égalité de rémunération.",
      sections: [
        {
          titre: "Le salaire minimum",
          blocs: [
            { t: "p", x: "Le SMIC est revalorisé au moins chaque 1er janvier, et en cours d’année si l’inflation dépasse 2 %. Depuis le 1er juin 2026, il s’élève à 12,31 € brut de l’heure, soit 1 867,02 € brut par mois pour 35 heures par semaine." },
            { t: "formule", x: "SMIC mensuel = 12,31 € × 151,67 heures = 1 867,02 € brut" },
            { t: "p", x: "Les 151,67 heures correspondent à 35 heures × 52 semaines ÷ 12 mois. La convention collective fixe souvent des salaires minima supérieurs au SMIC selon le niveau du poste : c’est le plus élevé des deux qui s’applique." }
          ]
        },
        {
          titre: "Du brut au net",
          blocs: [
            { t: "dl", items: [
              ["Salaire brut", "Montant fixé au contrat, avant toute retenue."],
              ["Cotisations salariales", "Retenues sur le brut : vieillesse, retraite complémentaire, CSG et CRDS notamment. Elles représentent environ 20 à 25 % du brut pour un salarié non cadre."],
              ["Salaire net", "Brut moins les cotisations salariales."],
              ["Prélèvement à la source", "Impôt sur le revenu retenu par l’employeur selon le taux transmis par l’administration fiscale."],
              ["Net à payer", "Somme effectivement versée au salarié."],
              ["Cotisations patronales", "Payées par l’employeur en plus du brut : maladie, famille, chômage, accidents du travail, retraite complémentaire. Des réductions générales s’appliquent sur les bas salaires."],
              ["Coût total employeur", "Brut plus cotisations patronales, moins les réductions."]
            ] },
            { t: "p", x: "Certaines cotisations sont calculées dans la limite du plafond de la sécurité sociale, fixé pour 2026 à 4 005 € par mois et 48 060 € par an. Les écritures comptables de la paie sont présentées dans le module Comptabilité, Salaires." }
          ]
        },
        {
          titre: "Le bulletin de paie et l’égalité",
          blocs: [
            { t: "p", x: "L’employeur remet un bulletin de paie à chaque versement de salaire, sur papier ou sous forme électronique sauf opposition du salarié. Il mentionne notamment la convention collective, la période, les heures, le brut, les cotisations, le net et le montant de l’impôt prélevé à la source." },
            { t: "p", x: "À travail égal ou de valeur égale, la rémunération doit être égale entre les femmes et les hommes. Les entreprises d’au moins 50 salariés publient chaque année, au plus tard le 1er mars, leur index de l’égalité professionnelle. Un projet de loi présenté en septembre 2026 pour transposer la directive européenne sur la transparence des rémunérations prévoit de refondre cet index et de renforcer l’information sur les salaires dès le recrutement." },
            { t: "sources", items: [
              ["Montant du SMIC (service-public.gouv.fr)", "https://www.service-public.gouv.fr/particuliers/vosdroits/F2300"],
              ["Plafond de la sécurité sociale (URSSAF)", "https://www.urssaf.fr/accueil/outils-documentation/taux-baremes/plafonds-securite-sociale.html"]
            ] }
          ]
        }
      ]
    },
    {
      id: "collectif",
      titre: "Santé, sécurité et vie collective",
      intro: "Les obligations de l’employeur envers la santé des salariés, la représentation du personnel et le suivi des carrières.",
      sections: [
        {
          titre: "Santé et sécurité",
          blocs: [
            { t: "p", x: "L’employeur prend les mesures nécessaires pour assurer la sécurité et protéger la santé physique et mentale des salariés (article L. 4121-1 du Code du travail). Il doit évaluer les risques et agir pour les éviter, pas seulement réparer les dommages." },
            { t: "dl", items: [
              ["Le document unique d’évaluation des risques professionnels (DUERP)", "Obligatoire dès le premier salarié. Il recense les risques de chaque unité de travail et le plan d’actions. Il est mis à jour au moins chaque année dans les entreprises d’au moins 11 salariés, et à chaque changement important."],
              ["Le harcèlement", "Le harcèlement moral et le harcèlement sexuel sont interdits et sanctionnés pénalement. L’employeur doit les prévenir, y mettre fin et sanctionner leurs auteurs. Un référent harcèlement sexuel est désigné par le CSE, et par l’employeur dans les entreprises d’au moins 250 salariés."],
              ["Le droit de retrait", "Un salarié qui a un motif raisonnable de penser qu’une situation présente un danger grave et imminent peut se retirer, après avoir alerté l’employeur, sans sanction ni retenue de salaire."]
            ] }
          ]
        },
        {
          titre: "Les seuils d’effectif",
          blocs: [
            { t: "tableau", entetes: ["Effectif", "Principales obligations supplémentaires"], lignes: [
              ["Dès 1 salarié", "DPAE, registre du personnel, DUERP, affichages obligatoires, complémentaire santé"],
              ["11 salariés", "Élection d’un CSE (si le seuil est atteint pendant 12 mois consécutifs), mise à jour annuelle du DUERP"],
              ["50 salariés", "Règlement intérieur, CSE aux attributions économiques élargies, index de l’égalité professionnelle, participation aux résultats, plan de prévention du harcèlement renforcé"],
              ["250 salariés", "Référent harcèlement désigné par l’employeur, obligations renforcées sur l’emploi des seniors et la formation"]
            ] },
            { t: "p", x: "Pour de nombreuses obligations, un seuil n’est considéré comme franchi que s’il est atteint pendant cinq années civiles consécutives (règle issue de la loi PACTE de 2019)." }
          ]
        },
        {
          titre: "Le comité social et économique (CSE)",
          blocs: [
            { t: "p", x: "Le CSE est élu par les salariés pour quatre ans en principe. Dans les entreprises de 11 à 49 salariés, il présente les réclamations individuelles et collectives et contribue à la prévention des risques. À partir de 50 salariés, il est informé et consulté sur la marche de l’entreprise (orientations stratégiques, situation économique, politique sociale), dispose d’un budget de fonctionnement et d’un budget pour les activités sociales et culturelles." }
          ]
        },
        {
          titre: "Carrière et formation",
          blocs: [
            { t: "p", x: "Depuis la loi du 24 octobre 2025 sur l’emploi des salariés expérimentés, l’entretien de parcours professionnel remplace l’entretien professionnel. Il porte sur les perspectives d’évolution du salarié, ses compétences et ses besoins de formation. Il a lieu en principe tous les quatre ans, avec un bilan récapitulatif tous les huit ans. Il ne se confond pas avec l’entretien annuel d’évaluation, qui n’est pas obligatoire." },
            { t: "p", x: "Chaque salarié dispose d’un compte personnel de formation (CPF), alimenté en euros chaque année, qu’il mobilise pour suivre une formation certifiante." }
          ]
        }
      ]
    },
    {
      id: "rupture",
      titre: "La fin du contrat de travail",
      intro: "Démission, licenciement, rupture conventionnelle et fin de CDD : les procédures et les sommes dues.",
      sections: [
        {
          titre: "Les modes de rupture",
          blocs: [
            { t: "tableau", entetes: ["Mode", "À l’initiative de", "Points clés"], lignes: [
              ["Démission", "Salarié", "Volonté claire et non équivoque ; préavis selon la convention collective ; pas d’indemnité de rupture ni, en principe, d’allocation chômage. Un abandon de poste peut valoir démission présumée après mise en demeure restée sans effet."],
              ["Licenciement pour motif personnel", "Employeur", "Cause réelle et sérieuse : faute, insuffisance professionnelle, inaptitude… Procédure obligatoire."],
              ["Licenciement pour motif économique", "Employeur", "Difficultés économiques, mutations technologiques, réorganisation nécessaire à la sauvegarde de la compétitivité ou cessation d’activité ; obligation de reclassement ; procédure renforcée."],
              ["Rupture conventionnelle", "Les deux", "Accord commun pour un CDI, homologué par l’administration ; ouvre droit à l’allocation chômage."],
              ["Fin de CDD", "Automatique", "Le contrat prend fin à son terme. Rupture anticipée limitée à l’accord des parties, la faute grave, la force majeure, l’inaptitude ou l’embauche en CDI ailleurs."]
            ] }
          ]
        },
        {
          titre: "La procédure de licenciement pour motif personnel",
          blocs: [
            { t: "tableau", entetes: ["Étape", "Règle"], lignes: [
              ["1. Convocation", "Lettre recommandée ou remise en main propre contre décharge, indiquant l’objet, la date, l’heure et le lieu de l’entretien, et la possibilité de se faire assister."],
              ["2. Entretien préalable", "Au moins cinq jours ouvrables après la présentation de la lettre. L’employeur expose les motifs et écoute les explications du salarié."],
              ["3. Notification", "Lettre recommandée envoyée au moins deux jours ouvrables après l’entretien, énonçant précisément les motifs."],
              ["4. Préavis", "Un mois entre six mois et deux ans d’ancienneté, deux mois au-delà, sauf règles plus favorables. Pas de préavis en cas de faute grave ou lourde."],
              ["5. Documents de fin de contrat", "Certificat de travail, attestation France Travail, reçu pour solde de tout compte."]
            ] },
            { t: "h", x: "L’indemnité légale de licenciement" },
            { t: "p", x: "Elle est due au salarié en CDI qui a au moins huit mois d’ancienneté, sauf faute grave ou lourde." },
            { t: "formule", x: "1/4 de mois de salaire par année d’ancienneté jusqu’à 10 ans, puis 1/3 de mois par année au-delà" },
            { t: "p", x: "Exemple : un salarié payé 2 400 € brut par mois avec 12 ans d’ancienneté perçoit au minimum 2 400 × 1/4 × 10 + 2 400 × 1/3 × 2, soit 6 000 + 1 600 = 7 600 €. La convention collective prévoit souvent une indemnité plus élevée." },
            { t: "p", x: "Si le juge estime le licenciement sans cause réelle et sérieuse, il accorde au salarié une indemnité comprise entre un minimum et un maximum fixés par un barème selon l’ancienneté (article L. 1235-3 du Code du travail). Le barème ne s’applique pas en cas de nullité du licenciement (discrimination, harcèlement, atteinte à une liberté fondamentale)." }
          ]
        },
        {
          titre: "La rupture conventionnelle",
          blocs: [
            { t: "tableau", entetes: ["Étape", "Règle"], lignes: [
              ["Entretien(s)", "Un ou plusieurs entretiens pour fixer les conditions, avec possibilité d’assistance."],
              ["Signature de la convention", "Date de fin du contrat et indemnité, au moins égale à l’indemnité légale de licenciement."],
              ["Délai de rétractation", "15 jours calendaires pour chaque partie."],
              ["Homologation", "Demande en ligne auprès de la DREETS, qui dispose de 15 jours ouvrables ; son silence vaut homologation."]
            ] }
          ]
        },
        {
          titre: "Sources officielles",
          blocs: [
            { t: "sources", items: [
              ["Licenciement pour motif personnel (service-public.gouv.fr)", "https://www.service-public.gouv.fr/particuliers/vosdroits/F2835"],
              ["Rupture conventionnelle (service-public.gouv.fr)", "https://www.service-public.gouv.fr/particuliers/vosdroits/F19030"],
              ["Simulateurs d’indemnités (Code du travail numérique)", "https://code.travail.gouv.fr/outils"]
            ] }
          ]
        }
      ]
    }
  ]
});
