# Guide des images - SunuLink Global

## 📸 Images recommandées pour le site

Ce document liste toutes les images utilisées dans le site et propose des alternatives de qualité.

## 🎯 Images actuelles (Unsplash)

Le site utilise actuellement des images d'Unsplash. Voici les images et leurs remplacements recommandés :

### Page d'accueil

#### Section Hero
- **URL actuelle** : `https://images.unsplash.com/photo-1556761175-5973dc0f32e7`
- **Sujet** : Commerce international, business, partenariat
- **Dimensions recommandées** : 1200x800px
- **Format** : JPG ou WebP
- **Suggestion** : Image représentant le commerce international, des mains qui se serrent, ou un port/logistique

#### Section Services - Import-Export
- **URL actuelle** : `https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d`
- **Sujet** : Conteneurs, logistique, transport
- **Dimensions recommandées** : 800x600px
- **Suggestion** : Conteneurs de marchandises, entrepôts, ou produits alimentaires

#### Section Services - Immobilier
- **URL actuelle** : `https://images.unsplash.com/photo-1560518883-ce09059eeffa`
- **Sujet** : Villa moderne, architecture
- **Dimensions recommandées** : 800x600px
- **Suggestion** : Villa de standing au Sénégal, architecture moderne

#### Section Mission
- **URL actuelle** : `https://images.unsplash.com/photo-1454165804606-c3d57bc86b40`
- **Sujet** : Équipe, partenariat, collaboration
- **Dimensions recommandées** : 800x600px
- **Suggestion** : Équipe professionnelle, poignée de main, collaboration

#### Section Vision
- **URL actuelle** : `https://images.unsplash.com/photo-1451187580459-43490279c0fa`
- **Sujet** : Futur, innovation, croissance
- **Dimensions recommandées** : 800x600px
- **Suggestion** : Vue aérienne de Dakar, croissance urbaine, développement

### Page Import-Export

#### Riz & Céréales
- **URL actuelle** : `https://images.unsplash.com/photo-1586201375761-83865001e31c`
- **Sujet** : Riz, céréales, produits alimentaires
- **Dimensions recommandées** : 600x400px
- **Suggestion** : Riz de qualité, sacs de céréales, production

#### Huiles végétales
- **URL actuelle** : `https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5`
- **Sujet** : Huiles, bouteilles d'huile
- **Dimensions recommandées** : 600x400px
- **Suggestion** : Bouteilles d'huile de tournesol/palme, production d'huile

#### Fruits
- **URL actuelle** : `https://images.unsplash.com/photo-1610832958506-aa56368176cf`
- **Sujet** : Fruits frais, fruits tropicaux
- **Dimensions recommandées** : 600x400px
- **Suggestion** : Fruits frais du Sénégal, marché de fruits

#### Produits alimentaires
- **URL actuelle** : `https://images.unsplash.com/photo-1556910103-2c27e27c6b2a`
- **Sujet** : Sucre, farine, produits de base
- **Dimensions recommandées** : 600x400px
- **Suggestion** : Produits alimentaires essentiels, épicerie

#### Logistique & Douanes
- **URL actuelle** : `https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d`
- **Sujet** : Transport, logistique, douanes
- **Dimensions recommandées** : 600x400px
- **Suggestion** : Port, conteneurs, transport de marchandises

### Page Immobilier

#### Villas & Appartements
- **URL actuelle** : `https://images.unsplash.com/photo-1613490493576-7fde63acd811`
- **Sujet** : Villa moderne, appartement de standing
- **Dimensions recommandées** : 600x400px
- **Suggestion** : Photos réelles de vos propriétés, villas au Sénégal

#### Terrains
- **URL actuelle** : `https://images.unsplash.com/photo-1582407947304-fd86f028f716`
- **Sujet** : Terrain constructible, terrain viabilisé
- **Dimensions recommandées** : 600x400px
- **Suggestion** : Terrains à vendre, zones en développement

#### Gestion Locative
- **URL actuelle** : `https://images.unsplash.com/photo-1454165804606-c3d57bc86b40`
- **Sujet** : Gestion, administration, service client
- **Dimensions recommandées** : 600x400px
- **Suggestion** : Équipe de gestion, bureau professionnel

#### Investir au Sénégal
- **URL actuelle** : `https://images.unsplash.com/photo-1556761175-5973dc0f32e7`
- **Sujet** : Investissement, croissance, opportunités
- **Dimensions recommandées** : 600x400px
- **Suggestion** : Vue de Dakar, développement urbain, opportunités

## 🖼️ Comment remplacer les images

### Option 1 : Utiliser vos propres images

1. Créez un dossier `public/images/` à la racine du projet
2. Ajoutez vos images dans ce dossier
3. Modifiez les composants pour utiliser `/images/votre-image.jpg`

Exemple :
```tsx
// Avant
<Image src="https://images.unsplash.com/..." />

// Après
<Image src="/images/hero.jpg" />
```

### Option 2 : Utiliser un service d'images

Vous pouvez utiliser :
- **Cloudinary** : Service de gestion d'images
- **ImageKit** : CDN d'images
- **Votre propre serveur** : Hébergez vos images

## 📐 Standards de qualité

- **Format** : JPG (qualité 85-90%) ou WebP (recommandé)
- **Taille** : Optimisez les images (max 500KB par image)
- **Dimensions** : Respectez les proportions recommandées
- **Résolution** : Minimum 1200px de large pour les images hero

## 🎨 Style des images

- **Cohérence** : Utilisez un style cohérent (même palette de couleurs)
- **Professionnel** : Images de qualité professionnelle
- **Pertinence** : Images qui correspondent au contenu
- **Diversité** : Variez les angles et perspectives

## 🔍 Où trouver des images de qualité

1. **Vos propres photos** : Meilleure option pour l'authenticité
2. **Unsplash** : Images gratuites de qualité
3. **Pexels** : Photos gratuites
4. **Pixabay** : Images libres de droits
5. **Shutterstock** : Images premium (payant)

## ✅ Checklist avant de remplacer

- [ ] Images optimisées (taille < 500KB)
- [ ] Dimensions correctes
- [ ] Format WebP ou JPG
- [ ] Style cohérent avec le design
- [ ] Images pertinentes au contenu
- [ ] Tous les chemins mis à jour dans les composants

---

**Note** : N'oubliez pas d'ajouter les nouveaux domaines d'images dans `next.config.js` si vous utilisez un service externe.






