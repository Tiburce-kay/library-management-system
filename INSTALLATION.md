# 📖 Guide d'Installation - BiblioSystem

Ce guide vous explique comment installer et configurer BiblioSystem sur votre machine locale.

## 📋 Étape 1 : Prérequis

Avant de commencer, assurez-vous d'avoir installé :

### Windows / Mac / Linux

1. **PHP 8.1+**
   - Windows : Téléchargez depuis [php.net](https://www.windows.php.net/)
   - Mac : `brew install php@8.1`
   - Linux : `sudo apt-get install php8.1 php8.1-mysql php8.1-xml php8.1-curl php8.1-mbstring php8.1-zip`

2. **Composer**
   - Téléchargez depuis [getcomposer.org](https://getcomposer.org/)
   - Vérifiez : `composer --version`

3. **Node.js 18+**
   - Téléchargez depuis [nodejs.org](https://nodejs.org/)
   - Vérifiez : `node --version` et `npm --version`

4. **MySQL 8.0+ ou MariaDB**
   - Windows : [MySQL Installer](https://dev.mysql.com/downloads/installer/)
   - Mac : `brew install mysql`
   - Linux : `sudo apt-get install mysql-server`

5. **PHPMyAdmin** (optionnel mais recommandé)
   - Téléchargez depuis [phpmyadmin.net](https://www.phpmyadmin.net/)
   - Ou utilisez XAMPP/WAMP qui inclut PHPMyAdmin

## 🗄️ Étape 2 : Configuration de la Base de Données

### Option A : Avec PHPMyAdmin (Recommandé)

1. Ouvrez votre navigateur et allez à : `http://localhost/phpmyadmin`
2. Connectez-vous avec vos identifiants MySQL (par défaut : `root` / pas de mot de passe)
3. Cliquez sur "Nouvelle base de données"
4. Remplissez les champs :
   - **Nom de la base de données** : `bibliotheque_system`
   - **Encodage** : `utf8mb4_unicode_ci`
5. Cliquez sur "Créer"
6. Créez un utilisateur MySQL :
   - Allez à l'onglet "Comptes"
   - Cliquez sur "Ajouter un compte utilisateur"
   - **Nom d'utilisateur** : `root`
   - **Mot de passe** : `root`
   - **Hôte** : `localhost`
   - Cochez "Tous les privilèges"
   - Cliquez sur "Exécuter"

### Option B : Avec la ligne de commande

```bash
# Ouvrez le terminal/invite de commande
mysql -u root -p

# Tapez votre mot de passe MySQL (ou appuyez sur Entrée si aucun)
# Puis exécutez :

CREATE DATABASE bibliotheque_system CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'root'@'localhost' IDENTIFIED BY 'root';
GRANT ALL PRIVILEGES ON bibliotheque_system.* TO 'root'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

## 🚀 Étape 3 : Installation du Backend (Symfony)

1. **Ouvrez le terminal et naviguez vers le dossier backend** :
   ```bash
   cd bibliotheque_system/backend
   ```

2. **Installez les dépendances PHP** :
   ```bash
   composer install
   ```

3. **Créez le schéma de base de données** :
   ```bash
   php bin/console doctrine:schema:create
   ```

4. **Générez les clés JWT** :
   ```bash
   php bin/console lexik:jwt:generate-keypair --overwrite
   ```

5. **Démarrez le serveur Symfony** :
   ```bash
   php -S localhost:8000 -t public
   ```

   ✅ Le backend est maintenant accessible à : `http://localhost:8000`

## 🎨 Étape 4 : Installation du Frontend (Next.js)

1. **Ouvrez un nouveau terminal et naviguez vers le dossier frontend** :
   ```bash
   cd bibliotheque_system/frontend
   ```

2. **Installez les dépendances Node.js** :
   ```bash
   npm install
   ```

3. **Démarrez le serveur de développement** :
   ```bash
   npm run dev
   ```

   ✅ Le frontend est maintenant accessible à : `http://localhost:3000`

## ✅ Vérification de l'Installation

1. Ouvrez votre navigateur et allez à : `http://localhost:3000`
2. Vous devriez voir la landing page de BiblioSystem
3. Cliquez sur "S'inscrire" pour créer un compte
4. Remplissez le formulaire et cliquez sur "S'inscrire"
5. Vous serez redirigé vers la page des livres

## 📝 Données de Test

### Créer un utilisateur administrateur

1. Ouvrez PHPMyAdmin
2. Allez à la base de données `bibliotheque_system`
3. Ouvrez la table `user`
4. Trouvez votre utilisateur créé lors de l'inscription
5. Modifiez la colonne `roles` et remplacez la valeur par :
   ```json
   ["ROLE_ADMIN", "ROLE_USER"]
   ```
6. Cliquez sur "Enregistrer"

### Ajouter des livres de test

1. Connectez-vous avec votre compte admin
2. Cliquez sur "Admin" dans la navigation
3. Allez à l'onglet "Livres"
4. Remplissez le formulaire "Ajouter un livre" :
   - **Titre** : "Le Seigneur des Anneaux"
   - **Auteur** : "J.R.R. Tolkien"
   - **Nombre de copies** : 5
5. Cliquez sur "Ajouter"

## 🔧 Commandes Utiles

### Backend (Symfony)

```bash
# Afficher les routes disponibles
php bin/console debug:router

# Créer une nouvelle migration
php bin/console make:migration

# Exécuter les migrations
php bin/console doctrine:migrations:migrate

# Vider le cache
php bin/console cache:clear

# Démarrer le serveur sur un port différent
php -S localhost:9000 -t public
```

### Frontend (Next.js)

```bash
# Construire pour la production
npm run build

# Démarrer la version production
npm start

# Lancer les tests
npm test

# Formater le code
npm run format
```

## 🐛 Dépannage

### Erreur : "SQLSTATE[HY000] [1045] Access denied for user 'root'@'localhost'"

**Solution** : Vérifiez vos identifiants MySQL dans `backend/.env.local`

```
DATABASE_URL="mysql://root:root@localhost:3306/bibliotheque_system?serverVersion=8.0&charset=utf8mb4"
```

Remplacez `root:root` par vos vrais identifiants.

### Erreur : "Cannot find module 'axios'"

**Solution** : Réinstallez les dépendances du frontend :
```bash
cd frontend
npm install
```

### Erreur : "Port 8000 is already in use"

**Solution** : Utilisez un port différent :
```bash
php -S localhost:9000 -t public
```

Puis mettez à jour `frontend/.env.local` :
```
NEXT_PUBLIC_API_URL=http://localhost:9000/api
```

### Erreur : "Port 3000 is already in use"

**Solution** : Utilisez un port différent :
```bash
npm run dev -- -p 3001
```

### Erreur : "JWT keys not found"

**Solution** : Régénérez les clés JWT :
```bash
cd backend
php bin/console lexik:jwt:generate-keypair --overwrite
```

## 📞 Besoin d'aide ?

1. Consultez le fichier `README.md` pour plus de détails sur l'API
2. Vérifiez les logs du serveur Symfony : `var/log/dev.log`
3. Ouvrez la console du navigateur (F12) pour voir les erreurs frontend

## 🎉 Vous êtes prêt !

Vous pouvez maintenant :
- ✅ Vous inscrire et vous connecter
- ✅ Rechercher et emprunter des livres
- ✅ Gérer les livres (en tant qu'admin)
- ✅ Consulter vos emprunts
- ✅ Voir les statistiques (en tant qu'admin)

Bon développement ! 🚀
