class TypeWriter {
    constructor(element, texts, options = {}) {
        this.element = element;
        this.texts = Array.isArray(texts) ? texts : [texts];
        this.options = {
            typeSpeed: 120,
            deleteSpeed: 60,
            pauseTime: 2500,
            loop: true,
            cursor: '|',
            cursorBlinkSpeed: 800,
            ...options
        };
        
        this.currentTextIndex = 0;
        this.currentCharIndex = 0;
        this.isDeleting = false;
        this.isPaused = false;
        
        this.init();
    }
    
    init() {
        this.element.innerHTML = '';
        this.setupElements();
        this.type();
    }
    
    setupElements() {
        // Crear contenedor de texto y cursor por separado
        this.textElement = document.createElement('span');
        this.textElement.classList.add('typing-text-content');
        
        this.cursorElement = document.createElement('span');
        this.cursorElement.textContent = this.options.cursor;
        this.cursorElement.classList.add('typing-cursor');
        
        this.element.appendChild(this.textElement);
        this.element.appendChild(this.cursorElement);
        
        // Cursor animation más suave usando CSS
        this.cursorElement.style.animation = `cursorBlink ${this.options.cursorBlinkSpeed}ms infinite`;
    }
    
    type() {
        const currentText = this.texts[this.currentTextIndex];
        
        if (!this.isDeleting && this.currentCharIndex < currentText.length) {
            // Escribiendo - solo actualizar el texto, no el cursor
            this.textElement.textContent = currentText.substring(0, this.currentCharIndex + 1);
            this.currentCharIndex++;
            
            setTimeout(() => this.type(), this.options.typeSpeed);
            
        } else if (this.isDeleting && this.currentCharIndex > 0) {
            // Borrando - solo actualizar el texto, no el cursor
            this.textElement.textContent = currentText.substring(0, this.currentCharIndex - 1);
            this.currentCharIndex--;
            
            setTimeout(() => this.type(), this.options.deleteSpeed);
            
        } else {
            // Cambiar entre escribir y borrar
            if (!this.isDeleting) {
                // Termino de escribir, pausa y luego borra
                this.isDeleting = true;
                setTimeout(() => this.type(), this.options.pauseTime);
            } else {
                // Termino de borrar, cambia al siguiente texto
                this.isDeleting = false;
                this.currentTextIndex = (this.currentTextIndex + 1) % this.texts.length;
                
                if (!this.options.loop && this.currentTextIndex === 0) {
                    return; // Termina si no es loop y volvió al inicio
                }
                
                setTimeout(() => this.type(), this.options.typeSpeed);
            }
        }
    }
}

class ScrollAnimations {
    constructor() {
    }
}

class ParallaxEffect {
    constructor() {
        this.elements = document.querySelectorAll('.parallax-element');
        this.init();
    }
    
    init() {
        window.addEventListener('scroll', () => this.updateParallax());
        this.updateParallax();
    }
    
    updateParallax() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        this.elements.forEach(element => {
            const rect = element.getBoundingClientRect();
            const speed = element.dataset.speed || 0.5;
            
            if (rect.bottom >= 0 && rect.top <= window.innerHeight) {
                const yPos = -(scrolled * speed);
                element.style.transform = `translateY(${yPos}px)`;
            }
        });
    }
}

class AnimatedCounter {
    constructor(element, endValue, options = {}) {
        this.element = element;
        this.endValue = endValue;
        this.options = {
            duration: 2000,
            startValue: 0,
            suffix: '',
            prefix: '',
            ...options
        };
        
        this.currentValue = this.options.startValue;
        this.increment = (this.endValue - this.options.startValue) / (this.options.duration / 16);
        
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animate();
                    this.observer.unobserve(this.element);
                }
            });
        });
        
        this.observer.observe(this.element);
    }
    
    animate() {
        const step = () => {
            this.currentValue += this.increment;
            
            if (this.currentValue < this.endValue) {
                this.element.textContent = 
                    this.options.prefix + 
                    Math.floor(this.currentValue) + 
                    this.options.suffix;
                requestAnimationFrame(step);
            } else {
                this.element.textContent = 
                    this.options.prefix + 
                    this.endValue + 
                    this.options.suffix;
            }
        };
        
        step();
    }
}

function initAnimations() {
    const titleElement = document.querySelector('.typing-text');
    if (titleElement) {
        new TypeWriter(titleElement, [
            'Frontend Developer',
            'UI/UX Enthusiast', 
            'Problem Solver',
            'Creative Coder'
        ], {
            typeSpeed: 120,
            deleteSpeed: 80,
            pauseTime: 3000
        });
    }
    
    // CSS ANIMATIONS - Solo triggering con IntersectionObserver
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
                observer.unobserve(entry.target); // Solo animar una vez
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        el.style.animationPlayState = 'paused';
        observer.observe(el);
    });
    
    // Scroll animations (desactivado)
    new ScrollAnimations();
    
    // Parallax effect
    new ParallaxEffect();
    
    // Contadores animados (si existen)
    const counters = document.querySelectorAll('.animated-counter');
    counters.forEach(counter => {
        const endValue = parseInt(counter.dataset.count);
        const suffix = counter.dataset.suffix || '';
        const prefix = counter.dataset.prefix || '';
        
        new AnimatedCounter(counter, endValue, { suffix, prefix });
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAnimations);
} else {
    initAnimations();
}