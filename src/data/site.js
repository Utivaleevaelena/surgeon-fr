// ─────────────────────────────────────────────────────────────
//  Configuration centrale — toutes les informations éditables
//  du site se trouvent ici. Les valeurs « null » s'affichent
//  comme « à confirmer » tant qu'elles ne sont pas validées.
// ─────────────────────────────────────────────────────────────

const img = (name) => ({
  src: `/assets/img/${name}-1600.webp`,
  thumb: `/assets/img/${name}-720.webp`,
})

export const event = {
  name: 'Journées de la Main de Strasbourg',
  shortName: 'JMS',
  year: 2027,
  dateLabel: '8 octobre 2027',
  dateISO: '2027-10-08',
  venue: {
    name: 'Institut d’Anatomie de Strasbourg',
    street: '1 place de l’Hôpital',
    city: '67000 Strasbourg, France',
    mapsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=' +
      encodeURIComponent('Institut d’Anatomie, 1 place de l’Hôpital, 67000 Strasbourg'),
    // Lieu communiqué pour le prototype — à valider officiellement.
    confirmed: false,
  },
  tagline: 'La science progresse lorsque les savoirs se partagent.',
  // Capacité estimée, non confirmée : ne pas publier comme un fait.
  capacityEstimate: 30,
  capacityConfirmed: false,
}

export const organizers = {
  // Entité organisatrice 2027 non confirmée : ne rien attribuer sans validation.
  entity: null,
  partners: [], // ex. [{ name: 'Partenaire', url: '…', logo: '/assets/…' }]
}

export const contact = {
  email: null, // ex. 'contact@exemple.fr' — à renseigner
  phone: null,
}

export const nav = [
  { id: 'accueil', label: 'Accueil' },
  { id: 'a-propos', label: 'À propos' },
  { id: 'programme', label: 'Programme' },
  { id: 'intervenants', label: 'Intervenants' },
  { id: 'editions', label: 'Éditions précédentes' },
  { id: 'informations', label: 'Informations' },
  { id: 'inscription', label: 'Inscription' },
]

export const heroLabels = ['Places limitées', 'Avec ou sans dîner', 'Formation en présentiel']

export const featuredTalk = {
  title: 'Planification 3D de l’arthroplastie TMC',
  longTitle: 'Planification 3D de l’arthroplastie trapézo-métacarpienne (TMC)',
  speaker: 'Dr Mahdi Siala',
  scheduleConfirmed: false,
}

// Thèmes / interventions : une seule est annoncée à ce jour. Pour ajouter un
// thème, passer `status` à 'announced' et renseigner titre, intervenant, résumé.
export const themesIntro = {
  title: 'Les thèmes de la journée',
  text: 'Une première intervention est annoncée. D’autres thèmes et intervenants seront ajoutés au fil de la finalisation du programme.',
}

export const themes = [
  {
    id: 'tmc-3d',
    status: 'announced',
    category: 'Innovation · Planification 3D',
    title: 'Planification 3D de l’arthroplastie TMC',
    speaker: 'Dr Mahdi Siala',
    summary:
      'Représentation anatomique tridimensionnelle et outils de planification préopératoire appliqués à l’arthroplastie trapézo-métacarpienne.',
    cutout: '/assets/img/thumb-joint.webp',
    scheduleConfirmed: false,
  },
  {
    id: 'a-annoncer-1',
    status: 'placeholder',
    image: '/assets/img/gal-04-720.webp',
  },
  {
    id: 'a-annoncer-2',
    status: 'placeholder',
    image: '/assets/img/conference-stage-720.webp',
  },
  {
    id: 'a-annoncer-3',
    status: 'placeholder',
    image: '/assets/img/surgery-team-720.webp',
  },
  {
    id: 'a-annoncer-4',
    status: 'placeholder',
    image: '/assets/img/gal-06-720.webp',
  },
]

export const placeholderTheme = {
  category: 'Thème à annoncer',
  title: 'Nouvelle intervention à venir',
  text: 'Le titre, l’intervenant et le résumé de cette intervention seront publiés avec le programme définitif.',
}

export const highlights = [
  { icon: 'people', title: 'Expertise', text: 'Des échanges scientifiques de haut niveau.' },
  { icon: 'cap', title: 'Formation', text: 'Approfondir les connaissances et les pratiques.' },
  { icon: 'bulb', title: 'Innovation', text: 'Explorer les nouvelles approches chirurgicales.' },
  { icon: 'handshake', title: 'Rencontres', text: 'Favoriser les échanges entre professionnels.' },
]

export const focusTopics = [
  { icon: 'cube', title: 'Anatomie 3D', text: 'Représentation tridimensionnelle de l’articulation.' },
  { icon: 'plan', title: 'Planification préopératoire', text: 'Anticiper le geste avant le bloc.' },
  { icon: 'chip', title: 'Outils numériques', text: 'Modélisation et logiciels de planification.' },
  { icon: 'clinic', title: 'Applications cliniques', text: 'De la simulation à la pratique quotidienne.' },
]

export const programme = {
  status: 'Programme et horaires en cours de finalisation.',
  // Aucune heure confirmée : champ « time » volontairement absent.
  sessions: [
    {
      icon: 'info',
      title: 'Accueil des participants',
      category: 'Accueil',
      summary: 'Un moment de rencontre pour débuter la journée.',
      detail:
        'Accueil, remise des documents et premiers échanges autour d’un café. Horaire à confirmer.',
    },
    {
      icon: 'cap',
      title: 'Conférences scientifiques',
      category: 'Conférences',
      summary: 'Des interventions d’experts sur les derniers savoirs de la spécialité.',
      detail:
        'Présentations scientifiques et discussions cliniques. La liste des intervenants et des sujets sera publiée avec le programme définitif.',
    },
    {
      icon: 'coffee',
      title: 'Pause et échanges',
      category: 'Convivialité',
      summary: 'Un temps pour discuter et prolonger les échanges.',
      detail: 'Pause entre deux sessions. Horaire à confirmer.',
    },
    {
      icon: 'scalpel',
      title: 'Sessions pratiques et cliniques',
      category: 'Pratique',
      summary: 'Des ateliers en petits groupes pour approfondir ses compétences.',
      detail:
        'Format, contenu et effectifs des ateliers en cours de définition. Aucune activité n’est confirmée à ce stade.',
    },
    {
      icon: 'cutlery',
      title: 'Déjeuner',
      category: 'Convivialité',
      summary: 'Un moment de convivialité entre les interventions.',
      detail: 'Modalités du déjeuner à confirmer.',
    },
    {
      icon: 'bulb',
      title: 'Focus sur les innovations',
      category: 'Innovation',
      summary: 'Les nouvelles technologies et les évolutions de la spécialité.',
      detail:
        'Intervention annoncée : « Planification 3D de l’arthroplastie TMC » par le Dr Mahdi Siala. Horaire et contenu détaillé à confirmer.',
    },
    {
      icon: 'chat',
      title: 'Discussions et synthèse',
      category: 'Échanges',
      summary: 'Un temps d’échanges pour conclure la journée.',
      detail: 'Discussion finale et synthèse. Horaire à confirmer.',
    },
  ],
}

export const speakers = {
  confirmed: [
    {
      name: 'Dr Mahdi Siala',
      role: 'Intervention annoncée',
      topic: featuredTalk.title,
      photo: '/assets/img/portrait-siala-720.webp',
      // true = photo de démonstration, à remplacer par un portrait autorisé
      photoIsPlaceholder: true,
    },
  ],
  placeholders: [
    { photo: '/assets/img/portrait-b-720.webp' },
    { photo: '/assets/img/portrait-c-720.webp' },
    { photo: '/assets/img/portrait-d-720.webp' },
  ],
}

export const why = [
  { icon: 'people', title: 'Expertise', text: 'Des échanges avec des professionnels impliqués dans l’enseignement et la pratique clinique.' },
  { icon: 'cap-2', title: 'Formation', text: 'Un cadre privilégié pour approfondir ses connaissances.' },
  { icon: 'handshake', title: 'Réseau', text: 'Des rencontres et des discussions entre professionnels partageant les mêmes intérêts.' },
  { icon: 'bulb', title: 'Innovation', text: 'Une ouverture sur les approches technologiques et les évolutions de la spécialité.' },
]

export const editions = [
  {
    year: '2026',
    title: '5ᵉ Journée du Collège',
    date: '9 octobre 2026',
    text: 'Lambeaux de la main, sepsis de la main et préparation au Board européen.',
    source: 'https://cfecm.fr/journee-college/5eme-journee-du-college/',
    images: [
      { ...img('gal-01'), alt: 'Conférencier devant un écran d’anatomie fonctionnelle de la main' },
      { ...img('gal-02'), alt: 'Deux chirurgiens étudiant un modèle anatomique de la main' },
      { ...img('gal-03'), alt: 'Échanges entre participants pendant la pause' },
    ],
  },
  {
    year: '2025',
    title: '4ᵉ Journée du CFECM',
    date: '10 octobre 2025',
    text: 'Chirurgie des tendons extenseurs et préparation au FESSH.',
    source: 'https://cfecm.fr/journee-college/4eme-journee-cfecm/',
    images: [
      { ...img('gal-04'), alt: 'Dissection anatomique de la main sur table de travail' },
      { ...img('gal-05'), alt: 'Présentation sur grand écran lors d’une conférence' },
      { ...img('gal-06'), alt: 'Présentation d’un modèle anatomique de la main' },
    ],
  },
  {
    year: '2024',
    title: '3ᵉ Journée du CFECM',
    date: '4 octobre 2024',
    text: 'Chirurgie des tendons fléchisseurs et formations anatomiques.',
    source: 'https://cfecm.fr/journee-college/3eme-journee-cfecm/',
    images: [
      { ...img('gal-07'), alt: 'Salle de conférence pleine devant un écran d’anatomie' },
      { ...img('gal-08'), alt: 'Participants autour d’un modèle anatomique de la main' },
      { ...img('conference-stage'), alt: 'Scène de conférence avec projection anatomique' },
    ],
  },
]

export const transport = [
  { icon: 'train', label: 'Train', text: 'Gare de Strasbourg' },
  { icon: 'plane', label: 'Aéroport', text: 'Aéroport international' },
  { icon: 'car', label: 'Parking', text: 'À confirmer' },
  { icon: 'bed', label: 'Hébergement', text: 'À confirmer' },
]

export const registration = {
  // Un seul endroit pour les prix, capacités et liens de paiement.
  provider: 'helloasso', // 'helloasso' | 'stripe' — choix de l'organisateur à confirmer
  opensAt: null, // date d'ouverture des inscriptions : à confirmer
  paymentEnabled: false, // NE PAS activer avant validation
  formulas: [
    {
      id: 'journee',
      title: 'Journée scientifique',
      withDinner: false,
      price: null, // ex. 150 — null = « Tarif à confirmer »
      paymentUrl: null, // lien HelloAsso / Stripe
      capacity: null,
      features: [
        'Participation à la journée',
        'Accès aux conférences',
        'Activités incluses dans le programme définitif',
        'Sans dîner du soir',
      ],
    },
    {
      id: 'journee-diner',
      title: 'Journée scientifique + dîner',
      withDinner: true,
      price: null,
      paymentUrl: null,
      capacity: null,
      featured: true,
      features: [
        'Participation à la journée',
        'Accès aux conférences',
        'Activités incluses dans le programme définitif',
        'Dîner du soir',
      ],
    },
  ],
}

export const faq = [
  {
    q: 'À qui s’adresse cette journée ?',
    a: 'Aux professionnels de la chirurgie de la main et de ses disciplines proches qui souhaitent se former, suivre les innovations de la spécialité et échanger avec leurs pairs. Les publics concernés seront précisés avec le programme définitif.',
  },
  {
    q: 'Où se déroule l’événement ?',
    a: 'À l’Institut d’Anatomie de Strasbourg, 1 place de l’Hôpital, 67000 Strasbourg. Ce lieu est indiqué à titre prévisionnel et reste à valider officiellement.',
  },
  {
    q: 'Quand le programme complet sera-t-il disponible ?',
    a: 'Le programme et les horaires sont en cours de finalisation. Leur date de publication n’est pas encore fixée : elle sera annoncée sur ce site.',
  },
  {
    q: 'Le dîner est-il obligatoire ?',
    a: 'Non. Deux formules sont prévues : la journée scientifique seule, ou la journée scientifique avec dîner du soir. Les tarifs restent à confirmer.',
  },
  {
    q: 'Comment puis-je m’inscrire ?',
    a: 'Choisissez une formule dans la section « Inscription ». Les inscriptions ne sont pas encore ouvertes : le formulaire actuel est une démonstration et n’enregistre aucune inscription réelle.',
  },
  {
    q: 'Combien de places sont disponibles ?',
    a: 'Les places sont limitées. La capacité exacte n’est pas encore confirmée et sera communiquée à l’ouverture des inscriptions.',
  },
  {
    q: 'Quelles sont les conditions d’annulation ?',
    a: 'Les conditions d’annulation et de remboursement seront publiées avec les conditions d’inscription, en attente de validation par l’organisation.',
  },
  {
    q: 'Comment contacter l’organisation ?',
    a: 'Les coordonnées de l’organisation seront publiées prochainement. En attendant, ce site sera mis à jour dès qu’un contact officiel est validé.',
  },
]

export const legalLinks = [
  { id: 'mentions', label: 'Mentions légales' },
  { id: 'confidentialite', label: 'Politique de confidentialité' },
  { id: 'conditions', label: 'Conditions d’inscription' },
]

export const dietaryOptions = [
  'Aucune préférence',
  'Végétarien',
  'Végétalien',
  'Sans gluten',
  'Sans porc',
  'Autre (à préciser)',
]
