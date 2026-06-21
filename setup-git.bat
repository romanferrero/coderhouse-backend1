@echo off
echo === Limpiando .git corrupto ===
rmdir /s /q .git 2>nul

echo === Inicializando repositorio ===
git init -b main
git config user.name "Roman Ferrero"
git config user.email "romaferrero@hotmail.com"

echo === Instalando dependencias ===
call npm install

echo === Commit inicial en main ===
git add .
git commit -m "chore: initial project setup with Express, Mongoose and Socket.IO"

echo === Creando branch develop ===
git checkout -b develop

echo === Creando feature branches ===
git checkout -b feature/models develop
git checkout develop
git checkout -b feature/dao develop
git checkout develop
git checkout -b feature/products-router develop
git checkout develop
git checkout -b feature/carts-router develop
git checkout develop
git checkout -b feature/views develop
git checkout develop
git checkout -b feature/websockets develop
git checkout develop

echo.
echo === SETUP COMPLETO ===
echo.
echo Branches creadas:
git branch
echo.
echo Estas en: develop
echo Para trabajar en una feature: git checkout feature/nombre
echo Cuando termines una feature: git checkout develop ^& git merge feature/nombre
echo.
pause
