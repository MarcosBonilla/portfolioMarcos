class ModernHeaderController {
    constructor() {
        this.header = document.getElementById('header');
        this.mobileMenuBtn = document.getElementById('mobile-menu-btn');
        this.mobileMenuOverlay = document.getElementById('mobile-menu-overlay');
        this.mobileMenuClose = document.getElementById('mobile-menu-close');
        this.progressBar = document.getElementById('scroll-progress-bar');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
        
        this.init();
    }
    
    init() {
        this.setupScrollEffects();
        this.setupMobileMenu();
        this.setupNavigation();
        this.setupProgressBar();
    }
    
    setupScrollEffects() {
        let lastScrollY = 0;
        
        window.addEventListener('scroll', () => {
            const currentScrollY = window.scrollY;
            
            // Header visibility
            if (currentScrollY > lastScrollY && currentScrollY > 100) {
                this.header.style.transform = 'translateY(-100%)';
            } else {
                this.header.style.transform = 'translateY(0)';
            }
            
            // Header background opacity
            if (currentScrollY > 50) {
                this.header.classList.add('scrolled');
                this.header.querySelector('.header-bg').style.opacity = '0.95';
            } else {
                this.header.classList.remove('scrolled');
                this.header.querySelector('.header-bg').style.opacity = '0.85';
            }
            
            lastScrollY = currentScrollY;
        });
    }
    
    setupMobileMenu() {
        this.mobileMenuBtn.addEventListener('click', () => {
            this.openMobileMenu();
        });
        
        this.mobileMenuClose.addEventListener('click', () => {
            this.closeMobileMenu();
        });
        
        this.mobileMenuOverlay.addEventListener('click', (e) => {
            if (e.target === this.mobileMenuOverlay) {
                this.closeMobileMenu();
            }
        });
        
        // Close on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.mobileMenuOverlay.classList.contains('active')) {
                this.closeMobileMenu();
            }
        });
        
        // Close when clicking mobile nav links
        this.mobileNavLinks.forEach(link => {
            link.addEventListener('click', () => {
                this.closeMobileMenu();
            });
        });
    }
    
    openMobileMenu() {
        this.mobileMenuBtn.classList.add('active');
        this.mobileMenuOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Reset animations
        const links = this.mobileMenuOverlay.querySelectorAll('.mobile-nav-link');
        links.forEach((link, index) => {
            link.style.animation = 'none';
            setTimeout(() => {
                link.style.animation = `slideInMobile 0.4s ease-out ${(index + 1) * 0.1}s forwards`;
            }, 50);
        });
    }
    
    closeMobileMenu() {
        this.mobileMenuBtn.classList.remove('active');
        this.mobileMenuOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    setupNavigation() {
        // Smooth scroll with offset
        [...this.navLinks, ...this.mobileNavLinks].forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    const headerHeight = this.header.offsetHeight;
                    const targetPosition = targetElement.offsetTop - headerHeight - 20;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
        
        // Active link tracking
        this.setupActiveNavTracking();
    }
    
    setupActiveNavTracking() {
        const sections = document.querySelectorAll('section[id]');
        
        window.addEventListener('scroll', () => {
            const scrollPosition = window.scrollY + this.header.offsetHeight + 50;
            
            let currentSection = '';
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                
                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    currentSection = section.getAttribute('id');
                }
            });
            
            // Update active states
            this.navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${currentSection}`) {
                    link.classList.add('active');
                }
            });
        });
    }
    
    setupProgressBar() {
        window.addEventListener('scroll', () => {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrollPercent = (scrollTop / docHeight) * 100;
            
            this.progressBar.style.width = `${scrollPercent}%`;
        });
    }
}

class HeroController {
    constructor() {
        this.heroTyping = document.getElementById('hero-typing');
        this.typingCursor = document.querySelector('.typing-cursor');
        this.heroSection = document.querySelector('.hero-section');
        
        this.roles = [
            'Frontend Developer',
            'UI/UX Enthusiast',
            'React Specialist',
            'Problem Solver',
            'Creative Coder'
        ];
        
        this.init();
    }
    
    init() {
        this.setupTypingEffect();
        this.setupScrollAnimations();
        this.setupParallaxEffects();
        this.setupHoverEffects();
    }
    
    setupTypingEffect() {
        if (!this.heroTyping) {
            return;
        }
        
        // Variables de estado
        let state = {
            currentRoleIndex: 0,
            currentCharIndex: 0,
            isDeleting: false,
            timeout: null,
            isRunning: false
        };
        
        // Función principal de escritura
        const executeTyping = () => {
            if (state.isRunning) return; // Prevenir ejecuciones múltiples
            
            state.isRunning = true;
            const currentRole = this.roles[state.currentRoleIndex];
            
            try {
                if (!state.isDeleting && state.currentCharIndex < currentRole.length) {
                    // Escribiendo
                    const newText = currentRole.substring(0, state.currentCharIndex + 1);
                    this.heroTyping.textContent = newText;
                    state.currentCharIndex++;
                    state.timeout = setTimeout(() => {
                        state.isRunning = false;
                        executeTyping();
                    }, 100);
                    
                } else if (state.isDeleting && state.currentCharIndex > 0) {
                    // Borrando
                    const newText = currentRole.substring(0, state.currentCharIndex - 1);
                    this.heroTyping.textContent = newText;
                    state.currentCharIndex--;
                    state.timeout = setTimeout(() => {
                        state.isRunning = false;
                        executeTyping();
                    }, 50);
                    
                } else if (!state.isDeleting && state.currentCharIndex === currentRole.length) {
                    // Pausa antes de borrar
                    state.isDeleting = true;
                    state.timeout = setTimeout(() => {
                        state.isRunning = false;
                        executeTyping();
                    }, 2500);
                    
                } else if (state.isDeleting && state.currentCharIndex === 0) {
                    // Cambiar al siguiente rol
                    state.isDeleting = false;
                    state.currentRoleIndex = (state.currentRoleIndex + 1) % this.roles.length;
                    state.timeout = setTimeout(() => {
                        state.isRunning = false;
                        executeTyping();
                    }, 500);
                }
            } catch (error) {
                state.isRunning = false;
            }
        };
        
        // Limpiar cualquier timeout existente
        if (state.timeout) {
            clearTimeout(state.timeout);
        }
        
        // Iniciar después de un delay
        state.timeout = setTimeout(() => {
            state.isRunning = false;
            executeTyping();
        }, 1500);
        
        // Cleanup cuando se destruya
        this.cleanupTyping = () => {
            if (state.timeout) {
                clearTimeout(state.timeout);
                state.timeout = null;
            }
            state.isRunning = false;
        };
    }
    
    setupScrollAnimations() {
        // Intersection Observer for animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animationPlayState = 'running';
                }
            });
        }, observerOptions);
        
        // Observe animated elements
        const animatedElements = this.heroSection.querySelectorAll('[class*="animate"], .greeting-wrapper, .hero-title, .role-container, .hero-description, .hero-actions, .social-preview');
        animatedElements.forEach(el => observer.observe(el));
    }
    
    setupParallaxEffects() {
        window.addEventListener('scroll', () => {
            const scrolled = window.scrollY;
            const rate = scrolled * -0.5;
            
            // Parallax for floating shapes
            const shapes = document.querySelectorAll('.shape');
            shapes.forEach((shape, index) => {
                const speed = (index + 1) * 0.1;
                shape.style.transform = `translateY(${scrolled * speed}px) rotate(${scrolled * 0.1}deg)`;
            });
            
            // Parallax for gradient orbs
            const orbs = document.querySelectorAll('.orb');
            orbs.forEach((orb, index) => {
                const speed = (index + 1) * 0.05;
                orb.style.transform = `translate(${scrolled * speed}px, ${scrolled * speed * 0.5}px)`;
            });
        });
    }
    
    setupHoverEffects() {
        // Profile image glow effect
        const profileImage = document.querySelector('.profile-image-wrapper');
        if (profileImage) {
            profileImage.addEventListener('mouseenter', () => {
                profileImage.style.transform = 'scale(1.05)';
                profileImage.querySelector('.profile-glow').style.opacity = '0.6';
            });
            
            profileImage.addEventListener('mouseleave', () => {
                profileImage.style.transform = 'scale(1)';
                profileImage.querySelector('.profile-glow').style.opacity = '0.3';
            });
        }
        
        // Button ripple effects
        const buttons = document.querySelectorAll('.cta-primary, .cta-secondary, .cta-contact');
        buttons.forEach(button => {
            button.addEventListener('click', this.createRipple);
        });
        
        // Floating cards interaction
        const floatingCards = document.querySelectorAll('.info-card');
        floatingCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-10px) scale(1.1)';
                card.style.boxShadow = '0 10px 30px rgba(76, 175, 80, 0.3)';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0) scale(1)';
                card.style.boxShadow = 'none';
            });
        });
    }
    
    createRipple(e) {
        const button = e.currentTarget;
        const ripple = document.createElement('span');
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
        `;
        
        button.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }
}

// Enhanced Theme Manager Integration
class EnhancedThemeManager {
    constructor() {
        this.themeToggle = document.getElementById('theme-toggle');
        this.currentTheme = this.getStoredTheme() || this.getPreferredTheme();
        
        this.init();
    }
    
    init() {
        // Aplicar tema inicial
        this.applyTheme(this.currentTheme);
        
        // Event listener para el botón toggle
        this.themeToggle.addEventListener('click', () => {
            this.toggleTheme();
        });
        
        // Escuchar cambios en las preferencias del sistema
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
            if (!this.getStoredTheme()) {
                this.applyTheme(e.matches ? 'dark' : 'light');
            }
        });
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
        const newTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
        this.applyTheme(newTheme);
        
        // Efecto de animación en el botón
        this.themeToggle.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.themeToggle.style.transform = 'scale(1)';
        }, 150);
    }
    
    updateThemeIcon(theme) {
        const toggleButton = document.getElementById('theme-toggle');
        
        if (theme === 'dark') {
            toggleButton.classList.add('dark');
        } else {
            toggleButton.classList.remove('dark');
        }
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

// CSS for additional animations
const additionalStyles = `
@keyframes ripple {
    to {
        transform: scale(2);
        opacity: 0;
    }
}

.hero-section * {
    animation-play-state: paused;
}

.hero-section.animated * {
    animation-play-state: running;
}

/* Enhanced scroll animations */
.modern-header.scrolled {
    backdrop-filter: blur(25px);
}

.modern-header.scrolled .header-bg {
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
}

/* Improved mobile responsiveness */
@media (max-width: 480px) {
    .hero-title {
        font-size: 2rem;
    }
    
    .role-container {
        font-size: 1rem;
    }
    
    .hero-description {
        font-size: 1rem;
    }
    
    .profile-image-wrapper {
        width: 180px;
        height: 180px;
    }
}
`;

// Initialize everything
function initModernHeaderAndHero() {
    // Inject additional styles
    const styleSheet = document.createElement('style');
    styleSheet.textContent = additionalStyles;
    document.head.appendChild(styleSheet);
    
    // Initialize controllers
    new ModernHeaderController();
    new HeroController();
    
    // Initialize enhanced theme manager (replaces the previous one)
    new EnhancedThemeManager();
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initModernHeaderAndHero);
} else {
    initModernHeaderAndHero();
}