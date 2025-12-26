// Sistema de Partículas - Partículas orbitantes suaves
class ParticleSystem {
    constructor(canvas, ctx) {
        this.canvas = canvas;
        this.ctx = ctx;
        this.particles = [];
        this.centerX = canvas.width / 2;
        this.centerY = canvas.height / 2;
        this.particleCount = 30;
        
        this.initParticles();
    }
    
    initParticles() {
        for (let i = 0; i < this.particleCount; i++) {
            this.particles.push({
                angle: (Math.PI * 2 / this.particleCount) * i,
                radius: 80 + Math.random() * 40,
                speed: 0.001 + Math.random() * 0.002,
                size: 1 + Math.random() * 2,
                opacity: 0.3 + Math.random() * 0.4,
                pulsePhase: Math.random() * Math.PI * 2
            });
        }
    }
    
    update(intensity = 1) {
        this.particles.forEach(particle => {
            particle.angle += particle.speed;
            particle.pulsePhase += 0.02;
            
            // Pulsação suave do raio
            const pulseFactor = 1 + Math.sin(particle.pulsePhase) * 0.1;
            particle.currentRadius = particle.radius * pulseFactor * intensity;
        });
    }
    
    draw() {
        this.particles.forEach(particle => {
            const x = this.centerX + Math.cos(particle.angle) * particle.currentRadius;
            const y = this.centerY + Math.sin(particle.angle) * particle.currentRadius;
            
            this.ctx.beginPath();
            this.ctx.arc(x, y, particle.size, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(255, 220, 240, ${particle.opacity})`;
            this.ctx.fill();
            
            // Brilho suave
            this.ctx.beginPath();
            this.ctx.arc(x, y, particle.size * 2, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(255, 200, 220, ${particle.opacity * 0.3})`;
            this.ctx.fill();
        });
    }
}

// Gerenciador de Texto - Frases românticas
class TextManager {
    constructor(canvas, ctx) {
        this.canvas = canvas;
        this.ctx = ctx;
        this.phrases = [
            "Aqui eu fico.",
            "Com você, eu me sinto em casa.",
            "Esse abraço é o meu lugar.",
            "Se encaixa direitinho.",
            "Eu te apertaria agora."
        ];
        this.currentText = "";
        this.targetText = "";
        this.opacity = 0;
        this.targetOpacity = 0;
        this.fadeSpeed = 0.02;
        this.interactionCount = 0;
        this.finalText = "Se eu pudesse, te abraçava agora.";
        this.showingFinal = false;
    }
    
    showRandomPhrase() {
        if (this.showingFinal) return;
        
        this.interactionCount++;
        
        if (this.interactionCount >= 5) {
            this.targetText = this.finalText;
            this.targetOpacity = 1;
            this.showingFinal = true;
        } else {
            const randomIndex = Math.floor(Math.random() * this.phrases.length);
            this.targetText = this.phrases[randomIndex];
            this.targetOpacity = 1;
        }
    }
    
    update() {
        // Fade in/out suave
        if (this.opacity < this.targetOpacity) {
            this.opacity += this.fadeSpeed;
            if (this.opacity > this.targetOpacity) this.opacity = this.targetOpacity;
        } else if (this.opacity > this.targetOpacity) {
            this.opacity -= this.fadeSpeed;
            if (this.opacity < this.targetOpacity) this.opacity = this.targetOpacity;
        }
        
        // Atualiza texto atual
        if (this.targetOpacity === 0 && this.opacity < 0.1) {
            this.currentText = "";
        } else if (this.targetText !== this.currentText && this.opacity < 0.1) {
            this.currentText = this.targetText;
        }
        
        // Auto fade out após 3 segundos
        if (this.opacity > 0.9 && this.targetOpacity === 1) {
            setTimeout(() => {
                this.targetOpacity = 0;
            }, 3000);
        }
    }
    
    draw() {
        if (this.opacity > 0.01) {
            this.ctx.save();
            this.ctx.font = '24px Georgia, serif';
            this.ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity * 0.9})`;
            this.ctx.textAlign = 'center';
            this.ctx.textBaseline = 'middle';
            this.ctx.shadowColor = 'rgba(255, 200, 220, 0.5)';
            this.ctx.shadowBlur = 10;
            
            this.ctx.fillText(this.currentText, this.canvas.width / 2, this.canvas.height / 2);
            this.ctx.restore();
        }
    }
}

// Animação Principal - Abraço de Urso
class BearHugAnimation {
    constructor(canvas, ctx) {
        this.canvas = canvas;
        this.ctx = ctx;
        this.centerX = canvas.width / 2;
        this.centerY = canvas.height / 2;
        
        // Núcleos de luz
        this.core1 = {
            x: this.centerX - 100,
            y: this.centerY,
            targetX: this.centerX,
            size: 40,
            glow: 0
        };
        
        this.core2 = {
            x: this.centerX + 100,
            y: this.centerY,
            targetX: this.centerX,
            size: 40,
            glow: 0
        };
        
        // Animação
        this.time = 0;
        this.hugProgress = 0;
        this.isHugging = false;
        this.pulsePhase = 0;
        this.mouseIntensity = 1;
        
        // Gradiente de fundo
        this.createBackgroundGradient();
    }
    
    createBackgroundGradient() {
        this.bgGradient = this.ctx.createRadialGradient(
            this.centerX, this.centerY, 0,
            this.centerX, this.centerY, Math.max(this.canvas.width, this.canvas.height)
        );
        this.bgGradient.addColorStop(0, 'rgba(80, 40, 80, 1)');
        this.bgGradient.addColorStop(0.3, 'rgba(100, 60, 100, 1)');
        this.bgGradient.addColorStop(0.6, 'rgba(120, 80, 120, 1)');
        this.bgGradient.addColorStop(1, 'rgba(40, 20, 60, 1)');
    }
    
    update(mouseX, mouseY) {
        this.time += 0.01;
        this.pulsePhase += 0.02;
        
        // Distância do mouse para intensidade
        const mouseDistance = Math.sqrt(
            Math.pow(mouseX - this.centerX, 2) + 
            Math.pow(mouseY - this.centerY, 2)
        );
        this.mouseIntensity = 1 + (1 - Math.min(mouseDistance / 200, 1)) * 0.5;
        
        // Progresso do abraço
        if (!this.isHugging && this.hugProgress < 1) {
            this.hugProgress += 0.005;
            if (this.hugProgress >= 1) {
                this.hugProgress = 1;
                this.isHugging = true;
            }
        }
        
        // Movimento dos núcleos
        const easeProgress = this.easeInOutCubic(this.hugProgress);
        this.core1.x = this.core1.x + (this.core1.targetX - this.core1.x) * 0.02;
        this.core2.x = this.core2.x + (this.core2.targetX - this.core2.x) * 0.02;
        
        // Pulsação quando abraçando
        if (this.isHugging) {
            const pulseFactor = 1 + Math.sin(this.pulsePhase) * 0.1;
            this.core1.size = 40 * pulseFactor * this.mouseIntensity;
            this.core2.size = 40 * pulseFactor * this.mouseIntensity;
        }
    }
    
    easeInOutCubic(t) {
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }
    
    draw() {
        // Fundo
        this.ctx.fillStyle = this.bgGradient;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Núcleos de luz
        this.drawGlowingCore(this.core1.x, this.core1.y, this.core1.size);
        this.drawGlowingCore(this.core2.x, this.core2.y, this.core2.size);
        
        // Quando abraçando, cria um único núcleo unificado
        if (this.isHugging) {
            const unifiedSize = (this.core1.size + this.core2.size) * 0.7;
            this.drawGlowingCore(this.centerX, this.centerY, unifiedSize, 0.8);
        }
    }
    
    drawGlowingCore(x, y, size, opacity = 1) {
        // Núcleo principal
        const gradient = this.ctx.createRadialGradient(x, y, 0, x, y, size * 2);
        gradient.addColorStop(0, `rgba(255, 220, 240, ${opacity})`);
        gradient.addColorStop(0.3, `rgba(255, 200, 220, ${opacity * 0.8})`);
        gradient.addColorStop(0.6, `rgba(200, 150, 200, ${opacity * 0.5})`);
        gradient.addColorStop(1, `rgba(150, 100, 150, 0)`);
        
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(x - size * 2, y - size * 2, size * 4, size * 4);
        
        // Centro brilhante
        this.ctx.beginPath();
        this.ctx.arc(x, y, size * 0.3, 0, Math.PI * 2);
        this.ctx.fillStyle = `rgba(255, 255, 255, ${opacity * 0.9})`;
        this.ctx.fill();
    }
}

// Controlador Principal
class BearHugExperience {
    constructor() {
        this.canvas = document.getElementById('bearHugCanvas');
        this.ctx = this.canvas.getContext('2d');
        
        this.setupCanvas();
        this.setupComponents();
        this.setupEventListeners();
        
        this.mouseX = this.canvas.width / 2;
        this.mouseY = this.canvas.height / 2;
        
        this.animate();
    }
    
    setupCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    setupComponents() {
        this.bearHug = new BearHugAnimation(this.canvas, this.ctx);
        this.particles = new ParticleSystem(this.canvas, this.ctx);
        this.textManager = new TextManager(this.canvas, this.ctx);
    }
    
    setupEventListeners() {
        // Mouse move
        this.canvas.addEventListener('mousemove', (e) => {
            this.mouseX = e.clientX;
            this.mouseY = e.clientY;
        });
        
        // Click
        this.canvas.addEventListener('click', () => {
            this.textManager.showRandomPhrase();
        });
        
        // Resize
        window.addEventListener('resize', () => {
            this.setupCanvas();
            this.setupComponents();
        });
    }
    
    animate() {
        // Update
        this.bearHug.update(this.mouseX, this.mouseY);
        this.particles.update(this.bearHug.mouseIntensity);
        this.textManager.update();
        
        // Draw
        this.bearHug.draw();
        this.particles.draw();
        this.textManager.draw();
        
        requestAnimationFrame(() => this.animate());
    }
}

// Inicia a experiência quando a página carregar
window.addEventListener('DOMContentLoaded', () => {
    new BearHugExperience();
});