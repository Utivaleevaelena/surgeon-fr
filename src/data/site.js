// ─────────────────────────────────────────────────────────────
//  Configuration centrale — toutes les informations éditables
//  du site se trouvent ici. Les valeurs « null » s'affichent
//  comme « à confirmer » tant qu'elles ne sont pas validées.
// ─────────────────────────────────────────────────────────────

export const event = {
  name: 'Journées de la Main de Strasbourg',
  shortName: 'JMS',
  edition: '6ᵉ journée',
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
    // Lieu confirmé par l’annonce et le programme officiels (V4).
    confirmed: true,
  },
  tagline: 'La science progresse lorsque les savoirs se partagent.',
}

// Source : annonce officielle, programme CFECM « 6e journée (08.10.27) V4 » (7 décembre 2026) et affiche.
export const organizers = {
  people: [
    { name: 'Pr Sybille Facca', topic: 'Techniques d’anesthésie de l’ongle' },
    { name: 'Pr Juan-José Hidalgo-Diaz', topic: 'Place des simulateurs en microchirurgie' },
    { name: 'Dr Kursat Erdogan', topic: 'L’intérêt dans les fractures complexes du radius distal', photo: { name: 'portrait-erdogan', alt: 'Portrait du Dr Kursat Erdogan' } },
  ],
  // Structures dont les logos figurent sur l’affiche officielle.
  structures: [
    'Collège Français des Enseignants de Chirurgie de la Main (CFECM)',
    'Société Française de Chirurgie de la Main (SFCM)',
    'Fédération des Services d’Urgences de la Main',
  ],
  posterCredit: 'Juan José Hidalgo Díaz',
}

export const contact = {
  // Adresse confirmée : contact général, questions des participants et envoi des abstracts de posters.
  email: 'sybille.facca@unistra.fr',
  // Formulaire de contact rapide (bulle en bas à droite). Tant que `formEndpoint` est null, le message s’ouvre dans la
  // messagerie du visiteur (mailto). Ensuite : URL de la fonction serveur qui envoie le message par Resend à `email`.
  formEndpoint: null,
  quick: {
    title: 'Contact rapide',
    lead: 'Une question sur la journée ? Écrivez-nous, nous vous répondrons par e-mail.',
    subject: 'JMS 2027 – Question via le site',
  },
  posterDeadline: '30 septembre 2027',
  posterMaxWords: 400,
}

// Coordonnées officielles de l’association (mentions légales et pied de page).
export const association = {
  name: 'APREMS',
  fullName: 'Association pour la recherche et l’enseignement de la main à Strasbourg',
  siret: '533 523 619 00013',
  address: ['4 avenue des Vosges', '67000 Strasbourg'],
  phone: '03 68 76 52 45',
  phoneHref: '+33368765245',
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

export const heroLabels = ['Cadlab sur sujet anatomique', 'Prix du meilleur poster', 'Formation en présentiel']

export const heroTheme = {
  label: 'Thèmes de la journée',
  title: 'Ongle · Planification préopératoire',
  organisation: 'Organisation : Pr S. Facca · Pr J.-J. Hidalgo-Diaz · Dr K. Erdogan',
}

export const themesIntro = {
  title: 'Les thèmes de la journée',
  text: 'Deux thèmes structurent la 6ᵉ journée, l’appareil unguéal et la planification préopératoire, complétés par des séances de Cadlab sur sujet anatomique et la remise des prix.',
}

// `image` = visuel de démonstration (à remplacer par des photos autorisées) ; `cutout` = illustration anatomique.
export const themes = [
  {
    id: 'ongle',
    badge: 'Thème 1',
    category: 'L’appareil unguéal en duo',
    time: '8h30 – 9h30',
    title: 'L’ongle : un phanère si important en chirurgie de la main',
    summary:
      'Anesthésier la zone, biopsier une lésion, disséquer la tablette ou reconstruire le lit avec une équipe pluridisciplinaire.',
    intro:
      'Les étudiants vont découvrir comment anesthésier cette zone, biopsier une lésion, disséquer la tablette ou reconstruire le lit avec une équipe pluridisciplinaire dédiée (anatomiste, dermatologues, chirurgiens, anatomopathologie). Des cas cliniques et une démonstration viendront illustrer les dissections pratiques sur cadavres.',
    items: [
      { t: 'Anatomie', who: 'Dr Louis Gérard' },
      { t: 'Techniques d’anesthésie de l’ongle', who: 'Pr Sybille Facca' },
      { t: 'Les mélanonychies : CAT', who: 'Dr Sylvie Guero · Dr Stéphane Guero' },
      { t: 'L’équipe pluridisciplinaire', who: 'Dr Adeline Mathiot · Dr Alice Keny' },
    ],
    illustration: {
      name: 'ongle-photo',
      width: 1086,
      height: 679,
      focal: '50% 50%',
      alt: 'Photographie de l’extrémité d’un doigt : ongle et lit unguéal.',
    },
  },
  {
    id: 'planification',
    badge: 'Thème 2',
    category: 'La planification préopératoire',
    time: '14h – 15h',
    title: 'La planification préopératoire',
    summary:
      'Chirurgie prothétique, traumatique et microchirurgie : techniques modernes et simulations appelées à devenir obligatoires avant les gestes au bloc.',
    intro:
      'Elle s’étend aussi à la chirurgie de la main prothétique, traumatique voire à la microchirurgie grâce à des techniques modernes et adaptées. Afin de perfectionner leurs connaissances théoriques avec des experts, les étudiants seront formés aux dernières innovations et aux nouvelles simulations qui vont devenir obligatoires avant la réalisation des gestes au bloc opératoire.',
    items: [
      { t: 'Prothèse TMC : de la planification à la réalité il n’y a qu’un pas', who: 'Dr Mahdi Siala' },
      { t: 'L’intérêt dans les fractures complexes du radius distal', who: 'Dr Kursat Erdogan' },
      { t: 'Simuler les fractures du poignet en Cadlab avant le bloc', who: 'Pr Jean-Yves Beaulieu' },
      { t: 'Place des simulateurs en microchirurgie', who: 'Pr Juan-José Hidalgo' },
    ],
    illustration: {
      name: 'planification',
      width: 1672,
      height: 941,
      focal: '72% 50%',
      alt: 'Deux chirurgiens en tenue bleue, équipés de loupes binoculaires, examinent sur un écran la représentation 3D d’une main : os, muscles et tendons, avec une prothèse trapézo-métacarpienne et une plaque de radius distal.',
    },
  },
  {
    id: 'cadaverlab',
    badge: 'Pratique',
    category: 'Cadlab',
    time: '10h – 12h30 · 15h30 – 17h30',
    title: 'Cadlab sur sujet anatomique',
    summary:
      'Dissections de l’appareil unguéal et lambeaux, greffes unguéales, stérilisation de la matrice et pose d’implants des laboratoires partenaires.',
    intro:
      'Ce cours sur sujet anatomique s’annonce riche en apprentissages et en échanges entre les experts et les apprenants.',
    items: [
      { t: 'Le matin (10h – 12h30) : dissections de l’appareil unguéal et lambeaux, greffes unguéales, stérilisation de la matrice, pose d’implants des laboratoires partenaires' },
      { t: 'L’après-midi (15h30 – 17h30) : dissections des experts et pose des implants des sponsors' },
      { t: 'Remise du prix de la meilleure dissection' },
    ],
    archive: 'archive-workshop-03',
  },
]


// Concours de posters (section #posters) : textes éditables. Aucun montant, délai ni condition n’est ajouté.
export const posterContest = {
  eyebrow: 'Strasbourg · Édition 2027',
  titleLine1: 'Concours de posters',
  titleLine2: 'Prix du meilleur poster',
  lead: 'Présentez vos travaux à l’occasion de la 6ᵉ Journée de la Main de Strasbourg !',
  // Concours ouvert à tous (confirmé par le client) : « Prix étudiant » retiré.
  text: 'Un prix sera décerné au meilleur poster présenté lors de la journée.',
  deadline: null,
  emailLabel: 'Pour participer, envoyez un résumé de votre poster (400 mots maximum) avant le 30 septembre 2027.',
  email: contact.email,
  subject: 'JMS 2027 – Soumission d’un résumé de poster',
  button: 'Soumettre mon résumé',
  imageAlt:
    'Illustration : une jeune médecin en tenue chirurgicale bleue fixe une médaille « 1er prix » sur l’affiche de la 6ᵉ Journée de la Main de Strasbourg, dans une exposition de posters médicaux.',
}

export const highlights = [
  { icon: 'people', title: 'Expertise', text: 'Des échanges scientifiques de haut niveau.' },
  { icon: 'cap', title: 'Formation', text: 'Approfondir les connaissances et les pratiques.' },
  { icon: 'bulb', title: 'Innovation', text: 'Explorer les nouvelles approches chirurgicales.' },
  { icon: 'handshake', title: 'Rencontres', text: 'Favoriser les échanges entre professionnels.' },
]

export const programme = {
  sessions: [
    {
      icon: 'info',
      time: '8h00 – 8h25',
      category: 'Accueil',
      title: 'Accueil des participants',
      summary: 'Introduction des organisateurs.',
      photo: 'archive-venue-01',
      items: ['Introduction des organisateurs : Pr Sybille Facca, Pr Juan-José Hidalgo-Diaz, Dr Kursat Erdogan'],
    },
    {
      icon: 'cap',
      time: '8h30 – 9h30',
      category: 'Thème 1',
      title: 'L’appareil unguéal en duo',
      summary: 'Anatomie, anesthésie, mélanonychies et équipe pluridisciplinaire.',
      items: [
        'Anatomie : Dr Louis Gérard',
        'Techniques d’anesthésie de l’ongle : Pr Sybille Facca',
        'Les mélanonychies : CAT : Dr Sylvie Guero et Dr Stéphane Guero',
        'L’équipe pluridisciplinaire : Dr Adeline Mathiot et Dr Alice Keny',
      ],
    },
    {
      icon: 'coffee',
      time: '9h30 – 10h00',
      category: 'Pause',
      title: 'Pause café et stands',
      summary: 'Avec la session posters.',
      photo: 'archive-hall-01',
      detail: 'Posters : envoi du résumé (abstract, 400 mots maximum) à sybille.facca@unistra.fr avant le 30 septembre 2027.',
    },
    {
      icon: 'scalpel',
      time: '10h00 – 12h30',
      category: 'Cadlab',
      title: 'Cadlab : appareil unguéal',
      summary: 'Sur sujet anatomique.',
      photo: 'archive-workshop-01',
      items: [
        'Dissections de l’appareil unguéal et lambeaux',
        'Greffes unguéales',
        'Stérilisation de la matrice',
        'Pose d’implants des laboratoires partenaires',
      ],
    },
    {
      icon: 'cutlery',
      time: '12h30 – 14h00',
      category: 'Visite et repas',
      title: 'Cave des Hospices de Strasbourg',
      summary: 'Visite de la cave historique et repas.',
      photo: 'archive-cave-01',
      detail: 'Déjeuner inclus dans l’inscription : réservation gratuite lors de l’inscription.',
    },
    {
      icon: 'bulb',
      time: '14h00 – 15h00',
      category: 'Thème 2',
      title: 'La planification préopératoire',
      summary: 'De la prothèse TMC à la microchirurgie.',
      items: [
        'Prothèse TMC : de la planification à la réalité il n’y a qu’un pas : Dr Mahdi Siala',
        'L’intérêt dans les fractures complexes du radius distal : Dr Kursat Erdogan',
        'Simuler les fractures du poignet en Cadlab avant le bloc : Pr Jean-Yves Beaulieu',
        'Place des simulateurs en microchirurgie : Pr Juan-José Hidalgo',
        'Remise du prix du meilleur poster par l’APREMS',
      ],
    },
    {
      icon: 'coffee',
      time: '15h00 – 15h30',
      category: 'Pause',
      title: 'Pause café et stands',
      summary: 'Un temps d’échanges avec les stands.',
      photo: 'archive-stand-01',
    },
    {
      icon: 'scalpel',
      time: '15h30 – 17h30',
      category: 'Cadlab',
      title: 'Cadlab : dissections et implants',
      summary: 'Dissections des experts et pose des implants des sponsors.',
      photo: 'archive-workshop-02',
      items: ['Remise du prix de la meilleure dissection'],
    },
    {
      icon: 'chat',
      time: 'Fin de journée',
      category: 'Repas',
      title: 'Dîner',
      summary: 'Sur réservation : 20 €, avec tous les tarifs.',
    },
  ],
}


export const speakers = {
  intro:
    'Les intervenants de la 6ᵉ journée.',
  organizers: organizers.people,
  list: [
    {
      name: 'Pr Philippe Liverneaux',
      topic: 'Faculty',
      // Portrait fourni par le client (autorisation de publication de l’intéressé à confirmer).
      photo: { name: 'speaker-liverneaux-avatar', alt: 'Portrait du Pr Philippe Liverneaux' },
    },
    {
      name: 'Dr Louis Gérard',
      topic: 'Anatomie de l’appareil unguéal',
      // Portrait fourni par le client (autorisation de publication de l’intéressé à confirmer).
      photo: { name: 'speaker-gerard-avatar', alt: 'Portrait du Dr Louis Gérard' },
    },
    { name: 'Dr Sylvie Guero', topic: 'Les mélanonychies : CAT' },
    { name: 'Dr Stéphane Guero', topic: 'Les mélanonychies : CAT' },
    { name: 'Dr Adeline Mathiot', topic: 'L’équipe pluridisciplinaire' },
    { name: 'Dr Alice Keny', topic: 'L’équipe pluridisciplinaire' },
    {
      name: 'Dr Mahdi Siala',
      topic: 'Prothèse TMC : de la planification à la réalité il n’y a qu’un pas',
      // Portrait fourni par le client (autorisation de publication de l’intéressé à confirmer).
      photo: { name: 'speaker-siala-avatar', alt: 'Portrait du Dr Mahdi Siala' },
    },
    { name: 'Pr Jean-Yves Beaulieu', topic: 'Simuler les fractures du poignet en Cadlab avant le bloc' },
    {
      name: 'Dr David Montoya-Faivre',
      topic: 'Faculty',
      // Portrait fourni par le client (autorisation de publication de l’intéressé à confirmer).
      photo: { name: 'speaker-montoya-avatar', alt: 'Portrait du Dr David Montoya-Faivre' },
    },
    // Retirés du programme V4 (atelier FESSH supprimé) : { name: 'Dr Taleb' }, { name: 'Dr Prunières' }.
    // Dr Adil Trabelsi apparaît dans V4 près de la remise du prix de la meilleure dissection : rôle à confirmer.
  ],
  // Silhouettes neutres en attendant des portraits autorisés.
  portraits: ['portrait-b', 'portrait-c', 'portrait-d'],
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
    // Article « Bilan de la 5ᵉ journée du CFECM » (Le Petit Journal des Chirurgiens de la Main, 2026), fourni par le client.
    // Reproduction à confirmer auprès du CFECM ; lien public vers l’article à ajouter dès qu’il existe (bilan.url).
    bilan: {
      button: 'Lire le bilan',
      title: 'Bilan de la 5ᵉ journée du CFECM',
      meta: '9 octobre 2026 · Institut d’Anatomie de l’Université de Strasbourg',
      points: [
        'Les lambeaux de la main : indications et techniques de levée, dessin, dissection et surveillance d’un lambeau local ou à distance.',
        'Les sepsis et infections de la main : prise en charge multidisciplinaire, centres CRIOAC, protocoles d’antibiothérapie.',
        'Dissections sur sujets anatomiques, cas cliniques et démonstrations.',
        'Prix du meilleur poster et visite de la cave historique des Hôpitaux Universitaires de Strasbourg.',
      ],
      next: 'Une 6ᵉ journée est prévue le 8 octobre 2027 : chirurgie de l’appareil unguéal et planification préopératoire.',
      source: 'Le Petit Journal des Chirurgiens de la Main · 2026',
      url: null,
      pagesLabel: 'Article original',
      pages: [
        { src: '/assets/img/bilan/bilan-5e-p1.webp', width: 591, height: 940, alt: 'Article « 5ᵉ journée de la CFECM », 9 octobre 2026 : bilan de la journée à l’Institut d’Anatomie de Strasbourg, lambeaux de la main et chirurgie septique, photo de groupe dans l’amphithéâtre.' },
        { src: '/assets/img/bilan/bilan-5e-p2.webp', width: 598, height: 930, alt: 'Suite de l’article : bilan positif de la cinquième édition, annonce de la 6ᵉ journée le 8 octobre 2027 sur l’appareil unguéal et la planification préopératoire, signé Pr Sybille Facca et Dr Nicolas Bigorre, avec photos de la journée.' },
      ],
    },
  },
  {
    year: '2025',
    title: '4ᵉ Journée du CFECM',
    date: '10 octobre 2025',
    text: 'Chirurgie des tendons extenseurs et préparation au FESSH.',
    source: 'https://cfecm.fr/journee-college/4eme-journee-cfecm/',
  },
  {
    year: '2024',
    title: '3ᵉ Journée du CFECM',
    date: '4 octobre 2024',
    text: 'Chirurgie des tendons fléchisseurs et formations anatomiques.',
    source: 'https://cfecm.fr/journee-college/3eme-journee-cfecm/',
  },
]

export const archiveGallery = {
  title: 'Archives des Journées de la Main de Strasbourg',
}

// Informations pratiques : données confirmées par l’organisatrice (Pr S. Facca) et C. Gavet-Durr, 1er décembre 2026.
// Horaires des entrées et lignes de transport : visibles uniquement sur le plan d’origine, non republiés en texte (à vérifier).
export const practical = {
  title: 'Informations pratiques',
  subtitle: 'Préparez votre venue à Strasbourg',
  venue: {
    title: 'Lieu de la formation',
    name: 'Institut d’Anatomie de Strasbourg',
    lines: ['Hôpital Civil', 'Strasbourg, France'],
    dateLabel: 'Date',
    date: '8 octobre 2027',
    text: 'La 6ᵉ Journée de la Main de Strasbourg se tiendra à l’Institut d’Anatomie, situé dans l’enceinte de l’Hôpital Civil de Strasbourg.',
    mapsLabel: 'Voir sur Google Maps',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=' +
      encodeURIComponent('Institut d’Anatomie Normale, Hôpital Civil, Strasbourg'),
  },
  access: {
    title: 'Comment accéder à l’Institut d’Anatomie',
    text: [
      'L’entrée de l’Institut d’Anatomie se trouve à l’arrière du bâtiment n° 12, dans l’enceinte de l’Hôpital Civil.',
      'Consultez le plan ci-dessous pour repérer le bâtiment et son accès.',
    ],
    plan: {
      caption: 'Plan d’accès à l’Institut d’Anatomie — Bâtiment 12',
      alt: 'Plan de l’Hôpital Civil de Strasbourg : le bâtiment n° 12 est entouré d’un cercle noir et une flèche jaune, avec la mention « Entrée à l’arrière du bâtiment », indique l’entrée. Les accès au site et les arrêts de transport en commun sont figurés.',
    },
    entranceCaption: 'Entrée de l’Institut d’Anatomie normale',
  },
  parking: {
    title: 'Stationnement',
    text: 'Un parking payant est accessible dans l’enceinte de l’Hôpital Civil.',
    accessTitle: 'Accès en voiture',
    accesses: ['Par le Quai Pasteur', 'Par la rue Kirschleger'],
    city: '67000 Strasbourg',
  },
  hotels: {
    title: 'Hébergement à proximité',
    intro: 'Pour faciliter votre séjour à Strasbourg, voici deux établissements indiqués par les organisateurs.',
    button: 'Voir l’itinéraire',
    items: [
      { name: 'Cerf d’Or', street: '8 place de l’Hôpital', city: '67000 Strasbourg' },
      { name: 'Hôtel du Dragon', street: '12 rue du Dragon', city: '67000 Strasbourg' },
    ],
  },
}

export const registration = {
  // Billetterie HelloAsso : page publique (lien de secours) et formulaire intégré (iframe).
  helloAssoUrl:
    'https://www.helloasso.com/associations/aprems-association-pour-la-recherche-et-l-enseignement-de-la-main-a-strasbourg/evenements/6e-journee-de-la-main-de-strasbourg',
  // Code d’intégration officiel HelloAsso (Diffusion > Intégration complète) : `src` et `allow` EXACTEMENT comme fournis
  // (l’attribut allow="payment …" est indispensable au paiement). La hauteur suit les messages envoyés par le widget.
  embed: {
    src: 'https://www.helloasso.com/associations/aprems-association-pour-la-recherche-et-l-enseignement-de-la-main-a-strasbourg/evenements/6e-journee-de-la-main-de-strasbourg/widget',
    allow: "payment 'self' https://paymenthub.helloassopay.com https://helloasso.com",
    title: 'Formulaire d’inscription HelloAsso',
  },
  open: true,
  heading: 'Inscription',
  // Contribution volontaire proposée par HelloAsso au paiement : avertissement avant chaque achat.
  contribution: {
    title: 'Bon à savoir avant de payer',
    body: 'Au moment du paiement, HelloAsso propose une contribution volontaire à son service (par ex. 11 €). Elle est facultative et ne fait pas partie du prix du billet : cliquez sur « Modifier » et choisissez 0 € si vous ne souhaitez pas la verser.',
    short: 'Contribution à HelloAsso facultative : vous pouvez la mettre à 0 € lors du paiement.',
  },
  // Encadré affiché en tête de la page de billetterie (les repas se réservent par cases à cocher dans le formulaire).
  meals: {
    title: 'Pensez à réserver vos repas',
    intro: 'Pendant l’achat de votre billet, le formulaire vous propose de cocher vos repas :',
    items: [
      { label: 'Déjeuner', price: 'inclus dans le billet · réservation gratuite', text: 'Il est déjà compris dans votre tarif : cochez-le pour que nous prévoyions votre place.' },
      { label: 'Dîner', price: '20 €', text: 'Sur réservation, avec n’importe quel tarif.' },
    ],
  },
  buyButton: 'Acheter mon billet',
  buyNote: 'Paiement sécurisé via HelloAsso, sur une page dédiée.',
  lead: 'Choisissez votre tarif et réglez en ligne de manière sécurisée via HelloAsso.',
  fallback: 'Le formulaire ne s’affiche pas ?',
  fallbackLink: 'Ouvrir la billetterie sur HelloAsso',
  // Mention affichée sous les tarifs (confirmée par l’organisation : déjeuner inclus, dîner 20 €).
  tariffNote: 'Déjeuner inclus · dîner sur réservation : 20 €',
  announcement: 'L’ouverture de l’inscription en ligne sera annoncée ultérieurement.',
  tariffs: [
    { id: 'senior', title: 'Médecins seniors', price: 400 },
    { id: 'cca', title: 'CCA-Assistants', price: 300 },
    { id: 'interne', title: 'Internes', price: 200 },
  ],
  extras: [
    { title: 'Déjeuner à la Cave des Hospices', price: 0, note: 'Inclus · réservation gratuite · 12h30 – 14h' },
    { title: 'Dîner', price: 20, note: 'Sur réservation · avec tous les tarifs' },
  ],
}


export const faq = [
  {
    q: 'À qui s’adresse cette journée ?',
    a: 'Aux futurs chirurgiens de la main et aux professionnels de la spécialité. Trois tarifs sont proposés : médecins seniors, CCA-Assistants et internes.',
  },
  {
    q: 'Où se déroule l’événement ?',
    a: 'À l’Institut d’Anatomie de Strasbourg, dans l’enceinte de l’Hôpital Civil. Le déjeuner et la visite ont lieu à la Cave des Hospices de Strasbourg.',
  },
  {
    q: 'Comment venir et où se garer ?',
    a: 'Le plan d’accès, la photo de l’entrée, le stationnement et deux adresses d’hébergement figurent dans « Informations pratiques ». L’entrée se fait à l’arrière du bâtiment n° 12, dans l’enceinte de l’Hôpital Civil. Un parking payant est accessible dans l’enceinte de l’Hôpital Civil, par le Quai Pasteur ou par la rue Kirschleger.',
  },
  {
    q: 'Le programme est-il disponible ?',
    a: 'Oui, le programme est publié sur cette page. Il peut évoluer ; la page sera mise à jour en cas de changement.',
  },
  {
    q: 'Les repas sont-ils compris ?',
    a: 'Le déjeuner à la Cave des Hospices de Strasbourg est inclus dans l’inscription ; il se réserve gratuitement lors de l’inscription. Le dîner se réserve en plus, pour 20 €, avec n’importe quel billet.',
  },
  {
    q: 'Comment puis-je m’inscrire ?',
    a: 'L’ouverture de l’inscription en ligne sera annoncée ultérieurement. Choisissez votre tarif dans la section « Inscription » et réglez en ligne via HelloAsso ; pour toute question, écrivez à sybille.facca@unistra.fr.',
  },
  {
    q: 'Combien de places sont disponibles ?',
    a: 'Le nombre de places n’a pas été communiqué.',
  },
  {
    q: 'Quelles sont les conditions d’annulation ?',
    a: 'Les conditions d’annulation et de remboursement n’ont pas encore été publiées.',
  },
  {
    q: 'Comment soumettre un poster ?',
    a: 'Envoyez votre abstract (400 mots maximum) à sybille.facca@unistra.fr avant le 30 septembre 2027. Le prix du meilleur poster sera remis par l’APREMS.',
  },
  {
    q: 'Comment contacter l’organisation ?',
    a: 'Pour toute question, écrivez à sybille.facca@unistra.fr. L’association organisatrice est l’APREMS (4 avenue des Vosges, 67000 Strasbourg · 03 68 76 52 45).',
  },
]


export const legalLinks = [
  { id: 'mentions', label: 'Mentions légales' },
  { id: 'confidentialite', label: 'Politique de confidentialité' },
  { id: 'conditions', label: 'Conditions d’inscription' },
]

// Sponsors & partenaires. Cartes purement informatives (aucun lien vers les sites des sociétés).
// `width` = largeur du logo en % de la carte, ajustée à ses proportions pour un équilibre visuel.
export const sponsors = {
  eyebrow: 'Nos partenaires',
  lead: 'Nous remercions nos partenaires pour leur soutien à la 6ᵉ Journée de la Main de Strasbourg.',
  button: 'Devenir partenaire',
  // Adresse de réception des demandes de partenariat : à confirmer auprès des organisateurs.
  // Par défaut, le contact général de la journée.
  contactEmail: contact.email,
  subject: 'Partenariat - JMS 2027',
  items: [
    { id: 'depuy', name: 'DePuy Mitek, a Johnson & Johnson company', file: 'depuy', w: 560, h: 152, width: 100 },
    { id: 'laroche', name: 'La Roche-Posay Laboratoire Dermatologique', file: 'laroche', w: 560, h: 240, width: 72 },
    { id: 'medartis', name: 'Medartis', file: 'medartis', w: 560, h: 113, width: 100 },
    { id: 'stryker', name: 'Stryker', file: 'stryker', w: 560, h: 156, width: 92 },
    { id: 'newclip', name: 'Newclip Technics', file: 'newclip', w: 560, h: 138, width: 100 },
  ],
}
