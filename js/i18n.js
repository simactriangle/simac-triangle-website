/**
 * Internationalization (i18n) Module for Simac Triangle Website
 * Handles loading and applying translations from JSON files
 */

class I18n {
    constructor() {
        this.currentLanguage = 'nl'; // Default to Dutch
        this.translations = {};
        this.fallbackLanguage = 'nl';
        this.supportedLanguages = ['nl', 'en'];
        
        this.init();
    }

    /**
     * Initialize the i18n system
     */
    async init() {
        try {
            // Detect browser language or use default
            this.currentLanguage = this.detectLanguage();
            
            // Load the default language first
            await this.loadLanguage(this.fallbackLanguage);
            
            // If current language is different from fallback, load it
            if (this.currentLanguage !== this.fallbackLanguage) {
                await this.loadLanguage(this.currentLanguage);
            }
            
            // Apply translations to the page
            this.applyTranslations();
            
            // Update language indicator
            this.updateLanguageIndicator();
            
            console.log(`i18n initialized with language: ${this.currentLanguage}`);
            
        } catch (error) {
            console.error('Failed to initialize i18n:', error);
            // Fallback to Dutch if initialization fails
            this.currentLanguage = 'nl';
        }
    }

    /**
     * Detect the user's preferred language
     * @returns {string} Language code
     */
    detectLanguage() {
        // Check URL parameter first
        const urlParams = new URLSearchParams(window.location.search);
        const langParam = urlParams.get('lang');
        if (langParam && this.supportedLanguages.includes(langParam)) {
            return langParam;
        }

        // Check localStorage
        const savedLang = localStorage.getItem('simac-language');
        if (savedLang && this.supportedLanguages.includes(savedLang)) {
            return savedLang;
        }

        // Check browser language
        const browserLang = navigator.language.split('-')[0];
        if (this.supportedLanguages.includes(browserLang)) {
            return browserLang;
        }

        // Default fallback
        return this.fallbackLanguage;
    }

    /**
     * Load language file
     * @param {string} lang - Language code
     */
    async loadLanguage(lang) {
        try {
            const response = await fetch(`lang/${lang}.json`);
            if (!response.ok) {
                throw new Error(`Failed to load ${lang}.json: ${response.status}`);
            }
            
            const translations = await response.json();
            this.translations[lang] = translations;
            
            console.log(`Loaded translations for: ${lang}`);
            
        } catch (error) {
            console.error(`Error loading language ${lang}:`, error);
            
            // If loading fails and it's not the fallback language, try fallback
            if (lang !== this.fallbackLanguage) {
                console.log(`Falling back to ${this.fallbackLanguage}`);
                this.currentLanguage = this.fallbackLanguage;
            }
        }
    }

    /**
     * Get translated text for a key
     * @param {string} key - Translation key (dot notation supported)
     * @returns {string} Translated text or key if not found
     */
    t(key) {
        const lang = this.currentLanguage;
        const fallback = this.fallbackLanguage;
        
        // Try current language first
        let translation = this.getNestedValue(this.translations[lang], key);
        
        // Fall back to fallback language
        if (!translation && lang !== fallback) {
            translation = this.getNestedValue(this.translations[fallback], key);
        }
        
        // Return translation or key as fallback
        return translation || key;
    }

    /**
     * Get nested value from object using dot notation
     * @param {Object} obj - Object to search in
     * @param {string} path - Dot notation path
     * @returns {string|null} Value or null if not found
     */
    getNestedValue(obj, path) {
        if (!obj) return null;
        
        return path.split('.').reduce((current, key) => {
            return current && current[key] !== undefined ? current[key] : null;
        }, obj);
    }

    /**
     * Change the current language
     * @param {string} lang - Language code
     */
    async changeLanguage(lang) {
        if (!this.supportedLanguages.includes(lang)) {
            console.error(`Unsupported language: ${lang}`);
            return;
        }

        // Show loading state
        document.body.classList.add('loading');

        try {
            // Load language if not already loaded
            if (!this.translations[lang]) {
                await this.loadLanguage(lang);
            }

            // Update current language
            this.currentLanguage = lang;

            // Save to localStorage
            localStorage.setItem('simac-language', lang);

            // Update URL parameter
            const url = new URL(window.location);
            url.searchParams.set('lang', lang);
            window.history.replaceState(null, '', url);

            // Apply translations
            this.applyTranslations();

            // Update language indicator
            this.updateLanguageIndicator();

            // Update HTML lang attribute
            document.documentElement.lang = lang;

            console.log(`Language changed to: ${lang}`);

        } catch (error) {
            console.error('Error changing language:', error);
        } finally {
            // Remove loading state
            document.body.classList.remove('loading');
        }
    }

    /**
     * Apply translations to all elements with data-i18n attribute
     */
    applyTranslations() {
        const elements = document.querySelectorAll('[data-i18n]');
        
        elements.forEach(element => {
            const key = element.getAttribute('data-i18n');
            const translation = this.t(key);
            
            // Handle different types of elements
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                if (element.type === 'submit' || element.type === 'button') {
                    element.value = translation;
                } else {
                    element.placeholder = translation;
                }
            } else if (element.tagName === 'IMG') {
                element.alt = translation;
            } else if (element.hasAttribute('title')) {
                element.title = translation;
            } else {
                // Handle content attribute for meta tags
                if (element.hasAttribute('content')) {
                    element.setAttribute('content', translation);
                } else {
                    element.textContent = translation;
                }
            }
        });

        // Update page title
        const titleElement = document.querySelector('title[data-i18n]');
        if (titleElement) {
            const titleKey = titleElement.getAttribute('data-i18n');
            document.title = this.t(titleKey);
        }
    }

    /**
     * Update the language indicator in the navigation
     */
    updateLanguageIndicator() {
        const indicator = document.getElementById('currentLang');
        if (indicator) {
            const flags = {
                'nl': '🇳🇱 NL',
                'en': '🇬🇧 EN'
            };
            indicator.textContent = flags[this.currentLanguage] || this.currentLanguage.toUpperCase();
        }
    }

    /**
     * Get list of supported languages
     * @returns {Array} Array of language codes
     */
    getSupportedLanguages() {
        return [...this.supportedLanguages];
    }

    /**
     * Get current language
     * @returns {string} Current language code
     */
    getCurrentLanguage() {
        return this.currentLanguage;
    }
}

// Create global instance
window.i18n = new I18n();

// Global function for changing language (used in HTML onclick)
window.changeLanguage = function(lang) {
    window.i18n.changeLanguage(lang);
};

// Export for module systems (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = I18n;
}