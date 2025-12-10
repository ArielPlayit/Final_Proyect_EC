// Sistema de Carrito de Compras (En Memoria)
// NO usar localStorage - datos en memoria durante la sesión

// Estado global del carrito
let cartItems = [];
let cartTotal = 0;
let cartCount = 0;

// Clase para item del carrito
class CartItem {
  constructor(product, quantity = 1) {
    this.id = product.id;
    this.name = product.name;
    this.brand = product.brand;
    this.price = product.price;
    this.image = product.images[0];
    this.quantity = quantity;
    this.prime = product.prime;
  }

  getSubtotal() {
    return this.price * this.quantity;
  }
}

// Función para añadir producto al carrito
function addToCart(product, quantity = 1) {
  // Verificar si el producto ya está en el carrito
  const existingItem = cartItems.find(item => item.id === product.id);
  
  if (existingItem) {
    // Si existe, incrementar la cantidad
    existingItem.quantity += quantity;
  } else {
    // Si no existe, crear nuevo item
    const newItem = new CartItem(product, quantity);
    cartItems.push(newItem);
  }
  
  updateCartUI();
  showAddToCartNotification(product);
  return true;
}

// Función para remover producto del carrito
function removeFromCart(productId) {
  const index = cartItems.findIndex(item => item.id === productId);
  
  if (index !== -1) {
    cartItems.splice(index, 1);
    updateCartUI();
    return true;
  }
  return false;
}

// Función para actualizar cantidad de un producto
function updateCartItemQuantity(productId, newQuantity) {
  const item = cartItems.find(item => item.id === productId);
  
  if (item) {
    if (newQuantity <= 0) {
      removeFromCart(productId);
    } else {
      item.quantity = parseInt(newQuantity);
      updateCartUI();
    }
    return true;
  }
  return false;
}

// Función para limpiar el carrito
function clearCart() {
  cartItems = [];
  updateCartUI();
}

// Función para obtener el total del carrito
function getCartTotal() {
  return cartItems.reduce((total, item) => total + item.getSubtotal(), 0);
}

// Función para obtener el subtotal (sin envío)
function getCartSubtotal() {
  return getCartTotal();
}

// Función para calcular el envío
function getShippingCost() {
  // Envío gratis si hay productos Prime o si el total > $35
  const hasPrime = cartItems.some(item => item.prime);
  const total = getCartSubtotal();
  
  if (hasPrime || total > 35) {
    return 0;
  }
  return 5.99;
}

// Función para obtener el número de items en el carrito
function getCartCount() {
  return cartItems.reduce((count, item) => count + item.quantity, 0);
}

// Función para actualizar la UI del carrito
function updateCartUI() {
  // Actualizar contador en el header
  const cartCountElements = document.querySelectorAll('.cart-count');
  const count = getCartCount();
  
  cartCountElements.forEach(element => {
    element.textContent = count;
    if (count > 0) {
      element.style.display = 'flex';
    } else {
      element.style.display = 'none';
    }
  });
  
  // Si estamos en la página del carrito, actualizar la lista
  if (document.getElementById('cart-items-container')) {
    renderCartPage();
  }
}

// Función para renderizar la página del carrito
function renderCartPage() {
  const container = document.getElementById('cart-items-container');
  const summarySubtotal = document.getElementById('summary-subtotal');
  const summaryShipping = document.getElementById('summary-shipping');
  const summaryTotal = document.getElementById('summary-total');
  
  if (!container) return;
  
  // Si el carrito está vacío
  if (cartItems.length === 0) {
    container.innerHTML = `
      <div class="empty-cart">
        <i class="cart-icon">🛒</i>
        <h2>Tu carrito está vacío</h2>
        <p>¡Agrega productos para comenzar a comprar!</p>
        <a href="../index.html" class="btn btn-primary">Continuar Comprando</a>
      </div>
    `;
    
    if (summarySubtotal) summarySubtotal.textContent = '$0.00';
    if (summaryShipping) summaryShipping.textContent = '$0.00';
    if (summaryTotal) summaryTotal.textContent = '$0.00';
    return;
  }
  
  // Renderizar items del carrito
  container.innerHTML = cartItems.map(item => `
    <div class="cart-item" data-product-id="${item.id}">
      <div class="cart-item-image">
        <img src="${item.image}" alt="${item.name}">
      </div>
      <div class="cart-item-details">
        <h3 class="cart-item-name">${item.name}</h3>
        <p class="cart-item-brand">${item.brand}</p>
        ${item.prime ? '<span class="prime-badge"><i>✓</i> Prime</span>' : ''}
        <p class="cart-item-availability" style="color: #067D62;">En stock</p>
        <button class="btn-link btn-remove" onclick="removeFromCart(${item.id})">
          Eliminar
        </button>
      </div>
      <div class="cart-item-quantity">
        <label for="qty-${item.id}">Cantidad:</label>
        <select id="qty-${item.id}" class="quantity-select" onchange="updateCartItemQuantity(${item.id}, this.value)">
          ${[1,2,3,4,5,6,7,8,9,10].map(num => `
            <option value="${num}" ${item.quantity === num ? 'selected' : ''}>${num}</option>
          `).join('')}
        </select>
      </div>
      <div class="cart-item-price">
        <p class="item-price">$${item.price.toFixed(2)}</p>
        <p class="item-subtotal">Subtotal: <strong>$${item.getSubtotal().toFixed(2)}</strong></p>
      </div>
    </div>
  `).join('');
  
  // Actualizar resumen
  const subtotal = getCartSubtotal();
  const shipping = getShippingCost();
  const total = subtotal + shipping;
  
  if (summarySubtotal) summarySubtotal.textContent = `$${subtotal.toFixed(2)}`;
  if (summaryShipping) {
    summaryShipping.textContent = shipping === 0 ? 'GRATIS' : `$${shipping.toFixed(2)}`;
    summaryShipping.style.color = shipping === 0 ? '#067D62' : '#0F1111';
  }
  if (summaryTotal) summaryTotal.textContent = `$${total.toFixed(2)}`;
}

// Función para mostrar notificación al añadir al carrito
function showAddToCartNotification(product) {
  // Crear elemento de notificación
  const notification = document.createElement('div');
  notification.className = 'cart-notification';
  notification.innerHTML = `
    <div class="notification-content">
      <i class="check-icon">✓</i>
      <div class="notification-text">
        <strong>Añadido al carrito</strong>
        <p>${product.name}</p>
      </div>
    </div>
  `;
  
  document.body.appendChild(notification);
  
  // Mostrar con animación
  setTimeout(() => notification.classList.add('show'), 10);
  
  // Remover después de 3 segundos
  setTimeout(() => {
    notification.classList.remove('show');
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// Función para aplicar código promocional
function applyPromoCode(code) {
  const validCodes = {
    'CYBERUCI25': 0.25, // 25% descuento
    'WELCOME10': 0.10,  // 10% descuento
    'FREESHIP': 0       // Envío gratis (se maneja aparte)
  };
  
  const upperCode = code.toUpperCase();
  
  if (validCodes.hasOwnProperty(upperCode)) {
    return {
      valid: true,
      code: upperCode,
      discount: validCodes[upperCode]
    };
  }
  
  return {
    valid: false,
    message: 'Código promocional no válido'
  };
}

// Función para calcular total con descuento
function calculateTotalWithDiscount(promoCode) {
  const subtotal = getCartSubtotal();
  let shipping = getShippingCost();
  let discount = 0;
  
  if (promoCode && promoCode.valid) {
    if (promoCode.code === 'FREESHIP') {
      shipping = 0;
    } else {
      discount = subtotal * promoCode.discount;
    }
  }
  
  return {
    subtotal: subtotal,
    discount: discount,
    shipping: shipping,
    total: subtotal - discount + shipping
  };
}

// Función para obtener items del carrito
function getCartItems() {
  return cartItems;
}

// Función para verificar si el carrito tiene items
function hasItems() {
  return cartItems.length > 0;
}

// Event Listener para cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
  // Actualizar UI del carrito al cargar la página
  updateCartUI();
  
  // Si estamos en la página del carrito, renderizar
  if (document.getElementById('cart-items-container')) {
    renderCartPage();
  }
  
  // Handler para código promocional
  const promoForm = document.getElementById('promo-form');
  if (promoForm) {
    promoForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const input = document.getElementById('promo-code-input');
      const code = input.value.trim();
      
      if (code) {
        const result = applyPromoCode(code);
        const messageEl = document.getElementById('promo-message');
        
        if (result.valid) {
          messageEl.textContent = `✓ Código "${result.code}" aplicado`;
          messageEl.style.color = '#067D62';
          
          // Recalcular totales
          const totals = calculateTotalWithDiscount(result);
          document.getElementById('summary-subtotal').textContent = `$${totals.subtotal.toFixed(2)}`;
          
          if (totals.discount > 0) {
            const discountRow = document.getElementById('discount-row') || createDiscountRow();
            document.getElementById('discount-amount').textContent = `-$${totals.discount.toFixed(2)}`;
            discountRow.style.display = 'flex';
          }
          
          document.getElementById('summary-shipping').textContent = 
            totals.shipping === 0 ? 'GRATIS' : `$${totals.shipping.toFixed(2)}`;
          document.getElementById('summary-total').textContent = `$${totals.total.toFixed(2)}`;
        } else {
          messageEl.textContent = result.message;
          messageEl.style.color = '#C40000';
        }
      }
    });
  }
});

// Helper para crear fila de descuento
function createDiscountRow() {
  const summaryDiv = document.querySelector('.cart-summary-details');
  const discountRow = document.createElement('div');
  discountRow.id = 'discount-row';
  discountRow.className = 'summary-row';
  discountRow.style.display = 'none';
  discountRow.innerHTML = `
    <span>Descuento:</span>
    <span id="discount-amount" style="color: #067D62;">-$0.00</span>
  `;
  
  // Insertar antes del total
  const totalRow = summaryDiv.querySelector('.summary-row-total');
  summaryDiv.insertBefore(discountRow, totalRow);
  
  return discountRow;
}
