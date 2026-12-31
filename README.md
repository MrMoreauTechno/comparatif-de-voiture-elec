# Comparatif de voitures électriques

Site React pour comparer les voitures électriques et hybrides vendues en France : versions, prix, autonomie, achat à crédit, LOA, LLD, carte grise, assurance et aides.

## Voir le site

- **En ligne :** dans les réglages du dépôt, ouvrir *Pages*, choisir *Deploy from a branch*, puis `main` et `/ (root)`. L'adresse est alors <https://mrmoreautechno.github.io/comparatif-de-voiture-elec/>.
- **Sur ton ordinateur :** télécharger `index.html` et l'ouvrir dans un navigateur, avec Internet pour les photos.

## Modifier le site

Le code est dans `source/`. `index.html`, à la racine, est la version compilée en un seul fichier.

```sh
cd source
npm install
npm run dev      # aperçu en direct
npm run build    # crée dist/index.html
cp dist/index.html ../index.html
```

| Fichier | Contenu |
| --- | --- |
| `src/data.js` | modèles, offres de location, tarifs régionaux |
| `src/versions.js` | versions : prix, autonomie, batterie, puissance |
| `src/calc.js` | crédit, LOA, carte grise, coût par mois |
| `src/aides.js` | règles des aides |
| `src/photos.js` | recherche des photos sur Wikimedia |
| `src/base.jsx` | illustrations affichées avant les photos |
| `src/style.css` | mise en page et thèmes |

## Sources et limites

Relevés d'octobre à décembre 2026. Les prix et les offres changent : vérifier auprès du vendeur.

- Prix et autonomies : [L'Observatoire de la Bagnole](https://lobservatoiredelabagnole.fr/voitures-electriques/), complétés par des guides 2026. Ce site interdit la reprise d'une partie substantielle de sa base sans accord.
- Offres de location : [calculmalus.fr](https://calculmalus.fr/leasing-voiture-electrique), CC BY 4.0, 8 novembre 2026.
- Carte grise : [meilleurecartegrise.fr](https://meilleurecartegrise.fr/guides/carte-grise-2027/).
- Aides : [prime CEE](https://www.service-public.gouv.fr/particuliers/vosdroits/F39188) et [leasing social](https://www.service-public.gouv.fr/particuliers/vosdroits/F39711) sur Service-Public.
- Photos : Wikimedia Commons, auteur et licence accessibles depuis chaque grande photo.
- Logos : [car-logos-dataset](https://github.com/filippofilip95/car-logos-dataset). Les marques appartiennent à leurs propriétaires.

La plupart des loyers LOA sont des simulations. L'assurance, la carte grise et la prime CEE sont des estimations.
