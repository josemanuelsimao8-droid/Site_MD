/* ========================================
   Configuração EmailJS
   ======================================== */

// Configurações do EmailJS - SUBSTITUA PELAS SUAS CREDENCIAIS
const EMAILJS_CONFIG = {
  PUBLIC_KEY: 'YOUR_PUBLIC_KEY', // Chave pública do EmailJS
  SERVICE_ID: 'YOUR_SERVICE_ID', // ID do serviço (Gmail, Outlook, etc.)
  TEMPLATE_ID: 'YOUR_TEMPLATE_ID' // ID do template de email
};

// Função para inicializar EmailJS
function initEmailJS() {
  if (typeof emailjs !== 'undefined') {
    emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);
    console.log('EmailJS inicializado com sucesso');
  } else {
    console.error('EmailJS não foi carregado corretamente.');
  }
}

// Função de teste (remova em produção)
function testEmailJS() {
  if (EMAILJS_CONFIG.PUBLIC_KEY === 'YOUR_PUBLIC_KEY') {
    console.warn('⚠️ EmailJS não está configurado. Siga as instruções no arquivo EMAILJS_SETUP.md');
    return false;
  }
  return true;
}

// Chamar inicialização quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', function() {
  initEmailJS();
  testEmailJS();
});