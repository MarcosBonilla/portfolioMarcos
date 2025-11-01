class ProjectsManager {
    constructor() {
        this.projects = this.getProjectsData();
        this.modal = document.getElementById('project-modal');
        this.modalOverlay = this.modal.querySelector('.modal-overlay');
        this.modalClose = document.getElementById('modal-close');
        
        this.init();
    }
    
    init() {
        this.setupProjectCards();
        this.setupModal();
    }
    
    getProjectsData() {
        return {
            'disney-aem': {
                title: 'Disney+ on AEM',
                year: '2021',
                status: 'completed',
                description: 'A comprehensive Disney+ streaming platform replica built on Adobe Experience Manager. This project showcases advanced component architecture, content management workflows, and responsive design principles. The application features a modern UI/UX that mirrors the original Disney+ experience while demonstrating proficiency in enterprise-level content management systems.',
                images: ['proyecto1.png', 'proyecto1.png', 'proyecto1.png'],
                features: [
                    'Responsive design optimized for all devices',
                    'Custom AEM components and templates',
                    'Advanced content authoring workflows',
                    'Integration with media streaming protocols',
                    'User authentication and personalization',
                    'SEO optimization and performance tuning'
                ],
                technologies: ['AEM', 'JavaScript', 'CSS3', 'HTML5', 'Java', 'OSGi'],
                demoLink: '#',
                githubLink: '#'
            },
            'employee-scheduler': {
                title: 'Employee Schedule Management',
                year: '2021',
                status: 'completed',
                description: 'A comprehensive workforce management application designed to streamline employee scheduling and time tracking. Features real-time analytics, automated shift assignments, and detailed reporting capabilities. The system helps managers optimize resource allocation while providing employees with transparency and flexibility in their schedules.',
                images: ['proyecto2.png', 'proyecto2.png', 'proyecto2.png'],
                features: [
                    'Real-time schedule management and updates',
                    'Automated conflict detection and resolution',
                    'Advanced analytics and reporting dashboard',
                    'Employee self-service portal',
                    'Mobile-responsive interface',
                    'Integration with payroll systems',
                    'Multi-location support'
                ],
                technologies: ['React', 'Node.js', 'Express', 'MySQL', 'Chart.js', 'JWT', 'Socket.io'],
                demoLink: '#',
                githubLink: '#'
            },
            'content-tracker': {
                title: 'Content Tracker App',
                year: '2025',
                status: 'in-progress',
                description: 'An intelligent content tracking and recommendation system that helps users organize and discover books, movies, series, and video games. Leveraging AI-powered recommendation algorithms, the app provides personalized suggestions based on user preferences, ratings, and consumption patterns.',
                images: ['proyecto3.png', 'proyecto3.png', 'proyecto3.png'],
                features: [
                    'AI-powered recommendation engine',
                    'Cross-platform content synchronization',
                    'Advanced filtering and search capabilities',
                    'Social features and content sharing',
                    'Progress tracking and statistics',
                    'Offline mode support',
                    'Integration with multiple content APIs'
                ],
                technologies: ['React', 'TypeScript', 'Supabase', 'OpenAI API', 'PWA', 'Tailwind CSS'],
                demoLink: '#',
                githubLink: '#'
            },
            'client-websites': {
                title: 'Custom Client Websites',
                year: '2020-2025',
                status: 'ongoing',
                description: 'A diverse portfolio of bespoke websites created for various clients across different industries. Each project showcases unique design solutions, custom functionality, and tailored user experiences. From e-commerce platforms to corporate websites, these projects demonstrate versatility in web development and client collaboration.',
                images: ['proyecto4.png', 'proyecto4.png', 'proyecto4.png'],
                features: [
                    'Custom design and branding solutions',
                    'E-commerce integration and payment processing',
                    'Content management systems',
                    'SEO optimization and analytics',
                    'Multi-language support',
                    'Performance optimization',
                    'Ongoing maintenance and updates'
                ],
                technologies: ['WordPress', 'PHP', 'JavaScript', 'SASS', 'WooCommerce', 'MySQL'],
                demoLink: '#',
                githubLink: null
            },
            'restaurant-menu': {
                title: 'Digital Restaurant Menu',
                year: '2024',
                status: 'completed',
                description: 'A modern digital menu management system that revolutionizes how restaurants present their offerings. Features QR code integration, real-time updates, and multi-language support. The platform enables restaurants to easily manage their menus, update prices, and provide customers with an interactive dining experience.',
                images: ['proyecto5.png', 'proyecto5.png', 'proyecto5.png'],
                features: [
                    'QR code menu access and ordering',
                    'Real-time menu updates and pricing',
                    'Multi-language menu support',
                    'Dietary restriction filters',
                    'Order management system',
                    'Analytics and customer insights',
                    'Offline capability as PWA'
                ],
                technologies: ['Vue.js', 'Firebase', 'PWA', 'QR Code API', 'Stripe', 'Vuetify'],
                demoLink: '#',
                githubLink: '#'
            },
            'streamer-app': {
                title: 'Streamer Interactive Platform',
                year: '2025',
                status: 'in-progress',
                description: 'A cutting-edge interactive platform designed for content creators and streamers. Enables real-time audience engagement through games, polls, and interactive activities. Features WebRTC integration for seamless streaming, real-time chat, and audience participation tools that enhance viewer experience.',
                images: ['proyecto6.png', 'proyecto6.png', 'proyecto6.png'],
                features: [
                    'Real-time interactive games and polls',
                    'WebRTC video streaming integration',
                    'Live chat with moderation tools',
                    'Audience participation tracking',
                    'Custom overlay and widget system',
                    'Multi-platform streaming support',
                    'Analytics and engagement metrics'
                ],
                technologies: ['React', 'Socket.io', 'Node.js', 'WebRTC', 'Redis', 'MongoDB'],
                demoLink: '#',
                githubLink: '#'
            }
        };
    }
    
    setupProjectCards() {
        const projectCards = document.querySelectorAll('.project-card');
        
        projectCards.forEach(card => {
            const viewDetailsBtn = card.querySelector('.view-details');
            
            if (viewDetailsBtn) {
                viewDetailsBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    const projectId = card.dataset.project;
                    this.openModal(projectId);
                });
            }
            
            // Add hover effects
            this.addHoverEffects(card);
        });
    }
    
    addHoverEffects(card) {
        const image = card.querySelector('.project-image img');
        const overlay = card.querySelector('.project-overlay');
        
        card.addEventListener('mouseenter', () => {
            // Particle effect on hover
            this.createHoverParticles(card);
        });
        
        card.addEventListener('mouseleave', () => {
            this.clearHoverParticles(card);
        });
    }
    
    createHoverParticles(card) {
        const rect = card.getBoundingClientRect();
        const particleCount = 5;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'hover-particle';
            particle.style.cssText = `
                position: absolute;
                width: 4px;
                height: 4px;
                background: var(--color-primary);
                border-radius: 50%;
                pointer-events: none;
                z-index: 10;
                opacity: 0;
                left: ${Math.random() * rect.width}px;
                top: ${Math.random() * rect.height}px;
                animation: particleFloat 2s ease-out infinite;
            `;
            
            card.appendChild(particle);
            
            setTimeout(() => {
                particle.style.opacity = '1';
            }, i * 100);
        }
    }
    
    clearHoverParticles(card) {
        const particles = card.querySelectorAll('.hover-particle');
        particles.forEach(particle => {
            particle.style.animation = 'particleFadeOut 0.3s ease-out forwards';
            setTimeout(() => {
                if (particle.parentNode) {
                    particle.parentNode.removeChild(particle);
                }
            }, 300);
        });
    }
    
    setupModal() {
        // Close modal events
        this.modalClose.addEventListener('click', () => this.closeModal());
        this.modalOverlay.addEventListener('click', () => this.closeModal());
        
        // Close with Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.modal.classList.contains('active')) {
                this.closeModal();
            }
        });
    }
    
    openModal(projectId) {
        const project = this.projects[projectId];
        if (!project) return;
        
        // Populate modal content
        document.getElementById('modal-title').textContent = project.title;
        document.getElementById('modal-year').textContent = project.year;
        document.getElementById('modal-description').textContent = project.description;
        
        // Status badge
        const statusElement = document.getElementById('modal-status');
        statusElement.textContent = project.status.replace('-', ' ').toUpperCase();
        statusElement.className = `status-badge ${project.status}`;
        
        // Main image
        const mainImage = document.getElementById('modal-main-image');
        mainImage.src = project.images[0];
        mainImage.alt = project.title;
        
        // Thumbnails
        const thumbnailsContainer = document.getElementById('modal-thumbnails');
        thumbnailsContainer.innerHTML = '';
        project.images.forEach((image, index) => {
            const thumbnail = document.createElement('img');
            thumbnail.src = image;
            thumbnail.alt = `${project.title} screenshot ${index + 1}`;
            thumbnail.className = `thumbnail ${index === 0 ? 'active' : ''}`;
            thumbnail.addEventListener('click', () => {
                mainImage.src = image;
                thumbnailsContainer.querySelectorAll('.thumbnail').forEach(t => t.classList.remove('active'));
                thumbnail.classList.add('active');
            });
            thumbnailsContainer.appendChild(thumbnail);
        });
        
        // Features
        const featuresContainer = document.getElementById('modal-features');
        featuresContainer.innerHTML = '';
        project.features.forEach(feature => {
            const li = document.createElement('li');
            li.textContent = feature;
            featuresContainer.appendChild(li);
        });
        
        // Technologies
        const techContainer = document.getElementById('modal-tech-tags');
        techContainer.innerHTML = '';
        project.technologies.forEach(tech => {
            const span = document.createElement('span');
            span.className = 'tech-tag';
            span.textContent = tech;
            techContainer.appendChild(span);
        });
        
        // Links
        const demoLink = document.getElementById('modal-demo-link');
        const githubLink = document.getElementById('modal-github-link');
        
        demoLink.href = project.demoLink;
        demoLink.style.display = project.demoLink === '#' ? 'none' : 'flex';
        
        if (project.githubLink) {
            githubLink.href = project.githubLink;
            githubLink.style.display = 'flex';
        } else {
            githubLink.style.display = 'none';
        }
        
        // Show modal
        this.modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Animation
        const modalContent = this.modal.querySelector('.modal-content');
        modalContent.style.animation = 'slideInUp 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    }
    
    closeModal() {
        const modalContent = this.modal.querySelector('.modal-content');
        modalContent.style.animation = 'slideOutDown 0.3s ease-in';
        
        setTimeout(() => {
            this.modal.classList.remove('active');
            document.body.style.overflow = '';
        }, 300);
    }
    
    // Animation handled by ScrollAnimations class
}

// Additional CSS animations
const projectStyles = `
@keyframes particleFloat {
    0% {
        transform: translateY(0px) scale(0);
        opacity: 0;
    }
    50% {
        opacity: 1;
    }
    100% {
        transform: translateY(-20px) scale(1);
        opacity: 0;
    }
}

@keyframes particleFadeOut {
    to {
        opacity: 0;
        transform: scale(0);
    }
}

@keyframes slideOutDown {
    from {
        opacity: 1;
        transform: translateY(0);
    }
    to {
        opacity: 0;
        transform: translateY(50px);
    }
}

.project-card {
    position: relative;
    overflow: hidden;
}

.hover-particle {
    animation: particleFloat 2s ease-out infinite;
}

/* Smooth filter transitions - Removed duplicate */

.project-card.filter-hidden {
    opacity: 0;
    transform: scale(0.8);
    pointer-events: none;
}

/* Enhanced modal animations */
.modal-content {
    transform-origin: center center;
}

/* Loading state for images */
.project-image img {
    transition: opacity 0.3s ease;
}

.project-image img[src=""] {
    opacity: 0;
}

.project-image img:not([src=""]) {
    opacity: 1;
}
`;

// Initialize projects system
function initProjectsSystem() {
    // Inject styles
    const styleSheet = document.createElement('style');
    styleSheet.textContent = projectStyles;
    document.head.appendChild(styleSheet);
    
    // Initialize manager
    new ProjectsManager();
}

// Auto-initialize
(document.readyState === 'loading' 
    ? document.addEventListener('DOMContentLoaded', initProjectsSystem)
    : initProjectsSystem());