# Fleurs de Résistance
Petit jeu de défense en pixel art : des plantes solidaires repoussent les Nazes. PWA statique, sans serveur, aucun envoi de données. Tous les personnages et toutes les répliques sont inventés.

- `niveaux.js` : plantes, Nazes, textes et niveaux. C'est le seul fichier à changer pour ajuster le jeu.
- `jeu.js` : moteur. `style.css`, `couleurs.css` : apparence. `img/` : planches de 32x32.
- `kit/`, `legal.html` : posés par l'outil du socle xlndr lab, ne pas modifier à la main.
- À chaque changement : monter la version dans `sw.js` et dans la fiche du socle, reposer le socle, puis `node kit/outils/heritage.js` et `node tests/test.js`.
- Règles de contenu : aucun insigne réel, aucune personne ni aucun parti réel, aucun vrai slogan.
