/* ============================================
   💕 Anti-Gravity Romantic Particles + Logic
   ============================================ */

// ─── Configuration ───────────────────────────
const PARTICLE_COUNT = 65;
const SHAPES = ['♥', '♡', '❤', '💕', '✦', '✧', '⋆', '❀', '✿', '☆'];
const COLORS = [
    'rgba(183, 110, 121, 0.5)',
    'rgba(155, 35, 53, 0.35)',
    'rgba(247, 202, 201, 0.6)',
    'rgba(232, 180, 184, 0.55)',
    'rgba(212, 165, 116, 0.4)',
    'rgba(192, 64, 96, 0.4)',
    'rgba(255, 133, 162, 0.45)',
];

const gifStages = [
    "https://media.tenor.com/EBV7OT7ACfwAAAAj/u-u-qua-qua-u-quaa.gif",
    "https://media1.tenor.com/m/uDugCXK4vI4AAAAd/chiikawa-hachiware.gif",
    "https://media.tenor.com/f_rkpJbH1s8AAAAj/somsom1012.gif",
    "https://media.tenor.com/OGY9zdREsVAAAAAj/somsom1012.gif",
    "https://media1.tenor.com/m/WGfra-Y_Ke0AAAAd/chiikawa-sad.gif",
    "https://media.tenor.com/CivArbX7NzQAAAAj/somsom1012.gif",
    "https://media.tenor.com/5_tv1HquZlcAAAAj/chiikawa.gif",
    "https://media1.tenor.com/m/uDugCXK4vI4AAAAC/chiikawa-hachiware.gif"
];

const noMessages = [
    "La.",
    "Wach nti mt2akda? 🤔",
    "Yaaak... 🥺",
    "lahi nak3a 3liik...",
    "Matdiri li bhalaka... 😢",
    "haboobti!!! 💔",
    "Forsa lakhira! 😭",
    "Ma ghadi t9dri tcliqi 3liya 😜"
];

const yesTeasePokes = [
    "Jerbi tcliqi 3la 'La' lewel 😏",
    "Cliqi 3la La... ghi merra w7da 👀",
    "Mabghitich t3erfi chnou ghadi yw9e3? 😈",
    "Cliqi 3la La, nt7dak 😏"
];

// ─── State ────────────────────────────────────
let noClickCount = 0;
let yesTeasedCount = 0;
let runawayEnabled = false;
let musicPlaying = true;
let celebrationTriggered = false;

// ─── DOM Elements ─────────────────────────────
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');
const catGif = document.getElementById('cat-gif');
const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const music = document.getElementById('bg-music');
const musicToggle = document.getElementById('music-toggle');

// ─── Canvas Setup ─────────────────────────────
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// ─── Anti-Gravity Particle System ─────────────
class Particle {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + Math.random() * 100;
        this.size = 10 + Math.random() * 22;
        this.shape = SHAPES[Math.floor(Math.random() * SHAPES.length)];
        this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
        this.speedY = -(0.3 + Math.random() * 0.8);   // upward drift
        this.speedX = (Math.random() - 0.5) * 0.4;     // gentle horizontal
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.02;
        this.opacity = 0.15 + Math.random() * 0.4;
        this.wobbleSpeed = 0.005 + Math.random() * 0.01;
        this.wobbleAmplitude = 15 + Math.random() * 30;
        this.wobbleOffset = Math.random() * Math.PI * 2;
        this.life = 0;
    }

    update() {
        this.life++;
        // Anti-gravity: float upward
        this.y += this.speedY;
        // Gentle sinusoidal horizontal drift
        this.x += this.speedX + Math.sin(this.life * this.wobbleSpeed + this.wobbleOffset) * 0.3;
        this.rotation += this.rotationSpeed;

        // Central attractive force (subtle)
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const dx = centerX - this.x;
        const dy = centerY - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist > 50) {
            this.x += (dx / dist) * 0.05;
            this.y += (dy / dist) * 0.02;
        }

        // Fade out near the top
        if (this.y < canvas.height * 0.1) {
            this.opacity *= 0.98;
        }

        // Reset when off screen or fully faded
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

// Initialize particles
const particles = [];
for (let i = 0; i < PARTICLE_COUNT; i++) {
    const p = new Particle();
    // Spread initial particles across the screen
    p.y = Math.random() * canvas.height;
    p.life = Math.random() * 500;
    particles.push(p);
}

// Animation loop
function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animateParticles);
}
animateParticles();

// ─── Music Autoplay ───────────────────────────
music.muted = true;
music.volume = 0.3;
music.play().then(() => {
    music.muted = false;
}).catch(() => {
    document.addEventListener('click', () => {
        music.muted = false;
        music.play().catch(() => { });
    }, { once: true });
});

function toggleMusic() {
    if (musicPlaying) {
        music.pause();
        musicPlaying = false;
        musicToggle.textContent = '🔇';
    } else {
        music.muted = false;
        music.play();
        musicPlaying = true;
        musicToggle.textContent = '🔊';
    }
}
musicToggle.addEventListener('click', toggleMusic);

// ─── Yes Button Handler ──────────────────────
yesBtn.addEventListener('click', handleYesClick);

function handleYesClick() {
    if (!runawayEnabled && noClickCount < 3) {
        // Tease her to try No first
        const msg = yesTeasePokes[Math.min(yesTeasedCount, yesTeasePokes.length - 1)];
        yesTeasedCount++;
        showTeaseMessage(msg);
        return;
    }
    triggerCelebration();
}

function showTeaseMessage(msg) {
    const toast = document.getElementById('tease-toast');
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('show'), 2800);
}

// ─── No Button Handler ───────────────────────
noBtn.addEventListener('click', handleNoClick);

function handleNoClick() {
    noClickCount++;

    // Cycle through guilt-trip messages
    const msgIndex = Math.min(noClickCount, noMessages.length - 1);
    noBtn.textContent = noMessages[msgIndex];

    // Grow the Yes button bigger each time
    const currentSize = parseFloat(window.getComputedStyle(yesBtn).fontSize);
    yesBtn.style.fontSize = `${currentSize * 1.25}px`;
    const padY = Math.min(18 + noClickCount * 4, 50);
    const padX = Math.min(56 + noClickCount * 8, 110);
    yesBtn.style.padding = `${padY}px ${padX}px`;

    // Shrink No button
    if (noClickCount >= 2) {
        const noSize = parseFloat(window.getComputedStyle(noBtn).fontSize);
        noBtn.style.fontSize = `${Math.max(noSize * 0.88, 11)}px`;
    }

    // Swap GIF through stages
    const gifIndex = Math.min(noClickCount, gifStages.length - 1);
    swapGif(gifStages[gifIndex]);

    // Enable runaway at the last message instead of click 4
    if (noClickCount >= noMessages.length - 1 && !runawayEnabled) {
        // Wait a small moment to let her read the final message before it escapes
        setTimeout(() => {
            enableRunaway();
            runawayEnabled = true;
        }, 500);
    }
}

function swapGif(src) {
    catGif.style.opacity = '0';
    catGif.style.transform = 'scale(0.9)';
    setTimeout(() => {
        catGif.src = src;
        catGif.style.opacity = '1';
        catGif.style.transform = 'scale(1)';
    }, 300);
}

// ─── No Button Dodge (Runaway) ───────────────
function enableRunaway() {
    // CRITICAL: Move the No button OUT of .proposal-card and into document.body.
    // backdrop-filter on .proposal-card creates a new containing block,
    // which traps position:fixed children inside the card visually.
    // By moving to body, the button can truly fly across the ENTIRE screen.
    const rect = noBtn.getBoundingClientRect();
    noBtn.style.position = 'fixed';
    noBtn.style.left = `${rect.left}px`;
    noBtn.style.top = `${rect.top}px`;
    noBtn.style.zIndex = '9999';
    noBtn.style.margin = '0';
    document.body.appendChild(noBtn);

    // Add event listeners for dodging
    noBtn.addEventListener('mouseover', runAway);
    noBtn.addEventListener('mouseenter', runAway);
    noBtn.addEventListener('touchstart', (e) => {
        e.preventDefault();
        runAway();
    }, { passive: false });

    // Proximity detection — dodge when mouse gets within 100px
    document.addEventListener('mousemove', proximityDodge);

    // First dodge after a brief moment so she sees the button "escape"
    setTimeout(runAway, 300);
}

function createTrail(x, y) {
    const el = document.createElement('div');
    el.textContent = '💨';
    el.style.position = 'fixed';
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.zIndex = '9998';
    el.style.fontSize = '24px';
    el.style.pointerEvents = 'none';
    el.style.opacity = '1';
    el.style.transform = 'translate(-50%, -50%)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    document.body.appendChild(el);
    
    requestAnimationFrame(() => {
        el.style.opacity = '0';
        el.style.transform = 'translate(-50%, -60%) scale(1.5)';
    });
    
    setTimeout(() => el.remove(), 500);
}

function runAway() {
    if (celebrationTriggered) return;

    const currentRect = noBtn.getBoundingClientRect();
    // Add smoke trail at the current position before moving
    createTrail(currentRect.left + currentRect.width / 2, currentRect.top + currentRect.height / 2);

    const margin = 30;
    const btnW = noBtn.offsetWidth;
    const btnH = noBtn.offsetHeight;
    const maxX = window.innerWidth - btnW - margin;
    const maxY = window.innerHeight - btnH - margin;

    // Make sure it jumps far from its current position (min 150px away)
    let randomX, randomY;
    let attempts = 0;
    do {
        randomX = margin + Math.random() * (maxX - margin);
        randomY = margin + Math.random() * (maxY - margin);
        attempts++;
    } while (
        attempts < 30 &&
        Math.hypot(randomX - currentRect.left, randomY - currentRect.top) < 150
    );

    // Smooth spring-like animation
    noBtn.style.transition = 'left 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), top 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), transform 0.2s ease';
    noBtn.style.left = `${randomX}px`;
    noBtn.style.top = `${randomY}px`;

    // Add a playful rotation on each dodge
    const rotation = (Math.random() - 0.5) * 35;
    noBtn.style.transform = `rotate(${rotation}deg) scale(${0.85 + Math.random() * 0.3})`;
}

function proximityDodge(e) {
    if (!runawayEnabled || celebrationTriggered) return;
    const rect = noBtn.getBoundingClientRect();
    const btnCenterX = rect.left + rect.width / 2;
    const btnCenterY = rect.top + rect.height / 2;

    const dx = e.clientX - btnCenterX;
    const dy = e.clientY - btnCenterY;
    const distance = Math.sqrt(dx * dx + dy * dy);

    // Dodge when cursor gets within 100px
    if (distance < 100) {
        runAway();
    }
}

// ─── Celebration Trigger ─────────────────────
function triggerCelebration() {
    if (celebrationTriggered) return;
    celebrationTriggered = true;

    // Shift background
    document.body.classList.add('celebration-mode');

    // Hide question phase, show celebration
    const questionPhase = document.getElementById('question-phase');
    const celebrationPhase = document.getElementById('celebration-phase');

    questionPhase.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    questionPhase.style.opacity = '0';
    questionPhase.style.transform = 'translateY(-20px) scale(0.95)';

    setTimeout(() => {
        questionPhase.style.display = 'none';
        celebrationPhase.style.display = 'block';

        // Animate in celebration
        setTimeout(() => {
            document.getElementById('celebration-content').classList.add('visible');
        }, 100);
    }, 900);

    // Hide No button
    noBtn.classList.add('hidden');

    // Remove proximity listener
    document.removeEventListener('mousemove', proximityDodge);

    // Explosion of confetti and hearts
    launchCelebrationExplosion();

    // Boost particle system
    boostParticles();
}

function launchCelebrationExplosion() {
    const heartSymbols = ['❤', '💕', '💖', '💗', '💓', '🌹', '✨', '⭐'];
    const confettiColors = ['#B76E79', '#9B2335', '#F7CAC9', '#E8B4B8', '#D4A574', '#FF85A2', '#FFD700', '#FF69B4', '#C04060'];
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;

    // Launch 200+ particles in bursts
    for (let wave = 0; wave < 4; wave++) {
        setTimeout(() => {
            for (let i = 0; i < 60; i++) {
                const isHeart = Math.random() > 0.4;
                const el = document.createElement('div');
                el.classList.add('confetti-piece');
                if (isHeart) el.classList.add('heart-shape');

                const angle = Math.random() * Math.PI * 2;
                const velocity = 150 + Math.random() * 350;
                const driftX = Math.cos(angle) * velocity;
                const driftY = Math.sin(angle) * velocity - 100;
                const spin = (Math.random() - 0.5) * 1440;
                const duration = 2 + Math.random() * 2.5;

                el.style.setProperty('--drift-x', `${driftX}px`);
                el.style.setProperty('--drift-y', `${driftY}px`);
                el.style.setProperty('--spin', `${spin}deg`);
                el.style.setProperty('--fall-duration', `${duration}s`);

                if (isHeart) {
                    el.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
                    el.style.setProperty('--confetti-size', `${14 + Math.random() * 18}px`);
                    el.style.fontSize = `${14 + Math.random() * 18}px`;
                } else {
                    el.style.backgroundColor = confettiColors[Math.floor(Math.random() * confettiColors.length)];
                    el.style.width = `${6 + Math.random() * 8}px`;
                    el.style.height = `${6 + Math.random() * 8}px`;
                    el.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
                }

                el.style.left = `${centerX + (Math.random() - 0.5) * 40}px`;
                el.style.top = `${centerY + (Math.random() - 0.5) * 40}px`;

                document.body.appendChild(el);

                // Cleanup after animation
                setTimeout(() => el.remove(), duration * 1000 + 200);
            }
        }, wave * 400);
    }
}

function boostParticles() {
    // Add more particles temporarily
    for (let i = 0; i < 30; i++) {
        const p = new Particle();
        p.size = 14 + Math.random() * 28;
        p.opacity = 0.3 + Math.random() * 0.4;
        p.speedY = -(0.5 + Math.random() * 1.2);
        particles.push(p);
    }

    // Remove extras after 8 seconds
    setTimeout(() => {
        while (particles.length > PARTICLE_COUNT) {
            particles.pop();
        }
    }, 8000);
}
