@echo off
title Scripting - AI Social Media Studio
cd /d "%~dp0"

echo.
echo  Starting Scripting - AI Social Media Studio...
echo  Dashboard: http://localhost:3000
echo.

:: Start backend and frontend together
npx concurrently --names "API,APP" --prefix-colors "cyan,magenta" "node server/index.js" "npx vite --open"
