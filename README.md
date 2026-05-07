# Site vitrine - SARL Reynaud Arnaud

V2 statique en HTML/CSS/JS avec 6 pages:

- Accueil
- Nos prestations
- A propos
- Realisations
- Contact
- Mentions legales

## Arborescence

```text
.
├── index.html
├── prestations.html
├── a-propos.html
├── realisations.html
├── contact.html
├── mentions-legales.html
├── robots.txt
├── sitemap.xml
└── assets
    ├── css
    │   └── styles.css
   ├── images
   │   ├── hero-chantier.webp
   │   ├── equipe.webp
   │   ├── entreprise.webp
   │   ├── maconnerie-01.webp
   │   ├── maconnerie-02.webp
   │   ├── renovation-01.webp
   │   ├── renovation-02.webp
   │   ├── couverture-01.webp
   │   ├── exterieurs-01.webp
   │   ├── exterieurs-02.webp
   │   └── src/
    └── js
        └── script.js
```

## Points integres

- Design sobre et moderne avec la palette definie
- Typographie Montserrat/Open Sans
- Navigation sticky et menu mobile
- Bouton "Appeler maintenant" fixe sur mobile
- Galerie filtrable sur la page Realisations
- Animations legeres avec AOS
- SEO de base: meta tags, H1/H2, robots, sitemap, JSON-LD LocalBusiness
- Images servies localement depuis `assets/images` (plus de dependance externe)

## A faire avant mise en ligne

1. Configurer Formspree dans `contact.html`
   - Remplacer `https://formspree.io/f/your-form-id` par votre endpoint reel.
2. Verifier l'URL publique du site
   - Si le domaine change, mettre a jour:
     - `sitemap.xml`
     - `robots.txt`
     - URL dans le JSON-LD de `index.html`
3. Option deja appliquee
   - Les images principales ont ete converties en WebP et sont servies en local.

## Deploiement GitHub Pages

1. Push du dossier sur un repository GitHub.
2. Dans GitHub: Settings > Pages.
3. Source: Deploy from a branch.
4. Branch: `main` (ou `master`), dossier `/root`.
5. Enregistrer puis attendre l'URL publiee.
