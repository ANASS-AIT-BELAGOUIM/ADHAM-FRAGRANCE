# Adham Fragrance Store

Application premium de commande de parfums construite avec Next.js App Router, TypeScript et Tailwind CSS.

## Fonctionnalites

- Catalogue avec recherche, filtres et tri
- Detail produit avec CTA de commande
- Formulaire de commande sans paiement en ligne
- Envoi des commandes vers Google Sheets
- Confirmation via WhatsApp
- Interface responsive en francais

## Installation

```bash
npm install
```

Copiez `.env.example` vers `.env.local`, puis completez vos valeurs.

```bash
npm run dev
```

## Google Sheets

1. Activez Google Sheets API.
2. Creez un compte de service Google Cloud.
3. Partagez la feuille avec l'email du compte de service.
4. Renseignez `GOOGLE_CLIENT_EMAIL`, `GOOGLE_PRIVATE_KEY`, `GOOGLE_SHEET_ID`.

Colonnes attendues :

- Date
- Nom complet
- Telephone
- Ville
- Adresse
- Parfum
- Taille
- Quantite
- Prix unitaire
- Prix total
- Note
- Statut

## WhatsApp

- Renseignez `NEXT_PUBLIC_WHATSAPP_NUMBER` sans `+`.
- Le bouton flottant et la confirmation de commande utilisent ce numero.

## Deploiement

- Compatible avec Vercel.
- Ajoutez toutes les variables d'environnement avant mise en production.
