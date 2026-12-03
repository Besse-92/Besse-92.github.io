# Devenir un GOAT en finance et en comptabilité

Site pédagogique en HTML / CSS / JavaScript pur (aucun framework, aucune dépendance, aucun build).

## Lancer le site
Double-cliquer sur `index.html`, ou servir le dossier :

    python3 -m http.server 8000   # puis http://localhost:8000

Pour le mettre en ligne : déposer le dossier tel quel sur n’importe quel hébergeur statique
(GitHub Pages, Netlify, Vercel, OVH…).

## Contenu
- Accueil : présentation, recherche dans tout le site (postes, comptes du PCG, écritures),
  parcours conseillé onglet par onglet, accès direct aux documents.
- 11 documents : bilan, compte de résultat, SIG, CAF, bilan fonctionnel, tableau des flux de
  trésorerie, tableau de financement, tableau des immobilisations, projet d’investissement (VAN/TRI),
  tableau d’emprunt (avec simulateur : modalité, montant, taux, durée, périodicité), ratios.
- 149 postes : définition, calcul, application chiffrée, objectif, comptes du PCG, relations.
- Onglet Exercices : 10 énoncés (10 entreprises), questions adaptées aux documents choisis,
  correction complète calculée automatiquement, affichée avec le bouton CORRECTION.
  Export Excel (.xlsx) : un onglet Énoncé puis un onglet par document sélectionné, avec des trames
  vierges (cases à compléter) ou préremplies (montants de la correction), au choix.
- Onglet Comptabilité : les bases (actif, passif, charges, produits, débit, crédit, partie double,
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
- Onglet Formules : ~120 formules triées par ordre alphabétique, index A–Z et recherche.
- Code couleur commun à tout le site, selon la nature du compte : actif en bleu (amortissements et
  dépréciations en bleu atténué), capitaux propres en lavande clair, provisions et dettes en lavande,
  charges en orange, produits en vert (réductions de charges ou de produits en teinte atténuée).
  Les comptes de tiers à double sens restent en blanc. Il s’applique aux titres des documents, aux
  numéros de compte (journal, comptes en T, PCG) et figure en légende sur les pages concernées.
- Les documents s’affichent sans montants. Le bouton EXEMPLE (en bas à droite) affiche les chiffres
  d’une entreprise fictive, qui concordent d’un document à l’autre.

## Structure
    index.html
    css/style.css            styles (thème bleu marine)
    js/app.js                routage, rendu, panneau de détail, recherche
    js/data/documents.js     structure et montants des documents
    js/data/postes.js        fiches des postes
    js/data/formules.js      formules complémentaires
    js/data/exercices.js     données des 10 énoncés
    js/data/comptabilite.js  cours de comptabilité et écritures
    js/data/pcg.js           plan de comptes officiel (ANC, 1er janvier 2026)
    js/exercices.js          calcul des documents, énoncés, corrections et export
    js/couleurs.js           code couleur : nature de chaque compte, légende
    js/emprunt.js            calcul des tableaux d’emprunt
    js/xlsx.js               génération des fichiers Excel, sans dépendance

## Ajouter un poste
1. Créer sa fiche dans `js/data/postes.js` (`nom`, `definition`, `formule`, `exemple`, `objectif`, `relations`).
2. L’ajouter comme ligne `{ p: "id", v: montant }` dans un document de `js/data/documents.js`.
Les formules des postes apparaissent automatiquement dans l’onglet Formules.
