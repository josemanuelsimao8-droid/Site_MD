/* ========================================
   API Backend - Nodemailer
   ======================================== */

require('dotenv').config();
const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const bodyParser = require('body-parser');

const app = express();

/* ========================================
   Middleware
   ======================================== */

// Segurança
app.use(helmet());

// CORS - Permitir requisições do seu site
const corsOptions = {
  origin: process.env.ALLOWED_ORIGINS ? process.env.ALLOWED_ORIGINS.split(',').map(url => url.trim()) : ['http://localhost:3000', 'https://seudominio.com'],
  credentials: true,
  methods: ['POST', 'GET'],
  allowedHeaders: ['Content-Type']
};
app.use(cors(corsOptions));

// Body Parser
app.use(bodyParser.json({ limit: '10kb' }));
app.use(bodyParser.urlencoded({ limit: '10kb', extended: true }));

// Rate Limiting - Prevenir spam
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 5, // máximo 5 requisições por IP
  message: 'Muitas requisições deste IP, tente novamente após 15 minutos.',
  standardHeaders: true,
  legacyHeaders: false,
});
app.use('/api/contact', limiter);

/* ========================================
   Configuração Nodemailer
   ======================================== */

const transporter = nodemailer.createTransport({
  service: process.env.EMAIL_SERVICE || 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// Testar conexão com email
transporter.verify((error, success) => {
  if (error) {
    console.error('❌ Erro ao conectar com email:', error);
  } else {
    console.log('✅ Email configurado com sucesso');
  }
});

/* ========================================
   Validação
   ======================================== */

function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function sanitizeInput(input) {
  if (typeof input !== 'string') return '';
  return input.trim().substring(0, 500);
}

/* ========================================
   Rotas
   ======================================== */

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'API is running', timestamp: new Date().toISOString() });
});

// Rota de envio de email
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, phone, company, subject, message } = req.body;

    // Validações
    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: 'Por favor, preencha todos os campos obrigatórios.'
      });
    }

    if (!validateEmail(email)) {
      return res.status(400).json({
        success: false,
        message: 'Por favor, insira um endereço de e-mail válido.'
      });
    }

    // Sanitizar inputs
    const sanitizedData = {
      name: sanitizeInput(name),
      email: sanitizeInput(email),
      phone: sanitizeInput(phone || ''),
      company: sanitizeInput(company || ''),
      subject: sanitizeInput(subject),
      message: sanitizeInput(message)
    };

    // Montar corpo do email para o cliente
    const emailToClient = {
      from: process.env.EMAIL_USER,
      to: process.env.CONTACT_EMAIL || 'geral@madoitlda.co.ao',
      replyTo: sanitizedData.email,
      subject: `Novo Contato: ${sanitizedData.subject}`,
      html: `
        <h2>Nova Mensagem de Contato</h2>
        <hr>
        <p><strong>Nome:</strong> ${sanitizedData.name}</p>
        <p><strong>Email:</strong> ${sanitizedData.email}</p>
        ${sanitizedData.phone ? `<p><strong>Telefone:</strong> ${sanitizedData.phone}</p>` : ''}
        ${sanitizedData.company ? `<p><strong>Empresa:</strong> ${sanitizedData.company}</p>` : ''}
        <p><strong>Assunto:</strong> ${sanitizedData.subject}</p>
        <hr>
        <h3>Mensagem:</h3>
        <p>${sanitizedData.message.replace(/\n/g, '<br>')}</p>
        <hr>
        <p><small>Enviado em: ${new Date().toLocaleString('pt-PT')}</small></p>
      `
    };

    // Montar body do email para o usuário (confirmação)
    const emailToUser = {
      from: process.env.EMAIL_USER,
      to: sanitizedData.email,
      subject: 'Confirmação de Mensagem - MD Soluções de TI',
      html: `
        <h2>Obrigado pelo seu Contato</h2>
        <p>Olá ${sanitizedData.name},</p>
        <p>Recebemos sua mensagem e entraremos em contato em breve.</p>
        <hr>
        <h3>Dados da sua mensagem:</h3>
        <p><strong>Assunto:</strong> ${sanitizedData.subject}</p>
        <p><strong>Mensagem:</strong></p>
        <p>${sanitizedData.message.replace(/\n/g, '<br>')}</p>
        <hr>
        <p>Atenciosamente,<br><strong>Equipa MD Soluções de TI</strong></p>
      `
    };

    // Enviar email para o cliente
    await transporter.sendMail(emailToClient);
    console.log(`✅ Email enviado para: ${process.env.CONTACT_EMAIL}`);

    // Enviar confirmação para o usuário
    await transporter.sendMail(emailToUser);
    console.log(`✅ Confirmação enviada para: ${sanitizedData.email}`);

    return res.status(200).json({
      success: true,
      message: 'Mensagem enviada com sucesso! Entraremos em contato em breve.'
    });

  } catch (error) {
    console.error('❌ Erro ao enviar email:', error);
    return res.status(500).json({
      success: false,
      message: 'Erro ao enviar mensagem. Tente novamente mais tarde.'
    });
  }
});

/* ========================================
   Tratamento de Erros
   ======================================== */

app.use((err, req, res, next) => {
  console.error('❌ Erro:', err);
  res.status(500).json({
    success: false,
    message: 'Erro no servidor. Tente novamente mais tarde.'
  });
});

// Rota 404
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Rota não encontrada'
  });
});

/* ========================================
   Iniciar Servidor
   ======================================== */

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`\n🚀 Servidor rodando em porta ${PORT}`);
  console.log(`📧 Email: ${process.env.EMAIL_USER}`);
  console.log(`📬 Destinatário: ${process.env.CONTACT_EMAIL}`);
  console.log(`\n✅ API pronta para receber requisições\n`);
});

module.exports = app;
