@echo off
REM Script para testar API Nodemailer (Windows)

cls
echo.
echo ==================================================
echo   Testando API Nodemailer - MD Solucoes de TI
echo ==================================================
echo.

set API_URL=http://localhost:3000/api/contact

echo [1] Health Check...
echo.
curl -X GET http://localhost:3000/api/health
echo.
echo.

echo [2] Envio de Email Valido...
echo.
curl -X POST %API_URL% ^
  -H "Content-Type: application/json" ^
  -d "{\"name\":\"Teste\",\"email\":\"teste@email.com\",\"phone\":\"912345678\",\"company\":\"Empresa\",\"subject\":\"orcamento\",\"message\":\"Teste da API\"}"

echo.
echo.

echo [3] Teste de Validacao (deve falhar)...
echo.
curl -X POST %API_URL% ^
  -H "Content-Type: application/json" ^
  -d "{\"name\":\"Teste\",\"email\":\"invalido\",\"subject\":\"teste\",\"message\":\"teste\"}"

echo.
echo.
echo ========================================================
echo Testes completos!
echo.
echo Duvidas? Verifique:
echo  - Servidor rodando: npm start
echo  - .env configurado
echo  - Internet conectada
echo  - Porta 3000 disponivel
echo ========================================================
pause
