/* ==========================================================================
   Configuration de l'espace utilisateur (Supabase).
   url : adresse du projet, de la forme https://<identifiant>.supabase.co
   cle : clé publique du projet (« publishable key », ou ancienne clé « anon »).
   Ces deux valeurs sont publiques par nature : la sécurité des données repose
   sur les règles d'accès définies dans outils/supabase.sql.
   L'adresse doit aussi figurer dans la directive connect-src de index.html.
   Tant qu'elles sont vides, l'espace utilisateur est désactivé et la
   progression reste enregistrée dans le navigateur.
   ========================================================================== */
window.CONFIG_COMPTES = {
  url: "",
  cle: ""
};
