document.addEventListener('DOMContentLoaded', () => {
    // 1. Apertura Ceremonial de la Invitación
    const openingOverlay = document.getElementById('openingOverlay');
    const mainInvitation = document.getElementById('mainInvitation');
    const openBtns = [
        document.getElementById('openBtn'),
        document.getElementById('openBtnText')
    ];

    openBtns.forEach(btn => {
        if (!btn) return;
        btn.addEventListener('click', () => {
            openingOverlay.classList.add('fade-out');
            mainInvitation.classList.remove('hidden');
            burstParticles();
        });
    });

    // 2. Cuenta Regresiva al Domingo 6 de Diciembre 2026 a las 10:00 AM
    const eventDate = new Date('2026-12-06T10:00:00').getTime();

    function updateCountdown() {
        const now = new Date().getTime();
        const distance = eventDate - now;

        if (distance <= 0) {
            document.getElementById('countdown').innerHTML =
                '<strong style="color:#fce38a; font-family:Cinzel,serif;">¡HOY ES EL GRAN TOQUE DE FUMI AÑÁ! ASHÉ</strong>';
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById('days').textContent = String(days).padStart(2, '0');
        document.getElementById('hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
        document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);

    // 3. Efecto 3D interactivo en las tarjetas de Elegguá y Shangó
    const tiltCards = document.querySelectorAll('.tilt-card');
    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -7;
            const rotateY = ((x - centerX) / centerX) * 7;
            card.style.transform = `perspective(700px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(700px) rotateX(0) rotateY(0) scale(1)';
        });
    });

    // 4. Confirmación dinámica por WhatsApp (04242423463)
    const rsvpForm = document.getElementById('rsvpForm');
    const vipPass = document.getElementById('vipPass');
    const passGuestName = document.getElementById('passGuestName');
    const whatsappNumber = '584242423463';

    if (rsvpForm) {
        rsvpForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const nombreInput = document.getElementById('nombre');
            const apellidoInput = document.getElementById('apellido');

            const nombre = nombreInput.value.trim();
            const apellido = apellidoInput.value.trim();
            if (!nombre || !apellido) return;

            const nombreCompleto = `${nombre} ${apellido}`;

            const mensaje = [
                '¡Ashé! Confirmo mi asistencia al *Fumi Añá* en honor a *Elegguá y Shangó*.',
                `👤 *Nombre y Apellido:* ${nombreCompleto}`,
                '📅 *Fecha:* Domingo 6 de Diciembre',
                '⏰ *Hora:* 10:00 AM',
                '📍 *Lugar:* Av. Este 14 con esquina El Muerto, al frente del Restaurant Gallegos, El Choleo VIP Restaurante.'
            ].join('\n');

            const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(mensaje)}`;

            if (passGuestName && vipPass) {
                passGuestName.textContent = nombreCompleto;
                vipPass.classList.remove('hidden');
            }

            burstParticles();
            rsvpForm.reset();

            window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
        });
    }

    // 5. Sistema de Partículas en Canvas (Chispas de Shangó y Luz de Elegguá)
    const canvas = document.getElementById('particlesCanvas');
    const ctx = canvas.getContext('2d');
    let particles = [];
    const colors = ['#d90429', '#e5b84b', '#fce38a', '#ffffff'];

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    class Particle {
        constructor(x, y, burst = false) {
            this.x = x ?? Math.random() * canvas.width;
            this.y = y ?? canvas.height + Math.random() * 100;
            this.size = burst ? Math.random() * 4 + 2 : Math.random() * 2.5 + 0.8;
            this.speedY = burst ? (Math.random() - 0.5) * 8 : -(Math.random() * 0.9 + 0.3);
            this.speedX = burst ? (Math.random() - 0.5) * 8 : (Math.random() - 0.5) * 0.5;
            this.color = colors[Math.floor(Math.random() * colors.length)];
            this.alpha = 1;
            this.burst = burst;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            if (this.burst) {
                this.alpha -= 0.018;
            } else if (this.y < -10) {
                this.y = canvas.height + 10;
                this.x = Math.random() * canvas.width;
            }
        }

        draw() {
            ctx.save();
            ctx.globalAlpha = Math.max(0, this.alpha);
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }

    for (let i = 0; i < 45; i++) {
        particles.push(new Particle(Math.random() * canvas.width, Math.random() * canvas.height));
    }

    function burstParticles() {
        const cx = window.innerWidth / 2;
        const cy = window.innerHeight / 2;
        for (let i = 0; i < 65; i++) {
            particles.push(new Particle(cx, cy, true));
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles = particles.filter(p => !p.burst || p.alpha > 0);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animate);
    }
    animate();
});