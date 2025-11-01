class AboutController {
    constructor() {
        this.statsAnimated = false;
        this.skillsAnimated = false;
        
        this.init();
    }
    
    init() {
        this.setupIntersectionObserver();
        this.setupCounterAnimations();
        this.setupSkillBars();
        this.setupHoverEffects();
    }
    
    setupIntersectionObserver() {
        const observerOptions = {
            threshold: 0.3,
            rootMargin: '0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const element = entry.target;
                    
                    // Animate stats when they come into view
                    if (element.classList.contains('about-stats') && !this.statsAnimated) {
                        this.animateCounters();
                        this.statsAnimated = true;
                    }
                    
                    // Animate skills when they come into view
                    if (element.classList.contains('modern-skills-section') && !this.skillsAnimated) {
                        this.animateSkillBars();
                        this.skillsAnimated = true;
                    }
                }
            });
        }, observerOptions);
        
        // Observe stats section and skills section
        const statsSection = document.querySelector('.about-stats');
        const skillsSection = document.querySelector('.modern-skills-section');
        
        if (statsSection) observer.observe(statsSection);
        if (skillsSection) observer.observe(skillsSection);
    }
    
    setupCounterAnimations() {
        // Counter animation will be triggered by intersection observer
    }
    
    setupSkillBars() {
        // Skill bar animation will be triggered by intersection observer
    }
    
    animateSkillBars() {
        const skillBars = document.querySelectorAll('.skill-progress');
        
        skillBars.forEach((bar, index) => {
            const width = bar.dataset.width;
            
            setTimeout(() => {
                bar.style.width = width + '%';
            }, index * 200);
        });
    }
    
    animateCounters() {
        const counters = document.querySelectorAll('.stat-number');
        
        counters.forEach(counter => {
            const target = parseInt(counter.dataset.target);
            const duration = 2000; // 2 seconds
            const increment = target / (duration / 16); // 60fps
            let current = 0;
            
            const updateCounter = () => {
                current += increment;
                
                if (current < target) {
                    counter.textContent = Math.floor(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target;
                }
            };
            
            // Start animation with a slight delay for stagger effect
            const index = Array.from(counters).indexOf(counter);
            setTimeout(() => {
                updateCounter();
            }, index * 200);
        });
    }
    

    
    setupHoverEffects() {
        // Enhanced hover effects for stat cards
        const statCards = document.querySelectorAll('.stat-card');
        
        statCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                const icon = card.querySelector('.stat-icon');
                if (icon) {
                    icon.style.transform = 'scale(1.1) rotate(5deg)';
                }
            });
            
            card.addEventListener('mouseleave', () => {
                const icon = card.querySelector('.stat-icon');
                if (icon) {
                    icon.style.transform = 'scale(1) rotate(0deg)';
                }
            });
        });
        
        // Enhanced hover effects for value items
        const valueItems = document.querySelectorAll('.value-item');
        
        valueItems.forEach(item => {
            item.addEventListener('mouseenter', () => {
                const icon = item.querySelector('.value-icon');
                if (icon) {
                    icon.style.transform = 'scale(1.05) rotate(-5deg)';
                }
            });
            
            item.addEventListener('mouseleave', () => {
                const icon = item.querySelector('.value-icon');
                if (icon) {
                    icon.style.transform = 'scale(1) rotate(0deg)';
                }
            });
        });
        

    }
    
    // Method to restart animations (useful for development/testing)
    restartAnimations() {
        this.statsAnimated = false;
        this.skillsAnimated = false;
        
        // Reset counters
        const counters = document.querySelectorAll('.stat-number');
        counters.forEach(counter => {
            counter.textContent = '0';
        });
        
        // Reset skill bars
        const skillBars = document.querySelectorAll('.skill-progress');
        skillBars.forEach(bar => {
            bar.style.width = '0%';
        });
        
        // Re-observe sections
        this.setupIntersectionObserver();
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new AboutController();
});

// Export for potential use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AboutController;
}