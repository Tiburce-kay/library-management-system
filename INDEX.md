# 📑 Index du Projet BiblioSystem

Bienvenue ! Voici un guide pour naviguer dans le projet.

## 🚀 Commencer Rapidement

**Nouveau sur le projet ?** Commencez par ici :

1. **[QUICKSTART.md](./QUICKSTART.md)** ⚡ - Démarrage en 5 minutes
2. **[INSTALLATION.md](./INSTALLATION.md)** 📖 - Guide d'installation détaillé
3. **[README.md](./README.md)** 📚 - Documentation complète

## 📁 Structure du Projet

```
bibliotheque_system/
├── 📄 INDEX.md                    ← Vous êtes ici
├── 📄 QUICKSTART.md               ← Démarrage rapide
├── 📄 INSTALLATION.md             ← Guide d'installation
├── 📄 README.md                   ← Documentation complète
├── 🚀 START_WINDOWS.bat           ← Démarrage Windows
├── 🚀 START_MAC_LINUX.sh          ← Démarrage Mac/Linux
│
├── 📂 frontend/                   ← Next.js + React
│   ├── app/
│   │   ├── page.tsx               ← Landing page
│   │   ├── auth/
│   │   │   ├── login/page.tsx      ← Page de connexion
│   │   │   └── register/page.tsx   ← Page d'inscription
│   │   ├── books/page.tsx          ← Recherche et emprunt de livres
│   │   ├── borrowings/page.tsx     ← Gestion des emprunts
│   │   └── admin/page.tsx          ← Tableau de bord admin
│   ├── lib/
│   │   ├── api.ts                 ← Service API
│   │   └── store.ts               ← Gestion d'état (Zustand)
│   ├── package.json               ← Dépendances Node.js
│   └── .env.local                 ← Configuration locale
│
└── 📂 backend/                    ← Symfony 6.4
    ├── src/
    │   ├── Entity/
    │   │   ├── User.php            ← Entité utilisateur
    │   │   ├── Book.php            ← Entité livre
    │   │   ├── Category.php        ← Entité catégorie
    │   │   └── Borrowing.php       ← Entité emprunt
    │   ├── Controller/
    │   │   ├── AuthController.php  ← API authentification
    │   │   ├── BookController.php  ← API livres
    │   │   ├── BorrowingController.php ← API emprunts
    │   │   └── CategoryController.php  ← API catégories
    │   └── Repository/
    │       ├── UserRepository.php
    │       ├── BookRepository.php
    │       ├── BorrowingRepository.php
    │       └── CategoryRepository.php
    ├── config/
    │   └── jwt/                   ← Clés JWT
    ├── composer.json              ← Dépendances PHP
    └── .env.local                 ← Configuration locale
```

## 🎯 Fonctionnalités

### Pour les Utilisateurs
- ✅ **Inscription & Connexion** - Authentification JWT sécurisée
- ✅ **Recherche de Livres** - Recherche et filtrage
- ✅ **Emprunt de Livres** - Emprunter et retourner des livres
- ✅ **Historique** - Voir ses emprunts passés et actuels

### Pour les Administrateurs
- ✅ **Gestion des Livres** - Ajouter, modifier, supprimer
- ✅ **Gestion des Catégories** - Organiser les livres
- ✅ **Tableau de Bord** - Statistiques et analytics
- ✅ **Gestion des Utilisateurs** - Voir tous les utilisateurs

## 🔧 Commandes Utiles

### Backend (Symfony)

```bash
# Démarrer le serveur
php -S localhost:8000 -t public

# Créer la base de données
php bin/console doctrine:schema:create

# Générer les clés JWT
php bin/console lexik:jwt:generate-keypair --overwrite

# Afficher les routes
php bin/console debug:router

# Vider le cache
php bin/console cache:clear
```

### Frontend (Next.js)

```bash
# Démarrer le serveur de développement
npm run dev

# Construire pour la production
npm run build

# Démarrer la version production
npm start

# Formater le code
npm run format
```

## 📚 API REST Endpoints

### Authentification
- `POST /api/auth/register` - Inscription
- `POST /api/auth/login` - Connexion
- `GET /api/auth/me` - Profil utilisateur

### Livres
- `GET /api/books` - Lister les livres
- `GET /api/books?search=titre` - Rechercher
- `POST /api/books` - Créer (Admin)
- `PUT /api/books/{id}` - Modifier (Admin)
- `DELETE /api/books/{id}` - Supprimer (Admin)

### Emprunts
- `GET /api/borrowings` - Mes emprunts
- `POST /api/borrowings` - Créer un emprunt
- `POST /api/borrowings/{id}/return` - Retourner un livre
- `GET /api/borrowings/statistics` - Statistiques (Admin)

### Catégories
- `GET /api/categories` - Lister les catégories
- `POST /api/categories` - Créer (Admin)
- `PUT /api/categories/{id}` - Modifier (Admin)
- `DELETE /api/categories/{id}` - Supprimer (Admin)

## 🗄️ Base de Données

### Tables
- **user** - Utilisateurs du système
- **book** - Catalogue de livres
- **category** - Catégories de livres
- **borrowing** - Historique des emprunts

### Relations
- Un utilisateur peut avoir plusieurs emprunts
- Un livre peut avoir plusieurs emprunts
- Un livre appartient à une catégorie

## 🔐 Authentification

- **Type** : JWT (JSON Web Tokens)
- **Durée de vie** : 1 heure
- **Stockage** : localStorage (frontend)
- **Transmission** : Header `Authorization: Bearer <token>`

## 👥 Rôles

- **ROLE_USER** - Utilisateur standard
- **ROLE_ADMIN** - Administrateur (toutes les permissions)

## 🐛 Dépannage

### Erreur de connexion à la base de données
→ Vérifiez les identifiants dans `backend/.env.local`

### Port déjà utilisé
→ Utilisez un port différent : `php -S localhost:9000 -t public`

### JWT keys not found
→ Régénérez : `php bin/console lexik:jwt:generate-keypair --overwrite`

### Module npm manquant
→ Réinstallez : `npm install`

## 📞 Support

- Consultez les fichiers README.md et INSTALLATION.md
- Vérifiez les logs : `backend/var/log/dev.log`
- Ouvrez la console du navigateur (F12)

## ✅ Checklist de Démarrage

- [ ] Lire QUICKSTART.md
- [ ] Installer les prérequis
- [ ] Créer la base de données
- [ ] Démarrer le backend
- [ ] Démarrer le frontend
- [ ] Créer un compte
- [ ] Se connecter
- [ ] Ajouter des livres (admin)
- [ ] Emprunter un livre
- [ ] Retourner un livre

## 🎉 Vous êtes Prêt !

Commencez par le [QUICKSTART.md](./QUICKSTART.md) pour démarrer en 5 minutes ! 🚀

---

**Questions ?** Consultez la documentation complète dans README.md et INSTALLATION.md
