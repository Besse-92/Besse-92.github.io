/* ==========================================================================
   Énoncés d'exercices : 10 entreprises fictives.
   Chaque énoncé fournit les données brutes ; tous les documents de la
   correction sont CALCULÉS par js/exercices.js à partir de ces données,
   ce qui garantit leur cohérence (bilan équilibré, TFT = variation de
   trésorerie du bilan, etc.). Montants en k€.

   cr          charges et produits de l'exercice N
   ouverture   bilan au 31/12/N-1 (les disponibilités sont déduites par
               différence pour que le bilan soit équilibré)
   operations  investissement, financement et affectation du résultat N-1
   cloture     postes du bilan au 31/12/N communiqués dans l'énoncé
   projet      projet d'investissement étudié (durée 5 ans, IS 25 %)
   emprunt     taux, durée et modalité de l'emprunt souscrit dans l'exercice
               (montant = nouveaux emprunts ; sinon « montant » indiqué)
   ========================================================================== */

window.EXERCICES = [
  {
    nom: "Menuiserie Morel SAS",
    contexte: "La Menuiserie Morel fabrique des fenêtres et des portes en bois pour les particuliers et les promoteurs de la région lyonnaise. Elle revend aussi de la quincaillerie achetée auprès de grossistes.",
    cr: { ventesMarch: 500, prodVendue: 4650, prodStockee: 60, prodImmo: 40, subv: 20, achatsMarch: 300, varStockMarch: 10, achatsMP: 1500, varStockMP: -20, ace: 900, impots: 90, salaires: 1100, chargesSoc: 450, dotAmort: 280, dotProv: 30, reprises: 15, autresCharges: 15, prodFin: 10, chargesFin: 70, chargesExc: 8, participation: 0 },
    ouverture: { immoBrut: 3600, amort: 1400, immoFin: 120, stocks: 650, clients: 900, autresCreances: 80, vmp: 50, cca: 30, capital: 1000, reserves: 700, resultat: 260, provisions: 90, emprunts: 1300, cbc: 60, fournisseurs: 520, dfs: 280, autresDettes: 20, pca: 10 },
    operations: { acquisitions: 600, cessBrut: 100, cessAmort: 70, cessPrix: 45, augCapital: 0, nouveauxEmprunts: 300, remboursements: 250, dividendes: 100 },
    cloture: { clients: 980, autresCreances: 90, vmp: 50, cca: 35, cbc: 40, fournisseurs: 560, dfs: 300, autresDettes: 25, pca: 12 },
    projet: { objet: "une ligne d’usinage à commande numérique", invest: 800, ca: 650, charges: 380, bfrPct: 10, vr: 50, taux: 9 },
    emprunt: { taux: 4.2, duree: 5, mode: "annuite" }
  },
  {
    nom: "Primeurs du Sud SARL",
    contexte: "Primeurs du Sud est un grossiste en fruits et légumes qui approvisionne les restaurants et les épiceries de Marseille. L’essentiel de son activité est du négoce ; elle réalise aussi une petite activité de préparation de paniers.",
    cr: { ventesMarch: 6200, prodVendue: 600, prodStockee: 0, prodImmo: 0, subv: 0, achatsMarch: 4500, varStockMarch: -30, achatsMP: 120, varStockMP: 0, ace: 650, impots: 70, salaires: 700, chargesSoc: 290, dotAmort: 110, dotProv: 10, reprises: 5, autresCharges: 25, prodFin: 5, chargesFin: 30, chargesExc: 5, participation: 0 },
    ouverture: { immoBrut: 1500, amort: 700, immoFin: 40, stocks: 180, clients: 620, autresCreances: 60, vmp: 0, cca: 15, capital: 300, reserves: 420, resultat: 210, provisions: 30, emprunts: 450, cbc: 20, fournisseurs: 640, dfs: 190, autresDettes: 15, pca: 0 },
    operations: { acquisitions: 220, cessBrut: 60, cessAmort: 55, cessPrix: 12, augCapital: 0, nouveauxEmprunts: 150, remboursements: 120, dividendes: 120 },
    cloture: { clients: 680, autresCreances: 55, vmp: 0, cca: 18, cbc: 10, fournisseurs: 700, dfs: 200, autresDettes: 20, pca: 0 },
    projet: { objet: "une chambre froide automatisée", invest: 300, ca: 240, charges: 140, bfrPct: 5, vr: 20, taux: 8 },
    emprunt: { taux: 3.8, duree: 3, mode: "amortissement" }
  },
  {
    nom: "Logipro SA",
    contexte: "Logipro édite un logiciel de gestion pour les cabinets comptables, vendu sous forme d’abonnements annuels facturés d’avance. L’entreprise développe elle-même ses nouvelles versions.",
    cr: { ventesMarch: 0, prodVendue: 5200, prodStockee: 0, prodImmo: 300, subv: 80, achatsMarch: 0, varStockMarch: 0, achatsMP: 0, varStockMP: 0, ace: 1300, impots: 110, salaires: 2100, chargesSoc: 900, dotAmort: 420, dotProv: 20, reprises: 10, autresCharges: 30, prodFin: 25, chargesFin: 40, chargesExc: 0, participation: 40 },
    ouverture: { immoBrut: 2800, amort: 1100, immoFin: 200, stocks: 0, clients: 700, autresCreances: 150, vmp: 400, cca: 60, capital: 800, reserves: 900, resultat: 320, provisions: 50, emprunts: 600, cbc: 0, fournisseurs: 260, dfs: 520, autresDettes: 30, pca: 600 },
    operations: { acquisitions: 650, cessBrut: 80, cessAmort: 80, cessPrix: 5, augCapital: 200, nouveauxEmprunts: 0, remboursements: 150, dividendes: 160 },
    cloture: { clients: 760, autresCreances: 140, vmp: 450, cca: 70, cbc: 0, fournisseurs: 280, dfs: 560, autresDettes: 25, pca: 680 },
    projet: { objet: "un nouveau module d’intelligence comptable", invest: 600, ca: 520, charges: 300, bfrPct: 0, vr: 0, taux: 11 },
    emprunt: { montant: 300, taux: 4.5, duree: 4, mode: "infine" }
  },
  {
    nom: "Transports Lebrun SAS",
    contexte: "Transports Lebrun réalise du transport routier de marchandises pour des industriels du Nord. Son activité repose sur une flotte de camions qu’elle renouvelle régulièrement.",
    cr: { ventesMarch: 0, prodVendue: 7400, prodStockee: 0, prodImmo: 0, subv: 40, achatsMarch: 0, varStockMarch: 0, achatsMP: 1900, varStockMP: 10, ace: 1600, impots: 150, salaires: 2000, chargesSoc: 850, dotAmort: 650, dotProv: 40, reprises: 20, autresCharges: 30, prodFin: 5, chargesFin: 160, chargesExc: 10, participation: 0 },
    ouverture: { immoBrut: 6200, amort: 2900, immoFin: 80, stocks: 90, clients: 1500, autresCreances: 120, vmp: 0, cca: 40, capital: 1200, reserves: 600, resultat: 120, provisions: 110, emprunts: 2400, cbc: 150, fournisseurs: 700, dfs: 480, autresDettes: 40, pca: 0 },
    operations: { acquisitions: 1100, cessBrut: 600, cessAmort: 540, cessPrix: 110, augCapital: 0, nouveauxEmprunts: 800, remboursements: 600, dividendes: 40 },
    cloture: { clients: 1620, autresCreances: 110, vmp: 0, cca: 45, cbc: 120, fournisseurs: 740, dfs: 500, autresDettes: 35, pca: 0 },
    projet: { objet: "trois camions à motorisation électrique", invest: 900, ca: 700, charges: 420, bfrPct: 8, vr: 90, taux: 10 },
    emprunt: { taux: 4.6, duree: 6, mode: "annuite" }
  },
  {
    nom: "Brasserie des Volcans SARL",
    contexte: "La Brasserie des Volcans produit des bières artisanales en Auvergne, vendues aux cavistes et aux bars. Elle commercialise aussi des verres et des coffrets achetés auprès de fournisseurs.",
    cr: { ventesMarch: 300, prodVendue: 2100, prodStockee: 40, prodImmo: 0, subv: 15, achatsMarch: 180, varStockMarch: 5, achatsMP: 600, varStockMP: -10, ace: 450, impots: 45, salaires: 520, chargesSoc: 210, dotAmort: 190, dotProv: 10, reprises: 5, autresCharges: 10, prodFin: 2, chargesFin: 35, chargesExc: 3, participation: 0 },
    ouverture: { immoBrut: 1900, amort: 650, immoFin: 30, stocks: 260, clients: 330, autresCreances: 40, vmp: 0, cca: 12, capital: 400, reserves: 280, resultat: 110, provisions: 25, emprunts: 780, cbc: 30, fournisseurs: 230, dfs: 120, autresDettes: 10, pca: 0 },
    operations: { acquisitions: 280, cessBrut: 40, cessAmort: 30, cessPrix: 15, augCapital: 50, nouveauxEmprunts: 150, remboursements: 140, dividendes: 40 },
    cloture: { clients: 360, autresCreances: 45, vmp: 0, cca: 14, cbc: 20, fournisseurs: 250, dfs: 130, autresDettes: 12, pca: 0 },
    projet: { objet: "une nouvelle cuve de fermentation et une ligne d’embouteillage", invest: 400, ca: 330, charges: 190, bfrPct: 12, vr: 30, taux: 9 },
    emprunt: { taux: 5, duree: 5, mode: "amortissement" }
  },
  {
    nom: "Cosmétiques Linnea SA",
    contexte: "Linnea fabrique des cosmétiques naturels vendus en pharmacie et sur son site internet. Elle distribue également une gamme d’accessoires fabriqués par un sous-traitant.",
    cr: { ventesMarch: 900, prodVendue: 6800, prodStockee: 120, prodImmo: 60, subv: 30, achatsMarch: 520, varStockMarch: -20, achatsMP: 2100, varStockMP: 15, ace: 1700, impots: 160, salaires: 1500, chargesSoc: 640, dotAmort: 380, dotProv: 50, reprises: 30, autresCharges: 40, prodFin: 30, chargesFin: 90, chargesExc: 12, participation: 60 },
    ouverture: { immoBrut: 4100, amort: 1600, immoFin: 300, stocks: 1100, clients: 1300, autresCreances: 160, vmp: 150, cca: 50, capital: 1500, reserves: 1400, resultat: 480, provisions: 140, emprunts: 1500, cbc: 80, fournisseurs: 950, dfs: 500, autresDettes: 40, pca: 20 },
    operations: { acquisitions: 750, cessBrut: 150, cessAmort: 110, cessPrix: 70, augCapital: 0, nouveauxEmprunts: 400, remboursements: 300, dividendes: 220 },
    cloture: { clients: 1420, autresCreances: 170, vmp: 150, cca: 55, cbc: 60, fournisseurs: 1010, dfs: 540, autresDettes: 45, pca: 25 },
    projet: { objet: "une unité de production de soins solides sans emballage plastique", invest: 1200, ca: 900, charges: 560, bfrPct: 15, vr: 100, taux: 10 },
    emprunt: { taux: 3.9, duree: 5, mode: "annuite" }
  },
  {
    nom: "Bâtiments Garnier SAS",
    contexte: "Bâtiments Garnier est une entreprise de gros œuvre qui construit des maisons individuelles et des petits bâtiments collectifs en Bretagne. Ses chantiers en cours à la clôture sont stockés au coût de production.",
    cr: { ventesMarch: 0, prodVendue: 10150, prodStockee: -150, prodImmo: 0, subv: 0, achatsMarch: 0, varStockMarch: 0, achatsMP: 3600, varStockMP: 20, ace: 2400, impots: 180, salaires: 2200, chargesSoc: 950, dotAmort: 300, dotProv: 80, reprises: 40, autresCharges: 50, prodFin: 15, chargesFin: 60, chargesExc: 20, participation: 0 },
    ouverture: { immoBrut: 2600, amort: 1300, immoFin: 90, stocks: 1300, clients: 2400, autresCreances: 200, vmp: 100, cca: 40, capital: 900, reserves: 1100, resultat: 170, provisions: 260, emprunts: 700, cbc: 200, fournisseurs: 1500, dfs: 700, autresDettes: 50, pca: 100 },
    operations: { acquisitions: 420, cessBrut: 200, cessAmort: 180, cessPrix: 40, augCapital: 0, nouveauxEmprunts: 200, remboursements: 180, dividendes: 60 },
    cloture: { clients: 2550, autresCreances: 210, vmp: 100, cca: 45, cbc: 260, fournisseurs: 1600, dfs: 720, autresDettes: 55, pca: 120 },
    projet: { objet: "une grue à tour et des banches modulaires", invest: 500, ca: 380, charges: 230, bfrPct: 10, vr: 60, taux: 10 },
    emprunt: { taux: 4.4, duree: 4, mode: "amortissement" }
  },
  {
    nom: "Hôtel du Port SA",
    contexte: "L’Hôtel du Port exploite un hôtel de 60 chambres avec restaurant à La Rochelle. Les clients paient en grande partie au départ ; les acomptes reçus pour les séminaires sont des produits constatés d’avance.",
    cr: { ventesMarch: 400, prodVendue: 3800, prodStockee: 0, prodImmo: 0, subv: 10, achatsMarch: 220, varStockMarch: 0, achatsMP: 450, varStockMP: 5, ace: 900, impots: 140, salaires: 1250, chargesSoc: 540, dotAmort: 420, dotProv: 15, reprises: 10, autresCharges: 20, prodFin: 3, chargesFin: 120, chargesExc: 6, participation: 0 },
    ouverture: { immoBrut: 6500, amort: 2600, immoFin: 50, stocks: 70, clients: 150, autresCreances: 90, vmp: 0, cca: 25, capital: 1800, reserves: 500, resultat: 90, provisions: 40, emprunts: 1700, cbc: 60, fournisseurs: 280, dfs: 380, autresDettes: 30, pca: 80 },
    operations: { acquisitions: 600, cessBrut: 120, cessAmort: 110, cessPrix: 10, augCapital: 300, nouveauxEmprunts: 400, remboursements: 450, dividendes: 30 },
    cloture: { clients: 160, autresCreances: 85, vmp: 0, cca: 28, cbc: 40, fournisseurs: 300, dfs: 400, autresDettes: 25, pca: 95 },
    projet: { objet: "un espace spa et bien-être", invest: 700, ca: 420, charges: 210, bfrPct: 0, vr: 80, taux: 8 },
    emprunt: { taux: 3.5, duree: 7, mode: "annuite" }
  },
  {
    nom: "Imprimerie Vasseur SARL",
    contexte: "L’Imprimerie Vasseur imprime des catalogues, des affiches et des emballages pour des entreprises de la région parisienne. Le marché est mûr et l’entreprise cherche à moderniser son parc de machines.",
    cr: { ventesMarch: 150, prodVendue: 3300, prodStockee: -20, prodImmo: 0, subv: 0, achatsMarch: 90, varStockMarch: 0, achatsMP: 1200, varStockMP: 15, ace: 700, impots: 70, salaires: 800, chargesSoc: 340, dotAmort: 260, dotProv: 20, reprises: 25, autresCharges: 10, prodFin: 4, chargesFin: 55, chargesExc: 5, participation: 0 },
    ouverture: { immoBrut: 3400, amort: 2200, immoFin: 60, stocks: 380, clients: 720, autresCreances: 70, vmp: 80, cca: 20, capital: 500, reserves: 650, resultat: 80, provisions: 70, emprunts: 650, cbc: 90, fournisseurs: 470, dfs: 230, autresDettes: 20, pca: 0 },
    operations: { acquisitions: 350, cessBrut: 300, cessAmort: 290, cessPrix: 25, augCapital: 0, nouveauxEmprunts: 250, remboursements: 160, dividendes: 30 },
    cloture: { clients: 700, autresCreances: 75, vmp: 80, cca: 22, cbc: 70, fournisseurs: 480, dfs: 240, autresDettes: 18, pca: 0 },
    projet: { objet: "une presse numérique grand format", invest: 450, ca: 360, charges: 230, bfrPct: 10, vr: 25, taux: 9 },
    emprunt: { taux: 5.2, duree: 5, mode: "infine" }
  },
  {
    nom: "Vélos Électra SAS",
    contexte: "Électra assemble des vélos à assistance électrique à Angers à partir de cadres et de batteries achetés en Europe. Elle revend aussi des accessoires. L’entreprise est en forte croissance.",
    cr: { ventesMarch: 700, prodVendue: 5400, prodStockee: 200, prodImmo: 30, subv: 50, achatsMarch: 430, varStockMarch: -40, achatsMP: 2900, varStockMP: -60, ace: 900, impots: 80, salaires: 950, chargesSoc: 400, dotAmort: 210, dotProv: 25, reprises: 5, autresCharges: 20, prodFin: 5, chargesFin: 85, chargesExc: 10, participation: 0 },
    ouverture: { immoBrut: 1800, amort: 500, immoFin: 70, stocks: 900, clients: 600, autresCreances: 130, vmp: 0, cca: 20, capital: 1000, reserves: 250, resultat: 230, provisions: 40, emprunts: 900, cbc: 120, fournisseurs: 520, dfs: 210, autresDettes: 25, pca: 0 },
    operations: { acquisitions: 480, cessBrut: 30, cessAmort: 20, cessPrix: 8, augCapital: 400, nouveauxEmprunts: 350, remboursements: 180, dividendes: 0 },
    cloture: { clients: 820, autresCreances: 150, vmp: 0, cca: 25, cbc: 180, fournisseurs: 640, dfs: 240, autresDettes: 30, pca: 0 },
    projet: { objet: "une seconde chaîne d’assemblage", invest: 650, ca: 600, charges: 400, bfrPct: 18, vr: 40, taux: 11 },
    emprunt: { taux: 4.8, duree: 5, mode: "amortissement" }
  }
];
