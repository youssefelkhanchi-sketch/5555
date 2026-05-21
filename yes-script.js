/* ============================================
   💕 Yes Page — Celebration Script
   ============================================ */

// ─── Particle System (same as main page) ─────
const PARTICLE_COUNT = 55;
const SHAPES = ['♥', '♡', '❤', '💕', '✦', '✧', '⋆', '❀', '✿', '☆', '💖', '💗'];
const COLORS = [
    'rgba(183, 110, 121, 0.5)',
    'rgba(155, 35, 53, 0.35)',
    'rgba(247, 202, 201, 0.6)',
    'rgba(232, 180, 184, 0.55)',
    'rgba(212, 165, 116, 0.4)',
    'rgba(192, 64, 96, 0.4)',
    'rgba(255, 133, 162, 0.45)',
    'rgba(255, 215, 0, 0.35)',
];

const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Particle {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + Math.random() * 100;
        this.size = 10 + Math.random() * 24;
        this.shape = SHAPES[Math.floor(Math.random() * SHAPES.length)];
        this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
        this.speedY = -(0.3 + Math.random() * 0.9);
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.025;
        this.opacity = 0.2 + Math.random() * 0.45;
        this.wobbleSpeed = 0.005 + Math.random() * 0.01;
        this.wobbleAmplitude = 15 + Math.random() * 30;
        this.wobbleOffset = Math.random() * Math.PI * 2;
        this.life = 0;
    }

    update() {
        this.life++;
        this.y += this.speedY;
        this.x += this.speedX + Math.sin(this.life * this.wobbleSpeed + this.wobbleOffset) * 0.35;
        this.rotation += this.rotationSpeed;

        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const dx = centerX - this.x;
        const dy = centerY - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist > 50) {
            this.x += (dx / dist) * 0.06;
            this.y += (dy / dist) * 0.025;
        }

        if (this.y < canvas.height * 0.1) {
            this.opacity *= 0.98;
        }

        if (this.y < -50 || this.opacity < 0.02) {
            this.reset();
        }
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.globalAlpha = this.opacity;
        ctx.font = `${this.size}px serif`;
        ctx.fillStyle = this.color;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(this.shape, 0, 0);
        ctx.restore();
    }
}

const particles = [];
for (let i = 0; i < PARTICLE_COUNT; i++) {
    const p = new Particle();
    p.y = Math.random() * canvas.height;
    p.life = Math.random() * 500;
    particles.push(p);
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animateParticles);
}
animateParticles();

// ─── Music ────────────────────────────────────
let musicPlaying = false;
const music = document.getElementById('bg-music');
const musicToggle = document.getElementById('music-toggle');

window.addEventListener('load', () => {
    launchConfetti();

    // Autoplay music
    music.volume = 0.3;
    music.play().then(() => {
        musicPlaying = true;
        musicToggle.textContent = '🔊';
    }).catch(() => {
        // Will play on first click
        document.addEventListener('click', () => {
            music.play().catch(() => {});
            musicPlaying = true;
            musicToggle.textContent = '🔊';
        }, { once: true });
    });
});

musicToggle.addEventListener('click', function toggleMusicBtn() {
    if (musicPlaying) {
        music.pause();
        musicPlaying = false;
        musicToggle.textContent = '🔇';
    } else {
        music.play();
        musicPlaying = true;
        musicToggle.textContent = '🔊';
    }
});

// ─── Confetti Celebration ─────────────────────
function launchConfetti() {
    const colors = ['#B76E79', '#9B2335', '#F7CAC9', '#E8B4B8', '#D4A574', '#FF85A2', '#FFD700', '#FF69B4', '#C04060', '#fff'];
    const duration = 7000;
    const end = Date.now() + duration;

    // Initial big burst
    confetti({
        particleCount: 180,
        spread: 120,
        origin: { x: 0.5, y: 0.35 },
        colors,
        scalar: 1.2,
    });

    // Continuous side cannons
    const interval = setInterval(() => {
        if (Date.now() > end) {
            clearInterval(interval);
            return;
        }

        confetti({
            particleCount: 45,
            angle: 60,
            spread: 60,
            origin: { x: 0, y: 0.6 },
            colors,
        });

        confetti({
            particleCount: 45,
            angle: 120,
            spread: 60,
            origin: { x: 1, y: 0.6 },
            colors,
        });
    }, 280);

    // Heart-shaped confetti burst
    setTimeout(() => {
        confetti({
            particleCount: 80,
            spread: 90,
            origin: { x: 0.5, y: 0.5 },
            colors: ['#FF0000', '#FF69B4', '#FF1493', '#DC143C'],
            shapes: ['circle'],
            scalar: 1.5,
        });
    }, 1500);
}
