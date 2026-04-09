#!/bin/bash

# Script para testar a API Nodemailer em produção

# Configurar variáveis
DOMAIN="seudominio.com"  # MUDE PARA SEU DOMÍNIO
PORT="3000"
API_URL="http://localhost:${PORT}/api/contact"  # Para testar localmente

# Se estiver em produção, mude para:
# API_URL="https://seu-backend.railway.app/api/contact"

echo "🧪 Testando API Nodemailer..."
echo "📍 URL: $API_URL"
echo ""

# Teste 1: Health Check
echo "1️⃣  Testando health check..."
curl -X GET http://localhost:3000/api/health

echo ""
echo ""

# Teste 2: Envio de email válido
echo "2️⃣  Testando envio de email..."
curl -X POST $API_URL \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Teste Cliente",
    "email": "teste@email.com",
    "phone": "912345678",
    "company": "Empresa Teste",
    "subject": "orcamento",
    "message": "Esta é uma mensagem de teste para a API Nodemailer"
  }' | jq .

echo ""
echo ""

# Teste 3: Validação (email inválido)
echo "3️⃣  Testando validação (deve falhar)..."
curl -X POST $API_URL \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Teste",
    "email": "email-invalido",
    "subject": "teste",
    "message": "Isto é inválido"
  }' | jq .

echo ""
echo ""
echo "✅ Testes completos!"
echo ""
echo "💡 Se os testes falharem, verifique:"
echo "   - Servidor rodando: npm start"
echo "   - .env configurado corretamente"
echo "   - Internet conectada"
echo "   - Porta 3000 disponível"
