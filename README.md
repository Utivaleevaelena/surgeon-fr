# Journées de la Main de Strasbourg 2027 — prototype

Site one-page (React + Tailwind CSS v4 + Vite), entièrement en français.
Prototype de démonstration : **aucune inscription ni paiement réel**.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # sortie dans dist/
```

## Où modifier le contenu

Tout le contenu éditable est centralisé dans [`src/data/site.js`](src/data/site.js) :

| Donnée | Clé |
| --- | --- |
| Date, lieu, lien Google Maps, capacité | `event` |
| Organisateur, partenaires | `organizers` |
| Contact | `contact` |
| Intervention annoncée | `featuredTalk` |
| Séances du programme | `programme` |
| Intervenants (photos, noms, sujets) | `speakers` |
| Éditions précédentes + galerie | `editions` |
| Formules, **prix**, capacités, **liens de paiement** | `registration` |
| FAQ | `faq` |

Les valeurs `null` s'affichent comme « à confirmer ». Les prix sont à `null` : ne rien
publier tant que l'organisateur ne les a pas validés. `registration.paymentEnabled`
reste à `false` ; le branchement HelloAsso / Stripe se fait dans
`RegistrationModal` (`src/components/Registration.jsx`).

## Images

Les visuels optimisés sont dans `public/assets/` (WebP / PNG). Ce sont des **visuels de
démonstration** (portrait, bloc opératoire, galerie) à remplacer par des
photographies autorisées avant publication ; ils sont signalés comme tels sur le site.
Les fichiers bruts du dossier de travail (`ChatGPT Image*.png`) ne sont pas versionnés.
