// Textes juridiques publiés dans le pied de page (fenêtres « Mentions légales » et « Politique de confidentialité »).
// Source : dossier juridique du 19 novembre 2026 (legal/CONTENUS_JURIDIQUES_SITE_FR.md), version publiable.
// Les informations non fournies par l’APREMS (nom du représentant légal, RNA, TVA, crédits photo, durées à valider)
// ne sont pas affichées : voir la liste « À compléter » transmise au client.
// Format : { title, updated, sections: [{ h, p: [..], ul: [..] }] } ; « {email} » devient un lien mailto.

export const legalUpdated = '10 décembre 2026'

export const mentions = {
  title: 'Mentions légales',
  updated: legalUpdated,
  sections: [
    {
      h: 'Éditeur du site',
      p: [
        'Le site consacré aux Journées de la Main de Strasbourg 2027 est édité par l’APREMS, Association pour la recherche et l’enseignement de la main à Strasbourg.',
      ],
      ul: [
        'Forme juridique : association de droit local (Bas-Rhin)',
        'Siège social : 4 avenue des Vosges, 67000 Strasbourg, France',
        'SIRET : 533 523 619 00013',
        'Téléphone : 03 68 76 52 45',
        'Adresse électronique : {email}',
      ],
    },
    {
      h: 'Direction de la publication',
      p: ['La direction de la publication est assurée par le représentant légal de l’APREMS. Contact : {email}.'],
    },
    {
      h: 'Hébergement',
      p: ['Le site est hébergé par Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis (https://vercel.com).'],
    },
    {
      h: 'Propriété intellectuelle',
      p: [
        'Sauf mention contraire, la structure du site, sa conception, ses textes, ses éléments graphiques et les contenus créés pour les Journées de la Main de Strasbourg sont protégés par le droit de la propriété intellectuelle. Toute reproduction, représentation, adaptation ou réutilisation, totale ou partielle, est interdite sans l’autorisation écrite préalable de l’APREMS ou du titulaire des droits concerné, sous réserve des exceptions prévues par la loi.',
        'Les marques, logos et dénominations appartenant à des tiers restent la propriété de leurs titulaires. Leur présence sur le site ne vaut ni partenariat ni approbation, sauf indication expresse.',
        'Les photographies d’archives sont fournies par les organisateurs. Pour toute demande concernant une image ou une personne identifiable, écrivez à {email}.',
      ],
    },
    {
      h: 'Informations médicales et scientifiques',
      p: [
        'Le site présente un événement de formation et d’échanges entre professionnels. Son contenu a une finalité informative et ne constitue ni un avis médical personnalisé, ni une consultation, ni une recommandation thérapeutique destinée au grand public.',
        'Le programme, les intervenants, les horaires et les modalités pratiques peuvent être ajustés. Les informations contractuelles opposables au participant sont celles qui lui sont présentées et acceptées lors de son inscription.',
      ],
    },
    {
      h: 'Responsabilité',
      p: [
        'L’APREMS s’efforce de fournir des informations exactes et à jour, sans pouvoir garantir l’absence d’erreur, d’omission ou d’indisponibilité temporaire. Toute erreur peut être signalée à {email}.',
        'L’APREMS n’est pas responsable du contenu ni des pratiques de confidentialité des sites tiers accessibles par lien, notamment HelloAsso, Google Maps ou les sites des partenaires et institutions cités.',
      ],
    },
    {
      h: 'Droit applicable',
      p: ['Le site et les présentes mentions sont soumis au droit français.'],
    },
  ],
}

export const privacy = {
  title: 'Politique de confidentialité',
  updated: legalUpdated,
  sections: [
    {
      h: 'Responsable du traitement',
      p: [
        'Le responsable des traitements décrits ci-dessous est l’APREMS, Association pour la recherche et l’enseignement de la main à Strasbourg, 4 avenue des Vosges, 67000 Strasbourg (SIRET 533 523 619 00013, téléphone 03 68 76 52 45).',
        'Pour toute question ou demande relative aux données personnelles : {email}.',
      ],
    },
    {
      h: 'Navigation sur le site et sécurité',
      ul: [
        'Données : adresse IP, date et heure de connexion, pages demandées, informations techniques sur le navigateur et l’appareil, journaux d’erreur.',
        'Finalités : afficher le site, garantir sa disponibilité et sa sécurité, corriger les incidents.',
        'Base légale : intérêt légitime à fournir un site sûr et fonctionnel.',
        'Destinataires : personnes habilitées de l’APREMS et hébergeur Vercel.',
      ],
    },
    {
      h: 'Mesure d’audience',
      p: [
        'Le site utilise Vercel Web Analytics pour connaître, de façon agrégée, la fréquentation des pages (nombre de visites, pages vues, provenance générale, type d’appareil). Cet outil ne dépose pas de cookie, ne crée pas de profil individuel et ne permet pas de suivre un visiteur d’un site à l’autre.',
        'Base légale : intérêt légitime de l’APREMS à connaître l’audience du site pour l’améliorer. Les statistiques servent uniquement à l’APREMS ; aucune donnée n’est vendue ni utilisée à des fins publicitaires.',
      ],
    },
    {
      h: 'Demandes par courrier électronique',
      ul: [
        'Le formulaire « Contact rapide » du site (bulle en bas à droite) transmet votre message, votre nom et votre adresse électronique à l’organisation, uniquement pour vous répondre.',
        'Données : nom, prénom, adresse électronique, organisme, fonction, contenu du message et pièces jointes éventuelles.',
        'Finalités : répondre aux demandes, assurer le suivi des échanges, préparer une inscription ou une collaboration.',
        'Base légale : intérêt légitime à répondre ; mesures précontractuelles lorsque la demande concerne une inscription.',
        'Durée : trois ans à compter du dernier contact, sauf durée plus longue imposée par un contrat ou une obligation légale.',
      ],
    },
    {
      h: 'Inscription et paiement',
      p: [
        'L’inscription se fait sur la plateforme HelloAsso, via un formulaire pouvant être intégré à cette page ou ouvert sur le site de HelloAsso. L’APREMS traite alors l’identité, les coordonnées, l’organisme, la catégorie tarifaire, la formule choisie, les informations de facturation et le statut de paiement, afin de gérer l’inscription, la facturation, l’accueil et les éventuels remboursements.',
        'Bases légales : exécution du contrat d’inscription, obligations comptables et fiscales, intérêt légitime pour l’organisation de l’événement. Les pièces comptables sont conservées dix ans lorsque la loi l’impose.',
        'HelloAsso agit pour le compte de l’APREMS comme sous-traitant pour la collecte, et traite certaines données de paiement comme responsable de traitement distinct (voir sa propre politique de confidentialité). L’APREMS ne reçoit ni ne conserve les données complètes de carte bancaire.',
      ],
    },
    {
      h: 'Envoi de résumés de posters',
      p: [
        'Les auteurs qui envoient un résumé de poster à {email} transmettent leur identité, leurs coordonnées, leur affiliation, le titre, le résumé et la liste des coauteurs, afin que le comité d’organisation puisse les recevoir, les évaluer et les programmer.',
        'Les auteurs ne doivent transmettre aucune donnée permettant d’identifier directement un patient et restent responsables de l’anonymisation des cas cliniques et des autorisations nécessaires.',
      ],
    },
    {
      h: 'Photographies et vidéos de l’événement',
      p: [
        'Des photographies ou vidéos peuvent être réalisées pendant l’événement pour en rendre compte. Les vues générales d’ambiance reposent sur l’intérêt légitime de l’APREMS ; les portraits, interviews et prises de vue individualisées nécessitent une autorisation écrite. Une information est affichée à l’entrée et toute personne ne souhaitant pas apparaître peut le signaler à l’accueil.',
      ],
    },
    {
      h: 'Destinataires et transferts hors de l’Espace économique européen',
      p: [
        'Les données ne sont accessibles qu’aux personnes autorisées de l’APREMS et, selon les besoins, à ses prestataires (HelloAsso pour l’inscription, Vercel pour l’hébergement, messagerie et prestataires d’organisation, dans la limite de leur mission), ou aux autorités lorsque la loi l’impose. L’APREMS ne vend pas les données personnelles.',
        'Vercel étant établi aux États-Unis, certaines données techniques peuvent être traitées hors de l’Espace économique européen, dans le cadre des garanties prévues par le droit européen (décision d’adéquation, Data Privacy Framework ou clauses contractuelles types).',
      ],
    },
    {
      h: 'Cookies et services tiers',
      p: [
        'Le site lui-même ne dépose ni cookie publicitaire, ni pixel de suivi, ni bouton de réseau social.',
        'Polices de caractères : elles sont chargées depuis les serveurs de Google Fonts. Votre navigateur peut transmettre à Google votre adresse IP et des informations techniques pour afficher ces polices.',
        'Google Maps : le site contient uniquement des liens externes vers des itinéraires. Aucune carte n’est chargée avant que vous cliquiez sur un lien ; la politique de Google s’applique ensuite.',
        'HelloAsso : le formulaire d’inscription peut être affiché dans cette page lorsque vous faites défiler jusqu’à la section « Inscription ». HelloAsso peut alors utiliser des cookies, notamment pour le paiement ; sa propre politique de cookies s’applique. Le formulaire peut aussi être ouvert directement sur le site de HelloAsso.',
      ],
    },
    {
      h: 'Vos droits',
      p: [
        'Vous pouvez demander l’accès à vos données, leur rectification, leur effacement, la limitation du traitement, leur portabilité, ou vous opposer à un traitement fondé sur l’intérêt légitime. Vous pouvez retirer à tout moment un consentement donné.',
        'Pour exercer vos droits : {email}, ou par courrier à APREMS, 4 avenue des Vosges, 67000 Strasbourg. Vous pouvez aussi adresser une réclamation à la CNIL (https://www.cnil.fr).',
        'L’APREMS ne prend aucune décision produisant des effets juridiques sur la seule base d’un traitement automatisé.',
      ],
    },
    {
      h: 'Mise à jour',
      p: ['Cette politique peut être mise à jour pour tenir compte d’une évolution du site, des prestataires ou de la réglementation. La date de dernière mise à jour figure en tête de page.'],
    },
  ],
}
