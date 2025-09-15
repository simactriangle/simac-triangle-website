/**
 * Main JavaScript file for Simac Triangle Website
 * Handles general interactivity, form submissions, and user interface enhancements
 */

document.addEventListener('DOMContentLoaded', function() {
    console.log('Simac Triangle website loaded');
    
    // Initialize all functionality
    initializeContactForm();
    initializeSmoothScrolling();
    initializeAnimations();
    initializeNavbarBehavior();
    
    // Wait for i18n to be ready before initializing language-dependent features
    if (window.i18n) {
        initializeLanguageFeatures();
    } else {
        // Fallback if i18n is not available
        console.warn('i18n not available, using fallback');
    }
});

/**
 * Initialize contact form functionality
 */
function initializeContactForm() {
    const contactForm = document.getElementById('contact-form');
    
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const data = {
            name: document.getElementById('name').value.trim(),
            email: document.getElementById('email').value.trim(),
            company: document.getElementById('company').value.trim(),
            message: document.getElementById('message').value.trim()
        };
        
        // Basic validation
        if (!data.name || !data.email || !data.message) {
            showNotification('error', 'Vul alle verplichte velden in.');
            return;
        }
        
        if (!isValidEmail(data.email)) {
            showNotification('error', 'Voer een geldig e-mailadres in.');
            return;
        }
        
        // Show loading state
        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        submitButton.disabled = true;
        submitButton.textContent = 'Versturen...';
        
        // Simulate form submission (replace with actual endpoint)
        setTimeout(() => {
            // Reset form
            contactForm.reset();
            
            // Show success message
            showNotification('success', 'Bedankt voor uw bericht! We nemen zo spoedig mogelijk contact met u op.');
            
            // Reset button
            submitButton.disabled = false;
            submitButton.textContent = originalText;
            
            console.log('Contact form submitted:', data);
        }, 2000);
    });
}

/**
 * Initialize smooth scrolling for anchor links
 */
function initializeSmoothScrolling() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetElement.offsetTop - navbarHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarCollapse.classList.contains('show')) {
                    const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                    bsCollapse.hide();
                }
            }
        });
    });
}

/**
 * Initialize scroll-triggered animations
 */
function initializeAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);
    
    // Observe elements that should animate on scroll
    const animateElements = document.querySelectorAll('.feature-icon, .contact-info, #contact-form');
    animateElements.forEach(el => observer.observe(el));
}

/**
 * Initialize navbar behavior (hide/show on scroll)
 */
function initializeNavbarBehavior() {
    let lastScrollTop = 0;
    const navbar = document.querySelector('.navbar');
    
    if (!navbar) return;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset || document.documentElement.scrollTop;
        
        if (currentScroll > lastScrollTop && currentScroll > 100) {
            // Scrolling down & not at top
            navbar.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling up or at top
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = currentScroll <= 0 ? 0 : currentScroll; // For Mobile or negative scrolling
    });
    
    // Add transition
    navbar.style.transition = 'transform 0.3s ease-in-out';
}

/**
 * Initialize language-dependent features
 */
function initializeLanguageFeatures() {
    // Update form validation messages based on current language
    updateFormValidationMessages();
    
    // Listen for language changes
    document.addEventListener('languageChanged', function(e) {
        updateFormValidationMessages();
        console.log(`Language changed to: ${e.detail.language}`);
    });
}

/**
 * Update form validation messages
 */
function updateFormValidationMessages() {
    if (!window.i18n) return;
    
    const currentLang = window.i18n.getCurrentLanguage();
    const form = document.getElementById('contact-form');
    
    if (!form) return;
    
    // Update HTML5 validation messages
    const requiredFields = form.querySelectorAll('[required]');
    requiredFields.forEach(field => {
        if (currentLang === 'en') {
            field.setAttribute('title', 'This field is required');
        } else {
            field.setAttribute('title', 'Dit veld is verplicht');
        }
    });
    
    // Update email validation message
    const emailField = document.getElementById('email');
    if (emailField) {
        if (currentLang === 'en') {
            emailField.setAttribute('title', 'Please enter a valid email address');
        } else {
            emailField.setAttribute('title', 'Voer een geldig e-mailadres in');
        }
    }
}

/**
 * Email validation helper
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Show notification to user
 */
function showNotification(type, message) {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification alert alert-${type === 'error' ? 'danger' : 'success'} alert-dismissible fade show`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 9999;
        min-width: 300px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    `;
    
    notification.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification && notification.parentNode) {
            notification.remove();
        }
    }, 5000);
}

/**
 * Utility function to debounce function calls
 */
function debounce(func, wait, immediate) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            timeout = null;
            if (!immediate) func.apply(this, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(this, args);
    };
}

/**
 * Get user's preferred color scheme
 */
function getPreferredColorScheme() {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
    }
    return 'light';
}

/**
 * Handle responsive image loading
 */
function handleResponsiveImages() {
    const images = document.querySelectorAll('img[src*="placeholder"]');
    
    images.forEach(img => {
        // Create a placeholder colored rectangle
        if (!img.complete || img.naturalWidth === 0) {
            img.style.background = 'linear-gradient(45deg, #f8f9fa, #dee2e6)';
            img.style.minHeight = '200px';
            img.style.display = 'flex';
            img.style.alignItems = 'center';
            img.style.justifyContent = 'center';
            img.style.color = 'var(--simac-primary)';
            img.style.fontWeight = '600';
            
            // Add placeholder text
            const placeholder = document.createElement('div');
            placeholder.textContent = 'Image Placeholder';
            placeholder.style.position = 'absolute';
            placeholder.style.fontSize = '1.2rem';
            
            img.parentNode.style.position = 'relative';
            img.parentNode.appendChild(placeholder);
        }
    });
}

// Initialize responsive images when DOM is loaded
document.addEventListener('DOMContentLoaded', handleResponsiveImages);

// Handle window resize for responsive behavior
window.addEventListener('resize', debounce(() => {
    // Recalculate any responsive elements if needed
    console.log('Window resized');
}, 300));

// Handle page visibility changes (for performance optimization)
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        console.log('Page is now hidden');
    } else {
        console.log('Page is now visible');
    }
});

// Export functions for global use
window.SimacTriangle = {
    showNotification,
    isValidEmail,
    debounce,
    getPreferredColorScheme
};