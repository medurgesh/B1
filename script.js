// Create twinkling stars
function createStars() {
    const starsContainer = document.querySelector('.stars');
    for (let i = 0; i < 100; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animationDelay = Math.random() * 2 + 's';
        star.style.animationDuration = (Math.random() * 3 + 2) + 's';
        starsContainer.appendChild(star);
    }
}

// Confetti explosion
function createConfetti() {
    const confettiContainer = document.getElementById('confetti');
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#ff9a56', '#a8e6cf'];
    
    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDelay = Math.random() * 0.5 + 's';
        confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
        confettiContainer.appendChild(confetti);
        
        // Remove confetti after animation
        setTimeout(() => {
            confetti.remove();
        }, 4000);
    }
}

// Candle flicker effect
function flickerCandles() {
    const flames = document.querySelectorAll('.flame');
    flames.forEach((flame, index) => {
        setInterval(() => {
            flame.style.animationDuration = (0.2 + Math.random() * 0.3) + 's';
        }, 200 + index * 100);
    });
}

// Main interactions
document.addEventListener('DOMContentLoaded', function() {
    createStars();
    flickerCandles();
    
    const wishBtn = document.getElementById('wishBtn');
    const personalSection = document.getElementById('personalSection');
    const title = document.getElementById('title');
    const message = document.getElementById('message');
    
    let wishes = 0;
    
    wishBtn.addEventListener('click', function() {
        wishes++;
        
        // First click: Confetti + show personal section
        if (wishes === 1) {
            createConfetti();
            personalSection.classList.add('show');
            title.textContent = "Raheesh, You're the BEST! 🎉";
            this.textContent = 'Raheesh, Party Time! 🥳';
            
            // Shake cake
            document.querySelector('.cake').style.animation = 'shake 0.5s ease-in-out';
            setTimeout(() => {
                document.querySelector('.cake').style.animation = '';
            }, 500);
        }
        
        // Second click: Extra celebration
        else if (wishes === 2) {
            createConfetti();
            title.innerHTML = "Raheesh is LEGENDARY! 🔥";
            message.innerHTML = "Raheesh, let's celebrate YOU today! <br> You deserve ALL the happiness! 💖";
            this.textContent = 'Raheesh, One more time! 🎊';
            
            // Bigger flames
            document.querySelectorAll('.flame').forEach(flame => {
                flame.style.transform = 'translateX(-50%) scale(1.5)';
            });
        }
        
        // Third click: Final celebration
        else {
            createConfetti();
            title.innerHTML = "HAPPY BIRTHDAY RAHEESH! 🎂✨";
            this.style.display = 'none';
            
            // Continuous confetti
            setInterval(createConfetti, 1000);
        }
    });
    
    // Add shake animation to CSS via JS
    const shakeKeyframes = `
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-10px); }
            75% { transform: translateX(10px); }
        }
    `;
    const style = document.createElement('style');
    style.textContent = shakeKeyframes;
    document.head.appendChild(style);
    
    // Mobile responsiveness
    function handleResize() {
        if (window.innerWidth <= 768) {
            wishBtn.style.fontSize = '1em';
            title.style.fontSize = '2.2em';
        }
    }
    
    window.addEventListener('resize', handleResize);
    handleResize();
});