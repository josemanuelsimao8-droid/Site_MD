/* ========================================
   Performance Optimizations - JavaScript
   ======================================== */

// Sistema de otimizações de performance
const PerfOptimizations = (() => {
  return {
    // Debounce para eventos frequentes
    debounce(fn, delay) {
      let timeoutId;
      return function debounced(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => fn.apply(this, args), delay);
      };
    },

    // Throttle para scroll/resize
    throttle(fn, limit) {
      let inThrottle;
      return function throttled(...args) {
        if (!inThrottle) {
          fn.apply(this, args);
          inThrottle = true;
          setTimeout(() => inThrottle = false, limit);
        }
      };
    },

    // Lazy loading de imagens
    lazyLoadImages() {
      if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              const img = entry.target;
              img.src = img.dataset.src || img.src;
              img.classList.add('loaded');
              observer.unobserve(img);
            }
          });
        }, {
          rootMargin: '50px'
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
          imageObserver.observe(img);
        });
      }
    },

    // Preload críticas
    preloadCriticalResources() {
      const criticalAssets = [
        'css/style.css',
        'css/animations-3d.css',
        'js/main.js'
      ];

      criticalAssets.forEach(asset => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = asset.includes('.css') ? 'style' : 'script';
        link.href = asset;
        document.head.appendChild(link);
      });
    },

    // Otimizar renderização com requestAnimationFrame
    onScroll(callback) {
      let ticking = false;
      window.addEventListener('scroll', () => {
        if (!ticking) {
          window.requestAnimationFrame(() => {
            callback();
            ticking = false;
          });
          ticking = true;
        }
      }, { passive: true });
    },

    // Event delegation para reduzir listeners
    delegate(parent, event, selector, handler) {
      parent.addEventListener(event, (e) => {
        const target = e.target.closest(selector);
        if (target) {
          handler.call(target, e);
        }
      }, { passive: true });
    },

    // Visibility API para parar animações em abas inativas
    setupVisibilityOptimization() {
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          // Parar animações
          document.body.style.animationPlayState = 'paused';
          // Parar vídeos/gifs se houver
          document.querySelectorAll('video').forEach(v => v.pause());
        } else {
          // Retomar animações
          document.body.style.animationPlayState = 'running';
          document.querySelectorAll('video').forEach(v => v.play());
        }
      });
    },

    // Reduzir qualidade das imagens em conexão lenta
    adaptiveImageQuality() {
      if ('connection' in navigator) {
        const connection = navigator.connection;
        const isSlowConnection = connection.saveData || connection.effectiveType === '4g' || connection.effectiveType === '3g';
        
        if (isSlowConnection) {
          document.documentElement.style.setProperty('--image-quality', '0.7');
        }
      }
    },

    // Eliminar renderização desnecessária com CSS contain
    setupContainment() {
      document.head.insertAdjacentHTML('beforeend', `
        <style>
          .card, .service-card, .info-card, .resource-card {
            contain: layout style paint;
          }
          .hero-person, .partner-logo {
            contain: layout style paint;
          }
        </style>
      `);
    }
  };
})();

// Executar otimizações quando o DOM estiver pronto
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    PerfOptimizations.setupVisibilityOptimization();
    PerfOptimizations.adaptiveImageQuality();
    PerfOptimizations.setupContainment();
    PerfOptimizations.lazyLoadImages();
  });
} else {
  PerfOptimizations.setupVisibilityOptimization();
  PerfOptimizations.adaptiveImageQuality();
  PerfOptimizations.setupContainment();
  PerfOptimizations.lazyLoadImages();
}

/* ========================================
   Otimizações de Scroll Performance
   ======================================== */

// Usar passive listeners para scroll
document.addEventListener('scroll', () => {
  // Lógica de scroll aqui
}, { passive: true });

// Otimizar scroll animations com IntersectionObserver
const scrollAnimationsOptimized = () => {
  const elements = document.querySelectorAll('.fade-in, .resource-card, .info-card');
  
  if (!elements.length) return;
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Use requestAnimationFrame para melhor performance
        requestAnimationFrame(() => {
          entry.target.classList.add('visible');
        });
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });
  
  elements.forEach(el => observer.observe(el));
};

// Executar quando o DOM estiver pronto
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', scrollAnimationsOptimized);
} else {
  scrollAnimationsOptimized();
}

/* ========================================
   Event Delegation para Mobile Menu
   ======================================== */

const mobileMenuOptimized = () => {
  const menuBtn = document.querySelector('.btn-mobile-menu');
  const mobileMenu = document.querySelector('.mobile-menu');
  
  if (!menuBtn || !mobileMenu) return;
  
  // Single listener com delegation
  mobileMenu.addEventListener('click', (e) => {
    if (e.target.closest('a')) {
      mobileMenu.classList.remove('active');
      document.body.style.overflow = '';
      if (menuBtn.querySelector('i')) {
        menuBtn.querySelector('i').setAttribute('data-lucide', 'menu');
      }
    }
  }, { passive: true });
  
  menuBtn.addEventListener('click', function() {
    const isOpen = mobileMenu.classList.toggle('active');
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mobileMenuOptimized);
} else {
  mobileMenuOptimized();
}

/* ========================================
   Cached DOM Queries para melhor performance
   ======================================== */

// Cache de elementos frequentemente acessados
const DOMCache = {
  hero: null,
  slider: null,
  testimonials: null,
  
  init() {
    this.hero = document.querySelector('.hero');
    this.slider = document.querySelector('.hero-slider');
    this.testimonials = document.querySelectorAll('.testimonial');
  },
  
  get(selector) {
    if (!this[selector]) {
      this[selector] = document.querySelector(selector);
    }
    return this[selector];
  }
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    DOMCache.init();
  });
} else {
  DOMCache.init();
}

/* ========================================
   Reduzir Reflows/Repaints
   ======================================== */

// Batch DOM writes para reduzir reflows
const BatchDOM = (() => {
  let pending = [];
  let scheduled = false;

  return {
    schedule(fn) {
      pending.push(fn);
      if (!scheduled) {
        scheduled = true;
        requestAnimationFrame(() => {
          pending.forEach(fn => fn());
          pending = [];
          scheduled = false;
        });
      }
    }
  };
})();

/* ========================================
   Web Workers para cálculos pesados
   ======================================== */

// Se houver cálculos complexos, usar Web Workers
const useWebWorker = (code) => {
  const blob = new Blob([code], { type: 'application/javascript' });
  const worker = new Worker(URL.createObjectURL(blob));
  return worker;
};

/* ========================================
   Media Query Optimization
   ======================================== */

// Usar matchMedia para melhor performance
const mediaQueries = {
  mobile: window.matchMedia('(max-width: 767px)'),
  tablet: window.matchMedia('(max-width: 1023px)'),
  desktop: window.matchMedia('(min-width: 1024px)'),
  reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)')
};

// Respeitar preferência de reduzir movimento
if (mediaQueries.reducedMotion.matches) {
  document.documentElement.style.setProperty('--animation-duration', '0.01ms');
}

/* ========================================
   Performance Monitoring
   ======================================== */

const PerformanceMonitor = {
  metrics: {},
  
  mark(name) {
    if (performance.mark) {
      performance.mark(name);
    }
  },
  
  measure(name, startMark, endMark) {
    if (performance.measure) {
      try {
        performance.measure(name, startMark, endMark);
        const measure = performance.getEntriesByName(name)[0];
        this.metrics[name] = measure.duration;
        
        // Log em desenvolvimento
        if (process.env.NODE_ENV === 'development') {
          console.log(`${name}: ${measure.duration.toFixed(2)}ms`);
        }
      } catch (e) {
        console.warn('Performance measure failed:', e);
      }
    }
  }
};

// Medir Core Web Vitals
if ('PerformanceObserver' in window) {
  try {
    // Medir Cumulative Layout Shift (CLS)
    const clsObserver = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (!entry.hadRecentInput) {
          console.log('CLS:', entry.value);
        }
      }
    });
    clsObserver.observe({ type: 'layout-shift', buffered: true });
  } catch (e) {
    console.warn('CLS observer failed:', e);
  }
}

/* ========================================
   Cleanup e Garbage Collection
   ======================================== */

// Limpar recursos quando a página é descarregada
window.addEventListener('beforeunload', () => {
  // Limpar listeners
  // Limpar timers
  // Descarregar Web Workers
});

/* ========================================
   Export para uso externo
   ======================================== */

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    PerfOptimizations,
    DOMCache,
    BatchDOM,
    PerformanceMonitor
  };
}
