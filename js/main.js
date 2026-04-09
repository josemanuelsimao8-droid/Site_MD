/* ========================================
   TechConsult - JavaScript Principal
   ======================================== */

document.addEventListener('DOMContentLoaded', function() {
  // Inicializar componentes
  initMobileMenu();
  initHeroSlider();
  initTestimonialsCarousel();
  initThemeToggle();
  initScrollAnimations();
  initFAQ();
  initForms();
});

/* ========================================
   Hero Slider
   ======================================== */
function initHeroSlider() {
  const slider = document.querySelector('.hero-slider');
  const slides = Array.from(document.querySelectorAll('.hero-slide'));
  const titleEl = document.querySelector('.hero-title');
  const subtitleEl = document.querySelector('.hero-subtitle');
  const heroContent = document.querySelector('.hero-content');
  const dots = Array.from(document.querySelectorAll('.hero-dot'));
  if (!slider || slides.length === 0 || !titleEl || !subtitleEl || !heroContent || dots.length === 0) return;

  let current = 0;
  let intervalId;

  const updateContent = (index) => {
    const slide = slides[index];
    const title = slide.dataset.title;
    const subtitle = slide.dataset.subtitle;
    titleEl.textContent = title;
    subtitleEl.textContent = subtitle;

    slides.forEach((s, i) => s.classList.toggle('active', i === index));
    dots.forEach((d, i) => d.classList.toggle('active', i === index));

    heroContent.classList.remove('animate-slide');
    void heroContent.offsetWidth;
    heroContent.classList.add('animate-slide');
  };

  const nextSlide = () => {
    current = (current + 1) % slides.length;
    updateContent(current);
  };

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      current = Number(dot.dataset.index);
      updateContent(current);
      resetAutoplay();
    });
  });

  const startAutoplay = () => {
    intervalId = setInterval(nextSlide, 3000);
  };

  const stopAutoplay = () => {
    clearInterval(intervalId);
  };

  const resetAutoplay = () => {
    stopAutoplay();
    startAutoplay();
  };

  slider.addEventListener('mouseenter', stopAutoplay);
  slider.addEventListener('mouseleave', startAutoplay);

  updateContent(current);
  startAutoplay();
}

/* ========================================
   Menu Mobile
   ======================================== */
function initMobileMenu() {
  const menuBtn = document.querySelector('.btn-mobile-menu');
  const mobileMenu = document.querySelector('.mobile-menu');
  const menuIcon = menuBtn?.querySelector('i');
  
  if (!menuBtn || !mobileMenu) return;
  
  menuBtn.addEventListener('click', function() {
    const isOpen = mobileMenu.classList.toggle('active');
    
    // Trocar ícone
    if (menuIcon) {
      menuIcon.setAttribute('data-lucide', isOpen ? 'x' : 'menu');
      lucide.createIcons();
    }
    
    // Bloquear scroll do body
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });
  
  // Fechar menu ao clicar em link
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', function() {
      mobileMenu.classList.remove('active');
      document.body.style.overflow = '';
      if (menuIcon) {
        menuIcon.setAttribute('data-lucide', 'menu');
        lucide.createIcons();
      }
    });
  });
}

/* ========================================
   Animações de Scroll
   ======================================== */
function initScrollAnimations() {
  const elements = document.querySelectorAll('.fade-in');
  
  if (!elements.length) return;
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });
  
  elements.forEach(el => observer.observe(el));
}

/* ========================================
   FAQ Accordion
   ======================================== */
function initTestimonialsCarousel() {
  const carousel = document.querySelector('.testimonial-carousel');
  const items = Array.from(document.querySelectorAll('.testimonial'));
  const prevBtn = document.querySelector('.testimonial-control.prev');
  const nextBtn = document.querySelector('.testimonial-control.next');
  if (!carousel || items.length === 0) return;

  let currentIndex = 0;
  let intervalId = null;

  const updateItems = (index) => {
    items.forEach((item, i) => {
      item.classList.remove('active', 'inactive', 'current');
      if (i === index) {
        item.classList.add('active', 'current');
      } else {
        item.classList.add('inactive');
      }
    });
  };

  const next = () => {
    currentIndex = (currentIndex + 1) % items.length;
    updateItems(currentIndex);
  };

  const prev = () => {
    currentIndex = (currentIndex - 1 + items.length) % items.length;
    updateItems(currentIndex);
  };

  const startAutoplay = () => {
    clearInterval(intervalId);
    intervalId = setInterval(next, 5500);
  };

  const stopAutoplay = () => {
    clearInterval(intervalId);
  };

  prevBtn?.addEventListener('click', () => {
    prev();
    startAutoplay();
  });

  nextBtn?.addEventListener('click', () => {
    next();
    startAutoplay();
  });

  carousel.addEventListener('mouseenter', stopAutoplay);
  carousel.addEventListener('mouseleave', startAutoplay);

  updateItems(currentIndex);
  startAutoplay();
}

function initThemeToggle() {
  const toggleBtn = document.getElementById('theme-toggle');
  if (!toggleBtn) return;

  const saved = localStorage.getItem('site-theme');
  if (saved === 'dark') {
    document.body.classList.add('theme-dark');
    toggleBtn.textContent = 'Claro';
  } else {
    document.body.classList.remove('theme-dark');
    toggleBtn.textContent = 'Escuro';
  }

  toggleBtn.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('theme-dark');
    if (isDark) {
      localStorage.setItem('site-theme', 'dark');
      toggleBtn.textContent = 'Claro';
    } else {
      localStorage.setItem('site-theme', 'light');
      toggleBtn.textContent = 'Escuro';
    }
  });
}

function initFAQ() {
  const faqItems = document.querySelectorAll('.faq-item');
  
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question?.addEventListener('click', function() {
      // Fechar outros
      faqItems.forEach(other => {
        if (other !== item) {
          other.classList.remove('active');
        }
      });
      
      // Toggle atual
      item.classList.toggle('active');
    });
  });
}

/* ========================================
   Formulários
   ======================================== */
function initForms() {
  // Formulário de contato
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', handleContactForm);
  }
  
  // Formulário de login
  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', handleLoginForm);
  }
  
  // Formulário de registro
  const registerForm = document.getElementById('register-form');
  if (registerForm) {
    registerForm.addEventListener('submit', handleRegisterForm);
  }
  
  // Toggle senha visível
  document.querySelectorAll('.toggle-password').forEach(btn => {
    btn.addEventListener('click', function() {
      const input = this.parentElement.querySelector('input');
      const icon = this.querySelector('i');
      
      if (input.type === 'password') {
        input.type = 'text';
        icon?.setAttribute('data-lucide', 'eye-off');
      } else {
        input.type = 'password';
        icon?.setAttribute('data-lucide', 'eye');
      }
      
      lucide.createIcons();
    });
  });
}

function handleContactForm(e) {
  e.preventDefault();

  const form = e.target;
  const submitBtn = form.querySelector('button[type="submit"]');
  const originalText = submitBtn.textContent;

  // Validação adicional
  const name = form.querySelector('[name="name"]').value.trim();
  const email = form.querySelector('[name="email"]').value.trim();
  const subject = form.querySelector('[name="subject"]').value;
  const message = form.querySelector('[name="message"]').value.trim();

  if (!name || !email || !subject || !message) {
    showToast('Por favor, preencha todos os campos obrigatórios.', 'error');
    return;
  }

  // Validação de email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    showToast('Por favor, insira um endereço de e-mail válido.', 'error');
    return;
  }

  // Desabilitar botão
  submitBtn.disabled = true;
  submitBtn.textContent = 'Enviando...';

  // Dados para enviar à API
  const data = {
    name: name,
    email: email,
    phone: form.querySelector('[name="phone"]').value.trim(),
    company: form.querySelector('[name="company"]').value.trim(),
    subject: subject,
    message: message
  };

  // URL da API (configurar conforme necessário)
  const apiUrl = sessionStorage.getItem('apiUrl') || 'http://localhost:3001/api/contact';

  // Enviar para a API do backend
  fetch(apiUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    body: JSON.stringify(data),
    credentials: 'omit'
  })
  .then(response => {
    if (!response.ok) {
      throw new Error(`Erro HTTP: ${response.status}`);
    }
    return response.json();
  })
  .then(result => {
    if (result.success) {
      showToast('Mensagem enviada com sucesso! Entraremos em contato em breve.', 'success');
      form.reset();
    } else {
      throw new Error(result.message || 'Erro desconhecido');
    }
  })
  .catch(error => {
    console.error('Erro ao enviar:', error);
    showToast('Erro ao enviar mensagem. Tente novamente ou entre em contato diretamente pelo e-mail geral@madoitlda.co.ao', 'error');
  })
  .finally(() => {
    submitBtn.disabled = false;
    submitBtn.textContent = originalText;
  });
}

function handleLoginForm(e) {
  e.preventDefault();
  
  const form = e.target;
  const email = form.querySelector('[name="email"]').value;
  const password = form.querySelector('[name="password"]').value;
  
  if (!email || !password) {
    showToast('Por favor, preencha todos os campos.', 'error');
    return;
  }
  
  const submitBtn = form.querySelector('button[type="submit"]');
  submitBtn.disabled = true;
  submitBtn.textContent = 'Entrando...';
  
  // Simular login
  setTimeout(() => {
    showToast('Login realizado com sucesso!', 'success');
    // Redirecionar após login
    // window.location.href = 'index.html';
    submitBtn.disabled = false;
    submitBtn.textContent = 'Entrar';
  }, 1500);
}

function handleRegisterForm(e) {
  e.preventDefault();
  
  const form = e.target;
  const password = form.querySelector('[name="password"]').value;
  const terms = form.querySelector('[name="terms"]')?.checked;
  
  if (!terms) {
    showToast('Você precisa aceitar os termos.', 'error');
    return;
  }
  
  if (password.length < 6) {
    showToast('A senha deve ter pelo menos 6 caracteres.', 'error');
    return;
  }
  
  const submitBtn = form.querySelector('button[type="submit"]');
  submitBtn.disabled = true;
  submitBtn.textContent = 'Criando conta...';
  
  setTimeout(() => {
    showToast('Conta criada com sucesso!', 'success');
    submitBtn.disabled = false;
    submitBtn.textContent = 'Criar Conta';
    // window.location.href = 'login.html';
  }, 1500);
}

/* ========================================
   Toast Notifications
   ======================================== */
function showToast(message, type = 'info') {
  // Remover toast existente
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();
  
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <span>${message}</span>
    <button onclick="this.parentElement.remove()">&times;</button>
  `;
  
  // Estilos inline para o toast
  Object.assign(toast.style, {
    position: 'fixed',
    bottom: '20px',
    right: '20px',
    padding: '1rem 1.5rem',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    zIndex: '9999',
    animation: 'slideIn 0.3s ease',
    background: type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6',
    color: 'white',
    boxShadow: '0 10px 25px rgba(0,0,0,0.15)'
  });
  
  document.body.appendChild(toast);
  
  // Auto remover
  setTimeout(() => {
    toast.style.animation = 'slideOut 0.3s ease forwards';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

// Adicionar keyframes para animação
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from { transform: translateX(100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }
  @keyframes slideOut {
    from { transform: translateX(0); opacity: 1; }
    to { transform: translateX(100%); opacity: 0; }
  }
`;
document.head.appendChild(style);

/* ========================================
   Carrinho de Compras (localStorage)
   ======================================== */
const Cart = {
  items: JSON.parse(localStorage.getItem('cart') || '[]'),
  
  add(service) {
    const existing = this.items.find(item => item.id === service.id);
    if (existing) {
      existing.quantity++;
    } else {
      this.items.push({ ...service, quantity: 1 });
    }
    this.save();
    showToast(`${service.title} adicionado ao carrinho!`, 'success');
  },
  
  remove(serviceId) {
    this.items = this.items.filter(item => item.id !== serviceId);
    this.save();
  },
  
  clear() {
    this.items = [];
    this.save();
  },
  
  save() {
    localStorage.setItem('cart', JSON.stringify(this.items));
    this.updateUI();
  },
  
  getTotal() {
    return this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  },
  
  updateUI() {
    const countEl = document.querySelector('.cart-count');
    if (countEl) {
      const count = this.items.reduce((sum, item) => sum + item.quantity, 0);
      countEl.textContent = count;
      countEl.style.display = count > 0 ? 'flex' : 'none';
    }
  }
};

// Inicializar UI do carrinho
Cart.updateUI();

// Expor globalmente
window.Cart = Cart;
