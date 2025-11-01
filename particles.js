class ParticleSystem {
    constructor(canvas, options = {}) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.particles = [];
        
        // Configuración por defecto
        this.options = {
            particleCount: 50,
            particleSize: 2,
            particleSpeed: 0.5,
            particleColor: '#4CAF50',
            particleOpacity: 0.6,
            connectionDistance: 150,
            connectionOpacity: 0.3,
            ...options
        };
        
        this.init();
        this.animate();
        this.handleResize();
    }
    
    init() {
        this.resizeCanvas();
        this.createParticles();
    }
    
    resizeCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    createParticles() {
        this.particles = [];
        for (let i = 0; i < this.options.particleCount; i++) {
            this.particles.push(new Particle(this.canvas, this.options));
        }
    }
    
    handleResize() {
        window.addEventListener('resize', () => {
            this.resizeCanvas();
            this.createParticles();
        });
    }
    
    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Actualizar y dibujar partículas
        for (let particle of this.particles) {
            particle.update();
            particle.draw(this.ctx);
        }
        
        // Dibujar conexiones
        this.drawConnections();
        
        requestAnimationFrame(() => this.animate());
    }
    
    drawConnections() {
        for (let i = 0; i < this.particles.length; i++) {
            for (let j = i + 1; j < this.particles.length; j++) {
                const distance = this.getDistance(this.particles[i], this.particles[j]);
                
                if (distance < this.options.connectionDistance) {
                    const opacity = (1 - distance / this.options.connectionDistance) * this.options.connectionOpacity;
                    
                    this.ctx.beginPath();
                    this.ctx.strokeStyle = `rgba(76, 175, 80, ${opacity})`;
                    this.ctx.lineWidth = 1;
                    this.ctx.moveTo(this.particles[i].x, this.particles[i].y);
                    this.ctx.lineTo(this.particles[j].x, this.particles[j].y);
                    this.ctx.stroke();
                }
            }
        }
    }
    
    getDistance(p1, p2) {
        return Math.sqrt((p1.x - p2.x) ** 2 + (p1.y - p2.y) ** 2);
    }
}

class Particle {
    constructor(canvas, options) {
        this.canvas = canvas;
        this.options = options;
        this.reset();
        
        // Velocidad aleatoria
        this.vx = (Math.random() - 0.5) * this.options.particleSpeed;
        this.vy = (Math.random() - 0.5) * this.options.particleSpeed;
    }
    
    reset() {
        this.x = Math.random() * this.canvas.width;
        this.y = Math.random() * this.canvas.height;
        this.size = Math.random() * this.options.particleSize + 1;
        this.opacity = Math.random() * this.options.particleOpacity + 0.1;
    }
    
    update() {
        this.x += this.vx;
        this.y += this.vy;
        
        // Rebote en los bordes
        if (this.x < 0 || this.x > this.canvas.width) {
            this.vx *= -1;
        }
        if (this.y < 0 || this.y > this.canvas.height) {
            this.vy *= -1;
        }
        
        // Mantener dentro de los límites
        this.x = Math.max(0, Math.min(this.canvas.width, this.x));
        this.y = Math.max(0, Math.min(this.canvas.height, this.y));
    }
    
    draw(ctx) {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(76, 175, 80, ${this.opacity})`;
        ctx.fill();
    }
}

// Función para inicializar las partículas
function initParticles() {
    const canvas = document.getElementById('particles-canvas');
    if (canvas) {
        new ParticleSystem(canvas, {
            particleCount: window.innerWidth < 768 ? 25 : 50,
            particleSpeed: 0.8,
            connectionDistance: 120
        });
    }
}

// Inicializar cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initParticles);
} else {
    initParticles();
}