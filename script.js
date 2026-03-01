// Create particles
const particlesContainer = document.getElementById('particles');
for (let i = 0; i < 50; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 15 + 's';
    particle.style.animationDuration = (10 + Math.random() * 10) + 's';
    particlesContainer.appendChild(particle);
}

// Countdown timer
const releaseDate = new Date('2026-03-29T00:00:00').getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const distance = releaseDate - now;
    
    if (distance > 0) {
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        document.getElementById('days').textContent = String(days).padStart(2, '0');
        document.getElementById('hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
        document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
    } else {
        document.getElementById('countdown').innerHTML = '<div class="time-box" style="grid-column: span 4;"><span class="time-number">🎉</span><span class="time-label">متاحة الآن!</span></div>';
    }
}

setInterval(updateCountdown, 1000);
updateCountdown();

// Handle download
function handleDownload(e) {
    e.preventDefault();
    const btn = e.currentTarget;
    const originalContent = btn.innerHTML;
    
    btn.innerHTML = '<span>⏳</span><span>جاري التحميل...</span>';
    btn.style.background = 'linear-gradient(135deg, #00b894 0%, #00cec9 100%)';
    
    setTimeout(() => {
        window.open('https://animeplay306-dev.github.io/Game_Food/game.apk', '_blank');
        btn.innerHTML = '<span>✅</span><span>تم فتح الرابط!</span>';
        
        setTimeout(() => {
            btn.innerHTML = originalContent;
            btn.style.background = '';
        }, 3000);
    }, 1500);
}

// Add parallax effect
document.addEventListener('mousemove', (e) => {
    const cards = document.querySelectorAll('.feature-card');
    const mouseX = e.clientX / window.innerWidth - 0.5;
    const mouseY = e.clientY / window.innerHeight - 0.5;
    
    cards.forEach((card, index) => {
        const speed = (index + 1) * 10;
        const x = mouseX * speed;
        const y = mouseY * speed;
        card.style.transform = `translate(${x}px, ${y}px)`;
    });
});

// Intersection Observer for animations
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
});

document.querySelectorAll('.feature-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(50px)';
    card.style.transition = 'all 0.6s ease';
    observer.observe(card);
});
