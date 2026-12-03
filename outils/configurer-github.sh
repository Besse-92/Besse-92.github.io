#!/usr/bin/env bash
# ============================================================================
# Applique les réglages de sécurité et de publication du dépôt sur GitHub.
# À relancer après le passage du dépôt en public : certains réglages
# (protection de main, détection de secrets, signalement privé, GitHub Pages)
# ne sont disponibles, avec un compte gratuit, que pour un dépôt public.
#
# Prérequis : l'outil gh, connecté avec un compte administrateur du dépôt
#   (gh auth login).
# Usage : bash outils/configurer-github.sh [propriétaire/dépôt]
# Le script peut être relancé sans risque : chaque réglage est idempotent.
# ============================================================================
set -euo pipefail

REPO="${1:-Besse-92/Besse-92.github.io}"
ok()   { printf '  fait       %s\n' "$1"; }
plus() { printf '  plus tard  %s\n' "$1"; }
echec(){ printf '  ÉCHEC      %s\n' "$1"; }

VISIBILITE="$(gh api "repos/$REPO" --jq .visibility)"
BRANCHE="$(gh api "repos/$REPO" --jq .default_branch)"
echo "Dépôt $REPO ($VISIBILITE), branche principale $BRANCHE"

echo "Réglages valables dès maintenant"

# Fonctions inutiles désactivées : moins de surface exposée au public
gh api -X PATCH "repos/$REPO" -F has_wiki=false -F has_projects=false -F has_discussions=false \
  -F delete_branch_on_merge=true --silent && ok "wiki, projets et discussions désactivés" || echec "options du dépôt"

# Actions : uniquement celles publiées par GitHub, jeton en lecture seule par défaut
gh api -X PUT "repos/$REPO/actions/permissions" -F enabled=true -f allowed_actions=selected --silent \
  && gh api -X PUT "repos/$REPO/actions/permissions/selected-actions" -F github_owned_allowed=true -F verified_allowed=false --silent \
  && ok "seules les actions publiées par GitHub sont autorisées" || echec "restriction des actions"
gh api -X PUT "repos/$REPO/actions/permissions/workflow" -f default_workflow_permissions=read \
  -F can_approve_pull_request_reviews=false --silent && ok "jeton des workflows en lecture seule par défaut" || echec "droits des workflows"

# Alertes Dependabot sur les dépendances et correctifs automatiques
gh api -X PUT "repos/$REPO/vulnerability-alerts" --silent 2>/dev/null && ok "alertes de vulnérabilité Dependabot" || echec "alertes Dependabot"
gh api -X PUT "repos/$REPO/automated-security-fixes" --silent 2>/dev/null && ok "correctifs de sécurité Dependabot" || echec "correctifs Dependabot"

if [ "$VISIBILITE" != "public" ]; then
  echo "Réglages réservés aux dépôts publics (compte gratuit)"
  plus "protection de la branche $BRANCHE (ni suppression ni réécriture de l'historique)"
  plus "détection des secrets et blocage des envois qui en contiennent"
  plus "signalement privé des failles"
  plus "publication sur GitHub Pages"
  echo "Passez le dépôt en public (Settings > General > Danger Zone > Change visibility), puis relancez ce script."
  exit 0
fi

echo "Réglages des dépôts publics"

# Protection de la branche principale : personne ne peut la supprimer ni réécrire son historique
if gh api "repos/$REPO/rulesets" --jq '.[].name' | grep -qx "Protection de main"; then
  ok "protection de $BRANCHE déjà en place"
else
  gh api -X POST "repos/$REPO/rulesets" --silent --input - <<'JSON' && ok "protection de la branche principale" || echec "protection de la branche principale"
{
  "name": "Protection de main",
  "target": "branch",
  "enforcement": "active",
  "conditions": { "ref_name": { "include": ["~DEFAULT_BRANCH"], "exclude": [] } },
  "rules": [ { "type": "deletion" }, { "type": "non_fast_forward" } ]
}
JSON
fi

# Détection des secrets (clés, mots de passe) et blocage des envois qui en contiennent
gh api -X PATCH "repos/$REPO" --silent --input - <<'JSON' && ok "détection des secrets et blocage à l'envoi" || echec "détection des secrets"
{ "security_and_analysis": {
    "secret_scanning": { "status": "enabled" },
    "secret_scanning_push_protection": { "status": "enabled" } } }
JSON

# Signalement privé des failles (onglet Security > Report a vulnerability)
gh api -X PUT "repos/$REPO/private-vulnerability-reporting" --silent && ok "signalement privé des failles" || echec "signalement privé"

# Les workflows proposés par des personnes extérieures doivent être approuvés
gh api -X PUT "repos/$REPO/actions/permissions/fork-pr-contributor-approval" -f approval_policy=all_external_contributors --silent 2>/dev/null \
  && ok "approbation obligatoire des workflows de contributeurs extérieurs" || plus "approbation des workflows extérieurs : à régler dans Settings > Actions"

# GitHub Pages publié par le workflow « Vérifier et publier », en HTTPS uniquement
if gh api "repos/$REPO/pages" --silent 2>/dev/null; then
  gh api -X PUT "repos/$REPO/pages" -f build_type=workflow --silent && ok "GitHub Pages déjà activé"
else
  gh api -X POST "repos/$REPO/pages" -f build_type=workflow --silent && ok "GitHub Pages activé" || echec "activation de GitHub Pages"
fi
gh api -X PUT "repos/$REPO/pages" -F https_enforced=true --silent 2>/dev/null && ok "HTTPS obligatoire" || plus "HTTPS obligatoire : se règle seul une fois le certificat émis"

# Première publication
gh api -X POST "repos/$REPO/actions/workflows/publier.yml/dispatches" -f ref="$BRANCHE" --silent \
  && ok "publication lancée" || echec "lancement de la publication"
echo "Adresse du site : $(gh api "repos/$REPO/pages" --jq .html_url 2>/dev/null || echo 'disponible dans Settings > Pages')"
