// Application configuration
export const config = {
    // Site information
    site: {
        name: 'Mi Portafolio',
        version: '1.0.0',
        author: 'Juan Pérez',
        description: 'Portafolio personal de desarrollador frontend'
    },
    
    // API endpoints (if needed)
    api: {
        baseUrl: 'https://api.miportafolio.com',
        endpoints: {
            contact: '/contact',
            newsletter: '/newsletter',
            projects: '/projects'
        }
    },
    
    // Animation settings
    animations: {
        duration: 300,
        easing: 'ease-in-out',
        staggerDelay: 100,
        parallaxSpeed: 0.5
    },
    
    // Form validation rules
    validation: {
        nombre: {
            minLength: 2,
            maxLength: 50,
            required: true
        },
        email: {
            pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            required: true
        },
        mensaje: {
            minLength: 10,
            maxLength: 500,
            required: true
        }
    },
    
    // Social media URLs
    social: {
        github: 'https://github.com/tuusuario',
        linkedin: 'https://linkedin.com/in/tuusuario',
        twitter: 'https://twitter.com/tuusuario',
        instagram: 'https://instagram.com/tuusuario'
    },
    
    // Theme settings
    theme: {
        primaryColor: '#667eea',
        secondaryColor: '#764ba2',
        fontFamily: 'Poppins',
        darkMode: false
    },
    
    // Performance settings
    performance: {
        lazyLoading: true,
        imageOptimization: true,
        cacheTimeout: 3600000 // 1 hour in milliseconds
    },
    
    // SEO settings
    seo: {
        keywords: ['desarrollador', 'frontend', 'vue.js', 'typescript', 'tailwind'],
        ogImage: 'assets/images/og-image.jpg',
        twitterCard: 'summary_large_image'
    }
};