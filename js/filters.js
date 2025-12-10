// Sistema de Filtros y Ordenamiento de Productos

// Estado de filtros actual
let currentFilters = {
  category: null,
  minPrice: null,
  maxPrice: null,
  brands: [],
  minRating: null,
  inStock: false,
  prime: false,
  searchQuery: ''
};

let currentSort = 'default';
let currentPage = 1;
const ITEMS_PER_PAGE = 12;

// Función para aplicar filtros
function applyFilters() {
  let filteredProducts = filterProducts(currentFilters);
  
  // Aplicar ordenamiento
  filteredProducts = sortProducts(filteredProducts, currentSort);
  
  return filteredProducts;
}

// Función para actualizar la visualización de productos
function updateProductDisplay() {
  const filteredProducts = applyFilters();
  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  
  // Calcular productos para la página actual
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const pageProducts = filteredProducts.slice(startIndex, endIndex);
  
  // Renderizar productos
  renderProducts(pageProducts);
  
  // Actualizar contador de resultados
  updateResultsCount(filteredProducts.length);
  
  // Actualizar paginación
  updatePagination(currentPage, totalPages);
}

// Función para renderizar productos en el grid
function renderProducts(products) {
  const container = document.getElementById('products-grid');
  if (!container) return;
  
  if (products.length === 0) {
    container.innerHTML = `
      <div class="no-results">
        <i class="search-icon">🔍</i>
        <h3>No se encontraron productos</h3>
        <p>Intenta ajustar tus filtros o búsqueda</p>
      </div>
    `;
    return;
  }
  
  container.innerHTML = products.map(product => createProductCard(product)).join('');
}

// Función para crear tarjeta de producto
function createProductCard(product) {
  const discount = product.oldPrice 
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100) 
    : 0;
  
  return `
    <div class="product-card" data-product-id="${product.id}">
      ${discount > 0 ? `<div class="product-badge discount">-${discount}%</div>` : ''}
      ${product.prime ? '<div class="product-badge prime">Prime</div>' : ''}
      
      <a href="product.html?id=${product.id}" class="product-image">
        <img src="${product.images[0]}" alt="${product.name}" loading="lazy">
      </a>
      
      <div class="product-info">
        <a href="product.html?id=${product.id}" class="product-name">${product.name}</a>
        <p class="product-brand">${product.brand}</p>
        
        <div class="product-rating">
          ${generateStarRating(product.rating)}
          <span class="rating-count">(${product.reviews.toLocaleString()})</span>
        </div>
        
        <div class="product-price">
          <span class="price-current">$${product.price.toFixed(2)}</span>
          ${product.oldPrice ? `<span class="price-old">$${product.oldPrice.toFixed(2)}</span>` : ''}
        </div>
        
        ${product.inStock 
          ? '<p class="stock-status in-stock">En stock</p>' 
          : '<p class="stock-status out-of-stock">Agotado</p>'
        }
        
        <button class="btn btn-primary btn-add-cart" onclick="handleAddToCart(${product.id})">
          <i>🛒</i> Añadir al carrito
        </button>
      </div>
    </div>
  `;
}

// Función para generar estrellas de rating
function generateStarRating(rating) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
  
  let stars = '';
  
  // Estrellas llenas
  for (let i = 0; i < fullStars; i++) {
    stars += '<i class="star star-full">★</i>';
  }
  
  // Media estrella
  if (hasHalfStar) {
    stars += '<i class="star star-half">★</i>';
  }
  
  // Estrellas vacías
  for (let i = 0; i < emptyStars; i++) {
    stars += '<i class="star star-empty">☆</i>';
  }
  
  return `<div class="stars">${stars}<span class="rating-value">${rating}</span></div>`;
}

// Función para actualizar contador de resultados
function updateResultsCount(count) {
  const countElement = document.getElementById('results-count');
  if (countElement) {
    countElement.textContent = `${count} resultado${count !== 1 ? 's' : ''}`;
  }
}

// Función para actualizar paginación
function updatePagination(current, total) {
  const paginationContainer = document.getElementById('pagination');
  if (!paginationContainer || total <= 1) {
    if (paginationContainer) paginationContainer.style.display = 'none';
    return;
  }
  
  paginationContainer.style.display = 'flex';
  
  let paginationHTML = '';
  
  // Botón anterior
  paginationHTML += `
    <button class="pagination-btn ${current === 1 ? 'disabled' : ''}" 
            onclick="changePage(${current - 1})" 
            ${current === 1 ? 'disabled' : ''}>
      ← Anterior
    </button>
  `;
  
  // Números de página
  const maxButtons = 7;
  let startPage = Math.max(1, current - Math.floor(maxButtons / 2));
  let endPage = Math.min(total, startPage + maxButtons - 1);
  
  if (endPage - startPage < maxButtons - 1) {
    startPage = Math.max(1, endPage - maxButtons + 1);
  }
  
  if (startPage > 1) {
    paginationHTML += `<button class="pagination-btn" onclick="changePage(1)">1</button>`;
    if (startPage > 2) {
      paginationHTML += `<span class="pagination-ellipsis">...</span>`;
    }
  }
  
  for (let i = startPage; i <= endPage; i++) {
    paginationHTML += `
      <button class="pagination-btn ${i === current ? 'active' : ''}" 
              onclick="changePage(${i})">
        ${i}
      </button>
    `;
  }
  
  if (endPage < total) {
    if (endPage < total - 1) {
      paginationHTML += `<span class="pagination-ellipsis">...</span>`;
    }
    paginationHTML += `<button class="pagination-btn" onclick="changePage(${total})">${total}</button>`;
  }
  
  // Botón siguiente
  paginationHTML += `
    <button class="pagination-btn ${current === total ? 'disabled' : ''}" 
            onclick="changePage(${current + 1})"
            ${current === total ? 'disabled' : ''}>
      Siguiente →
    </button>
  `;
  
  paginationContainer.innerHTML = paginationHTML;
}

// Función para cambiar de página
function changePage(page) {
  const filteredProducts = applyFilters();
  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  
  if (page < 1 || page > totalPages) return;
  
  currentPage = page;
  updateProductDisplay();
  
  // Scroll al inicio de la lista de productos
  const grid = document.getElementById('products-grid');
  if (grid) {
    grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

// Función para manejar cambios en filtros
function handleFilterChange() {
  currentPage = 1; // Resetear a primera página
  updateProductDisplay();
  updateActiveFilters();
}

// Función para actualizar filtros activos
function updateActiveFilters() {
  const container = document.getElementById('active-filters');
  if (!container) return;
  
  const activeFilters = [];
  
  if (currentFilters.category) {
    activeFilters.push({
      label: `Categoría: ${currentFilters.category}`,
      key: 'category'
    });
  }
  
  if (currentFilters.minPrice || currentFilters.maxPrice) {
    const min = currentFilters.minPrice || 0;
    const max = currentFilters.maxPrice || '∞';
    activeFilters.push({
      label: `Precio: $${min} - $${max}`,
      key: 'price'
    });
  }
  
  currentFilters.brands.forEach(brand => {
    activeFilters.push({
      label: `Marca: ${brand}`,
      key: 'brand',
      value: brand
    });
  });
  
  if (currentFilters.minRating) {
    activeFilters.push({
      label: `${currentFilters.minRating}+ estrellas`,
      key: 'rating'
    });
  }
  
  if (currentFilters.prime) {
    activeFilters.push({
      label: 'Prime',
      key: 'prime'
    });
  }
  
  if (currentFilters.inStock) {
    activeFilters.push({
      label: 'En stock',
      key: 'inStock'
    });
  }
  
  if (activeFilters.length === 0) {
    container.style.display = 'none';
    return;
  }
  
  container.style.display = 'flex';
  container.innerHTML = activeFilters.map(filter => `
    <div class="filter-tag">
      <span>${filter.label}</span>
      <button onclick="removeFilter('${filter.key}', '${filter.value || ''}')" class="filter-remove">×</button>
    </div>
  `).join('') + `
    <button onclick="clearAllFilters()" class="btn-link">Limpiar todo</button>
  `;
}

// Función para remover un filtro
function removeFilter(key, value) {
  switch(key) {
    case 'category':
      currentFilters.category = null;
      break;
    case 'price':
      currentFilters.minPrice = null;
      currentFilters.maxPrice = null;
      break;
    case 'brand':
      currentFilters.brands = currentFilters.brands.filter(b => b !== value);
      break;
    case 'rating':
      currentFilters.minRating = null;
      break;
    case 'prime':
      currentFilters.prime = false;
      break;
    case 'inStock':
      currentFilters.inStock = false;
      break;
  }
  
  handleFilterChange();
}

// Función para limpiar todos los filtros
function clearAllFilters() {
  currentFilters = {
    category: null,
    minPrice: null,
    maxPrice: null,
    brands: [],
    minRating: null,
    inStock: false,
    prime: false,
    searchQuery: currentFilters.searchQuery // Mantener búsqueda
  };
  
  // Resetear controles de UI
  const form = document.getElementById('filters-form');
  if (form) {
    form.reset();
  }
  
  handleFilterChange();
}

// Función para manejar búsqueda
function handleSearch(query) {
  currentFilters.searchQuery = query;
  currentPage = 1;
  
  let results;
  if (query.trim()) {
    results = searchProducts(query);
  } else {
    results = getAllProducts();
  }
  
  // Aplicar otros filtros sobre los resultados de búsqueda
  results = filterProducts({...currentFilters, searchQuery: ''});
  results = sortProducts(results, currentSort);
  
  renderProducts(results);
  updateResultsCount(results.length);
}

// Event listeners para inicializar filtros
document.addEventListener('DOMContentLoaded', function() {
  // Inicializar display de productos
  updateProductDisplay();
  
  // Setup sort dropdown
  const sortSelect = document.getElementById('sort-select');
  if (sortSelect) {
    sortSelect.addEventListener('change', function() {
      currentSort = this.value;
      updateProductDisplay();
    });
  }
  
  // Setup price range
  const priceMin = document.getElementById('price-min');
  const priceMax = document.getElementById('price-max');
  
  if (priceMin && priceMax) {
    const applyPriceFilter = () => {
      currentFilters.minPrice = priceMin.value ? parseFloat(priceMin.value) : null;
      currentFilters.maxPrice = priceMax.value ? parseFloat(priceMax.value) : null;
      handleFilterChange();
    };
    
    priceMin.addEventListener('change', applyPriceFilter);
    priceMax.addEventListener('change', applyPriceFilter);
  }
  
  // Setup brand checkboxes
  const brandCheckboxes = document.querySelectorAll('input[name="brand"]');
  brandCheckboxes.forEach(checkbox => {
    checkbox.addEventListener('change', function() {
      if (this.checked) {
        currentFilters.brands.push(this.value);
      } else {
        currentFilters.brands = currentFilters.brands.filter(b => b !== this.value);
      }
      handleFilterChange();
    });
  });
  
  // Setup rating filter
  const ratingSelect = document.getElementById('rating-filter');
  if (ratingSelect) {
    ratingSelect.addEventListener('change', function() {
      currentFilters.minRating = this.value ? parseFloat(this.value) : null;
      handleFilterChange();
    });
  }
  
  // Setup availability checkboxes
  const inStockCheckbox = document.getElementById('in-stock');
  if (inStockCheckbox) {
    inStockCheckbox.addEventListener('change', function() {
      currentFilters.inStock = this.checked;
      handleFilterChange();
    });
  }
  
  const primeCheckbox = document.getElementById('prime-only');
  if (primeCheckbox) {
    primeCheckbox.addEventListener('change', function() {
      currentFilters.prime = this.checked;
      handleFilterChange();
    });
  }
});

// Función helper para añadir al carrito desde card
function handleAddToCart(productId) {
  const product = getProductById(productId);
  if (product) {
    addToCart(product, 1);
  }
}
