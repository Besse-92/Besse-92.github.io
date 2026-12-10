/* ==========================================================================
   Assistant G.O.A.T : le robot en bas à gauche.
   Il répond en cherchant dans le contenu du site (postes, formules, comptes
   du PCG, écritures, cours, documents, exercices, aide). Tout se passe dans le
   navigateur : aucune question n'est envoyée ailleurs.
   ========================================================================== */
(function () {
  "use strict";
  const S = window.Site;
  if (!S) return;
  const esc = S.esc, norm = S.norm;

  /* ---------- Index du contenu ---------- */
  const index = [];
  const ajouter = (type, titre, texte, href, extra) => {
    if (!titre || !href) return;
    index.push(Object.assign({ type, titre, texte: texte || "", href, t: norm(titre), x: norm(texte || "") }, extra || {}));
  };
  const texteBlocs = (blocs) => (blocs || []).map((b) => {
    if (b.x) return b.x;
    if (b.items) return b.items.map((i) => (Array.isArray(i) ? i.join(" : ") : i)).join(" ; ");
    if (b.lignes) return b.lignes.map((l) => (Array.isArray(l) ? l.join(" ") : "")).join(" ; ");
    return "";
  }).filter(Boolean).join(" ");

  // Postes des documents
  Object.entries(window.POSTES || {}).forEach(([id, p]) => {
    const href = S.posteHref(id);
    if (href) ajouter("Poste", p.nom, [p.definition, p.objectif].filter(Boolean).join(" "), href, { formule: p.formule });
  });
  // Formules qui ne sont pas des postes
  S.formules().forEach((f) => {
    if (f.poste) return;
    ajouter("Formule", f.nom, f.note, "#/formules/" + S.slugFormule(f.categorie || ""), { formule: f.formule });
  });
  // Documents financiers
  (window.DOCUMENTS || []).forEach((d) => ajouter("Document", d.titre, d.description, "#/doc/" + d.id));
  // Comptabilité : bases et écritures
  (window.COMPTA || []).forEach((m) => {
    ajouter("Cours de comptabilité", m.titre, m.intro, "#/comptabilite/" + m.id);
    (m.sections || []).forEach((s, i) => ajouter("Comptabilité, " + m.titre, s.titre, texteBlocs(s.blocs), `#/comptabilite/${m.id}/${i + 1}`));
    (m.notions || []).forEach(([t, d]) => ajouter("Notion de comptabilité", t, d, "#/comptabilite/" + m.id));
    (m.ecritures || []).forEach((e, i) => ajouter("Écriture comptable", e.titre, [e.quand, e.exemple && e.exemple.commentaire].filter(Boolean).join(" "), `#/comptabilite/${m.id}/${i + 1}`));
  });
  // Cours : droit, management, contrôle de gestion
  Object.entries(window.COURS || {}).forEach(([o, c]) => c.parties.forEach((p) => p.modules.forEach((m) => {
    ajouter("Cours : " + c.titre, m.titre, m.intro, `#/${o}/${m.id}`);
    m.sections.forEach((s, i) => ajouter(c.titre + ", " + m.titre, s.titre, texteBlocs(s.blocs), `#/${o}/${m.id}/${i + 1}`));
  })));
  // Exercices
  Object.entries(window.EXERCICES_THEMES || {}).forEach(([k, t]) => t.series.forEach((x) => ajouter("Exercices : " + t.titre, x.titre, x.intro, `#/exercices/${k}/${x.id}`)));
  if (window.Controle) window.Controle.methodes.forEach((m) => ajouter("Exercices : Contrôle de gestion", m.titre, m.intro + " " + m.exercices.map((x) => x.entreprise).join(", "), `#/exercices/controle/${m.id}`));
  // Plan comptable général
  const PCG = (window.PCG && window.PCG.comptes) || [];
  PCG.forEach(([n, nom]) => ajouter("Compte du PCG", n + " " + nom, "", "#/pcg/" + n, { compte: n, nomCompte: nom }));
  // Aide sur le site
  [
    ["Créer un compte", "Le compte est gratuit. Il garde votre progression dans les cours, vos scores aux exercices et votre partie du jeu, sur tous vos appareils. Il est nécessaire pour jouer.", "#/compte"],
    ["Jouer au jeu de gestion", "Créez votre entreprise, puis dirigez-la pendant 52 semaines : prix, recrutements, investissements, emprunts. Un imprévu arrive chaque semaine et les écritures sont passées automatiquement.", "#/jeu"],
    ["Débloquer des décisions dans le jeu", "Terminez les modules de cours correspondants avec le bouton « J’ai terminé ce module », en bas de la dernière partie du module.", "#/jeu"],
    ["Exporter un exercice vers Excel", "Dans Exercices, Finance et comptabilité, choisissez un exercice par document ou l’exercice de synthèse, puis cliquez sur « Exporter vers Excel ».", "#/exercices/finance/document"],
    ["Voir la correction d’un exercice", "Le bouton CORRECTION, en bas à droite de la page des exercices, affiche la solution.", "#/exercices"],
    ["Afficher les montants d’exemple", "Dans un document de Finance d’entreprise, partie « Le document », le bouton EXEMPLE en bas à droite affiche les chiffres d’une entreprise fictive.", "#/doc/bilan/document"]
  ].forEach(([t, x, h]) => ajouter("Aide", t, x, h));

  /* ---------- Recherche ---------- */
  const VIDES = new Set(("le la les l de du des d un une et en est c ce cet cette ces quoi qu que qui quel quelle quels quelles " +
    "comment pourquoi quand ou où a à au aux pour sur dans par avec sans mon ma mes ton ta tes son sa ses se s n ne pas plus " +
    "il elle on je j tu vous nous me m t y sont etre être fait faire faut peut veut dire signifie definition définition definir " +
    "explique expliquer explication moi stp svp sil plait bonjour salut merci calcul calcule calculer formule entre difference " +
    "différence quoi sert servir utilise utiliser exemple donne donner parle parler cours").split(" ").map(norm));
  // Racine approximative : « délégation » et « déléguer » donnent toutes deux « delegu »
  const racine = (m) => {
    if (m.length <= 4) return m;
    const r = m.replace(/(ations|ation|ements|ement|eurs|eur|euses|euse|ives|ive|iques|ique|ables|able|aux|eaux|ees|ee|es|er|ez|e|s|x)$/, "");
    return r.length >= 4 ? r.replace(/(at|u)$/, "") : m;
  };
  const mots = (q) => norm(q).replace(/[^a-z0-9]+/g, " ").split(" ").filter((m) => m && !VIDES.has(m)).map(racine);

  function chercher(q) {
    const qn = norm(q).trim();
    const ms = mots(q);
    const veutCalcul = /calcul|formule|combien/.test(qn);
    const numero = (qn.match(/\b\d{2,8}\b/) || [])[0];
    const res = [];
    index.forEach((e) => {
      let s = 0;
      if (numero && e.compte) s += e.compte === numero ? 40 : e.compte.startsWith(numero) ? 12 - (e.compte.length - numero.length) : 0;
      const motsTitre = e.t.split(/[^a-z0-9]+/);
      const motsTexte = new Set(e.x.split(/[^a-z0-9]+/).map(racine));
      let trouves = 0;
      ms.forEach((m) => {
        if (m.length < 2) return;
        let ici = false;
        // Sigle entre parenthèses : « Excédent brut d'exploitation (EBE) »
        if (m.length <= 5 && e.t.includes("(" + m + ")")) { s += 14; ici = true; }
        else if (motsTitre.some((w) => w === m || racine(w) === m)) { s += 8; ici = true; }
        else if (m.length >= 3 && motsTitre.some((w) => w.startsWith(m))) { s += 5; ici = true; }
        else if (m.length >= 4 && e.t.includes(m)) { s += 3; ici = true; }
        if (motsTexte.has(m) || (m.length >= 5 && e.x.includes(m))) { s += 1.5; ici = true; }
        if (ici) trouves++;
      });
      if (!s) return;
      // Les pages qui contiennent tous les mots de la question passent devant
      if (ms.length > 1) s *= 0.4 + 0.6 * (trouves / ms.length);
      const couverts = ms.filter((m) => e.t.includes(m)).length;
      if (ms.length > 1 && couverts === ms.length) s += 6;
      if (ms.length === 1 && e.t.replace(/\s*\(.*\)$/, "") === ms[0]) s += 4;
      if (veutCalcul && e.formule) s += 6;
      if (e.type === "Poste" || e.type === "Formule") s += 1;
      if (e.compte && !numero) s -= 2;
      res.push({ e, s });
    });
    res.sort((a, b) => b.s - a.s || a.e.titre.length - b.e.titre.length);
    const vus = new Set();
    return res.filter(({ e }) => (vus.has(e.href + e.titre) ? false : vus.add(e.href + e.titre))).slice(0, 5);
  }

  // Extrait : la phrase qui contient le plus de mots de la question
  function extrait(texte, ms) {
    if (!texte) return "";
    const phrases = texte.split(/(?<=[.!?])\s+/);
    let best = phrases[0], score = -1;
    phrases.forEach((p) => {
      const n = norm(p), sc = ms.filter((m) => n.includes(m)).length;
      if (sc > score) { score = sc; best = p; }
    });
    const i = phrases.indexOf(best);
    let out = best;
    if (out.length < 140 && phrases[i + 1]) out += " " + phrases[i + 1];
    return out.length > 420 ? out.slice(0, 417).replace(/\s+\S*$/, "") + "…" : out;
  }

  function reponse(q) {
    const qn = norm(q).trim();
    if (/^(bonjour|salut|hello|coucou|bonsoir)\b/.test(qn) && qn.split(" ").length <= 3) {
      return `<p>Bonjour ! Posez-moi une question sur la comptabilité, la finance d’entreprise, le droit, le management ou le jeu.</p>`;
    }
    if (/^merci\b/.test(qn)) return `<p>Avec plaisir. Une autre question ?</p>`;
    const ms = mots(q);
    const r = chercher(q);
    if (!r.length || r[0].s < 4) {
      return `<p>Je n’ai rien trouvé sur ce sujet dans le site. Essayez avec un mot clé, par exemple « BFR », « compte 512 », « SAS » ou « licenciement ».</p>`;
    }
    const e = r[0].e;
    const corps = e.compte
      ? `Compte ${esc(e.compte)} du plan comptable général : ${esc(e.nomCompte)}.`
      : esc(extrait(e.texte, ms));
    const autres = r.slice(1, 4).filter((x) => x.s >= Math.max(4, r[0].s / 3));
    return `<p class="bot-type">${esc(e.type)}</p>
      <p class="bot-titre">${esc(e.titre)}</p>
      ${corps ? `<p>${corps}</p>` : ""}
      ${e.formule ? `<p class="formula">${esc(e.formule)}</p>` : ""}
      <p><a class="link" href="${esc(e.href)}">Ouvrir la page</a></p>
      ${autres.length ? `<p class="bot-voir">Voir aussi :</p><ul class="bot-liens">${autres.map((x) => `<li><a class="link" href="${esc(x.e.href)}">${esc(x.e.titre)}</a> <span>${esc(x.e.type)}</span></li>`).join("")}</ul>` : ""}`;
  }

  /* ---------- Interface ---------- */
  const avatar = document.createElement("button");
  avatar.type = "button";
  avatar.className = "bot-avatar";
  avatar.setAttribute("aria-label", "Poser une question à l’assistant G.O.A.T");
  avatar.setAttribute("aria-expanded", "false");
  avatar.setAttribute("aria-controls", "bot-panel");
  avatar.innerHTML = `<img src="images/robot-96.webp" srcset="images/robot-96.webp 1x, images/robot-192.webp 2x" width="76" height="76" alt="">`;

  const panel = document.createElement("section");
  panel.className = "bot-panel";
  panel.id = "bot-panel";
  panel.hidden = true;
  panel.setAttribute("aria-label", "Assistant G.O.A.T");
  panel.innerHTML = `
    <header class="bot-head">
      <img src="images/robot-96.webp" width="40" height="40" alt="">
      <p>Assistant G.O.A.T</p>
      <button type="button" class="close" id="bot-fermer">Fermer</button>
    </header>
    <div class="bot-messages" id="bot-messages" role="log" aria-live="polite"></div>
    <form class="bot-form" id="bot-form" novalidate>
      <input type="text" id="bot-q" autocomplete="off" maxlength="200" placeholder="Votre question" aria-label="Votre question">
      <button type="submit" class="btn btn-primary">Envoyer</button>
    </form>`;
  document.body.append(avatar, panel);

  const messages = panel.querySelector("#bot-messages");
  const input = panel.querySelector("#bot-q");
  const EXEMPLES = ["Comment calculer le BFR ?", "À quoi sert le compte 512 ?", "Quelle différence entre SAS et SARL ?"];

  function message(html, auteur) {
    const div = document.createElement("div");
    div.className = "bot-msg bot-msg-" + auteur;
    div.innerHTML = html;
    messages.append(div);
    messages.scrollTop = messages.scrollHeight;
  }
  function accueil() {
    message(`<p>Bonjour, je suis l’assistant G.O.A.T. Je cherche les réponses dans les cours, les documents, les formules, le plan comptable et les exercices du site.</p>
      <ul class="bot-exemples">${EXEMPLES.map((x) => `<li><button type="button" data-q="${esc(x)}">${esc(x)}</button></li>`).join("")}</ul>`, "bot");
  }
  function poser(q) {
    q = q.trim();
    if (!q) return;
    message(`<p>${esc(q)}</p>`, "moi");
    message(reponse(q), "bot");
  }
  function ouvrir(oui) {
    panel.hidden = !oui;
    avatar.setAttribute("aria-expanded", String(oui));
    document.body.classList.toggle("bot-ouvert", oui);
    if (oui) {
      if (!messages.children.length) accueil();
      input.focus();
    } else avatar.focus();
  }

  avatar.addEventListener("click", () => ouvrir(panel.hidden));
  panel.querySelector("#bot-fermer").addEventListener("click", () => ouvrir(false));
  panel.querySelector("#bot-form").addEventListener("submit", (ev) => {
    ev.preventDefault();
    poser(input.value);
    input.value = "";
  });
  messages.addEventListener("click", (ev) => {
    const b = ev.target.closest("button[data-q]");
    if (b) { poser(b.dataset.q); return; }
    // Sur téléphone, le panneau se ferme quand on suit un lien
    if (ev.target.closest("a") && window.innerWidth <= 600) ouvrir(false);
  });
  document.addEventListener("keydown", (ev) => { if (ev.key === "Escape" && !panel.hidden) ouvrir(false); });

  // Sur l'accueil, au bout de 5 secondes, le robot se manifeste
  const bulle = document.createElement("button");
  bulle.type = "button";
  bulle.className = "bot-bulle";
  bulle.hidden = true;
  bulle.textContent = "Si tu as besoin d’aide, je suis là";
  document.body.append(bulle);
  let minuteur = null;
  function cacherBulle() {
    bulle.hidden = true;
    avatar.classList.remove("bot-coucou");
  }
  function surAccueil() { return location.hash === "" || location.hash === "#" || location.hash === "#/"; }
  function programmer() {
    clearTimeout(minuteur);
    cacherBulle();
    if (!surAccueil()) return;
    minuteur = setTimeout(() => {
      if (!surAccueil() || !panel.hidden) return;
      bulle.hidden = false;
      avatar.classList.add("bot-coucou");
    }, 5000);
  }
  bulle.addEventListener("click", () => { cacherBulle(); ouvrir(true); });
  avatar.addEventListener("click", cacherBulle);
  window.addEventListener("hashchange", programmer);
  programmer();

  window.Assistant = { chercher: (q) => chercher(q).map((r) => ({ titre: r.e.titre, href: r.e.href, type: r.e.type, score: r.s })) };
})();
