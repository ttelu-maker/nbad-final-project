@echo off
:: T99 Certificate Installer
:: This script installs the self-signed certificate to the Trusted Root store
:: so the "Not Secure" warning disappears in the browser.

:: Check for permissions
>nul 2>&1 "%SYSTEMROOT%\system32\cacls.exe" "%SYSTEMROOT%\system32\config\system"

:: If error flag set, we do not have admin.
if '%errorlevel%' NEQ '0' (
    echo Requesting administrative privileges...
    goto UACPrompt
) else ( goto gotAdmin )

:UACPrompt
    echo Set UAC = CreateObject^("Shell.Application"^) > "%temp%\getadmin.vbs"
    echo UAC.ShellExecute "%~s0", "", "", "runas", 1 >> "%temp%\getadmin.vbs"
    "%temp%\getadmin.vbs"
    exit /B

:gotAdmin
    if exist "%temp%\getadmin.vbs" ( del "%temp%\getadmin.vbs" )
    pushd "%CD%"
    CD /D "%~dp0"

echo.
echo ==================================================
echo   Installing T99 Certificate to Trusted Root
echo ==================================================
echo.

if exist "backend\server.crt" (
    certutil -addstore -f "Root" "backend\server.crt"
    echo.
    echo [SUCCESS] Certificate installed successfully!
    echo.
    echo IMPORTANT: You must RESTART your browser (Chrome/Edge) for this to take effect.
) else (
    echo [ERROR] Could not find backend\server.crt
    echo Please make sure you are running this script from the project root folder.
)

echo.
pause
