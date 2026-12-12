# Joseph Clivens — Portfolio Digital (version mise à jour)

Portfolio responsive en HTML, CSS et JavaScript, prévu pour GitHub Pages + Supabase.
Identité visuelle conservée : bleu nuit, violet et blanc.

## Structure
- `index.html` : Accueil, À propos, Compétences, Services, Réalisations, Projets, Galerie, Réseaux, Contact
- `admin.html` + `js/admin.js` : connexion, ajout, **modification**, suppression, image et lien de chaque réalisation
- `js/data.js` : **réalisations et galerie intégrées** (vidéos, affiches, photos) + e-mail et réseaux sociaux
- `js/main.js` : filtres par catégorie, lightbox (clavier, swipe), animations, fusion avec Supabase
- `js/config.js` : URL et clé `anon` Supabase (inchangé)
- `supabase-schema.sql` : table `projects`, règles RLS, bucket `portfolio-images` (inchangé)
- `assets/img` : images optimisées en WebP (galerie : 31 médias, filtres Photographie / Coulisses) (vignette `-t.webp` + version agrandie)
- `assets/video` : vidéos compressées en MP4 720p

## Configuration
1. Supabase : exécutez `supabase-schema.sql`, créez UN compte admin (Authentication > Users), désactivez les inscriptions publiques.
2. Copiez l'URL du projet et la clé `anon` dans `js/config.js`. N'utilisez jamais la clé `service_role`.
3. La table `projects` doit contenir la colonne `published` (booléenne) : le site et les règles RLS ne lisent que `published = true`.
4. Dans `js/data.js` (objet `profile`), ajoutez votre e-mail et vos liens Facebook, Instagram, TikTok, YouTube, LinkedIn. Les boutons vides n'apparaissent pas.
5. Testez en local : `python3 -m http.server 8000` puis http://localhost:8000

## Ajouter / retirer une réalisation
- Via l'espace admin (Supabase) : elles s'ajoutent après les réalisations de `js/data.js`.
- Via `js/data.js` : copiez une ligne de `realisations` ou `galerie`, placez le fichier dans `assets/`. Privilégiez WebP (≤ 1400 px) pour les images et MP4 H.264 (≤ 720p) pour les vidéos.
- Catégories : Design graphique, Vidéo, Photographie, Développement, Motion Design, Community Management, Autre. Les filtres se créent automatiquement.

## Publier sur GitHub Pages
1. Créez un dépôt GitHub (ex. `portfolio`) puis envoyez tout le contenu du dossier (pas le ZIP lui-même).
2. Settings > Pages > Source : « Deploy from a branch », branche `main`, dossier `/ (root)`.
3. Après 1 à 2 minutes, le site est en ligne sur `https://VOTRE-COMPTE.github.io/portfolio/`.
4. Supabase > Authentication > URL Configuration : ajoutez cette adresse dans Site URL.
Limite GitHub : 100 Mo par fichier (les vidéos fournies font entre 3 et 7 Mo).

## Sécurité
- Les politiques RLS existantes n'ont pas été modifiées : tout utilisateur connecté peut gérer les projets. Gardez un seul compte admin ; pour renforcer, limitez les politiques à l'UUID de votre compte.
- Aucune clé secrète dans le navigateur. Le contenu venant de Supabase est échappé avant affichage.
