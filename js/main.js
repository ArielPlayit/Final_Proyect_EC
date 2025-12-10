// JavaScript Principal - Funcionalidades Generales

// Variables globales
let currentUser = null;
let isMenuOpen = false;
let searchTimeout = null;

// Inicialización al cargar el DOM
document.addEventListener('DOMContentLoaded', function() {
  initializeHeader();
  initializeSearch();
  initializeMobileMenu();
  initializeModals();
  initializeTabs();
  initializeAccordions();
  initializeImageGallery();
  initializeCountdownTimer();
  initializeChatWidget();
  loadUserSession();
});

// Inicializar header interactivo
function initializeHeader() {
  // Sticky header
  const header = document.querySelector('.header');
  if (header) {
    window.addEventListener('scroll', function() {
      if (window.scrollY > 100) {
        header.classList.add('sticky');
      } else {
        header.classList.remove('sticky');
      }
    });
  }
  
  // Dropdown de categorías
  const categoriesBtn = document.getElementById('categories-btn');
  const categoriesDropdown = document.getElementById('categories-dropdown');
  
  if (categoriesBtn && categoriesDropdown) {
    categoriesBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      categoriesDropdown.classList.toggle('show');
    });
    
    document.addEventListener('click', function() {
      categoriesDropdown.classList.remove('show');
    });
  }
  
  // Dropdown de cuenta
  const accountBtn = document.getElementById('account-btn');
  const accountDropdown = document.getElementById('account-dropdown');
  
  if (accountBtn && accountDropdown) {
    accountBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      accountDropdown.classList.toggle('show');
    });
    
    document.addEventListener('click', function() {
      accountDropdown.classList.remove('show');
    });
  }
}

// Inicializar búsqueda
function initializeSearch() {
  const searchInput = document.getElementById('search-input');
  const searchBtn = document.getElementById('search-btn');
  const searchSuggestions = document.getElementById('search-suggestions');
  
  if (searchInput) {
    // Búsqueda con sugerencias
    searchInput.addEventListener('input', function() {
      clearTimeout(searchTimeout);
      const query = this.value.trim();
      
      if (query.length >= 2) {
        searchTimeout = setTimeout(() => {
          showSearchSuggestions(query);
        }, 300);
      } else {
        hideSearchSuggestions();
      }
    });
    
    // Ejecutar búsqueda al presionar Enter
    searchInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        executeSearch(this.value);
      }
    });
  }
  
  if (searchBtn) {
    searchBtn.addEventListener('click', function() {
      if (searchInput) {
        executeSearch(searchInput.value);
      }
    });
  }
  
  // Cerrar sugerencias al hacer clic fuera
  document.addEventListener('click', function(e) {
    if (searchSuggestions && !searchInput.contains(e.target)) {
      hideSearchSuggestions();
    }
  });
}

// Mostrar sugerencias de búsqueda
function showSearchSuggestions(query) {
  const suggestions = searchProducts(query).slice(0, 5);
  const container = document.getElementById('search-suggestions');
  
  if (!container || suggestions.length === 0) return;
  
  container.innerHTML = suggestions.map(product => `
    <a href="pages/product.html?id=${product.id}" class="search-suggestion-item">
      <img src="${product.images[0]}" alt="${product.name}">
      <div class="suggestion-info">
        <p class="suggestion-name">${highlightText(product.name, query)}</p>
        <p class="suggestion-price">$${product.price.toFixed(2)}</p>
      </div>
    </a>
  `).join('');
  
  container.style.display = 'block';
}

// Ocultar sugerencias
function hideSearchSuggestions() {
  const container = document.getElementById('search-suggestions');
  if (container) {
    container.style.display = 'none';
  }
}

// Resaltar texto coincidente
function highlightText(text, query) {
  const regex = new RegExp(`(${query})`, 'gi');
  return text.replace(regex, '<strong>$1</strong>');
}

// Ejecutar búsqueda
function executeSearch(query) {
  if (query.trim()) {
    window.location.href = `pages/category.html?search=${encodeURIComponent(query)}`;
  }
}

// Inicializar menú móvil
function initializeMobileMenu() {
  const menuToggle = document.getElementById('mobile-menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuClose = document.getElementById('mobile-menu-close');
  
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', function() {
      mobileMenu.classList.add('active');
      document.body.style.overflow = 'hidden';
      isMenuOpen = true;
    });
  }
  
  if (menuClose && mobileMenu) {
    menuClose.addEventListener('click', function() {
      mobileMenu.classList.remove('active');
      document.body.style.overflow = '';
      isMenuOpen = false;
    });
  }
  
  // Cerrar al hacer clic en el overlay
  if (mobileMenu) {
    mobileMenu.addEventListener('click', function(e) {
      if (e.target === mobileMenu) {
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
        isMenuOpen = false;
      }
    });
  }
}

// Inicializar modales
function initializeModals() {
  const modalTriggers = document.querySelectorAll('[data-modal]');
  
  modalTriggers.forEach(trigger => {
    trigger.addEventListener('click', function(e) {
      e.preventDefault();
      const modalId = this.dataset.modal;
      openModal(modalId);
    });
  });
  
  // Botones de cerrar modal
  const closeButtons = document.querySelectorAll('.modal-close');
  closeButtons.forEach(btn => {
    btn.addEventListener('click', function() {
      const modal = this.closest('.modal');
      if (modal) {
        closeModal(modal.id);
      }
    });
  });
  
  // Cerrar al hacer clic en el overlay
  const modals = document.querySelectorAll('.modal');
  modals.forEach(modal => {
    modal.addEventListener('click', function(e) {
      if (e.target === modal) {
        closeModal(modal.id);
      }
    });
  });
  
  // Cerrar con tecla ESC
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      const activeModal = document.querySelector('.modal.active');
      if (activeModal) {
        closeModal(activeModal.id);
      }
    }
  });
}

// Abrir modal
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

// Cerrar modal
function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// Inicializar tabs
function initializeTabs() {
  const tabButtons = document.querySelectorAll('.tab-button');
  
  tabButtons.forEach(button => {
    button.addEventListener('click', function() {
      const tabGroup = this.closest('.tabs');
      const targetId = this.dataset.tab;
      
      // Remover active de todos los botones y contenidos del grupo
      tabGroup.querySelectorAll('.tab-button').forEach(btn => {
        btn.classList.remove('active');
      });
      
      tabGroup.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
      });
      
      // Activar botón y contenido seleccionado
      this.classList.add('active');
      const targetContent = document.getElementById(targetId);
      if (targetContent) {
        targetContent.classList.add('active');
      }
    });
  });
}

// Inicializar acordeones
function initializeAccordions() {
  const accordionHeaders = document.querySelectorAll('.accordion-header');
  
  accordionHeaders.forEach(header => {
    header.addEventListener('click', function() {
      const item = this.parentElement;
      const wasActive = item.classList.contains('active');
      
      // Cerrar todos los acordeones del mismo grupo
      const accordionGroup = item.closest('.accordion');
      if (accordionGroup) {
        accordionGroup.querySelectorAll('.accordion-item').forEach(i => {
          i.classList.remove('active');
        });
      }
      
      // Toggle el actual
      if (!wasActive) {
        item.classList.add('active');
      }
    });
  });
}

// Inicializar galería de imágenes
function initializeImageGallery() {
  const mainImage = document.getElementById('product-main-image');
  const thumbnails = document.querySelectorAll('.thumbnail-image');
  
  if (mainImage && thumbnails.length > 0) {
    thumbnails.forEach(thumb => {
      thumb.addEventListener('click', function() {
        // Remover active de todos
        thumbnails.forEach(t => t.classList.remove('active'));
        
        // Activar el seleccionado
        this.classList.add('active');
        
        // Cambiar imagen principal
        mainImage.src = this.dataset.image;
      });
    });
    
    // Zoom en hover (opcional)
    mainImage.addEventListener('mousemove', function(e) {
      const rect = this.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      this.style.transformOrigin = `${x}% ${y}%`;
    });
  }
}

// Inicializar temporizador de cuenta regresiva
function initializeCountdownTimer() {
  const timerElement = document.getElementById('countdown-timer');
  if (!timerElement) return;
  
  // Establecer fecha objetivo (24 horas desde ahora)
  const targetDate = new Date();
  targetDate.setHours(targetDate.getHours() + 24);
  
  function updateTimer() {
    const now = new Date().getTime();
    const distance = targetDate - now;
    
    if (distance < 0) {
      timerElement.innerHTML = '<span class="timer-expired">¡Oferta terminada!</span>';
      return;
    }
    
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);
    
    timerElement.innerHTML = `
      <div class="timer-unit">
        <span class="timer-value">${String(hours).padStart(2, '0')}</span>
        <span class="timer-label">horas</span>
      </div>
      <div class="timer-separator">:</div>
      <div class="timer-unit">
        <span class="timer-value">${String(minutes).padStart(2, '0')}</span>
        <span class="timer-label">min</span>
      </div>
      <div class="timer-separator">:</div>
      <div class="timer-unit">
        <span class="timer-value">${String(seconds).padStart(2, '0')}</span>
        <span class="timer-label">seg</span>
      </div>
    `;
  }
  
  updateTimer();
  setInterval(updateTimer, 1000);
}

// Inicializar widget de chat
function initializeChatWidget() {
  const chatBtn = document.getElementById('chat-widget-btn');
  const chatWindow = document.getElementById('chat-window');
  const chatClose = document.getElementById('chat-close');
  const chatForm = document.getElementById('chat-form');
  const chatMessages = document.getElementById('chat-messages');
  const chatInput = document.getElementById('chat-input');
  
  if (chatBtn && chatWindow) {
    chatBtn.addEventListener('click', function() {
      chatWindow.classList.toggle('active');
      if (chatWindow.classList.contains('active')) {
        chatInput?.focus();
      }
    });
  }
  
  if (chatClose && chatWindow) {
    chatClose.addEventListener('click', function() {
      chatWindow.classList.remove('active');
    });
  }
  
  if (chatForm && chatMessages && chatInput) {
    // Mensaje de bienvenida
    addChatMessage('¡Hola! ¿En qué puedo ayudarte hoy?', 'bot');
    
    chatForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const message = chatInput.value.trim();
      
      if (message) {
        // Añadir mensaje del usuario
        addChatMessage(message, 'user');
        chatInput.value = '';
        
        // Simular respuesta del bot
        setTimeout(() => {
          const response = generateBotResponse(message);
          addChatMessage(response, 'bot');
        }, 1000);
      }
    });
  }
}

// Añadir mensaje al chat
function addChatMessage(message, sender) {
  const chatMessages = document.getElementById('chat-messages');
  if (!chatMessages) return;
  
  const messageEl = document.createElement('div');
  messageEl.className = `chat-message chat-message-${sender}`;
  messageEl.innerHTML = `
    <div class="message-content">${message}</div>
    <div class="message-time">${new Date().toLocaleTimeString('es-ES', {hour: '2-digit', minute: '2-digit'})}</div>
  `;
  
  chatMessages.appendChild(messageEl);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Generar respuesta del bot (simulada)
function generateBotResponse(message) {
  const lowerMessage = message.toLowerCase();
  
  if (lowerMessage.includes('envío') || lowerMessage.includes('envio')) {
    return '¡Ofrecemos envío gratis en todos los productos Prime! Para otros productos, el envío es gratis en pedidos superiores a $35.';
  } else if (lowerMessage.includes('devolución') || lowerMessage.includes('devolucion') || lowerMessage.includes('retorno')) {
    return 'Tenemos una política de devolución de 30 días. Puedes devolver cualquier producto en su estado original para un reembolso completo.';
  } else if (lowerMessage.includes('pago') || lowerMessage.includes('tarjeta')) {
    return 'Aceptamos todas las tarjetas de crédito y débito principales. Tu información está completamente segura con nosotros.';
  } else if (lowerMessage.includes('rastreo') || lowerMessage.includes('seguimiento') || lowerMessage.includes('pedido')) {
    return 'Puedes rastrear tu pedido desde "Mi Cuenta" > "Mis Pedidos". Recibirás un número de seguimiento por email una vez que tu pedido sea enviado.';
  } else if (lowerMessage.includes('hola') || lowerMessage.includes('ayuda')) {
    return '¡Hola! Estoy aquí para ayudarte. Puedo responder preguntas sobre envíos, devoluciones, pagos y más. ¿En qué te puedo ayudar?';
  } else {
    return 'Gracias por tu mensaje. Un representante se pondrá en contacto contigo pronto. Mientras tanto, puedes visitar nuestra sección de Ayuda para respuestas inmediatas.';
  }
}

// Cargar sesión de usuario (simulada)
function loadUserSession() {
  // Simulación - en producción real usarías autenticación real
  const userLoggedIn = false; // Cambiar según estado de login
  
  if (userLoggedIn) {
    currentUser = {
      name: 'Usuario',
      email: 'usuario@example.com'
    };
    updateUserUI();
  }
}

// Actualizar UI de usuario
function updateUserUI() {
  const accountBtn = document.getElementById('account-btn');
  if (accountBtn && currentUser) {
    accountBtn.innerHTML = `
      <i>👤</i>
      <div class="account-info">
        <span class="account-greeting">Hola, ${currentUser.name}</span>
        <span class="account-label">Mi Cuenta</span>
      </div>
    `;
  }
}

// Funciones de utilidad
function formatPrice(price) {
  return `$${price.toFixed(2)}`;
}

function formatDate(date) {
  return new Date(date).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}

// Exportar funciones globales
window.openModal = openModal;
window.closeModal = closeModal;
window.scrollToTop = scrollToTop;
