@echo off
title Scripting - AI Social Media Studio - Installer
echo.
echo  ========================================
echo   Scripting - AI Social Media Studio
echo   Install Script
echo  ========================================
echo.

:: Check Node.js
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed. Download it from https://nodejs.org
    pause
    exit /b 1
)
echo [OK] Node.js found:
node --version

:: Check Ollama
where ollama >nul 2>nul
if %errorlevel% neq 0 (
    echo [WARN] Ollama not found. Install from https://ollama.com for AI features.
) else (
    echo [OK] Ollama found
)

:: Install dependencies
echo.
echo Installing dependencies...
cd /d "%~dp0"
call npm install
if %errorlevel% neq 0 (
    echo [ERROR] npm install failed.
    pause
    exit /b 1
)
echo.
echo [OK] Dependencies installed successfully!

:: Pull Ollama model
where ollama >nul 2>nul
if %errorlevel% equ 0 (
    echo.
    echo Pulling default AI model (llama3.2)...
    ollama pull llama3.2
    echo [OK] Model ready
)

:: Create shortcut
echo.
echo Creating desktop shortcut...
powershell -Command "$ws = New-Object -ComObject WScript.Shell; $s = $ws.CreateShortcut('%USERPROFILE%\Desktop\Scripting.lnk'); $s.TargetPath = '%~dp0start.bat'; $s.WorkingDirectory = '%~dp0'; $s.IconLocation = 'shell32.dll,13'; $s.Description = 'Scripting - AI Social Media Studio'; $s.Save()"
echo [OK] Desktop shortcut created

echo.
echo  ========================================
echo   Installation complete!
echo   Run start.bat or use the desktop shortcut
echo  ========================================
echo.
pause
