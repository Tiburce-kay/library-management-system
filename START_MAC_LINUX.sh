#!/bin/bash

# Script de démarrage BiblioSystem pour Mac/Linux

echo "========================================"
echo "    BiblioSystem - Démarrage"
echo "========================================"
echo ""

# Vérifier PHP
if ! command -v php &> /dev/null; then
    echo "[ERREUR] PHP n'est pas installé"
    echo "Mac: brew install php@8.1"
    echo "Linux: sudo apt-get install php8.1"
    exit 1
fi

# Vérifier Node.js
if ! command -v node &> /dev/null; then
    echo "[ERREUR] Node.js n'est pas installé"
    echo "Téléchargez depuis: https://nodejs.org/"
    exit 1
fi

echo "[OK] PHP et Node.js détectés"
echo ""

# Démarrer le backend
echo "Démarrage du backend Symfony..."
cd backend
php -S localhost:8000 -t public &
BACKEND_PID=$!
cd ..

# Attendre un peu
sleep 2

# Démarrer le frontend
echo "Démarrage du frontend Next.js..."
cd frontend
npm run dev &
FRONTEND_PID=$!
cd ..

echo ""
echo "========================================"
echo "    Serveurs en cours de démarrage"
echo "========================================"
echo ""
echo "Frontend  : http://localhost:3000"
echo "Backend   : http://localhost:8000"
echo ""
echo "Appuyez sur Ctrl+C pour arrêter"
echo ""

# Attendre l'interruption
wait

# Arrêter les processus
kill $BACKEND_PID
kill $FRONTEND_PID
