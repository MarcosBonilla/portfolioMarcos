class ThemeManager {
    constructor() {
        this.themeToggle = document.getElementById('theme-toggle');
        this.themeIcon = document.getElementById('theme-icon');
        this.currentTheme = this.getStoredTheme() || this.getPreferredTheme();
        
        this.init();
    }
    
    init() {
        this.applyTheme(this.currentTheme);
        
        if (this.themeToggle) {
            this.themeToggle.addEventListener('click', () => this.toggleTheme());
        }
        
        // Listen for system theme changes
        window.matchMedia('(prefers-color-scheme: dark)')
            .addEventListener('change', (e) => {
                if (!this.getStoredTheme()) {
                    this.applyTheme(e.matches ? 'dark' : 'light');
                }
            });
        
        this.updateParticlesTheme();
    }
    
    getPreferredTheme() {
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    
    getStoredTheme() {
        return localStorage.getItem('portfolio-theme');
    }
    
    storeTheme(theme) {
        localStorage.setItem('portfolio-theme', theme);
    }
    
    applyTheme(theme) {
        this.currentTheme = theme;
        document.documentElement.setAttribute('data-theme', theme);
        this.updateThemeIcon(theme);
        this.storeTheme(theme);
        
        // Actualizar partículas para el nuevo tema
        setTimeout(() => this.updateParticlesTheme(), 100);
    }
    
    toggleTheme() {
        // Animación del botón
        this.themeToggle.classList.add('rotating');
        
        const newTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
        
        // Retrasar el cambio de tema para sincronizar con la animación
        setTimeout(() => {
            this.applyTheme(newTheme);
            this.themeToggle.classList.remove('rotating');
        }, 150);
        
        // Efecto ripple en el botón
        this.createRippleEffect();
    }
    
    updateThemeIcon(theme) {
        const icon = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
        this.themeIcon.className = icon;
    }
    
    createRippleEffect() {
        const rect = this.themeToggle.getBoundingClientRect();
        const ripple = document.createElement('span');
        const size = Math.max(rect.width, rect.height);
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = (rect.width / 2 - size / 2) + 'px';
        ripple.style.top = (rect.height / 2 - size / 2) + 'px';
        ripple.classList.add('ripple');
        
        this.themeToggle.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }
    
    updateParticlesTheme() {
        const canvas = document.getElementById('particles-canvas');
        if (canvas && window.particleSystem) {
            // Actualizar colores de partículas según el tema
            const isDark = this.currentTheme === 'dark';
            window.particleSystem.options.particleColor = isDark ? '#4CAF50' : '#2E7D32';
            window.particleSystem.options.particleOpacity = isDark ? 0.6 : 0.4;
            window.particleSystem.options.connectionOpacity = isDark ? 0.3 : 0.2;
        }
    }
}

// CSS adicional para el efecto ripple
const rippleStyles = `
.theme-toggle {
    position: relative;
    overflow: hidden;
}

.ripple {
    position: absolute;
    border-radius: 50%;
    background: rgba(76, 175, 80, 0.3);
    transform: scale(0);
    animation: ripple-animation 0.6s linear;
    pointer-events: none;
}

@keyframes ripple-animation {
    to {
        transform: scale(2);
        opacity: 0;
    }
}

/* Mejoras para el tema claro */
[data-theme="light"] .timeline-line {
    background: linear-gradient(
        to bottom,
        #4CAF50,
        #FFC107,
        #4CAF50
    );
}

[data-theme="light"] .timeline-dot {
    border-color: var(--color-bg-dark);
}

[data-theme="light"] .social-link:hover {
    background-color: var(--color-primary);
    color: var(--color-bg-dark);
}

[data-theme="light"] .card-back {
    background-color: var(--color-bg-secondary);
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
}

[data-theme="light"] .about-card {
    background-color: var(--color-bg-secondary);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

[data-theme="light"] .technical-skill-card,
[data-theme="light"] .soft-skill-card {
    background-color: var(--color-bg-secondary);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

[data-theme="light"] .contact-item {
    background-color: var(--color-bg-secondary);
}

[data-theme="light"] .contact-form {
    background-color: var(--color-bg-secondary);
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
}

[data-theme="light"] .timeline-content {
    background-color: var(--color-bg-secondary);
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
}

[data-theme="light"] .timeline-content::before {
    border-left-color: var(--color-bg-secondary);
    border-right-color: var(--color-bg-secondary);
}

[data-theme="light"] .timeline-item:nth-child(odd) .timeline-content::before {
    border-left-color: var(--color-bg-secondary);
}

[data-theme="light"] .timeline-item:nth-child(even) .timeline-content::before {
    border-right-color: var(--color-bg-secondary);
}

/* Partículas más sutiles en tema claro */
[data-theme="light"] #particles-canvas {
    opacity: 0.3;
}
`;

// Inyectar estilos adicionales
function injectThemeStyles() {
    const styleSheet = document.createElement('style');
    styleSheet.textContent = rippleStyles;
    document.head.appendChild(styleSheet);
}

// Inicializar el sistema de temas
function initThemeSystem() {
    injectThemeStyles();
    // Solo inicializar si no existe ya el enhanced theme manager
    if (!document.querySelector('.theme-toggle-modern')) {
        new ThemeManager();
    }
}

// Inicializar cuando el DOM esté listo - con menor prioridad
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        setTimeout(initThemeSystem, 100);
    });
} else {
    setTimeout(initThemeSystem, 100);
}