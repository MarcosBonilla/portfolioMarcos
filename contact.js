class ContactHandler {
    constructor() {
        this.init();
    }
    
    init() {
        this.setupContactMethods();
        this.addInteractivity();
    }
    
    setupContactMethods() {
        const contactMethods = document.querySelectorAll('.contact-method');
        
        contactMethods.forEach(method => {
            const type = method.dataset.contact || 'unknown';
            
            method.addEventListener('click', (e) => {
            });
        });
    }
    
    addInteractivity() {
        const contactMethods = document.querySelectorAll('.contact-method');
        
        contactMethods.forEach(method => {
            method.addEventListener('click', (e) => {
                const ripple = document.createElement('div');
                const rect = method.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;
                
                ripple.style.cssText = `
                    position: absolute;
                    width: ${size}px;
                    height: ${size}px;
                    left: ${x}px;
                    top: ${y}px;
                    background: rgba(var(--color-primary-rgb), 0.3);
                    border-radius: 50%;
                    transform: scale(0);
                    animation: ripple 0.6s ease-out;
                    pointer-events: none;
                    z-index: 1;
                `;
                
                method.style.position = 'relative';
                method.style.overflow = 'hidden';
                method.appendChild(ripple);
                
                setTimeout(() => {
                    if (ripple.parentNode) {
                        ripple.parentNode.removeChild(ripple);
                    }
                }, 600);
            });
        });
        
        if (!document.querySelector('#ripple-styles')) {
            const style = document.createElement('style');
            style.id = 'ripple-styles';
            style.textContent = `
                @keyframes ripple {
                    to {
                        transform: scale(2);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }
}

function updateSmoothScroll() {
    const headerOffset = 80;
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                e.preventDefault();
                const offsetTop = targetElement.offsetTop - headerOffset;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

function updateNavigation() {
    const menuItems = document.querySelector('.menu-items');
    const existingContactLink = menuItems.querySelector('a[href="#contact"]');
    if (!existingContactLink) {
        const contactLi = document.createElement('li');
        contactLi.innerHTML = '<a href="#contact"><i class="fas fa-envelope"></i> Contact</a>';
        menuItems.appendChild(contactLi);
    }
}

document.addEventListener('DOMContentLoaded', function() {
    new ContactHandler();
    updateSmoothScroll();
    updateNavigation();
});
if (document.readyState !== 'loading') {
    new ContactHandler();
    updateSmoothScroll();
    updateNavigation();
}