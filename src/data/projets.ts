// Contenu des projets. Chaque fonctionnalité listée ici a été vérifiée dans le code du projet.
import images from './images.json';

export type Statut = 'Livré' | 'Démo' | 'Projet universitaire' | 'Création';
export type Format = 'mobile' | 'bureau' | 'graphique';

export interface Visuel {
  cle: string; // ex. 'me-gusta/menu' -> public/img/me-gusta/menu-<w>.webp
  legende: string;
}

export interface Projet {
  slug: string;
  titre: string;
  court?: string; // titre court pour le grand titre des scènes
  categorie: string; // identifiant de catégorie
  type: string;
  statut: Statut;
  annee: string;
  client: string;
  role: string;
  resume: string; // une phrase
  contexte: string[];
  fonctionnalites: string[];
  stack: string[];
  lien?: { url: string; texte: string };
  format: Format;
  couleur: string; // couleur de la marque, pour la scène de présentation
  visuels: Visuel[];
}

export const categories = [
  { id: 'menus', titre: 'Menus digitaux', sous: 'Projets clients' },
  { id: 'gestion', titre: 'Logiciel de gestion', sous: 'Projet client' },
  { id: 'ia', titre: 'Intelligence artificielle', sous: 'Machine learning' },
  { id: 'ecommerce', titre: 'E-commerce', sous: 'Projet client' },
  { id: 'academique', titre: 'Projet de fin d’études', sous: 'Université Oran 1' },
  { id: 'creatif', titre: 'Projet créatif', sous: 'Création' },
  { id: 'web', titre: 'Autre projet web', sous: 'Démo' },
] as const;

export const projets: Projet[] = [
  {
    slug: 'me-gusta',
    titre: 'Me Gusta',
    categorie: 'menus',
    type: 'Menu digital QR code',
    statut: 'Livré',
    annee: '2026',
    client: 'Fast-food, Oran (Canastel et Gambetta)',
    role: 'Conception, design, développement, mise en ligne',
    resume: 'Le menu du fast-food Me Gusta, consulté sur téléphone en scannant un QR code, et mis à jour par le gérant lui-même.',
    contexte: [
      'Me Gusta est un fast-food d’Oran (pocket pizzas, smash burgers, tenders) avec deux adresses, à Canastel et à Gambetta.',
      'J’ai conçu un menu digital pensé pour le téléphone : le client scanne le QR code et parcourt la carte avec les photos et les prix. Le gérant modifie lui-même ses plats et ses prix depuis un espace d’administration.',
    ],
    fonctionnalites: [
      'Écran d’accueil animé puis carte par catégories, avec onglets qui suivent le défilement',
      'Cartes de plats avec photo, description et prix (simple ou doublé pour les burgers)',
      'Bandeau des nouveautés et badges sur les plats',
      'Plats marqués comme épuisés ou indisponibles',
      'Appel direct du restaurant depuis le menu',
      'Espace gérant : ajout et modification des catégories et des plats, photos compressées automatiquement avant l’envoi',
      'Deux adresses gérées (Canastel et Gambetta)',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Supabase', 'Cloudflare Pages'],
    lien: { url: 'https://megusta-menu.pages.dev', texte: 'Voir le menu en ligne' },
    format: 'mobile',
    couleur: '#D8322B',
    visuels: [
      { cle: 'me-gusta/menu', legende: 'La carte, catégorie Pocket Pizza' },
      { cle: 'me-gusta/accueil', legende: 'Écran d’accueil' },
      { cle: 'me-gusta/pizzas', legende: 'Cartes de plats avec photo et prix' },
      { cle: 'me-gusta/burgers', legende: 'Burgers, prix simple ou doublé' },
    ],
  },
  {
    slug: 'sushi-thai',
    titre: 'Sushi Thaï',
    categorie: 'menus',
    type: 'Menu digital QR code',
    statut: 'Livré',
    annee: '2026',
    client: 'Restaurant asiatique, Oran (Akid Lotfi)',
    role: 'Conception, design, développement, mise en ligne',
    resume: 'Un menu sombre et élégant pour un restaurant de sushis, avec un espace gérant et un générateur de QR code imprimable.',
    contexte: [
      'Sushi Thaï est un restaurant asiatique d’Oran. J’ai retranscrit toute sa carte à partir de ses publications et créé une identité « néon et encre » : fond ardoise, rouge vif et typographie à empattements.',
      'Le restaurant gère lui-même ses prix et ses plats. Le QR code et le chevalet de table à imprimer sont générés directement depuis l’espace gérant.',
    ],
    fonctionnalites: [
      'Carte par catégories (signatures, starters, California, sushi…) avec nombre de pièces',
      'Fiche détaillée de chaque roll : ce qu’il y a dedans, dessus, mentions épicé ou populaire',
      'Recherche dans le menu',
      'Bouton d’appel toujours visible',
      'Espace gérant sécurisé (connexion, modification des plats et des prix)',
      'QR code en PNG haute définition et chevalet de table en PDF générés depuis l’administration',
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Supabase', 'jsPDF', 'Vercel'],
    lien: { url: 'https://sushithai.vercel.app', texte: 'Voir le menu en ligne' },
    format: 'mobile',
    couleur: '#E20000',
    visuels: [
      { cle: 'sushi-thai/accueil', legende: 'Accueil du menu' },
      { cle: 'sushi-thai/signatures', legende: 'Les signatures du chef' },
      { cle: 'sushi-thai/starters', legende: 'Starters' },
      { cle: 'sushi-thai/california', legende: 'California et crispy' },
    ],
  },
  {
    slug: 'sakura-sushi',
    titre: 'Sakura Sushi',
    categorie: 'menus',
    type: 'Menu digital QR code trilingue',
    statut: 'Livré',
    annee: '2026',
    client: 'Restaurant japonais, Oran (Gambetta)',
    role: 'Conception, design, développement, mise en ligne',
    resume: 'Un menu japonais en trois langues (français, arabe, anglais), avec thème clair et sombre et un espace gérant complet.',
    contexte: [
      'Sakura Sushi est un restaurant japonais de Gambetta. J’ai repris toute sa carte et créé une direction artistique inspirée du Japon : papier washi le jour, nuit « Yoru » le soir, kanji calligraphiés convertis en tracés vectoriels.',
      'Le menu est disponible en français, en arabe (lecture de droite à gauche) et en anglais. Le gérant met à jour les prix, les formules et les plats épuisés depuis son espace.',
    ],
    fonctionnalites: [
      'Trois langues : français, arabe (de droite à gauche) et anglais',
      'Thème clair « Washi » et thème sombre « Yoru »',
      'Statut ouvert ou fermé selon l’heure, appel et itinéraire en un geste',
      'Filtres : végétarien, sans poisson cru, best-sellers',
      'Espace gérant : plats en 3 langues, glisser-déposer pour l’ordre, plats épuisés, prix rapides, formules, horaires sur 7 jours, photos avec recadrage',
      'QR code et chevalet de table prêts à imprimer',
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Supabase', 'Vercel'],
    format: 'mobile',
    couleur: '#B8405F',
    visuels: [
      { cle: 'sakura-sushi/accueil', legende: 'Accueil, version française' },
      { cle: 'sakura-sushi/entrees', legende: 'Entrées chaudes et filtres' },
      { cle: 'sakura-sushi/salades', legende: 'Salades et riz' },
      { cle: 'sakura-sushi/sushi', legende: 'Sushi, nombre de pièces' },
    ],
  },
  {
    slug: 'nova-pasta',
    titre: 'Nova Pasta',
    categorie: 'menus',
    type: 'Menu digital « compose ton plat »',
    statut: 'Livré',
    annee: '2026',
    client: 'Restaurant de pâtes, Oran (Gambetta)',
    role: 'Conception, design, développement, mise en ligne',
    resume: 'Un menu où le client compose son plat de pâtes étape par étape, puis envoie sa commande sur WhatsApp.',
    contexte: [
      'Chez Nova Pasta, chaque client compose son assiette : une pâte, une sauce, des suppléments. Le menu devait rendre ce concept vivant sur le téléphone.',
      'J’ai créé un compositeur en 4 étapes avec un bol qui se remplit en direct et un prix qui se met à jour. La commande s’imprime sous forme de ticket animé, puis part sur le WhatsApp du restaurant. Le restaurant gère tout son menu depuis un espace d’administration.',
    ],
    fonctionnalites: [
      'Compositeur en 4 étapes (pâte, sauce, suppléments, finition) avec bol animé et prix en direct',
      'Signatures du chef, prêtes à commander ou à modifier',
      'Ticket de commande animé, envoi sur WhatsApp avec téléphone, adresse et position GPS facultative',
      'Mode « montrer au serveur » en plein écran',
      'Ouvert ou fermé automatiquement selon l’heure d’Oran, menu du jour',
      'Français et arabe, thème jour et soir',
      'Espace d’administration : menu, prix, horaires, menu du jour, numéro WhatsApp',
    ],
    stack: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'React Router', 'Cloudflare Pages Functions', 'Cloudflare KV'],
    lien: { url: 'https://menu-novapasta.pages.dev', texte: 'Voir le menu en ligne' },
    format: 'mobile',
    couleur: '#173F26',
    visuels: [
      { cle: 'nova-pasta/accueil', legende: 'Accueil, l’assiette tourne et change de sauce' },
      { cle: 'nova-pasta/composer', legende: 'Compositeur, étape 1 : la pâte' },
      { cle: 'nova-pasta/signatures', legende: 'Signatures du chef' },
      { cle: 'nova-pasta/gestes', legende: 'Le principe en trois gestes' },
      { cle: 'nova-pasta/sauces', legende: 'Les sauces de la maison' },
      { cle: 'nova-pasta/fin', legende: 'Bas de page et accès rapides' },
    ],
  },
  {
    slug: 'superette-pos',
    titre: 'SuperettePOS',
    categorie: 'gestion',
    type: 'Logiciel de caisse et de gestion (Windows)',
    statut: 'Livré',
    annee: '2026',
    client: 'Supérette, Oran',
    role: 'Analyse, conception, développement, mise en service chez le client',
    resume: 'Un logiciel complet pour une supérette : caisse avec lecteur de code-barres, stock, achats, clients à crédit et rapports.',
    contexte: [
      'SuperettePOS couvre le travail quotidien d’une supérette : encaisser vite, savoir ce qui reste en stock, réapprovisionner auprès des fournisseurs et suivre les clients qui achètent à crédit.',
      'J’ai développé l’application en Django, puis je l’ai transformée en logiciel Windows installable avec Electron : le commerçant n’a ni Python, ni serveur, ni navigateur à installer. L’interface est bilingue, en français et en arabe. Les captures ci-dessous montrent des données de démonstration.',
    ],
    fonctionnalites: [
      'Caisse : scan du code-barres ou recherche, tuiles des produits favoris, calcul de la monnaie à rendre, raccourcis clavier, ticket PDF',
      'Vente au poids (1,250 kg de tomates) et article libre',
      'Produits et catégories : codes-barres, prix d’achat et de vente, seuils d’alerte, import CSV, étiquettes',
      'Stock : historique complet des mouvements, alertes de stock faible, corrections d’inventaire',
      'Fournisseurs et achats multi-lignes, avec entrée en stock automatique',
      'Clients : fiches, historique, crédit autorisé avec plafond et règlements',
      'Tableau de bord : chiffre d’affaires, bénéfice estimé, meilleures ventes, graphique par jour',
      '6 rapports exportables en CSV et en PDF',
      'Deux rôles (administrateur et caissier) et sauvegardes de la base',
    ],
    stack: ['Python', 'Django 5', 'SQLite', 'Bootstrap 5', 'Chart.js', 'ReportLab', 'Electron'],
    format: 'bureau',
    couleur: '#2B6FD6',
    visuels: [
      { cle: 'superette-pos/tableau', legende: 'Tableau de bord sur 30 jours' },
      { cle: 'superette-pos/caisse', legende: 'La caisse, avec un panier en cours' },
      { cle: 'superette-pos/produits', legende: 'Catalogue des produits' },
      { cle: 'superette-pos/rapports', legende: 'Les 6 rapports exportables' },
      { cle: 'superette-pos/alertes', legende: 'Alertes de stock faible' },
      { cle: 'superette-pos/clients', legende: 'Clients et crédit restant' },
      { cle: 'superette-pos/achats', legende: 'Achats fournisseurs' },
    ],
  },
  {
    slug: 'ninas-lingerie',
    titre: 'Nina’s Lingerie',
    categorie: 'ecommerce',
    type: 'Boutique en ligne',
    statut: 'Livré',
    annee: '2026',
    client: 'Boutique de lingerie, vente en ligne',
    role: 'Conception, design, développement, mise en ligne',
    resume: 'Une boutique en ligne avec catalogue, panier, commande sur WhatsApp et livraison dans toutes les wilayas.',
    contexte: [
      'Nina’s Lingerie vend sur Instagram. La boutique devait permettre de commander en quelques gestes et rester simple à gérer depuis un téléphone.',
      'J’ai construit le site sans framework, en HTML, CSS et JavaScript. Nina reçoit une notification sur son téléphone à chaque commande et gère ses produits, ses commandes et sa vendeuse depuis l’espace d’administration.',
    ],
    fonctionnalites: [
      'Accueil, catalogue, fiche produit, panier et commande',
      'Commande envoyée sur WhatsApp, paiement à la livraison',
      'Tarifs et bureaux de livraison du transporteur synchronisés pour les wilayas desservies',
      'Espace d’administration (installable comme application) : produits, catégories, disponibilité, commandes, livraison, statistiques de visites',
      'Notifications sur le téléphone à chaque nouvelle commande',
      'Deux rôles : propriétaire et vendeuse, avec des droits différents',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Supabase', 'Cloudflare Pages', 'Cloudflare Functions', 'Web Push'],
    lien: { url: 'https://ninas-lingerie.pages.dev', texte: 'Voir la boutique en ligne' },
    format: 'mobile',
    couleur: '#7A2E45',
    visuels: [
      { cle: 'ninas-lingerie/accueil', legende: 'Accueil sur téléphone' },
      { cle: 'ninas-lingerie/nouveautes', legende: 'Nouveautés et prix' },
      { cle: 'ninas-lingerie/univers', legende: 'Les univers de la boutique' },
      { cle: 'ninas-lingerie/bureau', legende: 'Accueil sur ordinateur' },
      { cle: 'ninas-lingerie/bureau-produits', legende: 'Nouveautés sur ordinateur' },
    ],
  },
  {
    slug: 'maliyanet',
    titre: 'MaliyaNet',
    categorie: 'academique',
    type: 'Application web — Projet de fin d’études (Licence)',
    statut: 'Projet universitaire',
    annee: '2026',
    client: 'Projet de fin d’études, Université Oran 1 Ahmed Ben Bella',
    role: 'Analyse, conception (UML), développement',
    resume: 'La gestion financière des étudiants : inscriptions, factures, paiements, bourses et hébergement, avec un espace pour l’étudiant et un autre pour l’agent comptable.',
    contexte: [
      'Le projet porte sur la comptabilité étudiante : frais d’inscription, factures, paiements, bourses et suivi financier de chaque étudiant.',
      'MaliyaNet regroupe tout dans une application web avec deux espaces. L’étudiant dépose son dossier, consulte et paie ses factures, et suit ses demandes de bourse et d’hébergement. L’agent comptable valide les dossiers, encaisse et suit les impayés. Projet soutenu devant jury. Les captures montrent des étudiants fictifs.',
    ],
    fonctionnalites: [
      'Inscription en ligne avec certificat de scolarité, validée ou rejetée par l’agent',
      'Factures (inscription, réinscription, transport, hébergement) avec référence et PDF',
      'Paiement par carte CIB ou Eddahabia, reçu PDF et historique',
      'Demandes de bourse avec pièces justificatives, montant trimestriel calculé selon le revenu, suivi des versements',
      'Demandes d’hébergement universitaire avec documents',
      'Espace agent : tableau de bord, liste des étudiants, factures, paiements en attente, impayés, rapports financiers',
      'Notifications pour l’étudiant, mode sombre',
    ],
    stack: ['Python', 'Django', 'SQLite', 'HTML', 'CSS', 'JavaScript'],
    format: 'bureau',
    couleur: '#0B7A55',
    visuels: [
      { cle: 'maliyanet/connexion', legende: 'Connexion étudiant ou agent comptable' },
      { cle: 'maliyanet/agent', legende: 'Vue d’ensemble de l’agent comptable' },
      { cle: 'maliyanet/etudiant', legende: 'Espace de l’étudiant' },
      { cle: 'maliyanet/bourses', legende: 'Traitement des bourses' },
      { cle: 'maliyanet/rapports', legende: 'Rapports financiers' },
      { cle: 'maliyanet/factures', legende: 'Gestion des factures' },
      { cle: 'maliyanet/demande-bourse', legende: 'Demande de bourse côté étudiant' },
      { cle: 'maliyanet/inscriptions', legende: 'Dossiers d’inscription à valider' },
    ],
  },
  {
    slug: 'tumeurs-sein',
    titre: 'Classification des tumeurs du sein',
    court: 'Tumeurs du sein',
    categorie: 'ia',
    type: 'Machine learning — classification binaire',
    statut: 'Projet universitaire',
    annee: '2026',
    client: 'Master Intelligence Artificielle, Université Oran 1',
    role: 'Analyse des données, modélisation, évaluation',
    resume: 'Prédire si une tumeur est bénigne ou maligne à partir de neuf mesures cellulaires, en cherchant à rater le moins de cancers possible.',
    contexte: [
      'Le jeu de données Breast Cancer Wisconsin regroupe 683 patients décrits par neuf mesures cellulaires notées de 1 à 10. L’objectif : prédire si la tumeur est bénigne ou maligne.',
      'J’ai comparé quatre modèles par validation croisée, puis j’ai choisi le seuil de décision sans regarder le jeu de test. En médecine, rater un cancer est bien plus grave qu’une fausse alerte : un seuil de 0,3 au lieu de 0,5 fait passer les cancers ratés de 3 à 2, avec le même nombre de fausses alertes.',
    ],
    fonctionnalites: [
      'Exploration et nettoyage : valeurs manquantes, doublons, répartition des classes, corrélations',
      'Découpage train / test 80 / 20 stratifié',
      'Quatre modèles comparés : régression logistique, arbre de décision, Random Forest, Naive Bayes',
      'Comparaison par validation croisée (recall, F1, AUC)',
      'Choix du seuil de décision pour limiter les cancers ratés',
      'Résultat retenu (régression logistique, seuil 0,3) : accuracy 0,963, recall 0,957, AUC-ROC 0,995',
    ],
    stack: ['Python', 'pandas', 'NumPy', 'scikit-learn', 'Matplotlib', 'Jupyter'],
    format: 'graphique',
    couleur: '#C9524F',
    visuels: [
      { cle: 'tumeurs-sein/seuil', legende: 'Effet du seuil sur les deux types d’erreur' },
      { cle: 'tumeurs-sein/roc', legende: 'Courbes ROC des quatre modèles' },
      { cle: 'tumeurs-sein/comparaison', legende: 'Comparaison des algorithmes en validation croisée' },
      { cle: 'tumeurs-sein/confusion', legende: 'Matrices de confusion aux seuils 0,5 et 0,3' },
      { cle: 'tumeurs-sein/repartition', legende: 'Répartition des diagnostics' },
      { cle: 'tumeurs-sein/coefficients', legende: 'Poids de chaque mesure dans le modèle' },
      { cle: 'tumeurs-sein/correlation', legende: 'Matrice de corrélation' },
    ],
  },
  {
    slug: 'invitation',
    titre: 'Invitation de mariage interactive',
    court: 'Invitation',
    categorie: 'creatif',
    type: 'Faire-part numérique animé',
    statut: 'Création',
    annee: '2026',
    client: 'Particuliers (noms remplacés par des noms fictifs)',
    role: 'Direction artistique, animation, développement',
    resume: 'Un faire-part qui s’ouvre comme une vraie carte à volets, envoyé par lien aux invités.',
    contexte: [
      'Une invitation de mariage à envoyer par lien, aussi raffinée qu’une carte imprimée : beige, doré, dentelle, et une ouverture douce comme une vraie lettre.',
      'Tout tient dans une seule page, sans framework. Les fleurs en relief et la dentelle sont générées en SVG, et l’ouverture des volets est animée avec GSAP. Les noms, la date et le lieu ci-dessous sont fictifs.',
    ],
    fonctionnalites: [
      'Carte fermée par un sceau, ouverture lente des volets au toucher',
      'Fleurs gaufrées et dentelle générées en SVG',
      'Compte à rebours jusqu’au jour J',
      'Bouton itinéraire et ajout au calendrier du téléphone',
      'Musique d’ambiance avec fondu et bouton pour la couper',
      'Aperçu soigné quand le lien est partagé sur WhatsApp',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'GSAP', 'SVG', 'Cloudflare Pages'],
    lien: { url: '/demos/invitation/', texte: 'Ouvrir la démo interactive' },
    format: 'mobile',
    couleur: '#B8955A',
    visuels: [
      { cle: 'invitation/fermee', legende: 'La carte fermée et son sceau' },
      { cle: 'invitation/ouverture', legende: 'Les volets s’ouvrent' },
      { cle: 'invitation/ouverte', legende: 'L’invitation' },
      { cle: 'invitation/date', legende: 'La date et le compte à rebours' },
      { cle: 'invitation/lieu', legende: 'Le lieu et l’ajout au calendrier' },
      { cle: 'invitation/monogramme', legende: 'Le monogramme de fin' },
    ],
  },
  {
    slug: 'viaticus',
    titre: 'Viaticus Travel',
    court: 'Viaticus',
    categorie: 'web',
    type: 'Site d’agence de voyage',
    statut: 'Démo',
    annee: '2026',
    client: 'Agence de voyage, Hydra (Alger) — démo proposée à l’agence',
    role: 'Conception, design, développement',
    resume: 'Une démo de site vitrine pour une agence de voyage algérienne, en français et en arabe, avec ses vraies offres.',
    contexte: [
      'Viaticus Travel Services est une agence de voyage d’Hydra, à Alger, qui présente ses voyages sur Instagram. J’ai réalisé une démo de site pour lui proposer une vitrine complète.',
      'La direction artistique s’appelle « Sahara contemporain » : orange désert, anthracite et arches. Les offres (Taghit, Timimoun, Istanbul…) et leurs prix viennent des publications de l’agence.',
    ],
    fonctionnalites: [
      'Site complet en français et en arabe (de droite à gauche)',
      'Accueil avec diaporama des destinations',
      'Recherche d’offres par destination, type de voyage et budget',
      'Pages offres, Omra, services, à propos, FAQ et contact',
      'Contact direct sur WhatsApp',
    ],
    stack: ['Next.js', 'TypeScript', 'next-intl', 'Framer Motion', 'Vercel'],
    lien: { url: 'https://viaticus-demo.vercel.app', texte: 'Voir la démo en ligne' },
    format: 'bureau',
    couleur: '#E8912D',
    visuels: [
      { cle: 'viaticus/accueil', legende: 'Accueil sur ordinateur' },
      { cle: 'viaticus/mobile', legende: 'Accueil sur téléphone' },
      { cle: 'viaticus/destinations', legende: 'Destinations phares' },
      { cle: 'viaticus/offres', legende: 'Prochains départs' },
      { cle: 'viaticus/recherche', legende: 'Recherche d’offres' },
      { cle: 'viaticus/services', legende: 'Services de l’agence' },
    ],
  },
];

type InfoImage = { w: number; h: number; tailles: number[]; type: string };
const table = images as Record<string, InfoImage>;

/** srcset, src, dimensions d'une capture */
export function image(cle: string) {
  const i = table[cle];
  if (!i) throw new Error(`Image inconnue : ${cle}`);
  const t = [...i.tailles].sort((a, b) => a - b);
  const url = (w: number) => `/img/${cle}-${w}.webp`;
  return {
    src: url(t[t.length - 1]),
    petit: url(t[0]),
    srcset: t.map((w) => `${url(w)} ${w}w`).join(', '),
    largeur: i.w,
    hauteur: i.h,
    ratio: i.w / i.h,
    type: i.type as 'm' | 'd' | 'g',
  };
}

export const nbLivres = projets.filter((p) => p.statut === 'Livré').length;
