# G.O.A.T, Gestionnaire Of All Time

Site pédagogique en HTML / CSS / JavaScript pur (aucun framework, aucune dépendance, aucun build).

## Lancer le site
Double-cliquer sur `index.html`, ou servir le dossier :

    python3 -m http.server 8000   # puis http://localhost:8000

Avant d’envoyer une modification sur GitHub, lancer les vérifications (données, syntaxe, sécurité) :

    node outils/verifier.js

## Mise en ligne et sécurité
Le dépôt est prêt à devenir public tout en restant protégé :

- **Droits d’auteur** : `LICENSE` réserve tous les droits. Le public peut lire le site et le dépôt,
  pas reprendre le contenu. Seul le propriétaire et les collaborateurs qu’il invite peuvent modifier
  le dépôt.
- **Publication automatique** : `.github/workflows/publier.yml` vérifie le site à chaque envoi sur
  `main`, puis le publie sur GitHub Pages (seulement quand le dépôt est public). Seuls `index.html`,
  `css/`, `js/`, `fonts/` et `images/` sont publiés.
- **Sécurité du site** : politique de sécurité du contenu stricte, aucun service tiers (polices
  hébergées dans `fonts/`), protection contre l’intégration dans un autre site. Détails dans
  `SECURITY.md`.
- **Mises à jour** : Dependabot propose chaque mois les nouvelles versions des actions GitHub.

### Passer le dépôt en public
1. Sur GitHub : **Settings > General > Danger Zone > Change visibility > Make public**.
2. Appliquer les réglages de sécurité, soit avec l’outil `gh` connecté à votre compte :

       bash outils/configurer-github.sh

   soit à la main dans **Settings** :
   - **Rules > Rulesets > New branch ruleset** : nom « Protection de main », Enforcement *Active*,
     Target *Include default branch*, cocher *Restrict deletions* et *Block force pushes*.
   - **Advanced Security** : activer *Private vulnerability reporting*, *Dependabot alerts*,
     *Dependabot security updates*, *Secret Protection* et *Push protection*.
   - **Actions > General** : *Allow Besse-92, and select non-Besse-92, actions and reusable
     workflows* avec *Allow actions created by GitHub* ; *Workflow permissions* sur *Read repository
     contents and packages permissions* ; pour les pull requests de forks, *Require approval for all
     external contributors*.
   - **General > Features** : décocher Wikis, Projects et Discussions.
   - **Pages > Build and deployment > Source** : *GitHub Actions*, puis cocher *Enforce HTTPS*.
3. Onglet **Actions** > **Vérifier et publier** > **Run workflow**. L’adresse du site s’affiche
   dans **Settings > Pages** : `https://besse-92.github.io/`.

Côté compte GitHub, activer la double authentification (**Settings > Password and authentication**)
protège le dépôt même si le mot de passe est découvert.

## Espace utilisateur (Supabase)
Le site fonctionne entièrement sans compte, sauf le jeu de gestion une fois l’espace utilisateur
activé. Tant que `js/config.js` est vide, l’espace utilisateur est désactivé : la progression, les
scores et la partie restent dans le navigateur, et sont repris dans le compte à la première connexion.

Mise en service :
1. Créer un projet sur supabase.com, dans une région de l’Union européenne (Paris ou Francfort).
2. Dans SQL Editor, exécuter le contenu de `outils/supabase.sql` (tables, règles d’accès limitées
   aux données de chaque utilisateur, fonction de suppression du compte).
3. Authentication > URL Configuration : Site URL `https://besse-92.github.io`, et ajouter
   `https://besse-92.github.io/**` aux Redirect URLs.
4. Authentication > Sign In / Providers > Email : laisser la confirmation de l’adresse activée et
   fixer la longueur minimale du mot de passe à 10 caractères.
5. Google (facultatif) : dans la console Google Cloud, créer un identifiant OAuth de type « Application Web »
   avec pour URI de redirection autorisée `https://<identifiant>.supabase.co/auth/v1/callback`,
   puis coller l’ID client et le code secret dans Authentication > Sign In / Providers > Google,
   puis enregistrer. Le bouton « Continuer avec Google » apparaît alors tout seul sur le site ;
   tant que Google n’est pas activé dans Supabase, seul l’e-mail est proposé.
6. Reporter l’adresse du projet et la clé publique (« publishable key ») dans `js/config.js`, et
   l’adresse dans la directive `connect-src` de `index.html`. Ne jamais utiliser la clé secrète
   (« secret » ou « service_role ») dans le site. `node outils/verifier.js` contrôle la cohérence.
7. Pour plus de quelques inscriptions par heure, configurer un serveur d’envoi d’e-mails (SMTP)
   dans Authentication > Emails : l’envoi intégré de Supabase est volontairement limité.

La bibliothèque `js/vendor/supabase-2.119.2.js` (licence MIT) est hébergée sur le site, comme
l’exige la politique de sécurité du contenu. Elle a été vérifiée : ni `eval`, ni code dynamique.

## Contenu
- Menu : Cours, Exercices, Jeu, Formules, PCG, Compte. L’onglet Cours regroupe les cinq matières
  (Comptabilité, Finance d’entreprise, Droit, Management, Contrôle de gestion), toutes construites de la même façon :
  modules (ou documents) listés à gauche et rangés en groupes repliables (un clic sur le titre
  du groupe ouvre ou ferme sa liste, sans changer de page ; tous les groupes sont ouverts à
  l’arrivée), titre, chapeau, puis une liste
  déroulante « Partie » qui affiche une partie à la fois, et le lien « Partie suivante ».
  En Finance d’entreprise, chaque document a trois parties : Présentation, Le document (la fiche
  d’un poste s’ouvre à droite) et Les postes du document.
- Sur téléphone, « G.O.A.T » en tête du menu horizontal ramène à l’accueil.
- Assistant (robot en bas à droite, `js/assistant.js`) : il cherche dans le contenu du site
  (postes, formules, documents, écritures, cours, exercices, comptes du PCG) et répond avec un
  extrait et un lien. Tout se passe dans le navigateur : aucune question n’est envoyée ailleurs.
  Sur l’accueil, au bout de 5 secondes, il bouge et affiche « Si tu as besoin d’aide, je suis là ».
- Accueil : recherche dans tout le site (postes, comptes du PCG, écritures, cours de droit et de
  management) et accès aux rubriques.
- Police : Inter en graisse 600 pour tout le texte, 700 pour l’emphase.
- 11 documents : bilan, compte de résultat, SIG, CAF, bilan fonctionnel, tableau des flux de
  trésorerie, tableau de financement, tableau des immobilisations, projet d’investissement (VAN/TRI),
  tableau d’emprunt (avec simulateur : modalité, montant, taux, durée, périodicité), ratios.
- 149 postes : définition, calcul, application chiffrée, objectif, comptes du PCG, relations.
- Onglet Exercices, en cinq thèmes, comme les cours. Comptabilité, Droit et Management : séries de
  questions à choix multiples corrigées dès la réponse, avec explication, meilleur score enregistré,
  et cas pratiques dont les corrigés s’affichent avec le bouton CORRECTION. Finance d’entreprise :
  une série sur l’analyse financière, plus les énoncés sur les documents décrits ci-dessous.
- Contrôle de gestion : un cours (comptabilité de gestion, coûts complets, centres d’analyse,
  méthode ABC) et trois exercices chiffrés par méthode (`js/data/controle-exercices.js`), dont la
  correction est calculée par `js/controle.js`. Export Excel au choix : trames guidées (tous les
  tableaux sur une feuille, à la suite, séparés par 5 lignes, avec leur nom et leurs lignes, cases
  bleues à compléter), mode examen (l’énoncé et une feuille de copie vierge) ou corrigé complet.
- Exercices chiffrés sur les documents (10 entreprises) : « Exercice par document », où l’on choisit
  le document dans une liste déroulante, et « Exercice de synthèse », qui porte sur tous les
  documents d’une même entreprise. Correction calculée automatiquement, affichée avec le bouton
  CORRECTION ; le bouton « Autre entreprise » change d’énoncé. Export Excel (.xlsx) : un onglet
  Énoncé puis un onglet par document, avec des trames vierges ou préremplies, au choix.
- Matière Comptabilité : les bases (actif, passif, charges, produits, débit, crédit, partie double,
  plan comptable, circuit comptable, exemple complet jusqu’au bilan, principes comptables) et
  8 modules d’écritures courantes (TVA, achats et charges, ventes et produits, immobilisations,
  salaires, capitaux et emprunts, stocks, fin d’exercice). Chaque écriture a son schéma comptable
  vierge et un exemple chiffré différent. Intitulés et numéros conformes au plan de comptes officiel.
- Onglet PCG : le plan de comptes officiel (règlement ANC n° 2014-03, version consolidée au
  1er janvier 2026), soit 829 comptes extraits du texte publié par l’ANC, dont 403 facultatifs.
  Arborescence dépliable, recherche par numéro ou intitulé, filtre par classe, affichage du plan
  minimal seul, fiche par compte (lecture du numéro, fonctionnement, subdivisions, écritures du
  module Comptabilité qui l’utilisent, poste des documents qu’il alimente). Les numéros de compte
  des écritures du module Comptabilité renvoient vers leur fiche.
- Onglet Droit : droit des sociétés (notions générales, création, fonctionnement, SARL et EURL,
  SAS et SASU, SA, sociétés de personnes et sociétés civiles, entrepreneur individuel, choix de la
  forme, difficultés et dissolution) puis droit du travail (sources et acteurs, embauche, temps de
  travail et congés, rémunération, santé et vie collective, fin du contrat). Montants et seuils
  vérifiés au 4 décembre 2026, avec les liens vers les sources officielles.
- Onglet Management : les grandes théories (école classique, relations humaines et motivation,
  théories des organisations, leadership, analyse stratégique, qualité et changement) puis la
  pratique (animer une équipe, recruter et intégrer, piloter l’activité, RSE et nouvelles
  organisations).
- Onglet Jeu : jeu de gestion. Le joueur crée son entreprise (dénomination, marque avec rappel de
  vérification sur data.inpi.fr, secteur parmi 7, zone, local, forme juridique, associés, capital,
  nombre et valeur nominale des titres, libération, équipe, emprunt), chaque champ pouvant être
  laissé en automatique. Il la dirige ensuite pendant 52 semaines : prix, marketing, stock, délais
  de paiement, heures supplémentaires, primes, formation, recrutements et ruptures de contrat,
  investissements, emprunts, apports en compte courant. Chaque semaine, un événement exceptionnel
  tiré au hasard pour la partie (environ 80 au total) passe ses écritures, expliquées. Tableau de
  bord (indicateurs, graphiques, ratios de santé financière avec repères), compte de résultat,
  bilan, journal filtrable, hypothèses. Cessation des paiements puis liquidation judiciaire si la
  trésorerie dépasse durablement le découvert autorisé ; à la clôture, inventaire, impôt sur les
  sociétés et assemblée d’affectation du résultat. Certaines décisions se débloquent quand le
  joueur marque comme terminé le module de cours correspondant. La partie et la progression sont
  enregistrées dans le navigateur, en attendant l’espace utilisateur.
- Onglet Formules : ~120 formules triées par ordre alphabétique, index A–Z et recherche.
- Code couleur commun à tout le site, selon la nature du compte : actif en bleu (amortissements et
  dépréciations en bleu atténué), capitaux propres en lavande clair, provisions et dettes en lavande,
  charges en orange, produits en vert (réductions de charges ou de produits en teinte atténuée).
  Les comptes de tiers à double sens restent en blanc. Il s’applique aux titres des documents, aux
  numéros de compte (journal, comptes en T, PCG) et figure en légende sur les pages concernées.
- Les documents s’affichent sans montants. Le bouton EXEMPLE (en bas à droite) affiche les chiffres
  d’une entreprise fictive, qui concordent d’un document à l’autre.

## Structure
    index.html               page unique, politique de sécurité du contenu
    css/style.css            styles (thème bleu marine)
    fonts/                   polices Inter et IBM Plex Mono (licence SIL OFL 1.1)
    images/                  icône du site et image d’aperçu des liens partagés
    js/app.js                routage, rendu, panneau de détail, recherche
    js/data/documents.js     structure et montants des documents
    js/data/postes.js        fiches des postes
    js/data/formules.js      formules complémentaires
    js/data/exercices.js     données des 10 énoncés
    js/data/comptabilite.js  cours de comptabilité et écritures
    js/data/pcg.js           plan de comptes officiel (ANC, 1er janvier 2026)
    js/data/droit-*.js       cours de droit des sociétés et de droit du travail
    js/data/management.js    cours de management
    js/data/exercices-themes.js  séries de QCM et cas pratiques par thème
    js/data/jeu-secteurs.js  jeu : secteurs, zones, formes juridiques, hypothèses, déblocages
    js/data/jeu-evenements.js  jeu : événements hebdomadaires et leurs écritures
    js/jeu-moteur.js         jeu : simulation et comptabilité, sans accès à la page
    js/jeu.js                jeu : écrans (création, tableau de bord, décisions, comptes)
    js/progression.js        modules de cours terminés et meilleurs scores aux exercices
    js/config.js             adresse et clé publique du projet Supabase
    js/compte.js             espace utilisateur : connexion, synchronisation, données
    js/vendor/               bibliothèque Supabase (licence MIT)
    outils/supabase.sql      schéma de la base et règles d’accès
    js/exercices.js          calcul des documents, énoncés, corrections et export
    js/couleurs.js           code couleur : nature de chaque compte, légende
    js/emprunt.js            calcul des tableaux d’emprunt
    js/xlsx.js               génération des fichiers Excel, sans dépendance
    outils/verifier.js       vérifications avant publication, dont une année de jeu simulée
                             par secteur (lancées aussi par GitHub)
    outils/configurer-github.sh  réglages de sécurité du dépôt sur GitHub
    .github/                 workflow de publication, Dependabot, propriétaire du code
    LICENSE, SECURITY.md     droits d’auteur, signalement des failles

## Ajouter un poste
1. Créer sa fiche dans `js/data/postes.js` (`nom`, `definition`, `formule`, `exemple`, `objectif`, `relations`).
2. L’ajouter comme ligne `{ p: "id", v: montant }` dans un document de `js/data/documents.js`.
Les formules des postes apparaissent automatiquement dans l’onglet Formules.
