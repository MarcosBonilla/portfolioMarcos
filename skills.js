// Enhanced Skills Controller with Modern Skill Cards
class EnhancedSkillsController {
    constructor() {
        this.skillCards = [];
        this.isAnimated = false;
        this.observer = null;
        this.init();
    }

    init() {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.setup());
        } else {
            this.setup();
        }
    }

    setup() {
        this.skillCards = document.querySelectorAll('.modern-skill-card');
        if (this.skillCards.length === 0) return;
        
        this.setupIntersectionObserver();
        this.setupSkillCards();
    }

    setupIntersectionObserver() {
        const skillsSection = document.getElementById('skills');
        if (!skillsSection) return;
        
        this.observer = new IntersectionObserver((entries) => {
            const entry = entries[0];
            if (entry.isIntersecting && !this.isAnimated) {
                this.animateSkillCards();
                this.isAnimated = true;
                this.observer.disconnect(); // Cleanup after use
            }
        }, {
            threshold: 0.2,
            rootMargin: '0px 0px -100px 0px'
        });

        this.observer.observe(skillsSection);
    }

    setupSkillCards() {
        this.skillCards.forEach(card => {
            const skillFill = card.querySelector('.skill-fill');
            const percentageElement = card.querySelector('.skill-percentage');
            
            if (skillFill) skillFill.style.width = '0%';
            if (percentageElement) percentageElement.textContent = '0%';
        });
    }

    animateSkillCards() {
        this.skillCards.forEach((card, index) => {
            setTimeout(() => {
                const skillFill = card.querySelector('.skill-fill');
                const percentageElement = card.querySelector('.skill-percentage');
                const percentage = parseInt(card.dataset.skill);
                
                if (skillFill) skillFill.style.width = `${percentage}%`;
                if (percentageElement) this.animateCounter(percentageElement, 0, percentage, 1500);
            }, index * 150);
        });
    }

    animateCounter(element, start, end, duration) {
        if (!element) return;
        
        const startTime = performance.now();
        const startValue = start;
        const endValue = end;
        
        const updateCounter = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Use easing function for smooth animation
            const easedProgress = this.easeOutCubic(progress);
            const currentValue = Math.round(startValue + (endValue - startValue) * easedProgress);
            
            element.textContent = `${currentValue}%`;
            
            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            }
        };
        
        requestAnimationFrame(updateCounter);
    }

    easeOutCubic(t) {
        return 1 - Math.pow(1 - t, 3);
    }

    resetAnimations() {
        this.isAnimated = false;
        this.skillCards.forEach(card => {
            const skillFill = card.querySelector('.skill-fill');
            const percentageElement = card.querySelector('.skill-percentage');
            
            if (skillFill) skillFill.style.width = '0%';
            if (percentageElement) percentageElement.textContent = '0%';
        });
    }

    triggerAnimation() {
        if (!this.isAnimated) {
            this.animateSkillCards();
            this.isAnimated = true;
        }
    }
}

// Initialize the Enhanced Skills Controller
const skillsController = new EnhancedSkillsController();

// Export for potential external use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = EnhancedSkillsController;
}