# 🚀 Démarrage Rapide - BiblioSystem

Suivez ces étapes simples pour lancer BiblioSystem en quelques minutes !

## ⚡ Démarrage Ultra-Rapide (5 minutes)

### 1️⃣ Prérequis Installés ?

Vérifiez que vous avez :
- PHP 8.1+ : `php --version`
- Node.js 18+ : `node --version`
- MySQL 8.0+ : Lancé et accessible
- Composer : `composer --version`

### 2️⃣ Créer la Base de Données

**Avec PHPMyAdmin** :
1. Ouvrez `http://localhost/phpmyadmin`
2. Créez une base de données : `bibliotheque_system`
3. Créez un utilisateur : `root` / `root`

**Ou en ligne de commande** :
```bash
mysql -u root -p
CREATE DATABASE bibliotheque_system CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'root'@'localhost' IDENTIFIED BY 'root';
GRANT ALL PRIVILEGES ON bibliotheque_system.* TO 'root'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

### 3️⃣ Installer et Démarrer

#### Windows
Double-cliquez sur : `START_WINDOWS.bat`

#### Mac / Linux
```bash
chmod +x START_MAC_LINUX.sh
./START_MAC_LINUX.sh
```

#### Ou Manuellement

**Terminal 1 - Backend** :
```bash
cd backend
composer install
php bin/console doctrine:schema:create
php bin/console lexik:jwt:generate-keypair --overwrite
php -S localhost:8000 -t public
```

**Terminal 2 - Frontend** :
```bash
cd frontend
npm install
npm run dev
```

### 4️⃣ Accéder à l'Application

- **Frontend** : http://localhost:3000
- **Backend API** : http://localhost:8000/api

## 📝 Premiers Pas

1. **Créer un compte** : Cliquez sur "S'inscrire"
2. **Remplir le formulaire** :
   - Email : `user@example.com`
   - Mot de passe : `password123`
   - Nom : `John Doe`
3. **Cliquer sur "S'inscrire"**
4. **Vous êtes connecté !** 🎉

## 👑 Devenir Admin

Pour accéder au tableau de bord admin :

1. Ouvrez PHPMyAdmin
2. Allez à `bibliotheque_system` → `user`
3. Trouvez votre utilisateur
4. Modifiez la colonne `roles` :
   ```json
   ["ROLE_ADMIN", "ROLE_USER"]
   ```
5. Enregistrez et rafraîchissez la page

## 📚 Ajouter des Livres

1. Connectez-vous en tant qu'admin
2. Cliquez sur "Admin" dans le menu
3. Allez à l'onglet "Livres"
4. Remplissez le formulaire et cliquez "Ajouter"

## 🔍 Tester l'API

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

## 🐛 Problèmes Courants

| Erreur | Solution |
|--------|----------|
| "Port 8000 already in use" | Utilisez : `php -S localhost:9000 -t public` |
| "Port 3000 already in use" | Utilisez : `npm run dev -- -p 3001` |
| "Access denied for user 'root'" | Vérifiez vos identifiants MySQL |
| "JWT keys not found" | Exécutez : `php bin/console lexik:jwt:generate-keypair --overwrite` |

## 📖 Documentation Complète

- Consultez `README.md` pour l'API complète
- Consultez `INSTALLATION.md` pour l'installation détaillée

## ✅ Checklist

- [ ] Base de données créée
- [ ] Backend démarré (http://localhost:8000)
- [ ] Frontend démarré (http://localhost:3000)
- [ ] Compte créé
- [ ] Connecté avec succès
- [ ] Compte admin configuré
- [ ] Livres ajoutés

## 🎉 Vous êtes Prêt !

Profitez de BiblioSystem ! 📚✨

---

**Besoin d'aide ?** Consultez la documentation complète dans les fichiers README.md et INSTALLATION.md
