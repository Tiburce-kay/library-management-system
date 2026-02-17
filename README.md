# 📚 BiblioSystem - Système de Gestion de Bibliothèque

Un système complet de gestion de bibliothèque en ligne avec **Next.js** (frontend), **Symfony** (backend API) et **MySQL**.

## 🎯 Fonctionnalités

- ✅ **Landing page** professionnelle avec présentation du système
- ✅ **Authentification JWT** avec inscription et connexion
- ✅ **Gestion des livres** : recherche, consultation, emprunt
- ✅ **Gestion des emprunts** : suivi des prêts, retours, dates limites
- ✅ **Tableau de bord admin** : gestion complète des livres et statistiques
- ✅ **API REST** complète avec Symfony
- ✅ **Base de données MySQL** avec PHPMyAdmin

## 🛠️ Architecture

```
bibliotheque_system/
├── frontend/          # Next.js + React + Tailwind CSS
│   ├── app/
│   │   ├── page.tsx           # Landing page
│   │   ├── auth/              # Pages d'authentification
│   │   ├── books/             # Page de recherche des livres
│   │   ├── borrowings/        # Gestion des emprunts
│   │   └── admin/             # Tableau de bord admin
│   ├── lib/
│   │   ├── api.ts             # Service API
│   │   └── store.ts           # Gestion d'état (Zustand)
│   └── package.json
│
└── backend/           # Symfony 6.4 + API REST
    ├── src/
    │   ├── Entity/            # Entités Doctrine
    │   ├── Controller/        # Contrôleurs API
    │   └── Repository/        # Repositories
    ├── config/
    │   └── jwt/               # Clés JWT
    └── .env.local             # Configuration locale
```

## 📋 Prérequis

- **Node.js** 18+ (pour le frontend)
- **PHP** 8.1+ (pour le backend)
- **MySQL** 8.0+ ou MariaDB
- **Composer** (gestionnaire de dépendances PHP)
- **npm** ou **yarn** (gestionnaire de dépendances Node)

## 🚀 Installation et Démarrage

### 1. Configuration de la Base de Données MySQL

#### Avec PHPMyAdmin (Recommandé)

1. Ouvrez PHPMyAdmin : `http://localhost/phpmyadmin`
2. Créez une nouvelle base de données :
   - Nom : `bibliotheque_system`
   - Encodage : `utf8mb4_unicode_ci`
3. Créez un utilisateur MySQL :
   - Utilisateur : `root`
   - Mot de passe : `root`
   - Privilèges : Tous les privilèges sur `bibliotheque_system`

#### Avec la ligne de commande

```bash
mysql -u root -p
CREATE DATABASE bibliotheque_system CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'root'@'localhost' IDENTIFIED BY 'root';
GRANT ALL PRIVILEGES ON bibliotheque_system.* TO 'root'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

### 2. Installation du Backend (Symfony)

```bash
cd backend

# Installer les dépendances
composer install

# Créer le schéma de base de données
php bin/console doctrine:schema:create

# Générer les clés JWT
php bin/console lexik:jwt:generate-keypair --overwrite

# Démarrer le serveur (port 8000)
php -S localhost:8000 -t public
```

Le backend sera accessible à : `http://localhost:8000`

### 3. Installation du Frontend (Next.js)

```bash
cd frontend

# Installer les dépendances
npm install

# Démarrer le serveur de développement (port 3000)
npm run dev
```

Le frontend sera accessible à : `http://localhost:3000`

## 🔑 Authentification

### Endpoints API

#### Inscription
```bash
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe"
}
```

#### Connexion
```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

#### Profil utilisateur
```bash
GET /api/auth/me
Authorization: Bearer <token>
```

## 📚 API REST

### Livres

```bash
# Lister tous les livres
GET /api/books

# Rechercher des livres
GET /api/books?search=titre

# Obtenir un livre
GET /api/books/{id}

# Créer un livre (Admin)
POST /api/books
{
  "title": "Titre du livre",
  "author": "Auteur",
  "isbn": "978-3-16-148410-0",
  "totalCopies": 5,
  "availableCopies": 3
}

# Modifier un livre (Admin)
PUT /api/books/{id}

# Supprimer un livre (Admin)
DELETE /api/books/{id}
```

### Emprunts

```bash
# Lister les emprunts de l'utilisateur
GET /api/borrowings
Authorization: Bearer <token>

# Créer un emprunt
POST /api/borrowings
Authorization: Bearer <token>
{
  "bookId": 1
}

# Retourner un livre
POST /api/borrowings/{id}/return
Authorization: Bearer <token>

# Statistiques (Admin)
GET /api/borrowings/statistics
Authorization: Bearer <token>
```

### Catégories

```bash
# Lister les catégories
GET /api/categories

# Créer une catégorie (Admin)
POST /api/categories
{
  "name": "Fiction",
  "description": "Livres de fiction"
}
```

## 👤 Rôles et Permissions

### Utilisateur Standard
- Consulter les livres
- Rechercher des livres
- Emprunter des livres
- Retourner des livres
- Consulter son historique

### Administrateur
- Toutes les permissions de l'utilisateur standard
- Gérer les livres (CRUD)
- Gérer les catégories (CRUD)
- Consulter les statistiques
- Accès au tableau de bord admin

## 🗄️ Structure de la Base de Données

### Table `user`
```sql
- id (INT, PRIMARY KEY)
- email (VARCHAR, UNIQUE)
- password (VARCHAR)
- name (VARCHAR)
- roles (JSON)
- createdAt (DATETIME)
- updatedAt (DATETIME)
- lastSignedIn (DATETIME)
```

### Table `book`
```sql
- id (INT, PRIMARY KEY)
- title (VARCHAR)
- author (VARCHAR)
- isbn (VARCHAR, UNIQUE)
- description (TEXT)
- categoryId (INT, FOREIGN KEY)
- totalCopies (INT)
- availableCopies (INT)
- publishedYear (INT)
- publisher (VARCHAR)
- createdAt (DATETIME)
- updatedAt (DATETIME)
```

### Table `category`
```sql
- id (INT, PRIMARY KEY)
- name (VARCHAR, UNIQUE)
- description (TEXT)
- createdAt (DATETIME)
- updatedAt (DATETIME)
```

### Table `borrowing`
```sql
- id (INT, PRIMARY KEY)
- userId (INT, FOREIGN KEY)
- bookId (INT, FOREIGN KEY)
- borrowDate (DATETIME)
- dueDate (DATETIME)
- returnDate (DATETIME, NULLABLE)
- status (ENUM: 'active', 'returned', 'overdue')
- createdAt (DATETIME)
- updatedAt (DATETIME)
```

## 🔐 Configuration JWT

Les clés JWT sont générées automatiquement lors du démarrage du backend :
- Clé privée : `backend/config/jwt/private.pem`
- Clé publique : `backend/config/jwt/public.pem`

Durée de vie du token : **3600 secondes** (1 heure)

## 📝 Variables d'Environnement

### Backend (.env.local)
```
APP_ENV=dev
APP_DEBUG=true
DATABASE_URL="mysql://root:root@localhost:3306/bibliotheque_system?serverVersion=8.0&charset=utf8mb4"
JWT_SECRET_KEY=%kernel.project_dir%/config/jwt/private.pem
JWT_PUBLIC_KEY=%kernel.project_dir%/config/jwt/public.pem
JWT_PASSPHRASE=ChangeMe1234567890
JWT_TOKEN_TTL=3600
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

## 🧪 Tests

### Tester l'API avec cURL

```bash
# Inscription
curl -X POST http://localhost:8000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "name": "Test User"
  }'

# Connexion
curl -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'

# Lister les livres
curl http://localhost:8000/api/books
```

## 🐛 Dépannage

### Erreur de connexion à la base de données
- Vérifiez que MySQL est en cours d'exécution
- Vérifiez les identifiants dans `.env.local`
- Assurez-vous que la base de données `bibliotheque_system` existe

### Erreur JWT
- Régénérez les clés : `php bin/console lexik:jwt:generate-keypair --overwrite`
- Vérifiez les permissions des fichiers dans `config/jwt/`

### Erreur CORS
- Vérifiez que le frontend et le backend s'exécutent sur les bons ports
- Vérifiez la configuration CORS dans Symfony

## 📦 Déploiement

### Production

1. Définissez `APP_ENV=prod` dans le backend
2. Générez les assets du frontend : `npm run build`
3. Configurez un serveur web (Apache, Nginx)
4. Utilisez une base de données MySQL distante
5. Configurez les variables d'environnement appropriées

## 📞 Support

Pour toute question ou problème, consultez la documentation :
- [Symfony Documentation](https://symfony.com/doc)
- [Next.js Documentation](https://nextjs.org/docs)
- [MySQL Documentation](https://dev.mysql.com/doc/)

## 📄 Licence

Ce projet est fourni à titre d'exemple éducatif.

---

**Créé avec ❤️ pour la gestion de bibliothèques en ligne**
