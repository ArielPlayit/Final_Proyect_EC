// Sistema de Validación de Formularios

// Expresiones regulares para validación
const VALIDATION_PATTERNS = {
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  phone: /^[\d\s\-\(\)\+]{10,}$/,
  password: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/,
  zipCode: /^\d{5}(-\d{4})?$/,
  creditCard: /^\d{13,19}$/,
  cvv: /^\d{3,4}$/,
  name: /^[a-zA-ZÀ-ÿ\s]{2,}$/
};

// Mensajes de error
const ERROR_MESSAGES = {
  required: 'Este campo es obligatorio',
  email: 'Por favor ingresa un email válido',
  phone: 'Por favor ingresa un número de teléfono válido',
  password: 'La contraseña debe tener al menos 8 caracteres, una mayúscula, una minúscula y un número',
  passwordMatch: 'Las contraseñas no coinciden',
  zipCode: 'Por favor ingresa un código postal válido',
  creditCard: 'Por favor ingresa un número de tarjeta válido',
  cvv: 'Por favor ingresa un CVV válido (3-4 dígitos)',
  name: 'Por favor ingresa un nombre válido',
  minLength: 'Este campo debe tener al menos {min} caracteres',
  maxLength: 'Este campo no debe exceder {max} caracteres'
};

// Clase para validar formularios
class FormValidator {
  constructor(formElement) {
    this.form = formElement;
    this.errors = {};
    this.isValid = true;
  }

  // Validar campo individual
  validateField(field) {
    const value = field.value.trim();
    const fieldName = field.name || field.id;
    const fieldType = field.dataset.validate || field.type;
    
    // Limpiar errores previos
    this.clearFieldError(field);
    
    // Verificar si es requerido
    if (field.required && !value) {
      this.setFieldError(field, ERROR_MESSAGES.required);
      return false;
    }
    
    // Si está vacío y no es requerido, es válido
    if (!value) return true;
    
    // Validar según el tipo
    let isValid = true;
    let errorMessage = '';
    
    switch(fieldType) {
      case 'email':
        isValid = VALIDATION_PATTERNS.email.test(value);
        errorMessage = ERROR_MESSAGES.email;
        break;
        
      case 'phone':
      case 'tel':
        isValid = VALIDATION_PATTERNS.phone.test(value);
        errorMessage = ERROR_MESSAGES.phone;
        break;
        
      case 'password':
        isValid = VALIDATION_PATTERNS.password.test(value);
        errorMessage = ERROR_MESSAGES.password;
        break;
        
      case 'password-confirm':
        const passwordField = this.form.querySelector('[type="password"]:not([data-validate="password-confirm"])');
        isValid = passwordField && value === passwordField.value;
        errorMessage = ERROR_MESSAGES.passwordMatch;
        break;
        
      case 'zipcode':
        isValid = VALIDATION_PATTERNS.zipCode.test(value);
        errorMessage = ERROR_MESSAGES.zipCode;
        break;
        
      case 'creditcard':
        isValid = VALIDATION_PATTERNS.creditCard.test(value.replace(/\s/g, ''));
        errorMessage = ERROR_MESSAGES.creditCard;
        break;
        
      case 'cvv':
        isValid = VALIDATION_PATTERNS.cvv.test(value);
        errorMessage = ERROR_MESSAGES.cvv;
        break;
        
      case 'name':
        isValid = VALIDATION_PATTERNS.name.test(value);
        errorMessage = ERROR_MESSAGES.name;
        break;
    }
    
    // Validar longitud mínima
    if (field.minLength && value.length < field.minLength) {
      isValid = false;
      errorMessage = ERROR_MESSAGES.minLength.replace('{min}', field.minLength);
    }
    
    // Validar longitud máxima
    if (field.maxLength && value.length > field.maxLength) {
      isValid = false;
      errorMessage = ERROR_MESSAGES.maxLength.replace('{max}', field.maxLength);
    }
    
    if (!isValid) {
      this.setFieldError(field, errorMessage);
      return false;
    }
    
    return true;
  }

  // Mostrar error en campo
  setFieldError(field, message) {
    const fieldName = field.name || field.id;
    this.errors[fieldName] = message;
    this.isValid = false;
    
    // Añadir clase de error al campo
    field.classList.add('error');
    
    // Crear o actualizar mensaje de error
    let errorElement = field.parentElement.querySelector('.error-message');
    if (!errorElement) {
      errorElement = document.createElement('div');
      errorElement.className = 'error-message';
      field.parentElement.appendChild(errorElement);
    }
    errorElement.textContent = message;
  }

  // Limpiar error de campo
  clearFieldError(field) {
    const fieldName = field.name || field.id;
    delete this.errors[fieldName];
    
    field.classList.remove('error');
    
    const errorElement = field.parentElement.querySelector('.error-message');
    if (errorElement) {
      errorElement.remove();
    }
  }

  // Validar formulario completo
  validateForm() {
    this.errors = {};
    this.isValid = true;
    
    const fields = this.form.querySelectorAll('input[required], input[data-validate], select[required], textarea[required]');
    
    fields.forEach(field => {
      if (!this.validateField(field)) {
        this.isValid = false;
      }
    });
    
    return this.isValid;
  }

  // Obtener errores
  getErrors() {
    return this.errors;
  }

  // Resetear validación
  reset() {
    this.errors = {};
    this.isValid = true;
    
    const fields = this.form.querySelectorAll('.error');
    fields.forEach(field => {
      this.clearFieldError(field);
    });
  }
}

// Función para formatear número de tarjeta de crédito
function formatCreditCard(input) {
  let value = input.value.replace(/\s/g, '');
  let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
  input.value = formattedValue;
}

// Función para formatear número de teléfono
function formatPhoneNumber(input) {
  let value = input.value.replace(/\D/g, '');
  
  if (value.length <= 3) {
    input.value = value;
  } else if (value.length <= 6) {
    input.value = `(${value.slice(0, 3)}) ${value.slice(3)}`;
  } else {
    input.value = `(${value.slice(0, 3)}) ${value.slice(3, 6)}-${value.slice(6, 10)}`;
  }
}

// Función para validar fecha de expiración
function validateExpirationDate(month, year) {
  const now = new Date();
  const currentYear = now.getFullYear() % 100; // últimos 2 dígitos
  const currentMonth = now.getMonth() + 1;
  
  const expMonth = parseInt(month);
  const expYear = parseInt(year);
  
  if (expYear < currentYear) {
    return false;
  }
  
  if (expYear === currentYear && expMonth < currentMonth) {
    return false;
  }
  
  return expMonth >= 1 && expMonth <= 12;
}

// Validación en tiempo real
function setupRealtimeValidation(formElement) {
  const validator = new FormValidator(formElement);
  
  const fields = formElement.querySelectorAll('input, select, textarea');
  
  fields.forEach(field => {
    // Validar al perder el foco
    field.addEventListener('blur', function() {
      if (this.value.trim() || this.required) {
        validator.validateField(this);
      }
    });
    
    // Limpiar error al escribir
    field.addEventListener('input', function() {
      if (this.classList.contains('error')) {
        validator.clearFieldError(this);
      }
    });
    
    // Formatear campos especiales
    if (field.dataset.validate === 'creditcard') {
      field.addEventListener('input', function() {
        formatCreditCard(this);
      });
    }
    
    if (field.type === 'tel' || field.dataset.validate === 'phone') {
      field.addEventListener('input', function() {
        formatPhoneNumber(this);
      });
    }
  });
  
  // Validar al enviar
  formElement.addEventListener('submit', function(e) {
    if (!validator.validateForm()) {
      e.preventDefault();
      
      // Scroll al primer error
      const firstError = formElement.querySelector('.error');
      if (firstError) {
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        firstError.focus();
      }
      
      return false;
    }
  });
  
  return validator;
}

// Inicializar validación en todos los formularios al cargar
document.addEventListener('DOMContentLoaded', function() {
  const forms = document.querySelectorAll('form[data-validate="true"]');
  
  forms.forEach(form => {
    setupRealtimeValidation(form);
  });
});

// Exportar funciones para uso global
window.FormValidator = FormValidator;
window.setupRealtimeValidation = setupRealtimeValidation;
window.validateExpirationDate = validateExpirationDate;
