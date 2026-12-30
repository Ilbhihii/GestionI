# GestionI

Interface web de gestion des inscriptions et des paiements mensuels d'une école.

## Fonctionnalités

- Inscription d'un élève, avec recherche par code Massar
- Enregistrement des paiements mensuels, transport compris
- Historique des paiements par élève et total payé
- Export des reçus

## Technologies

React 19, React Router, Axios et Vite.

## Installation

Prérequis : Node.js et un serveur PHP local.

```bash
git clone https://github.com/Ilbhihii/GestionI.git
cd GestionI
npm install
npm run dev
```

L'interface appelle une API PHP à l'adresse `http://localhost/backend`. Cette API n'est pas incluse dans ce dépôt.

## Pages

| Adresse | Rôle |
|---|---|
| `/` | Connexion |
| `/Accueil` | Menu principal |
| `/inscription` | Inscription d'un élève |
| `/paiement` | Paiement mensuel |
| `/Tableau_Paiement` | Historique des paiements |
