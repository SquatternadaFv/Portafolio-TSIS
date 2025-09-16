// Form utilities
export function initForms() {
    const contactForm = document.querySelector('#contacto form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactSubmit);
        
        // Add real-time validation
        const inputs = contactForm.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', validateField);
            input.addEventListener('input', clearFieldError);
        });
    }
}

function handleContactSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = {
        nombre: formData.get('nombre') || document.getElementById('nombre').value,
        email: formData.get('email') || document.getElementById('email').value,
        mensaje: formData.get('mensaje') || document.getElementById('mensaje').value
    };
    
    // Validate all fields
    if (validateForm(data)) {
        // Show loading state
        showFormLoading(e.target);
        
        // Simulate form submission
        setTimeout(() => {
            showFormSuccess(e.target);
            e.target.reset();
        }, 2000);
    }
}

function validateForm(data) {
    let isValid = true;
    
    // Validate nombre
    if (!data.nombre || data.nombre.trim().length < 2) {
        showFieldError('nombre', 'El nombre debe tener al menos 2 caracteres');
        isValid = false;
    }
    
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email || !emailRegex.test(data.email)) {
        showFieldError('email', 'Por favor ingresa un email válido');
        isValid = false;
    }
    
    // Validate mensaje
    if (!data.mensaje || data.mensaje.trim().length < 10) {
        showFieldError('mensaje', 'El mensaje debe tener al menos 10 caracteres');
        isValid = false;
    }
    
    return isValid;
}

function validateField(e) {
    const field = e.target;
    const value = field.value.trim();
    
    clearFieldError(e);
    
    switch (field.id) {
        case 'nombre':
            if (value.length < 2) {
                showFieldError('nombre', 'El nombre debe tener al menos 2 caracteres');
            }
            break;
        case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                showFieldError('email', 'Por favor ingresa un email válido');
            }
            break;
        case 'mensaje':
            if (value.length < 10) {
                showFieldError('mensaje', 'El mensaje debe tener al menos 10 caracteres');
            }
            break;
    }
}

function showFieldError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const existingError = field.parentNode.querySelector('.error-message');
    
    if (existingError) {
        existingError.textContent = message;
    } else {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message text-red-500 text-sm mt-1';
        errorDiv.textContent = message;
        field.parentNode.appendChild(errorDiv);
    }
    
    field.classList.add('border-red-500', 'focus:ring-red-500');
    field.classList.remove('border-gray-300', 'focus:ring-purple-600');
}

function clearFieldError(e) {
    const field = e.target;
    const errorMessage = field.parentNode.querySelector('.error-message');
    
    if (errorMessage) {
        errorMessage.remove();
    }
    
    field.classList.remove('border-red-500', 'focus:ring-red-500');
    field.classList.add('border-gray-300', 'focus:ring-purple-600');
}

function showFormLoading(form) {
    const submitButton = form.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    
    submitButton.disabled = true;
    submitButton.innerHTML = `
        <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white inline-block" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        Enviando...
    `;
    
    // Store original text for later restoration
    submitButton.setAttribute('data-original-text', originalText);
}

function showFormSuccess(form) {
    const submitButton = form.querySelector('button[type="submit"]');
    const originalText = submitButton.getAttribute('data-original-text');
    
    submitButton.disabled = false;
    submitButton.textContent = originalText;
    
    // Show success message
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4';
    successDiv.innerHTML = `
        <div class="flex items-center">
            <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
            </svg>
            <span>¡Mensaje enviado correctamente! Te contactaré pronto.</span>
        </div>
    `;
    
    form.parentNode.insertBefore(successDiv, form);
    
    // Remove success message after 5 seconds
    setTimeout(() => {
        successDiv.remove();
    }, 5000);
}

// Newsletter subscription (if needed)
export function handleNewsletterSubmit(email) {
    // Implement newsletter subscription logic here
    console.log('Newsletter subscription for:', email);
}

// Contact info click handlers
export function initContactHandlers() {
    // Email click to copy
    const emailElements = document.querySelectorAll('[data-contact="email"]');
    emailElements.forEach(element => {
        element.addEventListener('click', () => {
            navigator.clipboard.writeText(element.textContent);
            showTooltip(element, 'Email copiado!');
        });
    });
    
    // Phone click to copy
    const phoneElements = document.querySelectorAll('[data-contact="phone"]');
    phoneElements.forEach(element => {
        element.addEventListener('click', () => {
            navigator.clipboard.writeText(element.textContent);
            showTooltip(element, 'Teléfono copiado!');
        });
    });
}

function showTooltip(element, message) {
    const tooltip = document.createElement('div');
    tooltip.className = 'absolute bg-gray-800 text-white px-2 py-1 rounded text-sm -top-8 left-1/2 transform -translate-x-1/2 z-10';
    tooltip.textContent = message;
    
    element.style.position = 'relative';
    element.appendChild(tooltip);
    
    setTimeout(() => {
        tooltip.remove();
    }, 2000);
}