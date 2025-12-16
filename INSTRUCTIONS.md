# Instructions de démarrage - SunuLink Global

## ✅ Projet créé avec succès !

Votre site vitrine professionnel pour SunuLink Global est maintenant prêt. Voici comment le lancer :

## 🚀 Étapes pour démarrer

### 1. Installer les dépendances

```bash
npm install
```

### 2. Lancer le serveur de développement

```bash
npm run dev
```

Le site sera accessible sur : **http://localhost:3000**

Par défaut, vous serez redirigé vers `/fr` (version française).

### 3. Accéder aux différentes pages

- **Accueil** : http://localhost:3000/fr
- **Import-Export** : http://localhost:3000/fr/import-export
- **Immobilier** : http://localhost:3000/fr/immobilier
- **Contact** : http://localhost:3000/fr/contact
- **Version anglaise** : http://localhost:3000/en

## 📋 Fonctionnalités implémentées

✅ **Design moderne et professionnel**
- Palette de couleurs neutres (gris et bleu-gris)
- Design épuré et élégant
- Animations et transitions fluides

✅ **Multilingue (FR/ENG)**
- Système de traduction complet
- Sélecteur de langue dans le header
- Toutes les pages traduites

✅ **Responsive Design**
- Optimisé pour mobile, tablette et desktop
- Menu hamburger sur mobile
- Grilles adaptatives

✅ **Page d'accueil avec 4 sections principales**
- **Hero** : Section d'introduction avec image
- **Services** : Présentation des deux pôles (Import-Export & Immobilier)
- **Mission** : Présentation de la mission
- **Valeurs** : Transparence, Excellence, Engagement
- **Vision** : Vision de l'entreprise
- **CTA** : Appel à l'action avec boutons

✅ **Header moderne**
- Navigation claire
- Menu responsive
- Sélecteur de langue intégré
- Design sticky (reste en haut au scroll)

✅ **Footer professionnel**
- Informations de contact
- Lien WhatsApp intégré (bouton vert)
- Liens vers les services
- Design moderne

✅ **Page Import-Export**
- Présentation des produits
- Cartes visuelles pour chaque catégorie
- Images de qualité

✅ **Page Immobilier**
- Services immobiliers détaillés
- Présentation des zones (Dakar, Saly, etc.)
- Design cohérent

✅ **Page Contact**
- Formulaire de contact fonctionnel
- Informations de contact
- Bouton WhatsApp
- Carte Google Maps (à configurer)

## 🔧 Configuration optionnelle

### Google Maps

Pour activer la carte interactive :

1. Obtenez une clé API sur [Google Cloud Console](https://console.cloud.google.com/)
2. Créez un fichier `.env.local` à la racine du projet
3. Ajoutez :
   ```
   NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=votre_cle_api
   ```
4. Redémarrez le serveur

### Images personnalisées

Les images utilisent actuellement Unsplash. Pour utiliser vos propres images :

1. Créez un dossier `public/images/`
2. Ajoutez vos images (format recommandé : JPG/WebP)
3. Remplacez les URLs dans les composants :
   - `components/sections/Hero.tsx`
   - `components/sections/Services.tsx`
   - `components/ProductCard.tsx`
   - `components/ServiceCard.tsx`

**Dimensions recommandées :**
- Hero : 1200x800px
- Services/Produits : 800x600px
- Cartes : 600x400px

### Formulaire de contact

Le formulaire est actuellement en mode simulation. Pour l'intégrer avec un service d'email :

1. Créez une route API : `app/api/contact/route.ts`
2. Utilisez un service comme :
   - Resend
   - SendGrid
   - Nodemailer
3. Modifiez `components/ContactForm.tsx` pour appeler cette API

## 📱 Numéro WhatsApp

Le numéro **+33 7 83 39 70 62** est déjà configuré et lié à WhatsApp dans :
- Le Footer
- La page Contact
- La section CTA de l'accueil

## 🎨 Personnalisation des couleurs

Les couleurs sont définies dans `tailwind.config.js`. Vous pouvez modifier :
- **Primary** : Couleurs principales (gris)
- **Accent** : Couleurs d'accentuation (bleu-gris)

## 📝 Modifier les textes

Tous les textes sont dans les fichiers de traduction :
- `messages/fr.json` - Version française
- `messages/en.json` - Version anglaise

Modifiez ces fichiers pour changer les textes du site.

## 🚀 Déploiement

### Vercel (recommandé)

1. Poussez votre code sur GitHub
2. Allez sur [vercel.com](https://vercel.com)
3. Importez votre projet
4. Ajoutez les variables d'environnement si nécessaire
5. Déployez !

### Build de production

```bash
npm run build
npm start
```

## 📂 Structure des fichiers importants

```
app/
├── [locale]/              # Pages avec support multilingue
│   ├── page.tsx          # Page d'accueil
│   ├── import-export/    # Page Import-Export
│   ├── immobilier/       # Page Immobilier
│   ├── contact/          # Page Contact
│   └── layout.tsx        # Layout principal
├── globals.css           # Styles globaux
└── page.tsx              # Redirection

components/
├── sections/             # Sections de l'accueil
├── Header.tsx           # Header
├── Footer.tsx           # Footer
└── ...

messages/
├── fr.json              # Traductions françaises
└── en.json              # Traductions anglaises
```

## 🎯 Prochaines étapes suggérées

1. ✅ Remplacer les images Unsplash par vos propres images
2. ✅ Configurer Google Maps avec votre clé API
3. ✅ Intégrer le formulaire de contact avec un service d'email
4. ✅ Ajouter vos réseaux sociaux (si applicable)
5. ✅ Optimiser les images pour le web
6. ✅ Tester sur différents appareils
7. ✅ Configurer le SEO (meta tags, etc.)

## 💡 Astuces

- Utilisez `npm run dev` pour le développement
- Utilisez `npm run build` pour vérifier les erreurs avant le déploiement
- Les images sont automatiquement optimisées par Next.js
- Le site est entièrement responsive

## 📞 Support

Pour toute question, consultez le fichier `GUIDE.md` pour plus de détails techniques.

---

**Bon développement ! 🚀**






