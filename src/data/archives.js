// Photographies d’archives fournies par le client (copies optimisées, sans métadonnées).
// Les années ne sont pas confirmées : ne pas rattacher ces photos à une édition précise.
// Fichier généré à partir des originaux ; légendes = uniquement ce qui est visible.
const dir = '/assets/img/archives'

const make = (p) => {
  const largest = p.widths[p.widths.length - 1]
  const mid = p.widths.filter((w) => w >= 640)
  return {
    id: p.id,
    src: `${dir}/${p.id}-${largest}.webp`,
    srcSet: mid.map((w) => `${dir}/${p.id}-${w}.webp ${w}w`).join(', '),
    thumb: `${dir}/${p.id}-${p.widths.includes(960) ? 960 : p.widths[0]}.webp`,
    width: p.w,
    height: p.h,
    caption: p.caption,
    focal: p.focal,
    orientation: p.orient,
  }
}

const raw = [
  {
    "id": "archive-workshop-01",
    "widths": [
      640,
      960,
      1536
    ],
    "w": 1536,
    "h": 2040,
    "caption": "Séance pratique dans la grande salle : postes de travail et participants en blouses",
    "focal": "50% 55%",
    "orient": "portrait"
  },
  {
    "id": "archive-venue-01",
    "widths": [
      640,
      960,
      1536
    ],
    "w": 1536,
    "h": 2040,
    "caption": "Accueil des participants dans le hall, planches anatomiques au mur",
    "focal": "50% 40%",
    "orient": "portrait"
  },
  {
    "id": "archive-venue-02",
    "widths": [
      640,
      960,
      1536
    ],
    "w": 1536,
    "h": 2040,
    "caption": "Couloir et salle de l’Institut",
    "focal": "50% 50%",
    "orient": "portrait"
  },
  {
    "id": "archive-venue-03",
    "widths": [
      640,
      960,
      1536
    ],
    "w": 1536,
    "h": 2040,
    "caption": "Entrée de l’Institut d’Anatomie normale",
    "focal": "50% 45%",
    "orient": "portrait"
  },
  {
    "id": "archive-conference-01",
    "widths": [
      640,
      960,
      1536
    ],
    "w": 1536,
    "h": 2040,
    "caption": "Amphithéâtre aux gradins de bois, public installé",
    "focal": "50% 55%",
    "orient": "portrait"
  },
  {
    "id": "archive-cave-01",
    "widths": [
      640,
      960,
      1600
    ],
    "w": 1600,
    "h": 1204,
    "caption": "Rassemblement dans la cave voûtée, parmi les grands tonneaux",
    "focal": "50% 55%",
    "orient": "landscape"
  },
  {
    "id": "archive-hall-01",
    "widths": [
      640,
      960,
      1600
    ],
    "w": 1600,
    "h": 1205,
    "caption": "Vue d’ensemble de la salle : stands et postes de travail",
    "focal": "50% 50%",
    "orient": "landscape"
  },
  {
    "id": "archive-workshop-02",
    "widths": [
      640,
      960,
      1600
    ],
    "w": 1600,
    "h": 1205,
    "caption": "Participants en blouses autour d’un poste de travail",
    "focal": "50% 40%",
    "orient": "landscape"
  },
  {
    "id": "archive-workshop-03",
    "widths": [
      640,
      960,
      1600
    ],
    "w": 1600,
    "h": 1204,
    "caption": "Séance pratique : participants en blouses autour des tables",
    "focal": "50% 50%",
    "orient": "landscape"
  },
  {
    "id": "archive-presentation-01",
    "widths": [
      640,
      960,
      1204
    ],
    "w": 1204,
    "h": 1600,
    "caption": "Intervenant devant une diapositive sur le doigt en maillet",
    "focal": "50% 45%",
    "orient": "portrait"
  },
  {
    "id": "archive-presentation-02",
    "widths": [
      640,
      899
    ],
    "w": 899,
    "h": 1599,
    "caption": "Intervenant au rétroprojecteur devant l’écran",
    "focal": "50% 40%",
    "orient": "portrait"
  },
  {
    "id": "archive-stand-01",
    "widths": [
      640,
      960,
      1204
    ],
    "w": 1204,
    "h": 1600,
    "caption": "Stand d’ouvrages à l’entrée de la salle",
    "focal": "50% 35%",
    "orient": "portrait"
  }
]

export const archivePhotos = raw.map(make)
export const archiveById = Object.fromEntries(archivePhotos.map((p) => [p.id, p]))
