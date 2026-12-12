// Contenu statique du portfolio. Pour ajouter/retirer une réalisation : modifiez cette liste
// (ou utilisez l'espace administrateur pour les projets stockés dans Supabase).
// type : "image" ou "video" ; thumb = vignette légère ; src = fichier agrandi / vidéo.
const I = "assets/img/", V = "assets/video/";
window.PORTFOLIO_DATA = {
  // Renseignez ici vos vrais liens : les boutons vides n'apparaissent pas sur le site.
  profile: { email: "", social: { facebook: "", instagram: "", tiktok: "", youtube: "", linkedin: "" } },
  realisations: [
    { title: "CLIP CRÉATION — Conseil Jeunes", wide: true, category: "Vidéo", type: "video", src: V + "conseil-jeunes-clip-creation.mp4", thumb: I + "conseil-jeunes-clip-creation-poster.webp", description: "Vidéo de présentation de CLIP CRÉATION et de ses services : montage vidéo, vidéographie, photographie et motion design." },
    { title: "Publicité — Concours Littér’Art, 2e édition", wide: true, category: "Vidéo", type: "video", src: V + "pub-litterart-2e-edition.mp4", thumb: I + "pub-litterart-2e-edition-poster.webp", description: "Publicité vidéo pour le concours de lettres (slam et poésie) de Localité Des Jeunes (Littér’Art), à Léogâne." },
    { title: "Spot publicitaire — formation d’anglais", category: "Vidéo", type: "video", wide: true, src: V + "spot-brand-new-academy.mp4", thumb: I + "spot-brand-new-academy-poster.webp", description: "Spot publicitaire pour une formation d’anglais (« Your future speaks English! ») avec l’offre réservée aux 25 premiers inscrits." },
    { title: "Présentation animée ClipCréations", category: "Motion Design", type: "video", portrait: true, src: V + "clipcreations-motion-10s.mp4", thumb: I + "clipcreations-motion-10s-poster.webp", description: "Animation verticale de 10 secondes, avec son, présentant ClipCréations." },
    { title: "Montage vidéo — aperçu de la timeline", category: "Vidéo", type: "video", portrait: true, src: V + "montage-timeline.mp4", thumb: I + "montage-timeline-poster.webp", description: "Aperçu du travail de montage : lecteur et chronologie du logiciel de montage vidéo." },
    { title: "Application CLIP CRÉATION", category: "Développement", type: "video", src: V + "app-clip-creation.mp4", thumb: I + "app-clip-creation-poster.webp", description: "Démonstration de l’application CLIP CRÉATION : espace personnel et accès aux formations.", portrait: true },
    { title: "Affiche « Créateur de contenu vidéo »", category: "Design graphique", type: "image", src: I + "affiche-createur-video.webp", thumb: I + "affiche-createur-video-t.webp", description: "Affiche de présentation aux couleurs de ClipCréations : détourage, typographie éditoriale et logo de marque." },
    { title: "Affiche CLIP CRÉATION — Donnons vie à vos idées", category: "Design graphique", type: "image", src: I + "affiche-clip-creation.webp", thumb: I + "affiche-clip-creation-t.webp", description: "Visuel de marque en trois photographies avec titre et signature « Donnons vie à vos idées »." },
    { title: "Affiche « Développeur »", category: "Design graphique", type: "image", src: I + "affiche-developpeur.webp", thumb: I + "affiche-developpeur-t.webp", description: "Affiche typographique sur fond bordeaux présentant le métier de développeur." },
    { title: "Miniature « 1 AN pou aprann »", wide: true, category: "Design graphique", type: "image", src: I + "miniature-1-an-pour-apprendre.webp", thumb: I + "miniature-1-an-pour-apprendre-t.webp", description: "Miniature vidéo en créole « Konsèy pou jèn 14–30 an », avec aperçu du montage, du matériel de tournage et du mobile." },
    { title: "Visuel « Focus on my life 2026 »", category: "Design graphique", type: "image", src: I + "affiche-focus-on-my-life.webp", thumb: I + "affiche-focus-on-my-life-t.webp", description: "Portrait en noir et blanc avec cadre en couleur, typographie manuscrite." },
    { title: "Carte de présentation ClipCréations", category: "Design graphique", type: "image", src: I + "carte-clipcreations.webp", thumb: I + "carte-clipcreations-t.webp", description: "Carte de présentation avec fonctions et slogan « Des contenus qui inspirent, des projets qui avancent »." },
    { title: "Visuel Instagram — BRAND 2027", category: "Community Management", type: "image", src: I + "affiche-brand-2027.webp", thumb: I + "affiche-brand-2027-t.webp", description: "Publication au format 4:5 pour Instagram et Facebook, dédiée à la marque personnelle." }
  ],
  galerie: [
    { title: "Portrait", category: "Photographie", type: "image", src: I + "portrait-joseph.webp", thumb: I + "portrait-joseph-t.webp" },
    { title: "Prise de parole en public", category: "Photographie", type: "image", src: I + "prise-de-parole.webp", thumb: I + "prise-de-parole-t.webp" },
    { title: "Portrait de groupe", category: "Photographie", type: "image", src: I + "equipe-polos-jaunes.webp", thumb: I + "equipe-polos-jaunes-t.webp" },
    { title: "Intervention d’un orateur", category: "Photographie", type: "image", src: I + "evenement-orateur.webp", thumb: I + "evenement-orateur-t.webp" },
    { title: "Portrait", category: "Photographie", type: "image", src: I + "evenement-portrait-1.webp", thumb: I + "evenement-portrait-1-t.webp" },
    { title: "Portrait", category: "Photographie", type: "image", src: I + "evenement-portrait-2.webp", thumb: I + "evenement-portrait-2-t.webp" },
    { title: "Le public", category: "Photographie", type: "image", src: I + "evenement-public.webp", thumb: I + "evenement-public-t.webp" },
    { title: "Tournage avec trépied et smartphone", category: "Coulisses", type: "image", src: I + "tournage-trepied.webp", thumb: I + "tournage-trepied-t.webp" },
    { title: "Mon matériel de création", category: "Coulisses", type: "image", src: I + "materiel-creation.webp", thumb: I + "materiel-creation-t.webp" },
    { title: "Cage de stabilisation pour smartphone", category: "Coulisses", type: "image", src: I + "cage-smartphone.webp", thumb: I + "cage-smartphone-t.webp" },
    { title: "Prise de parole au micro", category: "Photographie", type: "image", src: I + "evenement-micro-costume-vert.webp", thumb: I + "evenement-micro-costume-vert-t.webp" },
    { title: "Intervention d’une oratrice", category: "Photographie", type: "image", src: I + "evenement-oratrice.webp", thumb: I + "evenement-oratrice-t.webp" },
    { title: "Photo de groupe au pupitre", category: "Photographie", type: "image", src: I + "evenement-pupitre-groupe.webp", thumb: I + "evenement-pupitre-groupe-t.webp" },
    { title: "Participants lors d’un événement", category: "Photographie", type: "image", src: I + "evenement-participants.webp", thumb: I + "evenement-participants-t.webp" },
    { title: "Portrait à la table", category: "Photographie", type: "image", src: I + "evenement-portrait-table.webp", thumb: I + "evenement-portrait-table-t.webp" },
    { title: "Portrait de deux participants", category: "Photographie", type: "image", src: I + "evenement-deux-participants.webp", thumb: I + "evenement-deux-participants-t.webp" },
    { title: "Participants en polos rouges", category: "Photographie", type: "image", src: I + "evenement-polos-rouges.webp", thumb: I + "evenement-polos-rouges-t.webp" },
    { title: "Participants attentifs", category: "Photographie", type: "image", src: I + "evenement-attentifs.webp", thumb: I + "evenement-attentifs-t.webp" },
    { title: "Portrait de participante", category: "Photographie", type: "image", src: I + "evenement-portrait-participante.webp", thumb: I + "evenement-portrait-participante-t.webp" },
    { title: "Participants dans la salle", category: "Photographie", type: "image", src: I + "evenement-salle.webp", thumb: I + "evenement-salle-t.webp" },
    { title: "Photographe en action", category: "Coulisses", type: "image", src: I + "coulisses-photographe-1.webp", thumb: I + "coulisses-photographe-1-t.webp" },
    { title: "Photographe en action", category: "Coulisses", type: "image", src: I + "coulisses-photographe-2.webp", thumb: I + "coulisses-photographe-2-t.webp" },
    { title: "Autoportrait avec cage de stabilisation", category: "Coulisses", type: "image", src: I + "evenement-autoportrait-cage.webp", thumb: I + "evenement-autoportrait-cage-t.webp" },
    { title: "Coulisses d’un événement (vidéo)", category: "Coulisses", type: "video", src: V + "evenement-coulisses.mp4", thumb: I + "evenement-coulisses-poster.webp", portrait: true },
    { title: "Portrait de face", category: "Photographie", type: "image", src: I + "portrait-rouge-face.webp", thumb: I + "portrait-rouge-face-t.webp" },
    { title: "Portrait de profil", category: "Photographie", type: "image", src: I + "portrait-rouge-profil.webp", thumb: I + "portrait-rouge-profil-t.webp" },
    { title: "Portrait, bras croisés", category: "Photographie", type: "image", src: I + "portrait-rouge-bras-croises.webp", thumb: I + "portrait-rouge-bras-croises-t.webp" },
    { title: "Portrait assis, en extérieur", category: "Photographie", type: "image", src: I + "portrait-assis-exterieur.webp", thumb: I + "portrait-assis-exterieur-t.webp" },
    { title: "Portrait sous l’arbre", category: "Photographie", type: "image", src: I + "portrait-sous-arbre.webp", thumb: I + "portrait-sous-arbre-t.webp" },
    { title: "Smartphone sur trépied", category: "Coulisses", type: "image", src: I + "coulisses-smartphone-trepied.webp", thumb: I + "coulisses-smartphone-trepied-t.webp" },
    { title: "Coulisses : écran de contrôle de la caméra", category: "Coulisses", type: "video", portrait: true, src: V + "coulisses-ecran-camera.mp4", thumb: I + "coulisses-ecran-camera-poster.webp" }
  ]
};
