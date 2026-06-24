@echo off
chcp 65001 >nul
title winoun - Boutique
cd /d "%~dp0"

REM ============================================================
REM   winoun - Lancement de la boutique en un double-clic
REM ============================================================

REM --- 1. S'assurer que Node.js / npm est accessible ---
where npm >nul 2>nul && goto :haveNode
set "PATH=C:\Users\mouad\AppData\Local\Microsoft\WinGet\Packages\OpenJS.NodeJS.LTS_Microsoft.Winget.Source_8wekyb3d8bbwe\node-v24.17.0-win-x64;%PATH%"

:haveNode
where npm >nul 2>nul
if errorlevel 1 (
  echo.
  echo  [ERREUR] Node.js est introuvable.
  echo  Installez Node.js depuis https://nodejs.org puis relancez ce fichier.
  echo.
  pause
  exit /b 1
)

REM --- 2. Installer les dependances au tout premier lancement ---
if not exist "node_modules" (
  echo  Installation des dependances ^(patientez, une seule fois^)...
  call npm install
)

echo.
echo  ============================================
echo     winoun - demarrage de la boutique
echo     Adresse : http://localhost:3000
echo.
echo     Laissez cette fenetre OUVERTE.
echo     Pour arreter : fermez la fenetre ou Ctrl+C
echo  ============================================
echo.

REM --- 3. Ouvrir le navigateur des que le serveur est pret (apres ~8s) ---
start "" /min cmd /c "timeout /t 8 >nul && start http://localhost:3000"

REM --- 4. Demarrer le serveur (cette fenetre reste active) ---
call npm run dev

pause
