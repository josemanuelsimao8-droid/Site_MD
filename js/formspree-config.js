/* ========================================
   Configuração Formspree
   ======================================== */

// Configurações do Formspree - SUBSTITUA PELA SUA FORM ID
const FORMSPREE_CONFIG = {
  FORM_ID: 'YOUR_FORM_ID', // ID do formulário do Formspree (ex: xxxxxx)
  REDIRECT_URL: null // URL para redirecionar após envio (opcional)
};

// Função para inicializar Formspree
function initFormspree() {
  if (typeof formspree !== 'undefined') {
    console.log('Formspree inicializado com sucesso');
  } else {
    console.error('Formspree não foi carregado corretamente.');
  }
}

// Função de teste (remova em produção)
function testFormspree() {
  if (FORMSPREE_CONFIG.FORM_ID === 'YOUR_FORM_ID') {
    console.warn('⚠️ Formspree não está configurado. Siga as instruções no arquivo FORMSPREE_SETUP.md');
    console.log('Para configurar:');
    console.log('1. Acesse https://formspree.io/');
    console.log('2. Crie um formulário com destinatário: geral@madoitlda.co.ao');
    console.log('3. Cole o FORM_ID aqui e no action do formulário em contato.html');
    return false;
  }
  console.log('✅ Formspree configurado corretamente');
  return true;
}

// Chamar inicialização quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', function() {
  initFormspree();
  testFormspree();
});