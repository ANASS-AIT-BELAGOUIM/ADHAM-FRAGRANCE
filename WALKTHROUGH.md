# Maison Adham - Walkthrough & Developer Guide

Maison Adham (Adham Fragrance Store) est une application e-commerce premium et moderne de vente de parfums de luxe, inspirée par les standards esthétiques de Dior et Chanel.

Ce guide présente l'architecture du projet, l'installation locale, le fonctionnement du mode hors-ligne résilient et les détails d'authentification admin.

---

## 🏛️ Architecture Globale du Système

Le projet est structuré en deux parties principales :
- **Frontend** : Application React (Vite) stylisée avec Tailwind CSS, intégrant un système de gestion d'état réactif (Contexts) pour le panier et les produits.
- **Backend** : API REST construite avec Express.js et MongoDB (via Mongoose), gérant l'authentification admin, le stockage des produits, la persistance des commandes et la synchronisation avec Google Sheets API.

```mermaid
graph TD
    A[React Client] -->|API Calls / REST| B[Express.js Server]
    B -->|Persistance| C[(MongoDB Database)]
    B -->|Synchronisation| D[Google Sheets API]
    A -->|Fallback local| E[(localStorage Cache)]
    A -->|Confirmation de commande| F[WhatsApp API]
```

---

## 🛡️ Mode Hors-ligne Résilient (Offline Mode)

L'une des fonctionnalités majeures du projet est son **système de basculement transparent (Offline Fallback System)** intégré dans `productApi.js` :
- **Absence de Backend** : Si le serveur de base de données ou l'API Express est inaccessible, le frontend charge instantanément les produits signatures depuis le stockage local, préchargé avec la liste de secours `productDefaults.js`.
- **Modifications Admin** : L'administrateur peut toujours ajouter, modifier ou supprimer des parfums dans le tableau de bord. Les changements sont enregistrés dans le cache `localStorage` du navigateur.
- **Prise de Commandes** : Les commandes soumises par les clients sont enregistrées localement dans une file d'attente de commandes pour que l'admin puisse les consulter à tout moment, tout en ouvrant le lien WhatsApp de confirmation.

---

## 📦 Détails d'Authentification Admin

Pour accéder au tableau de bord d'administration :
- **Identifiant par défaut** : `admin`
- **Mot de passe par défaut** : `admin123`

*Note : Ces identifiants fonctionnent à la fois pour le backend connecté (vérifiés en base de données) et en tant que fallback hors-ligne sécurisé.*

---

## ⚙️ Installation & Lancement Local

### Prérequis
- **Node.js** (v18+)
- **MongoDB** (installé et actif localement ou via URI Atlas)

### Étape 1 : Configurer le Backend
1. Naviguez vers le dossier `/backend`.
2. Créez un fichier `.env` à partir de `.env.example` et complétez les valeurs :
   ```env
   PORT=4000
   MONGODB_URI=mongodb://localhost:27017/maison_adham
   ADMIN_USERNAME=admin
   ADMIN_PASSWORD=admin123
   ```
3. Installez les dépendances et lancez le serveur de développement :
   ```bash
   npm install
   npm run dev
   ```

### Étape 2 : Configurer le Frontend
1. Naviguez vers le dossier `/frontend`.
2. Créez un fichier `.env` à partir de `.env.example` (ou modifiez les valeurs par défaut) :
   ```env
   VITE_API_ORIGIN=http://localhost:4000
   ```
3. Installez les dépendances et lancez le client :
   ```bash
   npm install
   npm run dev
   ```

---

## 📝 Design & UX de Prestige

- **Hero Section** : Grid asymétrique intégrant l'affiche d'ambiance premium, des boutons en verre trempé interactifs et le flacon signature sur un piédestal d'or animé en lévitation.
- **Sélecteur Olfactif** : Filtre par curseur de prix max (300 à 800 MAD), tri par popularité ou par prix, et sélection des familles (Homme, Femme, Mixte).
- **Checkout direct WhatsApp** : Formulaire optimisé pour le paiement à la livraison (Cash on Delivery) avec envoi de message structuré contenant le détail des articles commandés.
