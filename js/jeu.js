/* ==========================================================================
   Jeu de gestion : interface.
   Routes : #/jeu (accueil du jeu), #/jeu/creation, #/jeu/partie/<onglet>.
   La partie est sauvegardée dans ce navigateur après chaque action. Une fois
   l'espace utilisateur en place, elle sera rattachée au compte du joueur.
   ========================================================================== */
(function () {
  "use strict";
  const M = window.JeuMoteur, D = window.JEU_DONNEES, P = window.Progression;
  const CLE = "goat-jeu-partie-v1";
  const esc = (s) => window.Site.esc(s);
  const eur = (n) => M.fmt(n);
  const nb = (x, d) => Number(x).toLocaleString("fr-FR", { maximumFractionDigits: d === undefined ? 0 : d, minimumFractionDigits: d || 0 });
  const pct = (x) => nb(x * 100, 1) + " %";

  let partie = charger();
  let rapports = [];          // résultats des dernières semaines jouées
  let message = null;         // retour de la dernière action { ok, texte }
  let brouillon = null;       // formulaire de création
  let journalTout = false, journalFiltre = "tout";

  function charger() {
    try { const t = localStorage.getItem(CLE); const p = t ? JSON.parse(t) : null; return p && p.version === 1 ? p : null; }
    catch (e) { return null; }
  }
  function sauver() {
    if (partie) partie.majLe = Date.now();
    if (window.Compte) window.Compte.signaler("partie");
    try { localStorage.setItem(CLE, JSON.stringify(partie)); return true; } catch (e) { return false; }
  }
  // Avec l'espace utilisateur activé, il faut être connecté pour jouer
  const compte = () => window.Compte && window.Compte.actif() ? window.Compte : null;
  const connexionRequise = () => { const c = compte(); return !!c && (!c.pret() || !c.utilisateur()); };
  function graineAleatoire() {
    try { return window.crypto.getRandomValues(new Uint32Array(1))[0] || 1; } catch (e) { return Math.floor(Math.random() * 4294967295) || 1; }
  }

  // ---------- Fonctions débloquées par les cours ----------
  const ouvert = (k) => { const x = D.deblocages[k]; return !x || P.estFait(x.module[0], x.module[1]); };
  function verrou(k) {
    const x = D.deblocages[k];
    return `<p class="jeu-verrou">Se débloque quand vous terminez le module <a class="link" href="#/${x.module[0]}/${x.module[1]}">${esc(x.titre)}</a> (bouton « J’ai terminé ce module » en bas du cours). En attendant, ce choix est fait automatiquement.</p>`;
  }
  // Une fonction verrouillée repasse en automatique
  function appliquerVerrous() {
    if (!partie) return;
    const a = partie.decisions.auto;
    if (!ouvert("marketing")) a.marketing = true;
    if (!ouvert("delais")) a.delais = true;
    if (!ouvert("heuresSup")) a.heuresSup = true;
    if (!ouvert("embauche")) a.effectif = true;
    if (!ouvert("primes")) partie.decisions.prime = 0;
    if (!ouvert("formation")) partie.decisions.formation = false;
  }

  /* ======================================================================
     ACCUEIL DU JEU
     ====================================================================== */
  function renderAccueil(app) {
    const nbOuverts = Object.keys(D.deblocages).filter(ouvert).length;
    app.innerHTML = `
      <div class="container">
        <header class="page-head">
          <h1>Jeu de gestion</h1>
          <p>Créez votre entreprise, puis dirigez-la pendant un exercice complet de 52 semaines. Vous fixez les prix, recrutez, investissez, empruntez et gérez la trésorerie. Chaque semaine, un événement exceptionnel survient : dégât des eaux, subvention, contrôle de l’URSSAF, client qui fait faillite… Les écritures comptables sont passées automatiquement et expliquées.</p>
        </header>
        ${connexionRequise() ? `
          <section class="jeu-reprise">
            <h2>${compte().pret() ? "Connectez-vous pour jouer" : "Chargement de votre session…"}</h2>
            <p>Le jeu de gestion est réservé aux membres : votre partie est enregistrée dans votre compte et vous la retrouvez sur tous vos appareils. L’inscription est gratuite.</p>
            <div class="x-actions"><a class="btn btn-primary" href="#/compte">Se connecter ou créer un compte</a></div>
          </section>` : partie ? `
          <section class="jeu-reprise">
            <h2>${esc(partie.entreprise.nom)}</h2>
            <p>${esc(partie.entreprise.forme)}, ${esc(D.secteurs[partie.entreprise.secteur].nom.toLowerCase())}. ${partie.fin ? (partie.fin.type === "liquidation" ? "Partie terminée par une liquidation judiciaire." : "Exercice terminé.") : `${esc(M.libelleSemaine(partie.semaine))}, trésorerie de ${eur(M.tresorerie(partie))}.`}</p>
            <div class="x-actions">
              <a class="btn btn-primary" href="#/jeu/partie">Reprendre la partie</a>
              <button type="button" class="btn" id="jeu-nouvelle">Recommencer avec une nouvelle entreprise</button>
            </div>
            <p class="jeu-note" id="jeu-confirm" aria-live="polite"></p>
          </section>` : `
          <div class="x-actions jeu-demarrer"><a class="btn btn-primary" href="#/jeu/creation">Créer mon entreprise</a></div>`}
        <section class="cpt-section">
          <h2>Les règles</h2>
          <dl class="cpt-dl">
            <dt>Une entreprise unique</dt><dd>Les 52 événements de l’année sont tirés au hasard pour chaque partie, avec des montants différents : deux joueurs ne vivent jamais la même année.</dd>
            <dt>Des choix manuels ou automatiques</dt><dd>Chaque décision peut être laissée en automatique, une par une. Vous pouvez par exemple choisir vous-même le capital, le prix de vente et les recrutements, et laisser le reste se régler seul.</dd>
            <dt>Des résultats réalistes</dt><dd>La demande, les coûts et les salaires reprennent des ordres de grandeur du secteur et de la zone choisis. Ils dépendent ensuite de vos décisions : prix, qualité de l’équipement, marketing, effectif.</dd>
            <dt>La liquidation est possible</dt><dd>Si la trésorerie dépasse le découvert autorisé, l’entreprise est en cessation des paiements. Sans redressement dans les six semaines, le tribunal prononce la liquidation judiciaire.</dd>
            <dt>Le tableau de bord</dt><dd>Chiffre d’affaires, EBE, résultat, trésorerie, seuil de rentabilité et ratios de santé financière, comparés aux repères du secteur. Le bilan, le compte de résultat et le journal sont consultables à tout moment.</dd>
          </dl>
        </section>
        <section class="cpt-section">
          <h2>Fonctions débloquées par les cours (${nbOuverts} sur ${Object.keys(D.deblocages).length})</h2>
          <p class="cpt-p">Certaines décisions se débloquent quand vous terminez le module de cours correspondant. Tant qu’elles sont verrouillées, le jeu les prend automatiquement.</p>
          <div class="jr-wrap"><table class="cpt-table cours-table jeu-deblocages">
            <thead><tr><th>Fonction</th><th>Module à terminer</th><th>État</th></tr></thead>
            <tbody>${Object.entries(D.deblocages).map(([k, x]) => `<tr><td>${esc(x.nom)}</td><td><a class="link" href="#/${x.module[0]}/${x.module[1]}">${esc(x.titre)}</a></td><td class="${ouvert(k) ? "jeu-bon" : "jeu-gris"}">${ouvert(k) ? "Débloquée" : "Verrouillée"}</td></tr>`).join("")}</tbody>
          </table></div>
        </section>
        <section class="cpt-section">
          <h2>Sauvegarde</h2>
          <p class="cpt-p">${compte() ? "La partie est enregistrée dans votre compte après chaque action, avec une copie dans ce navigateur : vous la retrouvez sur tous vos appareils." : "La partie est enregistrée dans ce navigateur, sur cet appareil. L’espace utilisateur, en préparation, permettra de la retrouver sur tous vos appareils ; la connexion sera alors nécessaire pour jouer."}</p>
        </section>
        <div class="footer-space"></div>
      </div>`;
    const btn = document.getElementById("jeu-nouvelle");
    if (btn) btn.addEventListener("click", () => {
      if (btn.dataset.confirme) {
        partie = null; rapports = []; brouillon = null;
        try { localStorage.removeItem(CLE); } catch (e) { /* stockage indisponible */ }
        if (window.Compte) window.Compte.signaler("partie");
        location.hash = "#/jeu/creation";
      } else {
        btn.dataset.confirme = "1";
        btn.textContent = "Confirmer : effacer la partie en cours";
        document.getElementById("jeu-confirm").textContent = "La partie en cours sera définitivement effacée. Cliquez à nouveau pour confirmer.";
      }
    });
  }

  /* ======================================================================
     CRÉATION DE L'ENTREPRISE
     ====================================================================== */
  const opt = (obj, f) => Object.entries(obj).map(([k, v]) => [k, f ? f(v, k) : v.nom]);
  const CHAMPS = [
    { groupe: "Identité" },
    { k: "nom", label: "Dénomination sociale", type: "text", aide: "Le nom officiel de la société, inscrit dans les statuts." },
    { k: "marque", label: "Nom commercial ou marque", type: "text", aide: "Le nom sous lequel vos clients vous connaissent. Il peut être identique à la dénomination." },
    { groupe: "Activité et implantation" },
    { k: "secteur", label: "Secteur d’activité", type: "select", options: () => opt(D.secteurs) },
    { k: "zone", label: "Zone d’implantation", type: "select", options: () => opt(D.zones), aide: "Plus de clients et des prix plus élevés dans les grandes villes, mais des loyers et des salaires plus chers." },
    { k: "local", label: "Taille du local", type: "select", options: () => opt(D.locaux) },
    { k: "equipement", label: "Niveau d’équipement", type: "select", options: () => opt(D.equipements), aide: "Un meilleur équipement augmente la capacité de production et la qualité perçue, mais coûte plus cher à l’achat." },
    { k: "vehicule", label: "Véhicule utilitaire (25 000 € HT)", type: "select", options: () => [["oui", "Oui"], ["non", "Non"]] },
    { k: "stockCible", label: "Stock visé, en semaines de ventes", type: "number", min: 2, max: 16, si: (p) => D.secteurs[p.secteur] && D.secteurs[p.secteur].stockable },
    { groupe: "Forme juridique et capital" },
    { k: "forme", label: "Forme juridique", type: "select", options: () => opt(D.formes, (v) => `${v.nom} (${v.minAssocies === v.maxAssocies ? "1 associé" : `${v.minAssocies} associés ou plus`}${v.capitalMin > 1 ? `, capital minimum ${eur(v.capitalMin)}` : ""})`) },
    { k: "associes", label: "Nombre d’associés", type: "number", min: 1, max: 100 },
    { k: "partJoueur", label: "Votre part du capital, en %", type: "number", min: 1, max: 99, pourcent: true, si: (p) => p.associes > 1, aide: "En SARL, un gérant qui détient plus de 50 % du capital est gérant majoritaire : il relève du régime des indépendants." },
    { k: "capital", label: "Capital social, en euros", type: "number", min: 1 },
    { k: "titres", label: "Nombre de parts ou d’actions", type: "number", min: 1, aide: "La valeur nominale d’un titre est égale au capital divisé par le nombre de titres." },
    { k: "liberation", label: "Part du capital versée à la création, en %", type: "number", min: 20, max: 100, pourcent: true, aide: "Au moins 20 % en SARL et EURL, 50 % en SAS, SASU et SA. Le solde doit être versé dans les cinq ans." },
    { groupe: "Équipe" },
    { k: "effectif", label: "Salariés embauchés à l’ouverture", type: "number", min: 0, max: 15 },
    { k: "salaire", label: "Salaire brut mensuel proposé", type: "number", min: 0, si: (p) => p.effectif > 0 },
    { k: "remuneration", label: "Votre rémunération mensuelle de dirigeant", type: "number", min: 0, aide: "Elle est déductible du résultat, mais pèse sur la trésorerie." },
    { groupe: "Financement" },
    { k: "emprunt", label: "Emprunt bancaire, en euros", type: "number", min: 0 },
    { k: "duree", label: "Durée de l’emprunt", type: "select", options: () => [24, 36, 48, 60, 84].map((x) => [String(x), `${x} mois`]), si: (p) => p.emprunt > 0 }
  ];
  const champsSaisis = CHAMPS.filter((c) => c.k);

  function nouveauBrouillon() {
    const auto = {};
    champsSaisis.forEach((c) => { auto[c.k] = true; });
    return { auto, graine: graineAleatoire() };
  }
  // Valeurs complètes : saisies du joueur, complétées par les valeurs automatiques
  function valeurs() {
    const p = { auto: brouillon.auto };
    champsSaisis.forEach((c) => { if (!brouillon.auto[c.k] && brouillon[c.k] !== undefined) p[c.k] = brouillon[c.k]; });
    if (p.vehicule !== undefined) p.vehicule = p.vehicule === true || p.vehicule === "oui";
    return M.valeursAuto(p, brouillon.graine);
  }
  const affiche = (c, v) => (c.k === "vehicule" ? (v ? "oui" : "non") : c.pourcent ? Math.round(v * 100) : v === undefined || v === null ? "" : v);

  function renderCreation(app) {
    if (!brouillon) brouillon = nouveauBrouillon();
    const v = valeurs();
    app.innerHTML = `
      <div class="container">
        <header class="page-head">
          <h1>Créer votre entreprise</h1>
          <p>Remplissez les éléments que vous voulez décider vous-même. Pour les autres, laissez la case « Automatique » cochée : le jeu propose une valeur cohérente avec le reste du projet, et elle se met à jour quand vous modifiez un autre champ.</p>
        </header>
        <div class="x-actions">
          <button type="button" class="btn" id="cr-auto">Tout en automatique</button>
          <button type="button" class="btn" id="cr-manuel">Tout choisir moi-même</button>
        </div>
        <div class="jeu-creation">
          <form class="jeu-form" id="cr-form" novalidate>
            ${CHAMPS.map((c) => c.groupe ? `<h2 class="jeu-groupe">${esc(c.groupe)}</h2>` : champHTML(c, v)).join("")}
            <p class="jeu-inpi" id="cr-inpi">Avant d’adopter un nom ou une marque, vérifiez qu’ils ne sont pas déjà utilisés ou déposés : recherchez-les sur <a class="link" href="https://data.inpi.fr/" target="_blank" rel="noopener noreferrer">data.inpi.fr</a>, la base officielle de l’INPI (marques et entreprises). Le jeu ne fait pas cette vérification.</p>
          </form>
          <aside class="jeu-resume" id="cr-resume" aria-live="polite"></aside>
        </div>
        <div class="footer-space"></div>
      </div>`;
    majCreation();
    const form = document.getElementById("cr-form");
    form.addEventListener("input", (ev) => {
      const k = ev.target.dataset.champ;
      if (!k) return;
      if (ev.target.type === "checkbox") return;
      const c = champsSaisis.find((x) => x.k === k);
      let val = ev.target.value;
      if (c.type === "number") val = val === "" ? undefined : Number(String(val).replace(",", "."));
      if (c.pourcent && val !== undefined) val = val / 100;
      if (c.k === "duree") val = Number(val);
      brouillon[k] = val;
      majCreation(k);
    });
    form.addEventListener("change", (ev) => {
      const k = ev.target.dataset.auto;
      if (!k) return;
      brouillon.auto[k] = ev.target.checked;
      if (!ev.target.checked) { const cur = valeurs(); brouillon[k] = cur[k]; }
      majCreation();
    });
    form.addEventListener("submit", (ev) => ev.preventDefault());
    const tout = (on) => { champsSaisis.forEach((c) => { if (!on) { const cur = valeurs(); brouillon[c.k] = cur[c.k]; } brouillon.auto[c.k] = on; }); majCreation(); };
    document.getElementById("cr-auto").addEventListener("click", () => tout(true));
    document.getElementById("cr-manuel").addEventListener("click", () => tout(false));
    window.scrollTo(0, 0);
  }

  function champHTML(c, v) {
    const auto = brouillon.auto[c.k];
    const id = "cr-" + c.k;
    const val = affiche(c, v[c.k]);
    const input = c.type === "select"
      ? `<select id="${id}" data-champ="${c.k}" ${auto ? "disabled" : ""}>${c.options().map(([k, l]) => `<option value="${esc(k)}" ${String(val) === String(k) ? "selected" : ""}>${esc(l)}</option>`).join("")}</select>`
      : `<input id="${id}" data-champ="${c.k}" type="${c.type === "number" ? "number" : "text"}" ${c.type === "number" ? `inputmode="numeric" step="any"${c.min !== undefined ? ` min="${c.min}"` : ""}${c.max !== undefined ? ` max="${c.max}"` : ""}` : `maxlength="60" autocomplete="off"`} value="${esc(val)}" ${auto ? "disabled" : ""}>`;
    return `<div class="jeu-champ" data-ligne="${c.k}">
      <label for="${id}">${esc(c.label)}</label>
      <div class="jeu-champ-saisie">${input}<label class="jeu-auto"><input type="checkbox" data-auto="${c.k}" ${auto ? "checked" : ""}> Automatique</label></div>
      ${c.aide ? `<p class="jeu-aide">${esc(c.aide)}</p>` : ""}
      ${c.k === "secteur" ? `<p class="jeu-aide" id="cr-secteur-desc"></p>` : ""}
    </div>`;
  }

  function majCreation(enCours) {
    const v = valeurs();
    champsSaisis.forEach((c) => {
      const ligne = document.querySelector(`[data-ligne="${c.k}"]`);
      if (!ligne) return;
      ligne.hidden = c.si ? !c.si(v) : false;
      const el = document.getElementById("cr-" + c.k), cb = ligne.querySelector("[data-auto]");
      el.disabled = brouillon.auto[c.k];
      cb.checked = brouillon.auto[c.k];
      if (brouillon.auto[c.k] || c.k !== enCours) {
        const val = String(affiche(c, v[c.k]));
        if (el.value !== val && c.k !== enCours) el.value = val;
      }
    });
    const desc = document.getElementById("cr-secteur-desc");
    if (desc && D.secteurs[v.secteur]) desc.textContent = D.secteurs[v.secteur].description;
    const err = M.valider(v);
    const b = M.besoins(v);
    const f = D.formes[v.forme];
    const verse = v.capital * v.liberation;
    const ressources = verse + (v.emprunt || 0);
    const nominal = v.titres ? v.capital / v.titres : 0;
    const titresJoueur = Math.round(v.titres * v.partJoueur);
    const res = document.getElementById("cr-resume");
    res.innerHTML = `
      <h2>Votre projet</h2>
      <dl class="jeu-kv">
        <div><dt>Société</dt><dd>${esc(v.nom)}, ${esc(f ? f.nom : "")}</dd></div>
        <div><dt>Capital</dt><dd>${eur(v.capital)} : ${nb(v.titres)} ${f ? f.titres : "titres"} de ${nb(nominal, 2)} €</dd></div>
        <div><dt>Vos titres</dt><dd>${nb(titresJoueur)} (${pct(v.partJoueur)})${v.associes === 2 ? ", l’autre associé détient le reste" : v.associes > 2 ? `, les ${v.associes - 1} autres associés se partagent le reste` : ""}</dd></div>
        <div><dt>Votre statut social</dt><dd>${f ? (M.estTNS(v) ? "Travailleur indépendant (gérant majoritaire)" : `Assimilé salarié (${f.dirigeant})`) : ""}</dd></div>
      </dl>
      <h3>Besoins de départ</h3>
      <dl class="jeu-kv">
        <div><dt>Agencement du local</dt><dd>${eur(b.agencement)}</dd></div>
        <div><dt>Équipement</dt><dd>${eur(b.equip)}</dd></div>
        ${b.vehicule ? `<div><dt>Véhicule</dt><dd>${eur(b.vehicule)}</dd></div>` : ""}
        <div><dt>Dépôt de garantie du bail</dt><dd>${eur(b.depot)}</dd></div>
        <div><dt>Frais de constitution</dt><dd>${eur(b.frais)}</dd></div>
        ${b.stockInitial ? `<div><dt>Stock de départ</dt><dd>${eur(b.stockInitial)}</dd></div>` : ""}
        <div><dt>Fonds de roulement (3 mois de charges)</dt><dd>${eur(b.roulement)}</dd></div>
        <div class="is-total"><dt>Total</dt><dd>${eur(b.total)}</dd></div>
      </dl>
      <h3>Ressources</h3>
      <dl class="jeu-kv">
        <div><dt>Capital versé</dt><dd>${eur(verse)}</dd></div>
        <div><dt>Emprunt${v.emprunt ? ` sur ${v.duree} mois` : ""}</dt><dd>${eur(v.emprunt || 0)}</dd></div>
        <div class="is-total"><dt>Total</dt><dd>${eur(ressources)}</dd></div>
      </dl>
      ${ressources < b.total ? `<p class="jeu-alerte">Les ressources ne couvrent pas tous les besoins : la trésorerie de départ sera faible, avec un risque de cessation des paiements.</p>` : ""}
      ${err.length ? `<ul class="jeu-erreurs">${err.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
      <button type="button" class="btn btn-primary" id="cr-creer" ${err.length ? "disabled" : ""}>Créer l’entreprise</button>`;
    document.getElementById("cr-creer").addEventListener("click", () => {
      const r = M.creer(valeurs(), brouillon.graine);
      if (!r.ok) return;
      partie = r.partie; rapports = []; brouillon = null;
      message = { ok: true, texte: `${partie.entreprise.nom} est immatriculée. Les écritures de création sont passées : capital, frais de constitution, emprunt, investissements, dépôt de garantie. Vos premiers salariés arrivent en semaine 1.` };
      sauver();
      location.hash = "#/jeu/partie";
    });
  }

  /* ======================================================================
     PARTIE EN COURS
     ====================================================================== */
  const ONGLETS = [["tableau", "Tableau de bord"], ["decisions", "Décisions"], ["personnel", "Personnel"], ["evenements", "Événements"], ["comptes", "Comptabilité"], ["hypotheses", "Hypothèses"]];

  function renderPartie(app, onglet) {
    if (!partie) { location.hash = "#/jeu"; return; }
    appliquerVerrous();
    const st = partie, e = st.entreprise, sec = D.secteurs[e.secteur];
    if (!ONGLETS.some(([k]) => k === onglet)) onglet = "tableau";
    const treso = M.tresorerie(st);
    app.innerHTML = `
      <div class="container jeu">
        <header class="jeu-tete">
          <div>
            <h1>${esc(e.nom)}</h1>
            <p>${esc(e.forme)} · ${esc(sec.nom)} · ${esc(D.zones[e.zone].nom)}${e.marque && e.marque !== e.nom ? ` · marque ${esc(e.marque)}` : ""}</p>
          </div>
          <div class="jeu-tete-droite">
            <p class="jeu-semaine">${st.fin ? "Exercice terminé" : `${esc(M.libelleSemaine(st.semaine))} sur 52`}</p>
            <p class="jeu-treso">Trésorerie <span class="${treso < 0 ? "jeu-mauvais" : ""}">${eur(treso)}</span></p>
            ${st.fin ? "" : `<div class="x-actions jeu-avancer">
              <button type="button" class="btn btn-primary" id="jeu-semaine">Passer à la semaine suivante</button>
              <button type="button" class="btn" id="jeu-mois">Jusqu’à la fin du mois</button>
            </div>`}
          </div>
        </header>
        <nav class="doc-nav cpt-nav" aria-label="Sections du jeu">
          ${ONGLETS.map(([k, l]) => `<a href="#/jeu/partie/${k}" class="${k === onglet ? "is-active" : ""}">${esc(l)}</a>`).join("")}
        </nav>
        ${message ? `<p class="jeu-message ${message.ok ? "" : "jeu-message-erreur"}" role="status">${esc(message.texte)}</p>` : ""}
        <div id="jeu-contenu">${({ tableau: ongletTableau, decisions: ongletDecisions, personnel: ongletPersonnel, evenements: ongletEvenements, comptes: ongletComptes, hypotheses: ongletHypotheses })[onglet]()}</div>
        <div class="footer-space"></div>
      </div>`;
    message = null;
    const avancer = (jusquaFinMois) => {
      rapports = [];
      do {
        const r = M.avancer(st);
        if (!r.ok) break;
        rapports.push(r);
      } while (jusquaFinMois && !st.fin && M.moisDe(st.semaine + 1) === M.moisDe(st.semaine) && st.semaine < 52);
      sauver();
      if (location.hash === "#/jeu/partie/tableau" || location.hash === "#/jeu/partie") render(app, ["jeu", "partie", "tableau"]);
      else location.hash = "#/jeu/partie/tableau";
      window.scrollTo(0, 0);
    };
    const b1 = document.getElementById("jeu-semaine"), b2 = document.getElementById("jeu-mois");
    if (b1) b1.addEventListener("click", () => avancer(false));
    if (b2) b2.addEventListener("click", () => avancer(true));
    ({ tableau: brancherTableau, decisions: brancherDecisions, personnel: brancherPersonnel, comptes: brancherComptes })[onglet]?.(app);
    const actif = app.querySelector(".doc-nav .is-active");
    if (actif) { const nav = actif.parentElement; if (nav.scrollWidth > nav.clientWidth) nav.scrollLeft = actif.offsetLeft - nav.offsetLeft - (nav.clientWidth - actif.offsetWidth) / 2; }
  }

  // ---------- Tableau de bord ----------
  function blocEvenement(h) {
    const ecr = partie.journal.filter((j) => h.ecritures.includes(j.n));
    return `<article class="jeu-evenement">
      <p class="jeu-ev-tete"><span>Semaine ${h.s}</span><span>${esc(h.categorie || "")}</span></p>
      <h3>${esc(h.titre)}</h3>
      <p>${esc(h.texte)}</p>
      ${ecr.length ? window.Site.journalHTML(ecr.map((j) => ({ date: j.date, libelle: j.libelle, lignes: j.lignes })), false) : ""}
      ${h.sansEcriture ? `<p class="jeu-aide">${esc(h.sansEcriture)}</p>` : ""}
    </article>`;
  }

  function ongletTableau() {
    const st = partie, et = M.etats(st), s = et.sig;
    const histo = st.historique;
    const der = histo[histo.length - 1];
    const cp = et.bilan.cp;
    const alertes = [];
    if (st.cessationDepuis !== null) alertes.push(`Cessation des paiements depuis la semaine ${st.cessationDepuis} : sans retour sous le découvert autorisé (${eur(st.entreprise.decouvert)}), la liquidation judiciaire sera prononcée en semaine ${st.cessationDepuis + 6}. Leviers : apport en compte courant, réduction des charges, hausse des prix, délais clients plus courts.`);
    if (cp < st.entreprise.capital / 2) alertes.push(`Les capitaux propres (${eur(cp)}) sont inférieurs à la moitié du capital. À la clôture, les associés devront décider dans les quatre mois s’il y a lieu de dissoudre la société ; sinon, la situation doit être régularisée dans les deux ans.`);
    if (st.entreprise.liberation < 1 && st.semaine >= 40 && !st.fin) alertes.push("Le capital n’est pas entièrement versé : la société ne peut pas bénéficier du taux réduit d’impôt sur les sociétés de 15 %.");
    const finHTML = st.fin ? blocFin(et) : "";
    return `
      ${finHTML}
      ${rapports.length ? `<section class="cpt-section"><h2>${rapports.length > 1 ? `Les semaines ${rapports[0].ligne.s} à ${rapports[rapports.length - 1].ligne.s}` : `Semaine ${rapports[0].ligne.s}`}</h2>
        ${rapports.map((r) => (r.evenement ? blocEvenement(r.evenement) : "")).join("")}
        ${rapports.flatMap((r) => r.messages).map((t) => `<p class="jeu-alerte">${esc(t)}</p>`).join("")}
      </section>` : ""}
      ${alertes.map((t) => `<p class="jeu-alerte">${esc(t)}</p>`).join("")}
      <section class="cpt-section">
        <h2>Indicateurs ${et.provisoire ? "depuis le début de l’exercice" : "de l’exercice"}</h2>
        <dl class="jeu-kpi">
          <div><dt>Chiffre d’affaires</dt><dd>${eur(s.ca)}</dd></div>
          <div><dt>Excédent brut d’exploitation</dt><dd class="${s.ebe < 0 ? "jeu-mauvais" : ""}">${eur(s.ebe)}</dd></div>
          <div><dt>Résultat${et.provisoire ? " provisoire" : " net"}</dt><dd class="${s.resultat < 0 ? "jeu-mauvais" : "jeu-bon"}">${eur(s.resultat)}</dd></div>
          <div><dt>Trésorerie</dt><dd class="${et.tresorerie < 0 ? "jeu-mauvais" : ""}">${eur(et.tresorerie)}</dd></div>
          <div><dt>Capacité d’autofinancement</dt><dd>${eur(s.caf)}</dd></div>
          <div><dt>Seuil de rentabilité annuel</dt><dd>${et.seuil ? eur(et.seuil) : "non calculable"}</dd></div>
          <div><dt>Effectif</dt><dd>${M.actifs(st).length} salarié${M.actifs(st).length > 1 ? "s" : ""}</dd></div>
          <div><dt>Notoriété</dt><dd>${pct(st.notoriete)}</dd></div>
        </dl>
        ${et.seuil && st.semaine > 4 ? `<p class="cpt-p">À ce rythme, le chiffre d’affaires annuel serait de ${eur(et.caAnnuel)}, ${et.caAnnuel >= et.seuil ? "au-dessus" : "en dessous"} du seuil de rentabilité de ${eur(et.seuil)}. Le seuil est le chiffre d’affaires qui couvre exactement les charges fixes.</p>` : ""}
        ${der ? `<p class="cpt-p">La semaine dernière : demande de ${eur(der.demande)}, capacité de ${eur(der.capacite)}, ventes de ${eur(der.ca)}${der.service < 0.98 ? ` : ${pct(1 - der.service)} des clients n’ont pas pu être servis, faute de personnel${D.secteurs[st.entreprise.secteur].stockable ? " ou de stock" : ""}` : ""}.</p>` : ""}
      </section>
      ${histo.length > 1 ? `<section class="cpt-section">
        <h2>Évolution semaine par semaine</h2>
        <h3 class="cpt-h">Chiffre d’affaires hebdomadaire et demande</h3>
        ${graphique(histo, "ca", "demande")}
        <h3 class="cpt-h">Trésorerie en fin de semaine</h3>
        ${graphique(histo, "tresorerie", null, -st.entreprise.decouvert)}
      </section>` : ""}
      <section class="cpt-section">
        <h2>Ratios de santé financière</h2>
        <p class="cpt-p">${et.provisoire ? "Calculés sur les comptes à date, avec les amortissements et le stock estimés à ce jour." : "Calculés sur les comptes de l’exercice clos."} Les formules sont détaillées dans l’onglet Documents financiers, document Ratios.</p>
        <div class="jr-wrap"><table class="cpt-table cours-table jeu-ratios">
          <thead><tr><th>Ratio</th><th>Valeur</th><th>Repère</th><th>Appréciation</th></tr></thead>
          <tbody>${et.ratios.map((r) => `<tr><td>${esc(r.nom)}<span class="jeu-formule">${esc(r.formule)}</span></td><td class="jeu-num">${valeurRatio(r)}</td><td>${esc(r.repere)}</td><td class="${r.etat === "bon" ? "jeu-bon" : r.etat === "mauvais" ? "jeu-mauvais" : "jeu-moyen"}">${r.etat ? ({ bon: "Bon", moyen: "À surveiller", mauvais: "Critique" })[r.etat] : "Pas encore calculable"}</td></tr>`).join("")}</tbody>
        </table></div>
      </section>`;
  }

  function valeurRatio(r) {
    if (r.valeur === null || r.valeur === undefined || !isFinite(r.valeur)) return "–";
    if (r.format === "%") return pct(r.valeur);
    if (r.format === "j") return nb(r.valeur) + " jours";
    if (r.format === "ans") return nb(r.valeur, 1) + " ans";
    return nb(r.valeur, 2);
  }

  // Graphique en barres (série principale) et ligne (série secondaire), en SVG
  function graphique(histo, cle, cle2, seuil) {
    const L = 640, Hh = 200, mg = 8;
    const vals = histo.map((h) => h[cle]).concat(cle2 ? histo.map((h) => h[cle2]) : []).concat(seuil !== undefined ? [seuil, 0] : [0]);
    const max = Math.max(...vals), min = Math.min(...vals);
    const y = (v) => mg + (Hh - 2 * mg) * (1 - (v - min) / ((max - min) || 1));
    const pas = L / 52, larg = Math.max(2, pas - 3);
    const barres = histo.map((h) => { const y0 = y(0), y1 = y(h[cle]); return `<rect class="${h[cle] < 0 ? "jeu-g-neg" : "jeu-g-barre"}" x="${((h.s - 1) * pas + 1.5).toFixed(1)}" y="${Math.min(y0, y1).toFixed(1)}" width="${larg.toFixed(1)}" height="${Math.max(0.5, Math.abs(y1 - y0)).toFixed(1)}"></rect>`; }).join("");
    const ligne = cle2 ? `<polyline class="jeu-g-ligne" points="${histo.map((h) => `${((h.s - 0.5) * pas).toFixed(1)},${y(h[cle2]).toFixed(1)}`).join(" ")}"></polyline>` : "";
    const zero = `<line class="jeu-g-zero" x1="0" x2="${L}" y1="${y(0).toFixed(1)}" y2="${y(0).toFixed(1)}"></line>`;
    const limite = seuil !== undefined ? `<line class="jeu-g-seuil" x1="0" x2="${L}" y1="${y(seuil).toFixed(1)}" y2="${y(seuil).toFixed(1)}"></line>` : "";
    return `<figure class="jeu-graphique">
      <svg viewBox="0 0 ${L} ${Hh}" preserveAspectRatio="none" role="img" aria-label="${esc(cle === "ca" ? "Chiffre d’affaires et demande par semaine" : "Trésorerie par semaine")}">${zero}${limite}${barres}${ligne}</svg>
      <figcaption><span>Maximum ${eur(max)}</span><span>${cle2 ? "Barres : ventes. Ligne : demande." : seuil !== undefined ? `Ligne pointillée : découvert autorisé (${eur(seuil)}).` : ""}</span><span>Minimum ${eur(min)}</span></figcaption>
    </figure>`;
  }

  function blocFin(et) {
    const st = partie;
    if (st.fin.type === "liquidation") {
      return `<section class="jeu-fin">
        <h2>Liquidation judiciaire</h2>
        <p>${esc(st.fin.texte)}</p>
        <p>Pour la prochaine partie : surveillez le seuil de rentabilité et la trésorerie, et n’embauchez que si la demande le justifie durablement. Un apport en compte courant ou un emprunt doivent être décidés avant que la banque ne refuse de suivre.</p>
        <div class="x-actions"><a class="btn btn-primary" href="#/jeu">Recommencer</a></div>
      </section>`;
    }
    const res = et.sig.resultat;
    const aff = st.affectation;
    const reserve = Math.min(res * 0.05, st.entreprise.capital * 0.1);
    return `<section class="jeu-fin">
      <h2>Exercice clos : ${res >= 0 ? `bénéfice de ${eur(res)}` : `perte de ${eur(-res)}`}</h2>
      <p>${esc(st.fin.texte)} ${res >= 0 && et.sig.is > 0 ? `L’impôt sur les sociétés s’élève à ${eur(et.sig.is)}.` : ""}</p>
      ${aff ? `<p>${aff.dividendes || aff.reserveLegale ? `Décision des associés : ${eur(aff.reserveLegale)} en réserve légale, ${eur(aff.dividendes)} de dividendes, ${eur(aff.report)} en report à nouveau.` : "La perte est inscrite en report à nouveau."} L’écriture d’affectation sera passée au début de l’exercice suivant :</p>
        ${window.Site.journalHTML([{ date: "Exercice suivant, après l’assemblée", libelle: aff.ecriture.libelle, lignes: aff.ecriture.lignes }], false)}
        <div class="x-actions"><a class="btn" href="#/jeu">Nouvelle partie</a></div>` : `
        <h3>Assemblée générale d’approbation des comptes</h3>
        ${res > 0 ? `<p>Les associés approuvent les comptes et décident de l’affectation du bénéfice. 5 % vont obligatoirement à la réserve légale (${eur(reserve)}), jusqu’à ce qu’elle atteigne 10 % du capital. Le reste peut être distribué en dividendes ou laissé dans la société en report à nouveau.</p>
          <div class="jeu-ligne-action">
            <label for="jeu-div">Dividendes à distribuer (au plus ${eur(res - reserve)})</label>
            <input id="jeu-div" type="number" min="0" max="${Math.floor(res - reserve)}" step="100" value="0">
            <button type="button" class="btn btn-primary" id="jeu-affecter">Voter l’affectation</button>
          </div>` : `<p>Les associés approuvent les comptes. La perte sera inscrite en report à nouveau débiteur : aucun dividende n’est possible.</p>
          <button type="button" class="btn btn-primary" id="jeu-affecter">Approuver les comptes</button>`}`}
    </section>`;
  }

  function brancherTableau() {
    const b = document.getElementById("jeu-affecter");
    if (b) b.addEventListener("click", () => {
      const inp = document.getElementById("jeu-div");
      const r = M.affecter(partie, inp ? Number(inp.value) || 0 : 0);
      message = { ok: r.ok, texte: r.message };
      sauver(); render(document.getElementById("app"), ["jeu", "partie", "tableau"]);
    });
  }

  // ---------- Décisions ----------
  function caseAuto(cle, libre) {
    const a = partie.decisions.auto[cle];
    return `<label class="jeu-auto"><input type="checkbox" data-dauto="${cle}" ${a ? "checked" : ""} ${libre === false ? "disabled" : ""}> Automatique</label>`;
  }
  function ongletDecisions() {
    const st = partie, d = st.decisions, e = st.entreprise, sec = D.secteurs[e.secteur], pr = M.profil(e);
    const fini = !!st.fin;
    const dis = (cond) => (cond || fini ? "disabled" : "");
    const invest = M.investissementsPossibles(st);
    return `
      ${fini ? `<p class="jeu-note">L’exercice est terminé : les décisions ne sont plus modifiables.</p>` : ""}
      <p class="cpt-p">Les décisions s’appliquent dès la semaine suivante et restent valables jusqu’à ce que vous les changiez. Une décision en automatique est prise par le jeu selon les pratiques courantes du secteur.</p>
      <section class="jeu-decision">
        <h2>Prix de vente</h2>
        <p class="jeu-aide">100 % correspond au prix moyen du marché dans votre zone. Plus cher, vous vendez moins mais avec plus de marge ; moins cher, l’inverse. Dans votre secteur, une hausse de prix de 10 % fait perdre environ ${Math.round(sec.elasticite * 10)} % de volume.</p>
        <div class="jeu-ligne-action">
          <input type="range" min="80" max="130" step="1" value="${Math.round(d.prix * 100)}" data-dec="prix" aria-label="Prix de vente en pourcentage du prix du marché" ${dis(d.auto.prix)}>
          <output id="out-prix">${Math.round(d.prix * 100)} %</output>
          ${caseAuto("prix")}
        </div>
      </section>
      <section class="jeu-decision">
        <h2>Rémunération du dirigeant</h2>
        <p class="jeu-aide">${M.estTNS(e) ? "Gérant majoritaire : vos cotisations sociales personnelles représentent environ 42 % de votre rémunération (compte 646)." : `Comme ${D.formes[e.forme].dirigeant}, vous êtes assimilé salarié : cotisations salariales et patronales s’appliquent, sans assurance chômage.`} Montant mensuel brut.</p>
        <div class="jeu-ligne-action"><input type="number" min="0" max="15000" step="100" value="${d.remuneration}" data-dec="remuneration" aria-label="Rémunération mensuelle du dirigeant" ${dis(false)}><span>€ par mois</span></div>
      </section>
      <section class="jeu-decision">
        <h2>Budget marketing</h2>
        ${ouvert("marketing") ? "" : verrou("marketing")}
        <p class="jeu-aide">Publicité, réseaux sociaux, référencement. Le budget habituel du secteur est d’environ ${eur(pr.marketingRef)} par mois. Les dépenses supplémentaires ont un effet de plus en plus faible.${sec.marketingFort ? " En vente en ligne, sans marketing, les clients ne vous trouvent pas." : ""}</p>
        <div class="jeu-ligne-action"><input type="number" min="0" max="50000" step="50" value="${d.marketing}" data-dec="marketing" aria-label="Budget marketing mensuel" ${dis(d.auto.marketing || !ouvert("marketing"))}><span>€ HT par mois</span>${caseAuto("marketing", ouvert("marketing"))}</div>
      </section>
      ${sec.stockable ? `<section class="jeu-decision">
        <h2>Niveau de stock</h2>
        <p class="jeu-aide">Le stock visé, exprimé en semaines de ventes. Trop bas, vous manquez des ventes ; trop haut, l’argent dort dans la réserve et le besoin en fonds de roulement augmente.</p>
        <div class="jeu-ligne-action"><input type="number" min="1" max="16" step="1" value="${d.stockCible}" data-dec="stockCible" aria-label="Stock visé en semaines" ${dis(d.auto.stock)}><span>semaines</span>${caseAuto("stock")}</div>
      </section>` : ""}
      <section class="jeu-decision">
        <h2>Délais de paiement</h2>
        ${ouvert("delais") ? "" : verrou("delais")}
        ${sec.b2b ? `<p class="jeu-aide">Délai accordé aux clients : un délai long attire des clients mais retarde les encaissements. La loi plafonne les délais à 60 jours après la date de facture, sauf exceptions.</p>
        <div class="jeu-ligne-action"><label for="dec-dc">Clients</label><select id="dec-dc" data-dec="delaiClients" ${dis(d.auto.delais || !ouvert("delais"))}>${[0, 30, 45, 60].map((x) => `<option value="${x}" ${d.delaiClients === x ? "selected" : ""}>${x ? x + " jours" : "Paiement à la commande"}</option>`).join("")}</select></div>` : `<p class="jeu-aide">Vos clients paient au comptant.</p>`}
        <p class="jeu-aide">Délai obtenu des fournisseurs : payer plus tard soulage la trésorerie, mais les fournisseurs appliquent alors des conditions moins favorables (+0,5 % à 45 jours, +1,5 % à 60 jours).</p>
        <div class="jeu-ligne-action"><label for="dec-df">Fournisseurs</label><select id="dec-df" data-dec="delaiFournisseurs" ${dis(d.auto.delais || !ouvert("delais"))}>${[30, 45, 60].map((x) => `<option value="${x}" ${d.delaiFournisseurs === x ? "selected" : ""}>${x} jours</option>`).join("")}</select>${caseAuto("delais", ouvert("delais"))}</div>
      </section>
      <section class="jeu-decision">
        <h2>Heures supplémentaires</h2>
        ${ouvert("heuresSup") ? "" : verrou("heuresSup")}
        <p class="jeu-aide">Les salariés travaillent environ 3,5 heures de plus par semaine, majorées de 25 % : la capacité augmente d’environ 10 %, la masse salariale d’environ 12,5 %. Les durées maximales restent respectées (48 heures sur une semaine, 44 heures en moyenne sur 12 semaines).</p>
        <div class="jeu-ligne-action"><label class="jeu-check"><input type="checkbox" data-dec="heuresSup" ${d.heuresSup ? "checked" : ""} ${dis(d.auto.heuresSup || !ouvert("heuresSup"))}> Faire des heures supplémentaires</label>${caseAuto("heuresSup", ouvert("heuresSup"))}</div>
      </section>
      <section class="jeu-decision">
        <h2>Motiver et former l’équipe</h2>
        ${ouvert("primes") ? "" : verrou("primes")}
        <p class="jeu-aide">Prime exceptionnelle versée à chaque salarié avec la paie du mois (compte 6413) : un coup de pouce à la motivation pendant le mois.</p>
        <div class="jeu-ligne-action"><input type="number" min="0" max="3000" step="50" value="${d.prime}" data-dec="prime" aria-label="Prime par salarié" ${dis(!ouvert("primes"))}><span>€ brut par salarié, ce mois-ci</span></div>
        ${ouvert("formation") ? "" : verrou("formation")}
        <p class="jeu-aide">Une session de formation (1 500 € HT, payée à la fin du mois) rend l’équipe présente plus efficace de 5 % par niveau, jusqu’à deux niveaux.</p>
        <div class="jeu-ligne-action"><label class="jeu-check"><input type="checkbox" data-dec="formation" ${d.formation ? "checked" : ""} ${dis(!ouvert("formation"))}> Organiser une formation ce mois-ci</label></div>
      </section>
      <section class="jeu-decision">
        <h2>Investir</h2>
        ${ouvert("investissement") ? "" : verrou("investissement")}
        <p class="jeu-aide">Un investissement est inscrit à l’actif et amorti sur sa durée d’utilisation : il ne pèse sur le résultat que par l’amortissement, mais il pèse tout de suite sur la trésorerie (paiement à 3 semaines).</p>
        ${invest.length ? `<ul class="jeu-invest">${invest.map((x) => `<li><div><strong>${esc(x.libelle)}</strong><span>${esc(x.detail)} ${eur(x.montant)} HT, amorti sur ${x.duree} ans.</span></div><button type="button" class="btn" data-investir="${x.id}" ${dis(!ouvert("investissement"))}>Acheter</button></li>`).join("")}</ul>` : `<p class="jeu-aide">Aucun investissement supplémentaire disponible.</p>`}
      </section>
      <section class="jeu-decision">
        <h2>Financer</h2>
        ${ouvert("emprunt") ? "" : verrou("emprunt")}
        <p class="jeu-aide">Selon vos capitaux propres et vos dettes, la banque peut vous prêter jusqu’à ${eur(M.capaciteEmprunt(st))}. Taux de base : ${nb(D.hypotheses.tauxEmprunt * 100, 1)} %, majoré d’un point si l’entreprise est en perte.</p>
        <div class="jeu-ligne-action">
          <input type="number" min="1000" step="1000" placeholder="Montant" id="dec-emprunt" aria-label="Montant de l’emprunt" ${dis(!ouvert("emprunt"))}>
          <select id="dec-emprunt-duree" aria-label="Durée de l’emprunt" ${dis(!ouvert("emprunt"))}>${[24, 36, 48, 60].map((x) => `<option value="${x}">${x} mois</option>`).join("")}</select>
          <button type="button" class="btn" id="dec-emprunter" ${dis(!ouvert("emprunt"))}>Demander le prêt</button>
        </div>
        ${ouvert("compteCourant") ? "" : verrou("compteCourant")}
        <p class="jeu-aide">Apport en compte courant d’associé : vous prêtez de l’argent personnel à la société. Il n’augmente pas le capital et devra vous être remboursé.</p>
        <div class="jeu-ligne-action">
          <input type="number" min="100" step="500" placeholder="Montant" id="dec-apport" aria-label="Montant de l’apport" ${dis(!ouvert("compteCourant"))}>
          <button type="button" class="btn" id="dec-apporter" ${dis(!ouvert("compteCourant"))}>Apporter</button>
        </div>
      </section>`;
  }

  function brancherDecisions(app) {
    const st = partie, d = st.decisions;
    const rafraichir = (texte, ok) => { if (texte) message = { ok: ok !== false, texte }; sauver(); render(app, ["jeu", "partie", "decisions"]); };
    app.querySelectorAll("[data-dauto]").forEach((cb) => cb.addEventListener("change", () => { d.auto[cb.dataset.dauto] = cb.checked; rafraichir(); }));
    app.querySelectorAll("[data-dec]").forEach((el) => {
      const k = el.dataset.dec;
      const lire = () => {
        if (el.type === "checkbox") return el.checked;
        const n = Number(el.value);
        if (k === "prix") return Math.min(1.3, Math.max(0.8, n / 100));
        if (k === "stockCible") return Math.min(16, Math.max(1, Math.round(n) || 1));
        if (k === "remuneration") return Math.min(15000, Math.max(0, n || 0));
        if (k === "marketing") return Math.min(50000, Math.max(0, n || 0));
        if (k === "prime") return Math.min(3000, Math.max(0, n || 0));
        return n;
      };
      el.addEventListener(el.type === "range" ? "input" : "change", () => {
        d[k] = lire();
        if (k === "prix") document.getElementById("out-prix").textContent = Math.round(d.prix * 100) + " %";
        sauver();
      });
    });
    app.querySelectorAll("[data-investir]").forEach((b) => b.addEventListener("click", () => { const r = M.investir(st, b.dataset.investir); rafraichir(r.message, r.ok); }));
    const be = document.getElementById("dec-emprunter");
    if (be) be.addEventListener("click", () => { const r = M.emprunter(st, Number(document.getElementById("dec-emprunt").value), Number(document.getElementById("dec-emprunt-duree").value)); rafraichir(r.message, r.ok); });
    const ba = document.getElementById("dec-apporter");
    if (ba) ba.addEventListener("click", () => { const r = M.apporter(st, Number(document.getElementById("dec-apport").value)); rafraichir(r.message, r.ok); });
  }

  // ---------- Personnel ----------
  function statut(x, s) {
    if (x.arrivee > s) return `Arrive en semaine ${x.arrivee}`;
    if (x.depart !== null && x.depart <= s) return `Parti en semaine ${x.depart} (${x.motif})`;
    const t = [];
    if (x.depart !== null) t.push(`Départ prévu en semaine ${x.depart} (${x.motif})`);
    if (x.absentJusqua >= s) t.push(`Absent jusqu’à la semaine ${x.absentJusqua}`);
    if (s <= x.essaiFin) t.push(`Période d’essai jusqu’à la semaine ${x.essaiFin}`);
    if (x.contrat === "CDD") t.push(`Fin du CDD en semaine ${x.finCDD}`);
    return t.join(". ") || "En poste";
  }
  function ongletPersonnel() {
    const st = partie, s = st.semaine, d = st.decisions, pr = M.profil(st.entreprise), sec = pr.sec;
    const liste = st.personnel.slice().sort((a, b) => (a.depart !== null && a.depart <= s) - (b.depart !== null && b.depart <= s));
    const effectif = M.actifs(st).length;
    const fini = !!st.fin;
    return `
      <p class="cpt-p">${effectif} salarié${effectif > 1 ? "s" : ""} en poste. Salaire du marché pour votre zone : environ ${eur(pr.salaireMarche)} brut par mois. SMIC : ${eur(D.SMIC_MENSUEL)} brut par mois pour 35 heures.${effectif >= 8 ? " À partir de 11 salariés pendant 12 mois consécutifs, l’entreprise doit organiser l’élection d’un comité social et économique." : ""}</p>
      <div class="jr-wrap"><table class="cpt-table cours-table jeu-personnel">
        <thead><tr><th>Salarié</th><th>Contrat</th><th>Salaire brut</th><th>Situation</th><th>Action</th></tr></thead>
        <tbody>${liste.length ? liste.map((x) => {
          const parti = x.depart !== null && x.depart <= s;
          const modes = x.arrivee > s ? [["annuler", "Annuler le recrutement"]] : s <= x.essaiFin ? [["essai", "Rompre la période d’essai"]] : x.contrat === "CDD" ? [["accord", "Rupture d’un commun accord"]] : [["licenciement", "Licenciement pour motif personnel"], ["conventionnelle", "Proposer une rupture conventionnelle"]];
          return `<tr class="${parti ? "jeu-gris" : ""}"><td>${esc(x.prenom)} ${esc(x.nom)}<span class="jeu-formule">${esc(x.poste)}</span></td><td>${x.contrat}${x.contrat === "CDD" ? ` (${x.finCDD - x.arrivee + 1} sem.)` : ""}</td><td class="jeu-num">${eur(x.brut)}</td><td>${esc(statut(x, s))}</td>
            <td>${parti || x.depart !== null || fini ? "" : ouvert("rupture") || x.arrivee > s ? `<select data-rompre="${x.id}" aria-label="Action pour ${esc(x.prenom)}"><option value="">Choisir…</option>${modes.map(([k, l]) => `<option value="${k}">${esc(l)}</option>`).join("")}</select>` : `<span class="jeu-gris">Verrouillé</span>`}</td></tr>`;
        }).join("") : `<tr><td colspan="5">Aucun salarié pour l’instant.</td></tr>`}</tbody>
      </table></div>
      ${ouvert("rupture") ? "" : verrou("rupture")}
      <section class="jeu-decision">
        <h2>Recruter</h2>
        ${ouvert("embauche") ? `
          <div class="jeu-ligne-action">${caseAuto("effectif")}<span class="jeu-aide">En automatique, le jeu recrute quand la demande dépasse durablement la capacité et que l’embauche est rentable.</span></div>
          <div class="jeu-recrutement">
            <label>Poste<select id="rec-poste">${sec.postes.map((p) => `<option>${esc(p)}</option>`).join("")}</select></label>
            <label>Contrat<select id="rec-contrat"><option value="CDI">CDI</option><option value="CDD">CDD</option></select></label>
            <label>Durée du CDD (semaines)<input id="rec-duree" type="number" min="2" max="78" value="26"></label>
            <label>Salaire brut mensuel<input id="rec-brut" type="number" min="0" step="10" value="${pr.salaireMarche}"></label>
            <button type="button" class="btn btn-primary" id="rec-ok" ${fini ? "disabled" : ""}>Recruter</button>
          </div>
          <p class="jeu-aide">Le recrutement prend trois semaines (annonce de 300 € HT, entretiens, déclaration préalable à l’embauche). Un CDD n’est possible que pour un besoin temporaire : remplacement, surcroît d’activité, saison. À son terme, une indemnité de fin de contrat de 10 % est due.</p>` : verrou("embauche")}
      </section>`;
  }
  function brancherPersonnel(app) {
    const st = partie;
    const rafraichir = (r) => { message = { ok: r.ok, texte: r.message }; sauver(); render(app, ["jeu", "partie", "personnel"]); };
    app.querySelectorAll("[data-rompre]").forEach((sel) => sel.addEventListener("change", () => {
      if (!sel.value) return;
      rafraichir(sel.value === "annuler" ? M.rompre(st, Number(sel.dataset.rompre), "essai") : M.rompre(st, Number(sel.dataset.rompre), sel.value));
    }));
    app.querySelectorAll("[data-dauto]").forEach((cb) => cb.addEventListener("change", () => { st.decisions.auto[cb.dataset.dauto] = cb.checked; sauver(); render(app, ["jeu", "partie", "personnel"]); }));
    const ok = document.getElementById("rec-ok");
    if (ok) ok.addEventListener("click", () => rafraichir(M.recruter(st, {
      poste: document.getElementById("rec-poste").value, contrat: document.getElementById("rec-contrat").value,
      dureeSem: Number(document.getElementById("rec-duree").value), brut: Number(document.getElementById("rec-brut").value)
    })));
  }

  // ---------- Événements ----------
  function ongletEvenements() {
    const h = partie.evenements.historique;
    return h.length ? `<p class="cpt-p">${h.length} événement${h.length > 1 ? "s" : ""} sur 52. Les plus récents en premier.</p>${h.slice().reverse().map(blocEvenement).join("")}` : `<p class="no-result">Aucun événement pour l’instant : passez à la semaine suivante.</p>`;
  }

  // ---------- Comptabilité ----------
  function ongletComptes() {
    const st = partie, et = M.etats(st), s = et.sig, b = et.bilan;
    const lignes = st.journal.filter((j) => journalFiltre === "tout" || j.origine === journalFiltre);
    const visibles = journalTout ? lignes : lignes.slice(-30);
    const ligneSig = (l, v, total) => `<div class="cpt-bilan-row${total ? " is-total" : ""}"><span>${esc(l)}</span><span>${eur(v)}</span></div>`;
    return `
      <section class="cpt-section">
        <h2>Compte de résultat ${et.provisoire ? "provisoire" : "de l’exercice"}</h2>
        ${et.provisoire ? `<p class="cpt-p">Établi à la semaine ${st.semaine}, avec les amortissements et le stock estimés à cette date. Les écritures d’inventaire définitives seront passées à la clôture, en semaine 52.</p>` : ""}
        <div class="jeu-sig">
          ${ligneSig("Chiffre d’affaires", s.ca)}${ligneSig("Achats consommés", -s.achats)}${ligneSig("Services extérieurs (loyer, énergie, honoraires…)", -s.servicesExt)}
          ${ligneSig("Valeur ajoutée", s.va, true)}${ligneSig("Subventions d’exploitation", s.subv)}${ligneSig("Impôts et taxes", -s.impots)}${ligneSig("Charges de personnel", -s.personnel)}
          ${ligneSig("Excédent brut d’exploitation", s.ebe, true)}${ligneSig("Autres produits et charges de gestion", s.autresProduits - s.autresCharges)}${ligneSig("Dotations nettes aux amortissements et provisions", s.reprises - s.dotations)}
          ${ligneSig("Résultat d’exploitation", s.rex, true)}${ligneSig("Résultat financier", s.financier)}${ligneSig("Résultat exceptionnel", s.exceptionnel)}${ligneSig("Impôt sur les sociétés", -s.is)}
          ${ligneSig("Résultat net", s.resultat, true)}
        </div>
      </section>
      <section class="cpt-section">
        <h2>Bilan ${et.provisoire ? "à date" : "de clôture"}</h2>
        <div class="cpt-bilan">
          <div class="cpt-bilan-col"><p class="cpt-bilan-head c-actif">Actif</p>${b.actif.filter((x) => Math.abs(x[1]) >= 0.5).map(([l, v]) => ligneSig(l, v)).join("")}${ligneSig("Total", b.totalActif, true)}</div>
          <div class="cpt-bilan-col"><p class="cpt-bilan-head c-cp">Passif</p>${b.passif.filter((x) => Math.abs(x[1]) >= 0.5).map(([l, v]) => ligneSig(l, v)).join("")}${ligneSig("Total", b.totalPassif, true)}</div>
        </div>
      </section>
      <section class="cpt-section">
        <h2>Journal</h2>
        <div class="jeu-ligne-action">
          <label for="jr-filtre">Afficher</label>
          <select id="jr-filtre">${[["tout", "Toutes les écritures"], ["creation", "Création"], ["gestion", "Gestion courante"], ["evenement", "Événements"], ["cloture", "Clôture"]].map(([k, l]) => `<option value="${k}" ${journalFiltre === k ? "selected" : ""}>${l}</option>`).join("")}</select>
          <span class="jeu-aide">${lignes.length} écriture${lignes.length > 1 ? "s" : ""}${!journalTout && lignes.length > 30 ? ", les 30 dernières sont affichées" : ""}.</span>
          ${lignes.length > 30 ? `<button type="button" class="btn" id="jr-tout">${journalTout ? "N’afficher que les 30 dernières" : "Tout afficher"}</button>` : ""}
        </div>
        ${visibles.length ? window.Site.journalHTML(visibles.slice().reverse().map((j) => ({ date: `N° ${j.n} · ${j.date}`, libelle: j.libelle, lignes: j.lignes })), false) : `<p class="no-result">Aucune écriture.</p>`}
      </section>`;
  }
  function brancherComptes(app) {
    const f = document.getElementById("jr-filtre");
    f.addEventListener("change", () => { journalFiltre = f.value; render(app, ["jeu", "partie", "comptes"]); });
    const t = document.getElementById("jr-tout");
    if (t) t.addEventListener("click", () => { journalTout = !journalTout; render(app, ["jeu", "partie", "comptes"]); });
  }

  // ---------- Hypothèses ----------
  function ongletHypotheses() {
    const e = partie.entreprise, pr = M.profil(e), sec = pr.sec, h = D.hypotheses;
    return `
      <p class="cpt-p">Le jeu simplifie la réalité. Voici les hypothèses utilisées pour votre entreprise. Les montants de référence sont des ordres de grandeur pour une petite entreprise du secteur, pas des statistiques officielles.</p>
      <div class="jr-wrap"><table class="cpt-table cours-table">
        <thead><tr><th>Élément</th><th>Valeur dans le jeu</th></tr></thead>
        <tbody>
          <tr><td>Chiffre d’affaires annuel à maturité</td><td>${eur(pr.potentiel)}, compte tenu de la zone et du local</td></tr>
          <tr><td>Achats consommés</td><td>${pct(sec.tauxAchat)} du chiffre d’affaires au prix du marché</td></tr>
          <tr><td>TVA sur les ventes</td><td>${pct(sec.tva)}</td></tr>
          <tr><td>Loyer mensuel HT</td><td>${eur(pr.loyer)}</td></tr>
          <tr><td>Salaire de marché</td><td>${eur(pr.salaireMarche)} brut par mois</td></tr>
          <tr><td>Cotisations salariales</td><td>${pct(h.cotisSalariales)} du brut</td></tr>
          <tr><td>Cotisations patronales</td><td>De 10 % au niveau du SMIC à 42 % à partir de 3 SMIC, après réduction générale</td></tr>
          <tr><td>Cotisations du dirigeant</td><td>${M.estTNS(e) ? `${pct(h.cotisTNS)} de sa rémunération (travailleur indépendant)` : `${pct(h.cotisAssimile)} de cotisations patronales et ${pct(h.cotisSalariales)} de cotisations salariales (assimilé salarié)`}</td></tr>
          <tr><td>Taux d’emprunt</td><td>${pct(h.tauxEmprunt)} par an</td></tr>
          <tr><td>Découvert autorisé</td><td>${eur(e.decouvert)}, au taux de ${pct(partie.tauxDecouvert)} par an</td></tr>
          <tr><td>Impôt sur les sociétés</td><td>15 % jusqu’à 42 500 € de bénéfice si le capital est entièrement libéré, 25 % au-delà</td></tr>
          <tr><td>Sensibilité au prix</td><td>Une hausse de prix de 1 % réduit les volumes d’environ ${nb(sec.elasticite, 1)} %</td></tr>
          <tr><td>Saisonnalité</td><td>${sec.saison.map((x, i) => `${D.mois[i]} ${Math.round(x * 100)} %`).join(", ")}</td></tr>
        </tbody>
      </table></div>`;
  }

  /* ======================================================================
     ROUTAGE
     ====================================================================== */
  function render(app, parts) {
    if (connexionRequise()) renderAccueil(app);
    else if (parts[1] === "creation") renderCreation(app);
    else if (parts[1] === "partie") renderPartie(app, parts[2] || "tableau");
    else renderAccueil(app);
  }
  function titre(parts) {
    if (parts[1] === "creation") return "Créer votre entreprise | Jeu de gestion";
    if (parts[1] === "partie" && partie) return partie.entreprise.nom + " | Jeu de gestion";
    return "Jeu de gestion";
  }
  // Échanges avec l'espace utilisateur (js/compte.js) : jamais de renvoi vers le serveur ici
  function exporter() { return partie; }
  function importer(p) {
    partie = p && p.version === 1 ? p : null;
    rapports = []; message = null;
    try { if (partie) localStorage.setItem(CLE, JSON.stringify(partie)); else localStorage.removeItem(CLE); } catch (e) { /* stockage indisponible */ }
  }
  window.Jeu = { render, titre, exporter, importer };
})();
