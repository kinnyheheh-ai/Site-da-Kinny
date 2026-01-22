@echo off
echo ==========================================
echo   Atualizando Site da Kinny no Vercel
echo ==========================================
echo.
echo Navegando para a pasta correta...
cd /d "c:\Users\Eloah\Documents\GitHub\sitedakinny"
echo.
echo Enviando arquivos para o GitHub...
echo Voce pode precisar digitar sua senha ou token abaixo.
echo.
git push -f origin main
echo.
echo ==========================================
if %ERRORLEVEL% EQU 0 (
    echo   SUCESSO! Site em atualizacao.
) else (
    echo   ERRO! Verifique sua senha/token.
)
echo ==========================================
pause
