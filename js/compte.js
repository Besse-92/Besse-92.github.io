/* ==========================================================================
   Espace utilisateur : connexion (e-mail et mot de passe, Google) et
   synchronisation de la progression et de la partie du jeu avec Supabase.
   Route : #/compte. Désactivé tant que js/config.js n'est pas rempli.
   ========================================================================== */
(function () {
  "use strict";
  const CFG = window.CONFIG_COMPTES || {};
  const esc = (s) => window.Site.esc(s);
  const actif = !!(CFG.url && CFG.cle && window.supabase && typeof window.supabase.createClient === "function");
  const CLES_LOCALES = ["goat-progression-v1", "goat-scores-v1", "goat-jeu-partie-v1"];

  let sb = null, user = null, pret = !actif, recuperation = false;
  let synchro = { enCours: false, derniere: null, erreur: null };
  let onglet = "connexion", message = null, emailSaisi = "";
  // Le bouton Google s'affiche dès que le fournisseur est activé dans Supabase
  let google = CFG.google === true;
  const auditeurs = [];
  const notifier = () => auditeurs.forEach((f) => { try { f(); } catch (e) { /* un auditeur en erreur ne bloque pas les autres */ } });

  // Retour d'une redirection d'authentification (confirmation d'e-mail, Google, mot de passe oublié)
  const params = new URLSearchParams(location.search);
  const retourCode = params.has("code");
  const retourErreur = params.get("error_description");
  const nettoyerUrl = () => {
    if (location.search) history.replaceState(null, "", location.pathname + location.hash);
  };

  if (actif) {
    sb = window.supabase.createClient(CFG.url, CFG.cle, {
      auth: { flowType: "pkce", persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, storageKey: "goat-auth" }
    });
    sb.auth.onAuthStateChange((evenement, session) => {
      const avant = user ? user.id : null;
      user = session ? session.user : null;
      if (evenement === "PASSWORD_RECOVERY") { recuperation = true; location.hash = "#/compte"; }
      if (evenement === "SIGNED_OUT") recuperation = false;
      // Les appels à Supabase ne doivent pas être faits dans ce rappel : on les diffère
      if (user && user.id !== avant) setTimeout(synchroniser, 0);
      notifier();
    });
    sb.auth.initialize().then((r) => {
      pret = true;
      if (retourErreur) message = { ok: false, texte: traduire(retourErreur) };
      else if (r && r.error && retourCode) message = { ok: false, texte: "Le lien n’a pas pu être utilisé dans ce navigateur. Si vous veniez de confirmer votre adresse, elle est bien confirmée : connectez-vous." };
      else if (retourCode && user && !recuperation) message = { ok: true, texte: "Vous êtes connecté." };
      if (retourCode || retourErreur) nettoyerUrl();
      notifier();
    });
    fetch(CFG.url + "/auth/v1/settings", { headers: { apikey: CFG.cle } })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        const g = !!(d && d.external && d.external.google);
        if (g !== google) { google = g; notifier(); }
      })
      .catch(() => { /* sans réponse, on garde la valeur de la configuration */ });
  } else if (retourCode || retourErreur) nettoyerUrl();

  // Messages d'erreur de Supabase en français
  function traduire(t) {
    const m = String(t || "");
    if (/invalid login credentials/i.test(m)) return "Adresse e-mail ou mot de passe incorrect.";
    if (/email not confirmed/i.test(m)) return "Votre adresse n’est pas encore confirmée : cliquez sur le lien reçu par e-mail.";
    if (/already registered|already been registered|user already exists/i.test(m)) return "Un compte existe déjà avec cette adresse. Connectez-vous ou utilisez « Mot de passe oublié ».";
    if (/password should be at least|password is too short|weak password/i.test(m)) return "Ce mot de passe est trop faible : utilisez au moins 10 caractères, avec des lettres et des chiffres.";
    if (/rate limit|too many requests|security purposes/i.test(m)) return "Trop de tentatives en peu de temps. Patientez quelques minutes avant de réessayer.";
    if (/unable to validate email|invalid email|email address .* is invalid/i.test(m)) return "Cette adresse e-mail n’est pas valide.";
    if (/same password|different from the old/i.test(m)) return "Le nouveau mot de passe doit être différent de l’ancien.";
    if (/failed to fetch|network/i.test(m)) return "Le service est injoignable. Vérifiez votre connexion internet.";
    if (/expired|invalid.*(link|token)|otp/i.test(m)) return "Ce lien a expiré ou a déjà servi. Demandez-en un nouveau.";
    return "Une erreur est survenue : " + m;
  }

  /* ----------------------------------------------------------------------
     Synchronisation
     ---------------------------------------------------------------------- */
  const P = () => window.Progression, J = () => window.Jeu;

  function fusionner(a, b) {
    const modules = [...new Set([...(a.modules || []), ...(b.modules || [])])];
    const scores = Object.assign({}, b.scores || {});
    Object.entries(a.scores || {}).forEach(([k, x]) => {
      const y = scores[k];
      if (!y || x.bonnes / x.total > y.bonnes / y.total) scores[k] = x;
    });
    return { modules, scores };
  }

  async function synchroniser() {
    if (!user || !sb) return;
    synchro.enCours = true; notifier();
    try {
      const pr = await sb.from("progression").select("modules, scores").eq("user_id", user.id).maybeSingle();
      if (pr.error) throw pr.error;
      const fusion = fusionner(P().exporter(), pr.data || {});
      P().importer(fusion);
      const up = await sb.from("progression").upsert({ user_id: user.id, modules: fusion.modules, scores: fusion.scores, maj: new Date().toISOString() });
      if (up.error) throw up.error;

      const pa = await sb.from("parties").select("partie").eq("user_id", user.id).maybeSingle();
      if (pa.error) throw pa.error;
      const distante = pa.data && pa.data.partie, locale = J() ? J().exporter() : null;
      if (distante && (!locale || (distante.majLe || 0) >= (locale.majLe || 0))) J().importer(distante);
      else if (locale) await envoyer("partie");
      synchro.derniere = new Date(); synchro.erreur = null;
    } catch (e) {
      synchro.erreur = traduire(e.message || e);
    }
    synchro.enCours = false;
    notifier();
  }

  async function envoyer(type) {
    if (!user || !sb) return;
    let r;
    if (type === "progression") {
      const x = P().exporter();
      r = await sb.from("progression").upsert({ user_id: user.id, modules: x.modules, scores: x.scores, maj: new Date().toISOString() });
    } else {
      const partie = J() ? J().exporter() : null;
      r = partie
        ? await sb.from("parties").upsert({ user_id: user.id, partie, maj: new Date().toISOString() })
        : await sb.from("parties").delete().eq("user_id", user.id);
    }
    if (r.error) { synchro.erreur = traduire(r.error.message); notifier(); }
    else { synchro.derniere = new Date(); if (synchro.erreur) { synchro.erreur = null; notifier(); } }
  }

  // Envoi différé : regroupe les modifications rapprochées
  const minuteurs = {};
  function signaler(type) {
    if (!user) return;
    clearTimeout(minuteurs[type]);
    minuteurs[type] = setTimeout(() => { delete minuteurs[type]; envoyer(type); }, type === "partie" ? 2000 : 800);
  }
  async function viderFile() {
    const types = Object.keys(minuteurs);
    types.forEach((t) => { clearTimeout(minuteurs[t]); delete minuteurs[t]; });
    for (const t of types) await envoyer(t);
  }
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") viderFile(); });

  function effacerLocal() {
    CLES_LOCALES.forEach((k) => { try { localStorage.removeItem(k); } catch (e) { /* stockage indisponible */ } });
    if (J()) J().importer(null, true);
  }

  /* ----------------------------------------------------------------------
     Actions
     ---------------------------------------------------------------------- */
  const origine = () => location.origin + location.pathname;
  async function executer(promesse, succes) {
    try {
      const r = await promesse;
      if (r && r.error) throw r.error;
      message = succes ? { ok: true, texte: succes } : null;
      return true;
    } catch (e) {
      message = { ok: false, texte: traduire(e.message || e) };
      return false;
    } finally { notifier(); }
  }

  /* ----------------------------------------------------------------------
     Page #/compte
     ---------------------------------------------------------------------- */
  // L'adresse saisie est conservée d'un affichage à l'autre ; les mots de passe ne le sont jamais
  const champ = (id, label, type, auto, extra) => `<div class="cpte-champ"><label for="${id}">${label}</label><input id="${id}" name="${id}" type="${type}" autocomplete="${auto}" required ${type === "email" ? `value="${esc(emailSaisi)}"` : ""} ${extra || ""}></div>`;

  function blocConfidentialite() {
    return `<section class="cpt-section" id="confidentialite">
      <h2>Vos données personnelles</h2>
      <dl class="cpt-dl">
        <dt>Ce qui est enregistré</dt><dd>Votre adresse e-mail, la date de création du compte, les modules de cours que vous avez marqués comme terminés, vos meilleurs scores aux exercices et votre partie du jeu de gestion. Avec Google, le service reçoit aussi votre nom et votre photo de profil, qui ne sont pas utilisés par le site. Le mot de passe n’est jamais conservé en clair.</dd>
        <dt>Pourquoi</dt><dd>Uniquement pour vous permettre de retrouver votre progression et votre partie sur tous vos appareils. Aucune publicité, aucune revente, aucun suivi de navigation, aucun cookie publicitaire.</dd>
        <dt>Où</dt><dd>Chez Supabase, prestataire d’hébergement de la base de données, sur des serveurs situés dans l’Union européenne. La session de connexion est conservée dans votre navigateur.</dd>
        <dt>Combien de temps</dt><dd>Tant que votre compte existe. Vous pouvez à tout moment télécharger vos données ou supprimer votre compte depuis cette page : la suppression efface immédiatement et définitivement toutes vos données.</dd>
        <dt>Vos droits</dt><dd>Vous disposez d’un droit d’accès, de rectification, d’effacement et de portabilité de vos données (règlement général sur la protection des données). Pour toute question, ouvrez un ticket sur le <a class="link" href="https://github.com/Besse-92/besse-92.github.io/issues" target="_blank" rel="noopener noreferrer">dépôt GitHub du site</a>. Vous pouvez aussi saisir la <a class="link" href="https://www.cnil.fr/fr/plaintes" target="_blank" rel="noopener noreferrer">CNIL</a>.</dd>
      </dl>
    </section>`;
  }

  function messageHTML() {
    return message ? `<p class="jeu-message ${message.ok ? "" : "jeu-message-erreur"}" role="status">${esc(message.texte)}</p>` : "";
  }

  function render(app) {
    let corps;
    if (!actif) {
      corps = `<section class="cpt-section">
          <h2>Bientôt disponible</h2>
          <p class="cpt-p">L’espace utilisateur est en cours de mise en service. En attendant, votre progression dans les cours, vos scores aux exercices et votre partie du jeu de gestion sont enregistrés dans ce navigateur, sur cet appareil. Ils seront repris dans votre compte lors de votre première connexion.</p>
        </section>`;
    } else if (!pret) {
      corps = `<p class="cpt-p">Chargement de votre session…</p>`;
    } else if (user && recuperation) {
      corps = `<section class="cpt-section">
          <h2>Choisir un nouveau mot de passe</h2>
          <form class="cpte-form" id="cpte-nouveau" novalidate>
            ${champ("cpte-mdp", "Nouveau mot de passe (10 caractères au moins)", "password", "new-password", 'minlength="10"')}
            <button type="submit" class="btn btn-primary">Enregistrer le mot de passe</button>
          </form>
        </section>`;
    } else if (user) {
      corps = renderConnecte();
    } else {
      corps = renderDeconnecte();
    }
    app.innerHTML = `
      <div class="container">
        <header class="page-head">
          <h1>Mon compte</h1>
          <p>Un compte gratuit permet de retrouver votre progression dans les cours, vos scores aux exercices et votre partie du jeu de gestion sur tous vos appareils. Les cours et les exercices restent accessibles sans compte ; le jeu de gestion demande une connexion.</p>
        </header>
        ${messageHTML()}
        ${corps}
        ${actif ? blocConfidentialite() : ""}
        <div class="footer-space"></div>
      </div>`;
    brancher(app);
  }

  const LOGO_GOOGLE = `<svg class="cpte-google-logo" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
    </svg>`;

  function renderDeconnecte() {
    const ONGLETS = [["connexion", "Se connecter"], ["inscription", "Créer un compte"], ["oubli", "Mot de passe oublié"]];
    const form = {
      connexion: `<form class="cpte-form" id="cpte-connexion" novalidate>
          ${champ("cpte-email", "Adresse e-mail", "email", "email")}
          ${champ("cpte-mdp", "Mot de passe", "password", "current-password")}
          <button type="submit" class="btn btn-primary">Se connecter</button>
        </form>`,
      inscription: `<form class="cpte-form" id="cpte-inscription" novalidate>
          ${champ("cpte-email", "Adresse e-mail", "email", "email")}
          ${champ("cpte-mdp", "Mot de passe (10 caractères au moins)", "password", "new-password", 'minlength="10"')}
          ${champ("cpte-mdp2", "Confirmer le mot de passe", "password", "new-password", 'minlength="10"')}
          <p class="jeu-aide">Un e-mail de confirmation vous sera envoyé. Consultez la section « Vos données personnelles » plus bas pour savoir ce qui est enregistré.</p>
          <button type="submit" class="btn btn-primary">Créer mon compte</button>
        </form>`,
      oubli: `<form class="cpte-form" id="cpte-oubli" novalidate>
          ${champ("cpte-email", "Adresse e-mail du compte", "email", "email")}
          <p class="jeu-aide">Vous recevrez un lien pour choisir un nouveau mot de passe, si un compte existe avec cette adresse.</p>
          <button type="submit" class="btn btn-primary">Recevoir le lien</button>
        </form>`
    }[onglet];
    return `<section class="cpt-section cpte-acces">
        <nav class="doc-nav cpt-nav" aria-label="Accès au compte">
          ${ONGLETS.map(([k, l]) => `<a href="#/compte" data-onglet="${k}" class="${k === onglet ? "is-active" : ""}">${l}</a>`).join("")}
        </nav>
        ${form}
        ${onglet !== "oubli" && google ? `<div class="cpte-ou"><span>ou</span></div>
        <button type="button" class="btn cpte-google" id="cpte-google">${LOGO_GOOGLE}Continuer avec Google</button>` : ""}
      </section>`;
  }

  function renderConnecte() {
    const fournisseurs = (user.app_metadata && user.app_metadata.providers) || [];
    const avecMdp = fournisseurs.includes("email");
    const prog = P() ? P().exporter() : { modules: [], scores: {} };
    const partie = J() ? J().exporter() : null;
    const date = (d) => new Date(d).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
    return `<section class="cpt-section">
        <h2>Votre compte</h2>
        <dl class="jeu-kv cpte-infos">
          <div><dt>Adresse e-mail</dt><dd>${esc(user.email || "")}</dd></div>
          <div><dt>Connexion</dt><dd>${fournisseurs.map((f) => (f === "email" ? "e-mail et mot de passe" : f === "google" ? "Google" : esc(f))).join(", ")}</dd></div>
          <div><dt>Compte créé le</dt><dd>${user.created_at ? date(user.created_at) : ""}</dd></div>
          <div><dt>Modules de cours terminés</dt><dd>${prog.modules.length}</dd></div>
          <div><dt>Séries d’exercices réalisées</dt><dd>${Object.keys(prog.scores).length}</dd></div>
          <div><dt>Jeu de gestion</dt><dd>${partie ? `${esc(partie.entreprise.nom)}, ${partie.fin ? "partie terminée" : `semaine ${partie.semaine}`}` : "aucune partie"}</dd></div>
        </dl>
        <p class="jeu-aide" aria-live="polite">${synchro.enCours ? "Synchronisation en cours…" : synchro.erreur ? esc(synchro.erreur) : synchro.derniere ? `Données synchronisées à ${synchro.derniere.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}.` : ""}</p>
        <div class="x-actions">
          <a class="btn btn-primary" href="#/jeu">Jeu de gestion</a>
          <button type="button" class="btn" id="cpte-deconnexion">Se déconnecter</button>
        </div>
      </section>
      ${avecMdp ? `<section class="cpt-section">
        <h2>Changer de mot de passe</h2>
        <form class="cpte-form" id="cpte-nouveau" novalidate>
          ${champ("cpte-mdp", "Nouveau mot de passe (10 caractères au moins)", "password", "new-password", 'minlength="10"')}
          <button type="submit" class="btn">Changer le mot de passe</button>
        </form>
      </section>` : ""}
      <section class="cpt-section">
        <h2>Vos données</h2>
        <p class="cpt-p">Téléchargez toutes les données de votre compte dans un fichier JSON, ou supprimez votre compte. La suppression efface définitivement votre progression, vos scores et votre partie, sur le serveur comme sur cet appareil.</p>
        <div class="x-actions">
          <button type="button" class="btn" id="cpte-export">Télécharger mes données</button>
          <button type="button" class="btn" id="cpte-supprimer">Supprimer mon compte</button>
        </div>
        <p class="jeu-note" id="cpte-confirm" aria-live="polite"></p>
      </section>`;
  }

  function brancher(app) {
    app.querySelectorAll("[data-onglet]").forEach((a) => a.addEventListener("click", (ev) => {
      ev.preventDefault(); onglet = a.dataset.onglet; message = null; render(app);
    }));
    const val = (id) => { const el = document.getElementById(id); return el ? el.value.trim() : ""; };
    const em = document.getElementById("cpte-email");
    if (em) em.addEventListener("input", () => { emailSaisi = em.value.trim(); });
    const surEnvoi = (id, f) => {
      const form = document.getElementById(id);
      if (form) form.addEventListener("submit", (ev) => {
        ev.preventDefault();
        const b = form.querySelector("button[type=submit]");
        b.disabled = true;
        f().finally(() => { b.disabled = false; });
      });
    };
    const erreur = (t) => { message = { ok: false, texte: t }; render(app); return Promise.resolve(); };
    const emailOk = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

    surEnvoi("cpte-connexion", () => {
      const email = val("cpte-email"), mdp = document.getElementById("cpte-mdp").value;
      if (!emailOk(email) || !mdp) return erreur("Indiquez votre adresse e-mail et votre mot de passe.");
      return executer(sb.auth.signInWithPassword({ email, password: mdp }), "Vous êtes connecté.");
    });
    surEnvoi("cpte-inscription", () => {
      const email = val("cpte-email"), mdp = document.getElementById("cpte-mdp").value, mdp2 = document.getElementById("cpte-mdp2").value;
      if (!emailOk(email)) return erreur("Cette adresse e-mail n’est pas valide.");
      if (mdp.length < 10) return erreur("Le mot de passe doit compter au moins 10 caractères.");
      if (mdp !== mdp2) return erreur("Les deux mots de passe ne sont pas identiques.");
      return executer(sb.auth.signUp({ email, password: mdp, options: { emailRedirectTo: origine() + "#/compte" } }),
        "Compte créé. Un e-mail de confirmation vient de vous être envoyé : cliquez sur le lien qu’il contient pour activer votre compte.");
    });
    surEnvoi("cpte-oubli", () => {
      const email = val("cpte-email");
      if (!emailOk(email)) return erreur("Cette adresse e-mail n’est pas valide.");
      return executer(sb.auth.resetPasswordForEmail(email, { redirectTo: origine() + "#/compte" }),
        "Si un compte existe avec cette adresse, un e-mail contenant un lien vient d’être envoyé.");
    });
    surEnvoi("cpte-nouveau", () => {
      const mdp = document.getElementById("cpte-mdp").value;
      if (mdp.length < 10) return erreur("Le mot de passe doit compter au moins 10 caractères.");
      return executer(sb.auth.updateUser({ password: mdp }), "Votre mot de passe est enregistré.").then((ok) => { if (ok) { recuperation = false; notifier(); } });
    });
    const g = document.getElementById("cpte-google");
    if (g) g.addEventListener("click", () => executer(sb.auth.signInWithOAuth({ provider: "google", options: { redirectTo: origine() + "#/compte" } })));
    const d = document.getElementById("cpte-deconnexion");
    if (d) d.addEventListener("click", async () => {
      d.disabled = true;
      await viderFile();
      await sb.auth.signOut();
      effacerLocal();
      message = { ok: true, texte: "Vous êtes déconnecté. Vos données restent enregistrées dans votre compte et ont été retirées de cet appareil." };
      notifier();
    });
    const x = document.getElementById("cpte-export");
    if (x) x.addEventListener("click", () => {
      const donnees = { compte: { email: user.email, cree: user.created_at, connexion: (user.app_metadata || {}).providers }, progression: P().exporter(), partie: J() ? J().exporter() : null, exporte: new Date().toISOString() };
      const url = URL.createObjectURL(new Blob([JSON.stringify(donnees, null, 2)], { type: "application/json" }));
      const a = document.createElement("a");
      a.href = url; a.download = "mes-donnees-goat-finance.json";
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
    const s = document.getElementById("cpte-supprimer");
    if (s) s.addEventListener("click", async () => {
      if (!s.dataset.confirme) {
        s.dataset.confirme = "1";
        s.textContent = "Confirmer la suppression définitive";
        document.getElementById("cpte-confirm").textContent = "Toutes vos données seront effacées et le compte ne pourra pas être récupéré. Cliquez à nouveau pour confirmer.";
        return;
      }
      s.disabled = true;
      const r = await sb.rpc("supprimer_mon_compte");
      if (r.error) { message = { ok: false, texte: traduire(r.error.message) }; notifier(); return; }
      await sb.auth.signOut({ scope: "local" });
      effacerLocal();
      message = { ok: true, texte: "Votre compte et toutes vos données ont été supprimés." };
      notifier();
    });
  }

  window.Compte = {
    actif: () => actif,
    pret: () => pret,
    utilisateur: () => user,
    surChangement: (f) => auditeurs.push(f),
    signaler,
    render
  };
})();
