# 🐧 Guide Installation BiblioSystem sur Kali Linux

Bienvenue ! Ce guide vous explique comment installer et tester BiblioSystem sur votre machine Kali Linux.

---

## 📋 Prérequis

Avant de commencer, vérifiez que vous avez :

```bash
# Vérifier PHP 8.1+
php --version

# Vérifier Node.js 18+
node --version

# Vérifier npm
npm --version

# Vérifier MySQL/MariaDB
mysql --version
```

Si vous n'avez pas tout, suivez la section **Installation des Prérequis** ci-dessous.

---

## 🔧 Installation des Prérequis

### 1. Mettre à jour le système

```bash
sudo apt update && sudo apt upgrade -y
```

### 2. Installer PHP 8.1+

```bash
sudo apt install -y php php-cli php-mysql php-xml php-curl php-json php-mbstring php-zip
```

Vérifier :
```bash
php --version
```

### 3. Installer Composer

```bash
curl -sS https://getcomposer.org/installer | php
sudo mv composer.phar /usr/local/bin/composer
chmod +x /usr/local/bin/composer
```

Vérifier :
```bash
composer --version
```

### 4. Installer Node.js et npm

```bash
# Installer Node.js 18+
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs
```

Vérifier :
```bash
node --version
npm --version
```

### 5. Installer MySQL/MariaDB

```bash
sudo apt install -y mysql-server
```

Démarrer MySQL :
```bash
sudo systemctl start mysql
sudo systemctl enable mysql
```

Vérifier :
```bash
mysql --version
```

### 6. Installer PHPMyAdmin (Optionnel mais recommandé)

```bash
sudo apt install -y phpmyadmin
```

Lors de l'installation, sélectionnez **apache2** ou **nginx**.

---

## 🚀 Installation de BiblioSystem

### Étape 1 : Extraire le ZIP

```bash
# Créer un dossier pour le projet
mkdir -p ~/projects
cd ~/projects

# Extraire le ZIP
unzip bibliotheque_system_v2_premium.zip
cd bibliotheque_system
```

### Étape 2 : Créer la Base de Données

#### Option A : Avec PHPMyAdmin (Facile)

1. Ouvrez votre navigateur : `http://localhost/phpmyadmin`
2. Connectez-vous avec `root` / `root` (ou votre mot de passe MySQL)
3. Cliquez sur **Nouvelle base de données**
4. Nom : `bibliotheque_system`
5. Collation : `utf8mb4_unicode_ci`
6. Cliquez **Créer**

#### Option B : En ligne de commande

```bash
mysql -u root -p -e "CREATE DATABASE bibliotheque_system CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
```

Vérifier :
```bash
mysql -u root -p -e "SHOW DATABASES;"
```

### Étape 3 : Configurer le Backend Symfony

```bash
cd backend

# 1. Installer les dépendances
composer install

# 2. Générer les clés JWT
php bin/console lexik:jwt:generate-keypair --overwrite

# 3. Créer le schéma de base de données
php bin/console doctrine:schema:create

# 4. Vérifier que tout fonctionne
php bin/console debug:router | head -20
```

### Étape 4 : Configurer le Frontend Next.js

```bash
cd ../frontend

# 1. Installer les dépendances
npm install

# 2. Vérifier la configuration
cat .env.local
```

---

## ▶️ Démarrer le Projet

### Terminal 1 : Backend Symfony

```bash
cd ~/projects/bibliotheque_system/backend

# Démarrer le serveur
php -S localhost:8000 -t public
```

Vous devriez voir :
```
[Mon Feb 17 10:30:00 2024] PHP 8.1.0 Development Server started at http://localhost:8000
```

### Terminal 2 : Frontend Next.js

```bash
cd ~/projects/bibliotheque_system/frontend

# Démarrer le serveur de développement
npm run dev
```

Vous devriez voir :
```
> dev
> next dev

  ▲ Next.js 14.0.0
  - Local:        http://localhost:3000
```

---

## 🌐 Accéder à l'Application

Une fois les deux serveurs démarrés :

1. **Frontend** : Ouvrez votre navigateur à `http://localhost:3000`
2. **Backend API** : `http://localhost:8000/api`
3. **PHPMyAdmin** : `http://localhost/phpmyadmin`

---

## 📝 Premiers Pas

### 1. Créer un Compte

1. Allez à `http://localhost:3000`
2. Cliquez sur **S'inscrire**
3. Remplissez le formulaire :
   - **Nom** : John Doe
   - **Email** : john@example.com
   - **Mot de passe** : password123
4. Cliquez **Créer mon compte**

### 2. Vous Êtes Connecté !

Vous devriez voir la page d'accueil avec votre nom.

### 3. Ajouter des Livres

1. Cliquez sur **Livres** dans le menu
2. Vous verrez une liste vide
3. Pour ajouter des livres, vous devez être **admin**

### 4. Devenir Admin

1. Ouvrez PHPMyAdmin : `http://localhost/phpmyadmin`
2. Allez à `bibliotheque_system` → `user`
3. Trouvez votre utilisateur
4. Modifiez la colonne `roles` :
   ```json
   ["ROLE_ADMIN", "ROLE_USER"]
   ```
5. Enregistrez

### 5. Ajouter des Livres (Admin)

1. Retournez à `http://localhost:3000`
2. Cliquez sur **Admin** dans le menu
3. Allez à l'onglet **Livres**
4. Remplissez le formulaire :
   - **Titre** : Le Seigneur des Anneaux
   - **Auteur** : J.R.R. Tolkien
   - **Nombre total** : 5
   - **Disponibles** : 5
5. Cliquez **Ajouter le Livre**

### 6. Emprunter un Livre

1. Cliquez sur **Livres** dans le menu
2. Vous verrez le livre que vous venez d'ajouter
3. Cliquez **Emprunter**
4. Le livre est maintenant dans vos emprunts

### 7. Voir vos Emprunts

1. Cliquez sur **Mes emprunts** dans le menu
2. Vous verrez le livre emprunté
3. Vous pouvez le **Retourner**

---

## 🧪 Tester l'API avec cURL

### 1. Inscription

```bash
curl -X POST http://localhost:8000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "name": "Test User"
  }'
```

### 2. Connexion

```bash
curl -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

Vous obtiendrez un token JWT. Copiez-le.

### 3. Utiliser le Token

```bash
TOKEN="votre_token_ici"

# Lister les livres
curl -H "Authorization: Bearer $TOKEN" \
  http://localhost:8000/api/books

# Ajouter un livre (admin)
curl -X POST http://localhost:8000/api/books \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "1984",
    "author": "George Orwell",
    "totalCopies": 3,
    "availableCopies": 3
  }'
```

---

## 🐛 Dépannage

### Erreur : "Port 8000 already in use"

Le port 8000 est déjà utilisé. Utilisez un autre port :

```bash
php -S localhost:9000 -t public
```

Puis accédez à `http://localhost:9000/api`

### Erreur : "Port 3000 already in use"

Le port 3000 est déjà utilisé. Utilisez un autre port :

```bash
npm run dev -- -p 3001
```

Puis accédez à `http://localhost:3001`

### Erreur : "Access denied for user 'root'"

Votre mot de passe MySQL est différent. Modifiez `.env.local` dans le dossier `backend` :

```bash
# Dans backend/.env.local
DATABASE_URL="mysql://root:VOTRE_MOT_DE_PASSE@127.0.0.1:3306/bibliotheque_system"
```

### Erreur : "JWT keys not found"

Régénérez les clés JWT :

```bash
cd backend
php bin/console lexik:jwt:generate-keypair --overwrite
```

### Erreur : "Cannot find module"

Réinstallez les dépendances Node.js :

```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
```

### La base de données n'existe pas

Créez-la manuellement :

```bash
mysql -u root -p
CREATE DATABASE bibliotheque_system CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
EXIT;
```

---

## 📊 Vérifier que Tout Fonctionne

### Checklist

- [ ] PHP installé : `php --version`
- [ ] Node.js installé : `node --version`
- [ ] MySQL démarré : `sudo systemctl status mysql`
- [ ] Base de données créée : Visible dans PHPMyAdmin
- [ ] Backend démarré : `http://localhost:8000/api` accessible
- [ ] Frontend démarré : `http://localhost:3000` accessible
- [ ] Compte créé et connecté
- [ ] Admin configuré
- [ ] Livre ajouté
- [ ] Livre emprunté
- [ ] Emprunt visible dans "Mes emprunts"

---

## 🎯 Commandes Utiles

### Backend

```bash
# Démarrer le serveur
php -S localhost:8000 -t public

# Vider le cache
php bin/console cache:clear

# Afficher les routes
php bin/console debug:router

# Vérifier la connexion DB
php bin/console doctrine:query:sql "SELECT 1"
```

### Frontend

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

### MySQL

```bash
# Accéder à MySQL
mysql -u root -p

# Lister les bases de données
SHOW DATABASES;

# Utiliser la base de données
USE bibliotheque_system;

# Lister les tables
SHOW TABLES;

# Voir les utilisateurs
SELECT * FROM user;

# Quitter
EXIT;
```

---

## 🎉 Vous Êtes Prêt !

Vous pouvez maintenant :

1. ✅ Créer des comptes utilisateur
2. ✅ Ajouter des livres (admin)
3. ✅ Emprunter des livres
4. ✅ Retourner des livres
5. ✅ Voir les statistiques (admin)
6. ✅ Gérer la bibliothèque

---

## 📞 Support

Si vous rencontrez des problèmes :

1. Vérifiez les logs du backend : `backend/var/log/dev.log`
2. Ouvrez la console du navigateur (F12)
3. Consultez la section **Dépannage** ci-dessus
4. Vérifiez que tous les prérequis sont installés

---

## 🚀 Prochaines Étapes

Une fois que tout fonctionne :

1. **Explorez l'interface** : Testez toutes les fonctionnalités
2. **Consultez la documentation** : Lisez README.md et INSTALLATION.md
3. **Personnalisez** : Modifiez les couleurs, les textes, etc.
4. **Déployez** : Mettez en ligne sur un serveur

---

**Bon développement ! 🎉**

Pour toute question, consultez les fichiers de documentation inclus dans le projet.
