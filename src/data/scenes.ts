// Compose les « scènes » (carrousels plein écran) de l'accueil et des pages catégories
// à partir des vraies captures de chaque projet.
import { projets, categories, image, type Projet } from './projets';

export type Carte =
  | { type: 'telephones'; cles: string[]; fond: string }
  | { type: 'bureau'; cle: string; fond: string }
  | { type: 'graphique'; cle: string; fond: string };

export interface Diapo {
  grand: string; // titre géant derrière la carte
  titre: string; // titre lisible (liste, mobile)
  haut: string; // étiquette en haut à gauche du cadre
  bas: string; // étiquette en bas à droite du cadre
  cote: string; // texte au centre droit
  description: string;
  lien: string;
  lienTexte: string;
  carte: Carte;
  alt: string;
  groupe: number; // index dans la liste
}

export interface EntreeListe {
  titre: string;
  sous: string;
  lien: string;
  premiere: number; // première diapo du groupe
}

// textes de catégorie : uniquement des faits tirés des projets
export const infosCategories: Record<string, { grand: string; description: string; fond: string }> = {
  menus: {
    grand: 'Menus',
    description: 'Quatre menus digitaux livrés à des restaurants d’Oran. Le client scanne un QR code sur la table, le gérant met à jour ses plats et ses prix lui-même.',
    fond: '#e8603c',
  },
  gestion: {
    grand: 'Gestion',
    description: 'SuperettePOS, un logiciel de bureau livré à une supérette : caisse avec lecteur de code-barres, stock, achats, clients à crédit et rapports.',
    fond: '#2B6FD6',
  },
  ecommerce: {
    grand: 'E-commerce',
    description: 'Nina’s Lingerie, une boutique en ligne avec catalogue, panier, commande sur WhatsApp et livraison dans toutes les wilayas.',
    fond: '#7A2E45',
  },
  ia: {
    grand: 'IA',
    description: 'Machine learning appliqué au diagnostic : prédire si une tumeur du sein est bénigne ou maligne, en comparant quatre modèles et en réglant le seuil pour rater le moins de cancers possible.',
    fond: '#C9524F',
  },
  academique: {
    grand: 'Licence',
    description: 'MaliyaNet, mon projet de fin de licence à l’Université Oran 1 : la gestion financière des étudiants, avec un espace étudiant et un espace agent comptable.',
    fond: '#0B7A55',
  },
  creatif: {
    grand: 'Créatif',
    description: 'Une invitation de mariage qui s’ouvre comme une vraie carte à volets, envoyée par lien aux invités.',
    fond: '#B8955A',
  },
  web: {
    grand: 'Web',
    description: 'Viaticus Travel, une démo de site vitrine pour une agence de voyage algérienne, en français et en arabe.',
    fond: '#E8912D',
  },
};

const pluriel = (n: number, mot: string) => `${String(n).padStart(2, '0')} ${mot}${n > 1 ? 's' : ''}`;

// carte d'accueil de chaque catégorie
const carteCategorie: Record<string, Carte> = {
  menus: { type: 'telephones', cles: ['me-gusta/menu', 'sakura-sushi/accueil', 'nova-pasta/accueil'], fond: '#e8603c' },
  gestion: { type: 'bureau', cle: 'superette-pos/tableau', fond: '#2B6FD6' },
  ecommerce: { type: 'telephones', cles: ['ninas-lingerie/nouveautes', 'ninas-lingerie/accueil', 'ninas-lingerie/univers'], fond: '#7A2E45' },
  ia: { type: 'graphique', cle: 'tumeurs-sein/roc', fond: '#C9524F' },
  academique: { type: 'bureau', cle: 'maliyanet/agent', fond: '#0B7A55' },
  creatif: { type: 'telephones', cles: ['invitation/fermee', 'invitation/ouverte', 'invitation/date'], fond: '#B8955A' },
  web: { type: 'bureau', cle: 'viaticus/accueil', fond: '#E8912D' },
};

export function sceneAccueil() {
  const cats = categories.filter((c) => projets.some((p) => p.categorie === c.id));
  const diapos: Diapo[] = cats.map((c, k) => {
    const ps = projets.filter((p) => p.categorie === c.id);
    const info = infosCategories[c.id];
    return {
      grand: info.grand,
      titre: c.titre,
      haut: 'Catégorie ' + String(k + 1).padStart(2, '0'),
      bas: c.sous,
      cote: pluriel(ps.length, 'projet'),
      description: info.description,
      lien: `/categories/${c.id}/`,
      lienTexte: ps.length > 1 ? 'Voir les projets' : 'Voir le projet',
      carte: carteCategorie[c.id],
      alt: `${c.titre} : ${ps.map((p) => p.titre).join(', ')}`,
      groupe: k,
    };
  });
  const liste: EntreeListe[] = cats.map((c, k) => ({
    titre: c.titre,
    sous: pluriel(projets.filter((p) => p.categorie === c.id).length, 'projet'),
    lien: `/categories/${c.id}/`,
    premiere: k,
  }));
  return { diapos, liste };
}

// découpe les captures d'un projet en cartes : téléphones groupés par trois, écrans un par un
export function cartesProjet(p: Projet, max: number): Carte[] {
  const cartes: Carte[] = [];
  let tels: string[] = [];
  const vider = () => {
    if (tels.length) cartes.push({ type: 'telephones', cles: tels, fond: p.couleur });
    tels = [];
  };
  for (const v of p.visuels) {
    const t = image(v.cle).type;
    if (t === 'm') {
      tels.push(v.cle);
      if (tels.length === 3) vider();
    } else {
      vider();
      cartes.push(t === 'g' ? { type: 'graphique', cle: v.cle, fond: p.couleur } : { type: 'bureau', cle: v.cle, fond: p.couleur });
    }
  }
  vider();
  // un groupe de téléphones incomplet est complété par les premières captures du projet
  return cartes
    .map((c) => {
      if (c.type !== 'telephones' || c.cles.length === 3) return c;
      const mobiles = p.visuels.map((v) => v.cle).filter((k) => image(k).type === 'm');
      if (mobiles.length < 3) return c;
      const complet = [...c.cles];
      for (const k of mobiles) if (complet.length < 3 && !complet.includes(k)) complet.push(k);
      return { ...c, cles: complet };
    })
    .slice(0, max);
}

export function sceneCategorie(id: string) {
  const ps = projets.filter((p) => p.categorie === id);
  const max = ps.length === 1 ? 4 : ps.length === 2 ? 2 : 1;
  const diapos: Diapo[] = [];
  const liste: EntreeListe[] = [];
  ps.forEach((p, k) => {
    liste.push({ titre: p.titre, sous: p.type, lien: `/projets/${p.slug}/`, premiere: diapos.length });
    cartesProjet(p, max).forEach((carte) => {
      diapos.push({
        grand: p.court ?? p.titre,
        titre: p.titre,
        haut: p.type,
        bas: p.statut === 'Livré' ? 'Projet client livré' : p.statut,
        cote: p.annee,
        description: p.resume,
        lien: `/projets/${p.slug}/`,
        lienTexte: 'Voir le projet',
        carte,
        alt: `${p.titre} : captures d’écran`,
        groupe: k,
      });
    });
  });
  return { diapos, liste };
}
