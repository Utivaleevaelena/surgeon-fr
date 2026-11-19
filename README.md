# Journées de la Main de Strasbourg 2027 — prototype

Site one-page (React + Tailwind CSS v4 + Vite), entièrement en français.
Les inscriptions se font sur le site officiel indiqué dans le programme ; ce site n’enregistre aucune inscription.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # sortie dans dist/
```

## Où modifier le contenu

Tout le contenu éditable est centralisé dans [`src/data/site.js`](src/data/site.js) :

| Donnée | Clé |
| --- | --- |
| Date, lieu, lien Google Maps | `event` |
| Organisateurs, structures, crédit de l’affiche | `organizers` |
| Contact posters (e-mail, échéance) | `contact` |
| Thèmes (annonces) et thème du hero | `themes`, `heroTheme` |
| Programme horaire (v3) | `programme` |
| Intervenants (photos, noms, sujets) | `speakers` |
| Éditions précédentes + galerie | `editions` |
| **Tarifs**, repas, ouverture (`open`) et **lien HelloAsso** (`helloAssoUrl`) | `registration` |
| Coordonnées APREMS (pied de page, mentions légales) | `association` |
| E-mail de contact (questions, posters) | `contact` |
| Photos d’archives (légendes, ordre) | `src/data/archives.js` |
| FAQ | `faq` |

Source des contenus : annonce officielle, programme CFECM « 6e journée (08.10.27) V3 » et affiche.
Le site d’inscription indiqué (`www.aprems.fr`) ne répondait pas au moment de la rédaction :
tant que `registration.open` vaut `false`, le site affiche l’information sans lien cliquable.

## Images

Les visuels optimisés sont dans `public/assets/` (WebP / PNG). Les photos d’archives fournies par le client
sont dans `public/assets/img/archives/` (copies sans métadonnées ; originaux non versionnés). Les images
générées restantes sont signalées « Visuel de démonstration » sur le site.

**Inscription en ligne** : renseigner `registration.helloAssoUrl` puis passer `registration.open` à `true`
(un seul endroit, `src/data/site.js`). Aucun paiement n’est actif tant que ce lien est absent.
Les fichiers bruts du dossier de travail (`ChatGPT Image*.png`) ne sont pas versionnés.
