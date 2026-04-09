# API Backend Nodemailer - MD Soluções de TI

## 📧 Sistema de Envio de Emails com Node.js e Nodemailer

Este backend processa formulários de contato do site e envia emails diretamente para o email do cliente usando **Nodemailer**.

## ✨ Funcionalidades

- ✅ **Envio de emails seguro** via Node.js + Nodemailer
- ✅ **Validação de dados** no servidor
- ✅ **Rate limiting** para prevenir spam (5 requisições/15 min)
- ✅ **CORS configurável** para múltiplos domínios
- ✅ **Email de confirmação** automático para o usuário
- ✅ **Emails formatados em HTML** com CSS
- ✅ **Tratamento de erros** robusto
- ✅ **Logs de envio** para debugging

## 📋 Requisitos

- Node.js 14+ instalado
- npm (geralmente vem com Node.js)
- Email configurado (Gmail, Outlook, etc)

## 🚀 Instalação e Configuração

### 1. Instalar dependências

```bash
cd backend
npm install
```

### 2. Configurar variáveis de ambiente

1. Copie `.env.example` para `.env`:
   ```bash
   cp .env.example .env
   ```

2. Abra o arquivo `.env` e preencha:

   ```env
   PORT=3000
   EMAIL_SERVICE=gmail
   EMAIL_USER=seu-email@gmail.com
   EMAIL_PASS=sua-senha-de-app
   CONTACT_EMAIL=geral@madoitlda.co.ao
   ALLOWED_ORIGINS=http://localhost:3000,https://seudominio.com
   ```

### 3. Gerar Senha de App (Gmail)

Se está usando Gmail:

1. Acesse: https://myaccount.google.com/apppasswords
2. Selecione "Mail" e "Windows Computer"
3. Copie a senha gerada
4. Cole no arquivo `.env` como `EMAIL_PASS`

**Nota**: Use a senha de app, NÃO a senha da conta normal!

### 4. Testar localmente

```bash
npm start
```

Você verá:
```
🚀 Servidor rodando em porta 3000
📧 Email: seu-email@gmail.com
📬 Destinatário: geral@madoitlda.co.ao
✅ API pronta para receber requisições
```

## 📡 Como Usar

### Frontend (contato.html)

O formulário será automaticamente enviado para:
```
http://localhost:3000/api/contact
```

### CURL (para testes)

```bash
curl -X POST http://localhost:3000/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "João Silva",
    "email": "joao@email.com",
    "phone": "912345678",
    "company": "Empresa XYZ",
    "subject": "orcamento",
    "message": "Gostaria de conhecer melhor seus serviços"
  }'
```

### Resposta Sucesso

```json
{
  "success": true,
  "message": "Mensagem enviada com sucesso! Entraremos em contato em breve."
}
```

### Resposta Erro

```json
{
  "success": false,
  "message": "Por favor, preencha todos os campos obrigatórios."
}
```

## 🌍 Deploy em Produção

### Opção 1: Heroku (Grátis)

```bash
# Fazer login
heroku login

# Criar app
heroku create seu-app-name

# Configurar variáveis de ambiente
heroku config:set EMAIL_USER=seu-email@gmail.com
heroku config:set EMAIL_PASS=sua-senha-de-app
heroku config:set CONTACT_EMAIL=geral@madoitlda.co.ao
heroku config:set ALLOWED_ORIGINS=https://seudominio.com

# Deploy
git push heroku main
```

### Opção 2: Render.com

1. Acesse https://render.com
2. Crie uma "New Web Service"
3. Conecte seu repositório GitHub
4. Configure variáveis de ambiente
5. Deploy automático

### Opção 3: Railway

1. Acesse https://railway.app
2. Crie novo projeto
3. Conecte GitHub
4. Configure `.env` no dashboard
5. Deploy

## 🔗 Configurar Frontend

Após fazer deploy, atualize a URL da API no `contato.html`:

```javascript
// No sessionStorage do navegador:
sessionStorage.setItem('apiUrl', 'https://seu-backend.herokuapp.com/api/contact');
```

Ou adicione no início do `main.js`:

```javascript
const API_URL = 'https://seu-backend.herokuapp.com/api/contact';
```

## 🔒 Segurança

- ✅ **CORS** limitado apenas aos domínios autorizados
- ✅ **Rate limiting** para prevenir abuso
- ✅ **Helmet.js** para headers HTTP de segurança
- ✅ **Sanitização** de inputs
- ✅ **Validação** completa de dados
- ✅ **HTTPS** recomendado em produção

## 📧 Provedores de Email Suportados

- Gmail (`gmail`)
- Outlook/Hotmail (`outlook`)
- Yahoo (`yahoo`)
- SendGrid
- AWS SES
- Outros SMTP

## 🆘 Troubleshooting

### "Erro ao conectar com email"

- Verifique credenciais no `.env`
- Se Gmail: Use senha de app, não senha normal
- Habilite "Acesso de apps menos seguros" (se aplicável)

### "Erro 429 - Muitas requisições"

- Aguarde 15 minutos antes de enviar novamente
- Limite é 5 requisições por 15 minutos por IP

### "CORS error"

- Adicione seu domínio em `ALLOWED_ORIGINS` no `.env`
- Separar múltiplos domínios por vírgula

### Emails indo para Spam

- Verifique SPF/DKIM do seu email
- Adicione "No-Reply" se usando transactional email

## 📚 Estrutura de Arquivos

```
backend/
├── server.js              # Aplicação Express + Nodemailer
├── package.json           # Dependências
├── .env                   # Variáveis (NÃO commit)
├── .env.example           # Template
└── .gitignore             # Arquivos ignorados
```

## 🔄 Atualizações Futuras

- [ ] Suporte a anexos
- [ ] Ratelimiting por email
- [ ] Dashboard de mensagens
- [ ] Integração com banco de dados
- [ ] Webhooks

## 📞 Suporte

Para problemas:
1. Verifique os logs do servidor
2. Testε com cURL
3. Verifique credenciais de email

## 📄 Licença

ISC - MD Soluções de TI
