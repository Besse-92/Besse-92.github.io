# Sécurité

## Signaler une faille

Ne publiez pas de faille de sécurité dans une issue publique.

Utilisez le signalement privé de GitHub : onglet **Security** du dépôt, puis **Report a vulnerability**. Le signalement n'est visible que par le propriétaire du dépôt, qui y répond dans ce même espace.

## Ce que le site fait pour se protéger

Le site est une page statique : pas de serveur, pas de base de données, pas de compte utilisateur, aucune donnée personnelle collectée ni envoyée.

- **Politique de sécurité du contenu** (balise `Content-Security-Policy` dans `index.html`) : seuls les scripts, styles et polices du site lui-même peuvent être chargés. Aucun script en ligne, aucun style en ligne, aucun autre site.
- **Aucun service tiers** : les polices Inter et IBM Plex Mono sont hébergées dans `fonts/`, il n'y a ni statistiques de visite, ni publicité, ni police chargée chez Google.
- **Échappement systématique** : tout texte venant de l'adresse de la page ou d'un champ de recherche est échappé avant affichage.
- **Pas d'intégration dans un autre site** : si la page est ouverte dans un cadre (iframe) d'un autre site, elle se vide et tente de prendre la place de la page qui l'intègre.
- **Contrôle automatique** : `outils/verifier.js` vérifie ces règles à chaque envoi sur GitHub ; la publication est bloquée en cas d'erreur.
- **Actions GitHub figées** sur un commit précis, avec des droits minimaux ; Dependabot propose leurs mises à jour.

## Versions suivies

Seule la version de la branche `main`, celle publiée en ligne, est maintenue.
