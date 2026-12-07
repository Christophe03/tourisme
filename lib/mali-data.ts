export type ActivityCategory =
  | 'all'
  | 'niger'
  | 'treks'
  | 'artisanat'
  | 'unesco';

export interface ActivityFilter {
  id: ActivityCategory;
  label: string;
  mobileLabel: string;
  iconName: 'compass' | 'ship' | 'mountain' | 'palette' | 'landmark';
}

export interface CircuitDay {
  day: string;
  title: string;
  detail: string;
}

export interface Circuit {
  id: string;
  title: string;
  meta: string;
  description: string;
  priceFcfa: number;
  priceFormatted: string;
  categories: ActivityCategory[];
  keywords: string[];
  region: string;
  departure: string;
  groupSize: string;
  bestSeason: string;
  image: string;
  imageAlt: string;
  featured: boolean;
  highlights: string[];
  included: string[];
  itinerary: CircuitDay[];
}

export interface Destination {
  id: string;
  title: string;
  subtitle: string;
  regionKey: string;
  colSpanDesktop: '5' | '7';
  image: string;
  imageAlt: string;
  distanceFromBamako: string;
  bestPeriod: string;
  summary: string;
  highlights: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  context: string;
  mobileQuote?: string;
  mobileContext?: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  location: string;
  caption: string;
}

export interface Article {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  author: string;
  readTime: string;
  publishedAt: string;
  paragraphs: string[];
  practicalTip: string;
  relatedCircuitId: string;
}

export const HERO_IMAGE = '/images/mali_djenne_mosque.jpg';

export const IMG_DOGON = '/images/mali_bandiagara_dogon.jpg';

export const IMG_NIGER = '/images/mali_niger_pinasse.jpg';

export const IMG_TIMBUKTU = '/images/mali_timbuktu_dunes.jpg';

export const IMG_DJENNE = '/images/mali_djenne_mosque.jpg';

export const IMG_SIBY = '/images/mali_siby_kamadjan.jpg';

export const IMG_BOGOLAN = '/images/mali_segou_bogolan.jpg';

export const IMG_BAMAKO = '/images/mali_niger_pinasse.jpg';

export const IMG_MUSIC = '/images/mali_segou_bogolan.jpg';

export const IMG_TEA = '/images/mali_timbuktu_dunes.jpg';

export const ACTIVITY_FILTERS: ActivityFilter[] = [
  {
    id: 'all',
    label: 'Tous les circuits',
    mobileLabel: 'Tous',
    iconName: 'compass',
  },
  {
    id: 'niger',
    label: 'Fleuve Niger',
    mobileLabel: 'Fleuve Niger',
    iconName: 'ship',
  },
  {
    id: 'treks',
    label: 'Falaises & Treks',
    mobileLabel: 'Pays Dogon',
    iconName: 'mountain',
  },
  {
    id: 'artisanat',
    label: 'Artisanat & Bogolan',
    mobileLabel: 'Bogolan',
    iconName: 'palette',
  },
  {
    id: 'unesco',
    label: 'Patrimoine UNESCO',
    mobileLabel: 'Patrimoine',
    iconName: 'landmark',
  },
];

export const CIRCUITS: Circuit[] = [
  {
    id: 'dogon-bandiagara',
    title: 'Falaises de Bandiagara & Pays Dogon',
    meta: '5 jours / 4 nuits · Petit groupe',
    description:
      "Marche guidée le long de l'escarpement, rencontre avec les artisans et nuits en campement traditionnel.",
    priceFcfa: 480000,
    priceFormatted: '480 000 FCFA',
    categories: ['treks', 'unesco'],
    keywords: ['bandiagara', 'dogon', 'falaise', 'trek', 'sangha', 'unesco'],
    region: 'Pays Dogon & Bandiagara',
    departure: 'Bamako (transfert matinal vers Bandiagara)',
    groupSize: '4 à 8 voyageurs',
    bestSeason: 'Octobre à mars',
    image: IMG_DOGON,
    imageAlt:
      'Falaise de Bandiagara et village traditionnel du Pays Dogon au Mali',
    featured: true,
    highlights: [
      'Randonnée panoramique entre Sangha, Banani et Tireli',
      'Rencontre avec les tisserands et forgerons des villages de falaise',
      'Veillée autour du thé attaya et récits de cosmogonie dogon',
    ],
    included: [
      'Transport climatisé aller-retour depuis Bamako',
      'Guide local francophone certifié et porteurs villageois',
      '4 nuits en campement traditionnel & pension complète',
      'Droits d’entrée et contribution aux communautés locales',
    ],
    itinerary: [
      {
        day: 'Jour 1',
        title: 'Bamako — Bandiagara — Sangha',
        detail:
          'Départ matinal depuis Bamako, pause déjeuner à Sévaré et arrivée sur le plateau de Sangha pour le coucher du soleil.',
      },
      {
        day: 'Jour 2',
        title: 'Descente de la falaise vers Banani',
        detail:
          'Marche matinale dans les gorges rocheuses, visite des greniers anciens et accueil au village de Banani.',
      },
      {
        day: 'Jour 3',
        title: 'De Banani à Tireli',
        detail:
          'Itinéraire au pied de l’escarpement entre champs de mil et baobabs centenaires. Nuit sur la terrasse du campement.',
      },
      {
        day: 'Jour 4',
        title: 'Artisanat & retour sur le plateau',
        detail:
          'Atelier de teinture indigo, remontée douce par la faille et dîner festif à Bandiagara.',
      },
      {
        day: 'Jour 5',
        title: 'Retour vers Bamako',
        detail:
          'Petit-déjeuner au campement et retour confortable vers Bamako en fin d’après-midi.',
      },
    ],
  },
  {
    id: 'croisiere-niger',
    title: 'Croisière en pinasse de Ségou à Mopti',
    meta: '4 jours / 3 nuits · Fleuve Niger',
    description:
      'Navigation paisible sur le Niger, escales dans les ateliers de poterie et bivouac sous les étoiles.',
    priceFcfa: 390000,
    priceFormatted: '390 000 FCFA',
    categories: ['niger', 'artisanat'],
    keywords: ['niger', 'segou', 'ségou', 'mopti', 'pinasse', 'fleuve', 'croisiere'],
    region: 'Fleuve Niger & Ségou',
    departure: 'Bamako puis embarquement au quai de Ségou',
    groupSize: '2 à 10 voyageurs',
    bestSeason: 'Septembre à février',
    image: IMG_NIGER,
    imageAlt: 'Pinasse traditionnelle sur le fleuve Niger au coucher du soleil',
    featured: true,
    highlights: [
      'Navigation lente en pinasse aménagée avec équipage bozo',
      'Escales dans les villages de potières de Kalabougou',
      'Bivouac sur les bancs de sable doré du delta intérieur',
    ],
    included: [
      'Transfert privé Bamako — Ségou et retour Mopti — Bamako',
      'Pinasse privatisée avec matelas, moustiquaires et cuisine à bord',
      'Pension complète préparée avec les produits frais du fleuve',
      'Accompagnement par un guide naturaliste et culturel',
    ],
    itinerary: [
      {
        day: 'Jour 1',
        title: 'Bamako — Ségou — Kalabougou',
        detail:
          'Route vers Ségou, visite d’un atelier de bogolan puis embarquement pour le village des potières.',
      },
      {
        day: 'Jour 2',
        title: 'Au fil du fleuve vers Sansanding',
        detail:
          'Observation des hérons et pêcheurs bozo, déjeuner sous le taud de la pinasse et bivouac sur l’île.',
      },
      {
        day: 'Jour 3',
        title: 'Entrée dans le delta intérieur',
        detail:
          'Escale dans les hameaux peuls et arrivée au port animé de Mopti en fin de journée.',
      },
      {
        day: 'Jour 4',
        title: 'Mopti — Bamako',
        detail:
          'Promenade matinale sur le chantier naval des pinasses puis route retour vers Bamako.',
      },
    ],
  },
  {
    id: 'portes-tombouctou',
    title: 'Aux portes de Tombouctou',
    meta: '6 jours / 5 nuits · Désert & Histoire',
    description:
      'Découverte des manuscrits anciens, architecture saharienne et méharée matinale avec nos guides locaux.',
    priceFcfa: 620000,
    priceFormatted: '620 000 FCFA',
    categories: ['unesco', 'treks'],
    keywords: ['tombouctou', 'desert', 'désert', 'manuscrits', 'sahara', 'unesco'],
    region: 'Tombouctou & Boucle du Niger',
    departure: 'Bamako (liaison aérienne ou convoi accompagné)',
    groupSize: '4 à 6 voyageurs',
    bestSeason: 'Novembre à février',
    image: IMG_TIMBUKTU,
    imageAlt: 'Architecture en terre et dunes aux portes de Tombouctou',
    featured: true,
    highlights: [
      'Visite privée des bibliothèques de manuscrits anciens',
      'Architecture de Djingareyber et Sankoré classée UNESCO',
      'Méharée à l’aube dans les dunes sahariennes',
    ],
    included: [
      'Logistique complète et coordination avec nos guides touaregs',
      'Hébergement en maison d’hôtes traditionnelle et bivouac',
      'Tous les repas, eau filtrée et cérémonies du thé',
      'Visites accompagnées des sites historiques',
    ],
    itinerary: [
      {
        day: 'Jour 1',
        title: 'Arrivée à Tombouctou',
        detail:
          'Accueil par notre équipe locale, installation en riad de terre ocre et promenade crépusculaire.',
      },
      {
        day: 'Jour 2',
        title: 'Mosquées historiques & ruelles',
        detail:
          'Découverte de Djingareyber, Sidi Yahia et des portes sculptées de la vieille ville.',
      },
      {
        day: 'Jour 3',
        title: 'Trésors des manuscrits',
        detail:
          'Rencontre avec les conservateurs familiaux et initiation à la calligraphie saharienne.',
      },
      {
        day: 'Jour 4',
        title: 'Méharée dans les dunes',
        detail:
          'Départ à dos de dromadaire vers les dunes de l’Azaouad et nuit sous tente nomade.',
      },
      {
        day: 'Jour 5',
        title: 'Rives du Niger à Kabara',
        detail:
          'Retour vers le port fluvial de Kabara et dernier dîner accompagné de musique takamba.',
      },
      {
        day: 'Jour 6',
        title: 'Retour vers Bamako',
        detail:
          'Matinée libre au marché artisanal et vol ou transfert retour sur Bamako.',
      },
    ],
  },
  {
    id: 'djenne-marche-unesco',
    title: 'Djenné, Terres de Banco & Grand Marché',
    meta: '3 jours / 2 nuits · Patrimoine UNESCO',
    description:
      'Immersion autour de la Grande Mosquée de Djenné, rencontre des maçons traditionnels et marché du lundi.',
    priceFcfa: 310000,
    priceFormatted: '310 000 FCFA',
    categories: ['unesco', 'artisanat'],
    keywords: ['djenne', 'djenné', 'mosquee', 'mosquée', 'marche', 'marché', 'unesco', 'banco'],
    region: 'Djenné & Delta intérieur',
    departure: 'Bamako ou Ségou (départ vendredi ou samedi)',
    groupSize: '2 à 8 voyageurs',
    bestSeason: 'Toute l’année (idéal nov. – mars)',
    image: IMG_DJENNE,
    imageAlt: 'Marché hebdomadaire sur la place de Djenné au Mali',
    featured: false,
    highlights: [
      'Observation du grand marché hebdomadaire du lundi devant la mosquée',
      'Rencontre avec la corporation des maçons barey-ton',
      'Balade en pirogue sur le Bani au coucher du soleil',
    ],
    included: [
      'Véhicule 4x4 climatisé avec chauffeur expérimenté',
      '2 nuits en auberge de charme en architecture soudano-sahélienne',
      'Guide historien originaire de Djenné',
      'Petits-déjeuners et dîners traditionnels',
    ],
    itinerary: [
      {
        day: 'Jour 1',
        title: 'Route vers le Bani & traversée du bac',
        detail:
          'Arrivée à Djenné en fin d’après-midi et première lumière dorée sur les façades en banco.',
      },
      {
        day: 'Jour 2',
        title: 'Le grand marché & les artisans',
        detail:
          'Découverte des étals d’épices, tissus, poteries et atelier des maîtres maçons.',
      },
      {
        day: 'Jour 3',
        title: 'Djenné-Djeno & retour',
        detail:
          'Visite du site archéologique millénaire puis retour serein vers Bamako.',
      },
    ],
  },
  {
    id: 'segou-bogolan',
    title: 'Ateliers de Bogolan & Poterie à Ségou',
    meta: '3 jours / 2 nuits · Artisanat & Bogolan',
    description:
      'Initiez-vous à la teinture végétale sur coton tissé main avec les maîtres teinturiers de Ségou.',
    priceFcfa: 260000,
    priceFormatted: '260 000 FCFA',
    categories: ['artisanat', 'niger'],
    keywords: ['bogolan', 'segou', 'ségou', 'artisanat', 'poterie', 'tissu', 'teinture'],
    region: 'Ségou & Rives du Niger',
    departure: 'Bamako',
    groupSize: '2 à 8 voyageurs',
    bestSeason: 'Toute l’année',
    image: IMG_BOGOLAN,
    imageAlt: 'Tissus bogolan et poteries artisanales à Ségou',
    featured: false,
    highlights: [
      'Atelier pratique complet de création de votre propre toile bogolan',
      'Traversée en pirogue vers les fours à poterie de Kalabougou',
      'Dîner acoustique au bord du fleuve Niger',
    ],
    included: [
      'Matériel complet d’atelier et toile de coton tissée main à emporter',
      'Transport aller-retour depuis Bamako',
      '2 nuits en maison d’hôtes arborée à Ségou',
      'Repas et accompagnement par nos artisans partenaires',
    ],
    itinerary: [
      {
        day: 'Jour 1',
        title: 'Bamako — Ségou Koro',
        detail:
          'Découverte de l’ancienne capitale bambara, ses balanzas centenaires et installation au bord du fleuve.',
      },
      {
        day: 'Jour 2',
        title: 'Journée Bogolan & Kalabougou',
        detail:
          'Préparation des décoctions de feuilles et argile fermentée, dessin des motifs traditionnels et visite des potières.',
      },
      {
        day: 'Jour 3',
        title: 'Finitions & retour à Bamako',
        detail:
          'Séchage au soleil, lecture symbolique des motifs et retour vers Bamako.',
      },
    ],
  },
  {
    id: 'siby-randonnee',
    title: 'Randonnée à Siby & Monts Mandingues',
    meta: '2 jours / 1 nuit · Falaises & Treks',
    description:
      'Escapade nature à une heure de Bamako entre l’arche naturelle de Kamadjan, grottes sacrées et cascades.',
    priceFcfa: 145000,
    priceFormatted: '145 000 FCFA',
    categories: ['treks'],
    keywords: ['siby', 'kamadjan', 'mandingue', 'randonnee', 'randonnée', 'bamako', 'trek'],
    region: 'Siby & Monts Mandingues',
    departure: 'Bamako (ACI 2000)',
    groupSize: '2 à 12 voyageurs',
    bestSeason: 'Juillet à mars',
    image: IMG_SIBY,
    imageAlt: 'Arche naturelle de Kamadjan à Siby dans les Monts Mandingues',
    featured: false,
    highlights: [
      'Ascension douce jusqu’à l’arche monumentale de Kamadjan',
      'Baignade rafraîchissante aux cascades de Djindjin',
      'Contes mandingues sous le fromager centenaire le soir',
    ],
    included: [
      'Transport 4x4 depuis votre hôtel à Bamako',
      'Guide de montagne mandingue & droit d’accès aux sites',
      '1 nuit en écolodge de pierre et bois à Siby',
      'Déjeuner champêtre, dîner et petit-déjeuner',
    ],
    itinerary: [
      {
        day: 'Jour 1',
        title: 'Bamako — Arche de Kamadjan',
        detail:
          'Départ à 7h30, montée panoramique vers l’arche et traversée des plateaux gréseux.',
      },
      {
        day: 'Jour 2',
        title: 'Cascades & retour à Bamako',
        detail:
          'Marche matinale vers la vallée verdoyante, déjeuner à l’ombre des manguiers et retour vers 17h.',
      },
    ],
  },
];

export const DESTINATIONS: Destination[] = [
  {
    id: 'djenne',
    title: 'Djenné & Delta intérieur',
    subtitle: '5 circuits culturels & marchés',
    regionKey: 'Djenné',
    colSpanDesktop: '5',
    image: IMG_DJENNE,
    imageAlt: 'Marché hebdomadaire sur la place de Djenné au Mali',
    distanceFromBamako: '570 km au nord-est de Bamako',
    bestPeriod: 'Octobre à mars',
    summary:
      'Classée au patrimoine mondial, Djenné rayonne par sa Grande Mosquée en terre crue, ses ruelles ocre et le grand marché du lundi où convergent Peuls, Bozos, Bambaras et Songhaïs.',
    highlights: [
      'Grande Mosquée et cérémonie annuelle du crépissage',
      'Site archéologique de Djenné-Djeno (IIIe siècle av. J.-C.)',
      'Navigation en pirogue sur le fleuve Bani',
    ],
  },
  {
    id: 'siby',
    title: 'Siby & Monts Mandingues',
    subtitle: '4 circuits nature, grottes & randonnée',
    regionKey: 'Siby',
    colSpanDesktop: '7',
    image: IMG_SIBY,
    imageAlt: 'Arche naturelle de Kamadjan à Siby dans les Monts Mandingues',
    distanceFromBamako: '50 km au sud-ouest de Bamako',
    bestPeriod: 'Toute l’année (cascades en vert de juillet à novembre)',
    summary:
      'À moins d’une heure de la capitale, les falaises gréseuses du Mandé offrent un refuge paisible de randonnées, de grottes ancestrales et de vergers de manguiers.',
    highlights: [
      'Arche naturelle de Kamadjan dominant la plaine',
      'Sentiers de crête et grottes historiques du Mandé',
      'Cascades saisonnières et villages hospitaliers',
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'traore',
    quote:
      '« Tout était dosé avec justesse : le rythme des marches le long de la falaise de Bandiagara, les repas partagés au village et la bienveillance de notre guide Amadou. »',
    mobileQuote:
      '« Tout était dosé avec justesse : la traversée en pinasse sur le Niger, l’accueil à Ségou et la disponibilité de notre guide Amadou. »',
    author: 'Aminata & Moussa Traoré',
    context: 'Dakar · Circuit Pays Dogon (novembre)',
    mobileContext: 'Dakar · Croisière Ségou – Mopti',
  },
  {
    id: 'diallo',
    quote:
      "« La traversée en pinasse sur le fleuve Niger entre Ségou et Mopti reste notre plus beau souvenir. L'organisation par WhatsApp avant le départ était simple et rassurante. »",
    author: 'Nadia & Karim Diallo',
    context: 'Abidjan · Croisière Fleuve Niger',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-djenne',
    src: IMG_DJENNE,
    alt: 'Grande Mosquée de Djenné en terre crue au coucher du soleil',
    title: 'Grande Mosquée de Djenné',
    location: 'Djenné · Patrimoine UNESCO',
    caption:
      'Chef-d’œuvre d’architecture soudano-sahélienne en banco, illuminé par la lumière dorée de fin d’après-midi.',
  },
  {
    id: 'gal-dogon',
    src: IMG_DOGON,
    alt: 'Villages perchés et greniers traditionnels sur la falaise de Bandiagara',
    title: 'Falaises de Bandiagara',
    location: 'Bandiagara · Pays Dogon',
    caption:
      'Les villages en pierre sèche et les greniers à mil s’agrippent aux parois de grès rouge face à la plaine du Séno.',
  },
  {
    id: 'gal-niger',
    src: IMG_NIGER,
    alt: 'Pinasse traditionnelle bozo naviguant sur le fleuve Niger au crépuscule',
    title: 'Navigation lente sur le Niger',
    location: 'Entre Ségou et Mopti',
    caption:
      'À bord d’une pinasse bozo, le voyage suit le rythme paisible du courant et des escales villageoises.',
  },
  {
    id: 'gal-timbuktu',
    src: IMG_TIMBUKTU,
    alt: 'Architecture saharienne de Tombouctou et caravane touarègue dans les dunes',
    title: 'Aux portes de Tombouctou',
    location: 'Tombouctou · Dunes du Sahara',
    caption:
      'À l’aube, les caravanes quittent les ruelles de terre ocre vers les grandes dunes dorées de l’Azaouad.',
  },
  {
    id: 'gal-siby',
    src: IMG_SIBY,
    alt: 'Arche naturelle de Kamadjan surplombant la vallée verdoyante de Siby',
    title: 'Arche de Kamadjan à Siby',
    location: 'Siby · Monts Mandingues',
    caption:
      'À une heure de Bamako, la voûte de grès ouvre une fenêtre monumentale sur les vergers et la savane mandingue.',
  },
  {
    id: 'gal-bogolan',
    src: IMG_BOGOLAN,
    alt: 'Tissus bogolan et poteries artisanales dans une cour à Ségou',
    title: 'Atelier de bogolan & poteries',
    location: 'Ségou · Rives du Niger',
    caption:
      'Séchage au soleil des toiles de coton peintes à l’argile fermentée et des jarres façonnées à la main.',
  },
];

export const ARTICLES: Article[] = [
  {
    id: 'soirees-bamako',
    category: 'Culture & Musique',
    title: 'Soirées acoustiques à Bamako',
    excerpt:
      'Nos adresses favorites pour écouter les maîtres de la kora et découvrir la scène musicale malienne.',
    image: IMG_MUSIC,
    imageAlt: 'Kora traditionnelle dans une cour à Bamako',
    author: 'Amadou Coulibaly, guide à Bamako',
    readTime: '4 min de lecture',
    publishedAt: 'Novembre 2026',
    paragraphs: [
      'À la tombée du jour, lorsque la chaleur retombe sur les quartiers de Badalabougou et du Fleuve, Bamako révèle sa véritable cadence : celle des cordes de kora, du balafon et des voix mandingues qui résonnent dans des cours ombragées de manguiers.',
      'Loin des grandes salles sonorisées, nous privilégions les scènes acoustiques intimes où les musiciens partagent l’histoire de chaque morceau entre deux improvisations. Le jeudi soir, plusieurs espaces culturels de la rive droite accueillent des duos guitare-kora dans une atmosphère familiale.',
      'Notre conseil pour prolonger la soirée : arrivez vers 20h30 pour profiter d’un dîner de poisson capitaine grillé avant le premier set, et laissez-vous porter par les récits des griots modernes.',
    ],
    practicalTip:
      'Nos voyageurs séjournant à Bamako reçoivent chaque vendredi notre sélection actualisée des concerts acoustiques de la semaine.',
    relatedCircuitId: 'siby-randonnee',
  },
  {
    id: 'art-attaya',
    category: 'Hospitalité',
    title: "L'art du thé attaya en voyage",
    excerpt:
      'Trois tournées de thé vert à la menthe pour prendre le temps de la rencontre dans chaque village traversé.',
    image: IMG_TEA,
    imageAlt: 'Service traditionnel du thé attaya malien',
    author: 'Fatoumata Diarra, conseillère voyage',
    readTime: '3 min de lecture',
    publishedAt: 'Octobre 2026',
    paragraphs: [
      'Au Mali, on ne sert pas simplement un thé : on ouvre une conversation. Préparé sur un petit brasero à charbon, l’attaya rythme les pauses sur la route de Ségou comme les soirées au bord de la falaise de Bandiagara.',
      'La tradition veut que trois verres soient servis successivement. Le premier, fort et légèrement amer, symbolise la rigueur ; le deuxième, plus doux et parfumé à la menthe fraîche, incarne l’amitié ; le troisième, très sucré et couronné d’une mousse dense, célèbre la joie partagée.',
      'Accepter l’attaya lors d’une étape, c’est accepter de ralentir son horloge pour écouter les nouvelles du village et tisser des liens sincères avec ses hôtes.',
    ],
    practicalTip:
      'Sur nos croisières en pinasse, le maître du thé prépare chaque soir les trois tournées sur le pont avant pendant le mouillage.',
    relatedCircuitId: 'croisiere-niger',
  },
  {
    id: 'randonner-siby',
    category: 'Itinéraires',
    title: 'Randonner à Siby depuis Bamako',
    excerpt:
      "Tout ce qu'il faut préparer pour une escapade d'une journée entre falaises mandingues et cascades.",
    image: IMG_SIBY,
    imageAlt: 'Arche naturelle de Kamadjan à Siby',
    author: 'Moussa Keïta, guide de montagne',
    readTime: '5 min de lecture',
    publishedAt: 'Octobre 2026',
    paragraphs: [
      'Située à cinquante kilomètres au sud-ouest de Bamako, la vallée de Siby est la porte d’entrée idéale pour marcher au cœur des Monts Mandingues sans passer de longues heures sur la route.',
      'Le sentier qui mène à l’arche de Kamadjan grimpe progressivement à travers une savane arborée de karités et de nérés. Au sommet, la voûte de grès ouvre une fenêtre spectaculaire sur la plaine rouge et les hameaux en contrebas.',
      'Entre juillet et décembre, l’itinéraire se prolonge vers les cascades cachées dans les replis de la falaise. Prévoyez de bonnes chaussures crantées, un chapeau léger et au moins deux litres d’eau par personne.',
    ],
    practicalTip:
      'Départ idéal à 7h00 depuis Bamako pour atteindre l’arche avant la lumière zénithale et déjeuner au frais sous la pergola du campement.',
    relatedCircuitId: 'siby-randonnee',
  },
];
