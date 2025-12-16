# Guide d'utilisation - SunuLink Global

## 🚀 Démarrage rapide

### Installation des dépendances

```bash
npm install
```

### Lancement en développement

```bash
npm run dev
```

Le site sera accessible sur [http://localhost:3000](http://localhost:3000)

### Build de production

```bash
npm run build
npm start
```

## 📁 Structure du projet

```
SLG/
├── app/
│   ├── [locale]/          # Pages avec support multilingue
│   │   ├── page.tsx       # Page d'accueil
│   │   ├── import-export/ # Page Import-Export
│   │   ├── immobilier/   # Page Immobilier
│   │   ├── contact/       # Page Contact
│   │   └── layout.tsx     # Layout avec Header/Footer
│   ├── globals.css        # Styles globaux
│   └── page.tsx           # Redirection vers /fr
├── components/
│   ├── sections/          # Sections de la page d'accueil
│   │   ├── Hero.tsx
│   │   ├── Services.tsx
│   │   ├── Mission.tsx
│   │   ├── Values.tsx
│   │   ├── Vision.tsx
│   │   └── CTA.tsx
│   ├── Header.tsx         # Header avec navigation
│   ├── Footer.tsx         # Footer avec lien WhatsApp
│   ├── LanguageSwitcher.tsx # Sélecteur de langue
│   ├── ContactForm.tsx    # Formulaire de contact
│   ├── ContactMap.tsx     # Carte Google Maps
│   ├── ProductCard.tsx    # Carte produit
│   └── ServiceCard.tsx    # Carte service
├── lib/
│   ├── i18n.ts           # Configuration i18n
│   └── routing.ts        # Configuration routing
├── messages/
│   ├── fr.json           # Traductions françaises
│   └── en.json           # Traductions anglaises
└── middleware.ts         # Middleware pour i18n
```

## 🌍 Gestion des langues

Le site supporte deux langues :
- **Français (fr)** - Langue par défaut
- **Anglais (en)**

Les traductions sont dans les fichiers `messages/fr.json` et `messages/en.json`.

Pour ajouter une nouvelle traduction :
1. Ajoutez la clé dans les deux fichiers JSON
2. Utilisez `useTranslations('clé')` dans vos composants

## 🎨 Personnalisation

### Couleurs

Les couleurs sont définies dans `tailwind.config.js`. La palette utilise des tons neutres et professionnels :
- **Primary** : Gris neutres (#495057, etc.)
- **Accent** : Bleu-gris (#486581, etc.)

### Images

Les images utilisent actuellement Unsplash. Pour utiliser vos propres images :
1. Placez-les dans le dossier `public/images/`
2. Remplacez les URLs dans les composants

**Images recommandées :**
- Hero : Commerce international / Business (800x600)
- Services : Produits alimentaires / Immobilier (600x400)
- Mission : Équipe / Partenariat (800x600)
- Vision : Futur / Innovation (800x600)
- Import-Export : Riz, huiles, fruits, logistique (600x400)
- Immobilier : Villas, terrains, gestion (600x400)

## 📱 Responsive Design

Le site est entièrement responsive avec :
- **Mobile** : < 768px
- **Tablet** : 768px - 1024px
- **Desktop** : > 1024px

## 🔗 Intégration WhatsApp

Le numéro de téléphone est automatiquement lié à WhatsApp :
- Numéro : +33 7 83 39 70 62
- Le lien est présent dans le Footer et la page Contact

## 🗺️ Google Maps

Pour activer la carte interactive :
1. Obtenez une clé API sur [Google Cloud Console](https://console.cloud.google.com/)
2. Créez un fichier `.env.local`
3. Ajoutez : `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=votre_cle`
4. Redémarrez le serveur de développement

## 📧 Formulaire de contact

Le formulaire de contact est actuellement en mode simulation. Pour l'intégrer avec un service d'email :
1. Utilisez un service comme SendGrid, Resend, ou Nodemailer
2. Créez une route API dans `app/api/contact/route.ts`
3. Modifiez `ContactForm.tsx` pour appeler cette API

## 🚀 Déploiement

### Vercel (recommandé)

1. Poussez votre code sur GitHub
2. Importez le projet sur [Vercel](https://vercel.com)
3. Ajoutez les variables d'environnement si nécessaire
4. Déployez !

### Autres plateformes

Le site peut être déployé sur n'importe quelle plateforme supportant Next.js :
- Netlify
- AWS Amplify
- Railway
- etc.

## 📝 Notes importantes

- Toutes les images sont optimisées avec Next.js Image
- Le site utilise le système de routing de Next.js 14 (App Router)
- Les traductions sont chargées côté serveur pour de meilleures performances
- Le design est entièrement responsive et moderne

## 🛠️ Technologies utilisées

- **Next.js 14** - Framework React
- **TypeScript** - Typage statique
- **Tailwind CSS** - Styles utilitaires
- **next-intl** - Internationalisation
- **Next/Image** - Optimisation d'images

## 📞 Support

Pour toute question ou problème, contactez l'équipe de développement.






