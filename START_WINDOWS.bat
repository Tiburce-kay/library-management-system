@echo off
REM Script de démarrage BiblioSystem pour Windows

echo ========================================
echo    BiblioSystem - Démarrage
echo ========================================
echo.

REM Vérifier PHP
php --version >nul 2>&1
if errorlevel 1 (
    echo [ERREUR] PHP n'est pas installé ou non accessible
    echo Téléchargez PHP depuis: https://www.windows.php.net/
    pause
    exit /b 1
)

REM Vérifier Node.js
node --version >nul 2>&1
if errorlevel 1 (
    echo [ERREUR] Node.js n'est pas installé ou non accessible
    echo Téléchargez Node.js depuis: https://nodejs.org/
    pause
    exit /b 1
)

echo [OK] PHP et Node.js détectés
echo.

REM Démarrer le backend
echo Démarrage du backend Symfony...
cd backend
start cmd /k "php -S localhost:8000 -t public"
cd ..

REM Attendre un peu
timeout /t 2 /nobreak

REM Démarrer le frontend
echo Démarrage du frontend Next.js...
cd frontend
start cmd /k "npm run dev"
cd ..

echo.
echo ========================================
echo    Serveurs en cours de démarrage
echo ========================================
echo.
echo Frontend  : http://localhost:3000
echo Backend   : http://localhost:8000
echo.
echo Appuyez sur Ctrl+C dans chaque fenêtre pour arrêter
echo.
pause
