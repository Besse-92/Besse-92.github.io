# Finance d’entreprise — apprendre poste par poste

Site pédagogique en HTML / CSS / JavaScript pur (aucun framework, aucune dépendance, aucun build).

## Lancer le site
Double-cliquer sur `index.html`, ou servir le dossier :

    python3 -m http.server 8000   # puis http://localhost:8000

Pour le mettre en ligne : déposer le dossier tel quel sur n’importe quel hébergeur statique
(GitHub Pages, Netlify, Vercel, OVH…).

## Contenu
- 10 documents : bilan, compte de résultat, SIG, CAF, bilan fonctionnel, tableau des flux de
  trésorerie, tableau de financement, tableau des immobilisations, projet d’investissement (VAN/TRI),
  tableau de bord des ratios.
- 136 postes : définition, calcul, application chiffrée, objectif, comptes du PCG, relations.
- Onglet Exercices : 10 énoncés (10 entreprises), questions adaptées aux documents choisis,
  correction complète calculée automatiquement, affichée avec le bouton CORRECTION.
- Onglet Formules : ~120 formules triées par ordre alphabétique, index A–Z et recherche.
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
    js/exercices.js          calcul des documents, énoncés et corrections

## Ajouter un poste
1. Créer sa fiche dans `js/data/postes.js` (`nom`, `definition`, `formule`, `exemple`, `objectif`, `relations`).
2. L’ajouter comme ligne `{ p: "id", v: montant }` dans un document de `js/data/documents.js`.
Les formules des postes apparaissent automatiquement dans l’onglet Formules.
