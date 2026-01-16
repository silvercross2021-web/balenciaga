# Clone du site Balenciaga - Documentation

## ✅ Fonctionnalités implémentées

### 🏠 Page d'accueil (/)
- Hero avec carrousel d'images automatique (2 slides)
- Section collections (4 collections : FALL 26, NBA, LE CITY BAGS, SPRING 26)
- 3 sections produits (FALL 26, NBA Collection, Le City Bags)
- Boutons "Voir tout" pour chaque section
- Design minimaliste et élégant

### 🛍️ Page boutique (/shop)
- Grille de produits 3 colonnes (responsive)
- **Sidebar filtres** :
  - Catégories (Ready-To-Wear, Bags, etc.)
  - Couleurs avec pastilles colorées
  - Tailles (XS, S, M, L, XL, One Size)
  - Prix (slider 0-5000€)
  - Bouton réinitialiser
- **Tri** : Plus récent, Prix croissant/décroissant, Nom A-Z
- **Hover swap image** : Image change au survol
- Compteur d'articles
- Filtres mobiles (modal sur mobile)
- Recherche intégrée via header

### 📦 Page produit (/product/:slug)
- **Galerie images** : Thumbnails verticales + grande image
- **Sélection couleur** : Boutons pour chaque couleur disponible
- **Sélection taille** : Grille de boutons de tailles
- **Quantité** : Boutons +/- pour ajuster
- **Boutons d'action** :
  - "AJOUTER AU PANIER" (noir)
  - "AJOUTER AUX FAVORIS" (avec icône cœur)
- **Accordéons** :
  - Description
  - Matériaux & Composition
  - Taille & Coupe
  - Livraison & Retours
- **Section "VOUS AIMEREZ AUSSI"** : 4 produits similaires
- Breadcrumb de navigation
- Badge "NOUVEAU" si applicable

### 🛒 Panier (/cart)
- Liste complète des produits avec image/nom/prix/taille/couleur
- **Update quantité** : Boutons +/- pour chaque article
- **Remove** : Icône poubelle pour supprimer
- **Subtotal/Total** : Calcul automatique
- Livraison gratuite si >200€, sinon 15€
- Message si panier vide
- Bouton "CHECKOUT" noir
- Bouton "Continuer vos achats"
- Indicateur "Plus que X€ pour la livraison gratuite"

### 💝 Favoris/Wishlist (/wishlist)
- Liste en grille (2-4 colonnes responsive)
- Bouton "Add to basket" direct
- Compteur dans le header (badge)
- Remove favori (bouton X au survol)
- Message si vide avec CTA vers boutique

### 👤 Mon compte (/account)
- **Dashboard sidebar** avec navigation :
  - Mes Commandes
  - Mes Adresses
  - Favoris
  - Newsletter
  - Profil
- **Section Orders** :
  - Liste des commandes avec statuts
  - Détail commande avec timeline (4 étapes)
  - Numéro de suivi
  - Liste des articles de la commande
- **Section Addresses** :
  - Liste des adresses enregistrées
  - Badge "PAR DÉFAUT"
  - Actions Modifier/Supprimer
- **Section Wishlist** : Lien vers page favoris
- **Section Newsletter** : Checkbox d'abonnement
- **Section Profile** : Formulaire nom/email
- Bouton déconnexion

### 🔐 Login (/login)
- Formulaire de connexion
- Formulaire d'inscription (toggle)
- Lien "Mot de passe oublié"
- Mock authentication fonctionnel
- Redirection vers /account après connexion

### 💳 Checkout (/checkout)
- **Formulaire livraison** :
  - Email, Prénom, Nom
  - Adresse complète
  - Ville, Code postal
  - Sélection pays/région
  - Téléphone
- **Récapitulatif commande** (sidebar) :
  - Liste des articles avec miniatures
  - Sous-total
  - Frais de livraison
  - Total
- **Modes de paiement** :
  - Carte de crédit/débit
  - PayPal
- Conditions de livraison/retours
- Confirmation avec animation (✓ vert)
- Redirection automatique vers compte

### 🎨 Collections (/collections)
- Page liste : Grid 2-3 colonnes avec image + nom + nb produits
- Page détail (/collections/:slug) :
  - Hero avec image de collection
  - Description
  - Grille produits de la collection (4 colonnes)

### 📋 Navigation - Header/Menu
- **Mega menu** multi-niveaux
- Navigation horizontale : SPRING 26, GIFTS, FRAGRANCES, BAGS, WOMEN, MEN, COUTURE, EXPLORE
- Logo BALENCIAGA centré
- **Icônes** (avec compteurs) :
  - Search (ouvre barre de recherche)
  - Login/Account
  - Wishlist (cœur avec compteur)
  - Panier (avec compteur)
- Sticky au scroll
- Menu mobile hamburger responsive
- Barre de recherche intégrée

### 📄 Pages institutionnelles
- **FAQ** (/faq) : Accordéons par catégories (Commandes, Livraison, Retours)
- **Contact** (/contact) : Formulaire + infos (email, téléphone, adresse, horaires)
- **À propos** (/about) : Notre histoire, savoir-faire, engagement durable
- **Livraison & Retours** (/shipping) : Détails complets sur options de livraison et politique de retours

### 🦶 Footer
- Newsletter avec formulaire d'inscription
- 4 colonnes de liens :
  - Aide (Contact, FAQ, Livraison, Retours)
  - À propos (Histoire, Savoir-faire, Engagement, Carrières)
  - Légal (Confidentialité, CGV, Cookies)
  - Suivez-nous (Réseaux sociaux)
- Sélecteur de pays/langue
- Copyright

## 🎯 Fonctionnalités techniques

### State Management
- **CartContext** : Gestion du panier et wishlist avec localStorage
  - addToCart, removeFromCart, updateQuantity
  - addToWishlist, removeFromWishlist, isInWishlist
  - getCartTotal, getCartCount
- **AuthContext** : Authentification mock avec localStorage
  - login, register, logout
  - Utilisateur avec adresses

### Interactions & UX
- ✅ Hover effects sur tous les produits (image swap)
- ✅ Transitions smooth sur tous les éléments interactifs
- ✅ Toasts pour notifications (ajout panier, favoris)
- ✅ Accordéons animés
- ✅ Carrousel automatique sur homepage
- ✅ Filtres en temps réel
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Sticky header
- ✅ Loading states
- ✅ Empty states (panier vide, wishlist vide, etc.)

### Design
- ✅ Palette minimaliste (noir, blanc, gris)
- ✅ Typographie propre avec tracking élargi
- ✅ Espacements généreux
- ✅ Images haute qualité
- ✅ Grilles harmonieuses
- ✅ Bordures fines et élégantes
- ✅ Badges "NOUVEAU" sur produits récents

## 📊 Données mockées

### Produits
- 30 produits générés
- 6 produits détaillés avec vraies descriptions
- Catégories : Ready-To-Wear, Bags
- Prix : 500€ - 3200€
- Couleurs multiples par produit
- Tailles variées
- 2 images par produit

### Collections
- 4 collections : FALL 26, NBA COLLECTION, LE CITY BAGS, SPRING 26
- Images et descriptions
- Compteur de produits

### Commandes
- 2 commandes d'exemple
- Timeline à 4 étapes
- Numéros de suivi
- Différents statuts (Delivered, In Transit)

## 🎨 Composants shadcn/ui utilisés
- Toaster (notifications)
- Accordion (pour accordéons produit/FAQ)
- Button, Input, Select (formulaires)

## 🌐 Routes disponibles
```
/                          → Homepage
/shop                      → Boutique
/product/:slug             → Page produit
/cart                      → Panier
/wishlist                  → Favoris
/checkout                  → Checkout
/login                     → Connexion/Inscription
/account                   → Mon compte
/collections               → Liste des collections
/collections/:slug         → Détail collection
/faq                       → Questions fréquentes
/contact                   → Contact
/about                     → À propos
/shipping                  → Livraison & Retours
```

## 🚀 Pour démarrer

Le site est déjà lancé et accessible sur le port 3000. Toutes les fonctionnalités sont interactives et utilisent le localStorage pour persister les données du panier, wishlist et utilisateur.

## ⚠️ Note importante

**Toutes les données sont MOCKÉES** - Le site est purement frontend avec des données en dur dans `/src/data/mockData.js`. Aucun backend n'est connecté. Les fonctionnalités suivantes sont simulées :
- Authentification (login/register)
- Ajout au panier
- Commandes
- Paiement

Le site est entièrement fonctionnel comme prototype/démo du point de vue UX/UI et interactions frontend !
