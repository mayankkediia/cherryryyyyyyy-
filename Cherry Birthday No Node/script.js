// Birthday Website Interactive JavaScript

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // Elements
    const surpriseBtn = document.getElementById('surpriseBtn');
    const surpriseModal = document.getElementById('surpriseModal');
    const closeModal = document.querySelector('.close-modal');
    const musicBtn = document.getElementById('musicBtn');
    const birthdayMusic = document.getElementById('birthdayMusic');
    
    let isPlaying = false;
    
    // Surprise Modal Functionality
    surpriseBtn.addEventListener('click', function() {
        surpriseModal.classList.remove('hidden');
        createExtraConfetti();
        playClickSound();
    });
    
    closeModal.addEventListener('click', function() {
        surpriseModal.classList.add('hidden');
    });
    
    // Close modal when clicking outside
    surpriseModal.addEventListener('click', function(e) {
        if (e.target === surpriseModal) {
            surpriseModal.classList.add('hidden');
        }
    });
    
    // Music Control
    musicBtn.addEventListener('click', function() {
        if (!isPlaying) {
            // Create and play birthday song
            playBirthdayMelody();
            musicBtn.textContent = '🔇 Stop Music 🔇';
            musicBtn.style.background = 'linear-gradient(135deg, #e74c3c, #c0392b)';
            isPlaying = true;
        } else {
            stopAllSounds();
            musicBtn.textContent = '🎵 Play Birthday Song 🎵';
            musicBtn.style.background = 'linear-gradient(135deg, #667eea, #764ba2)';
            isPlaying = false;
        }
    });
    
    // Create extra confetti for surprise
    function createExtraConfetti() {
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.className = 'confetti-piece';
                confetti.style.left = Math.random() * 100 + '%';
                confetti.style.backgroundColor = getRandomColor();
                confetti.style.animationDelay = '0s';
                confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
                document.querySelector('.confetti').appendChild(confetti);
                
                // Remove confetti after animation
                setTimeout(() => {
                    confetti.remove();
                }, 4000);
            }, i * 100);
        }
    }
    
    // Get random color for confetti
    function getRandomColor() {
        const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#f0932b', '#eb4d4b', '#6f42c1', '#20bf6b', '#fd79a8', '#fdcb6e'];
        return colors[Math.floor(Math.random() * colors.length)];
    }
    
    // Audio Context for Birthday Melody
    let audioContext;
    let oscillator;
    
    function initAudioContext() {
        if (!audioContext) {
            audioContext = new (window.AudioContext || window.webkitAudioContext)();
        }
        return audioContext;
    }
    
    // Play Birthday Melody
    function playBirthdayMelody() {
        const ctx = initAudioContext();
        
        // Happy Birthday melody notes (simplified)
        const melody = [
            { freq: 261.63, duration: 400 }, // C4
            { freq: 261.63, duration: 200 }, // C4
            { freq: 293.66, duration: 600 }, // D4
            { freq: 261.63, duration: 600 }, // C4
            { freq: 349.23, duration: 600 }, // F4
            { freq: 329.63, duration: 1200 }, // E4
            
            { freq: 261.63, duration: 400 }, // C4
            { freq: 261.63, duration: 200 }, // C4
            { freq: 293.66, duration: 600 }, // D4
            { freq: 261.63, duration: 600 }, // C4
            { freq: 392.00, duration: 600 }, // G4
            { freq: 349.23, duration: 1200 }, // F4
        ];
        
        let currentTime = ctx.currentTime;
        
        melody.forEach((note, index) => {
            const osc = ctx.createOscillator();
            const gainNode = ctx.createGain();
            
            osc.connect(gainNode);
            gainNode.connect(ctx.destination);
            
            osc.type = 'sine';
            osc.frequency.value = note.freq;
            
            gainNode.gain.setValueAtTime(0.3, currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, currentTime + note.duration / 1000);
            
            osc.start(currentTime);
            osc.stop(currentTime + note.duration / 1000);
            
            currentTime += note.duration / 1000 + 0.05; // Small gap between notes
        });
    }
    
    // Play click sound
    function playClickSound() {
        const ctx = initAudioContext();
        const osc = ctx.createOscillator();
        const gainNode = ctx.createGain();
        
        osc.connect(gainNode);
        gainNode.connect(ctx.destination);
        
        osc.type = 'sine';
        osc.frequency.value = 800;
        
        gainNode.gain.setValueAtTime(0.3, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
        
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.1);
    }
    
    // Stop all sounds
    function stopAllSounds() {
        if (audioContext) {
            audioContext.close();
            audioContext = null;
        }
    }
    
    // Interactive Cake - Click candles to blow them out
    const candles = document.querySelectorAll('.flame');
    let candlesBlown = 0;
    
    candles.forEach((candle, index) => {
        candle.addEventListener('click', function() {
            this.style.display = 'none';
            candlesBlown++;
            playClickSound();
            
            if (candlesBlown === candles.length) {
                setTimeout(() => {
                    alert('🎉 Yay Cherry! You blew out all the candles! Make a wish! 🎉');
                    // Reset candles after 2 seconds
                    setTimeout(() => {
                        candles.forEach(c => c.style.display = 'block');
                        candlesBlown = 0;
                    }, 2000);
                }, 500);
            }
        });
        
        // Add hover effect
        candle.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(-50%) scale(1.3)';
        });
        
        candle.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(-50%) scale(1)';
        });
    });
    
    // Floating message on scroll
    let messageShown = false;
    window.addEventListener('scroll', function() {
        if (!messageShown && window.scrollY > 100) {
            showFloatingMessage('🌟 Keep scrolling for more surprises, Cherry! 🌟');
            messageShown = true;
        }
    });
    
    function showFloatingMessage(text) {
        const message = document.createElement('div');
        message.textContent = text;
        message.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, #667eea, #764ba2);
            color: white;
            padding: 15px 20px;
            border-radius: 25px;
            font-size: 1rem;
            font-weight: 600;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
            z-index: 1000;
            animation: slideInRight 0.5s ease-out;
            max-width: 300px;
        `;
        
        document.body.appendChild(message);
        
        setTimeout(() => {
            message.style.animation = 'slideOutRight 0.5s ease-in';
            setTimeout(() => message.remove(), 500);
        }, 3000);
    }
    
    // Random birthday messages for Cherry
    const birthdayMessages = [
        "✨ Cherry, you're absolutely amazing! ✨",
        "🎈 Hope your day is magical, Cherry! 🎈",
        "🌟 Shine bright, birthday star Cherry! 🌟",
        "💖 Cherry, you deserve all the happiness! 💖",
        "🎂 Another year of awesomeness, Cherry! 🎂",
        "🎉 Celebrate like the queen you are, Cherry! 🎉"
    ];
    
    // Show random message every 30 seconds
    setInterval(() => {
        const randomMessage = birthdayMessages[Math.floor(Math.random() * birthdayMessages.length)];
        showFloatingMessage(randomMessage);
    }, 30000);
    
    // Keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        if (e.code === 'Space') {
            e.preventDefault();
            createExtraConfetti();
        }
        if (e.code === 'KeyM') {
            musicBtn.click();
        }
        if (e.code === 'KeyS') {
            surpriseBtn.click();
        }
    });
    
    // Add instruction for keyboard shortcuts
    setTimeout(() => {
        showFloatingMessage('💡 Press SPACE for confetti, M for music, S for surprise!');
    }, 5000);
    
    // Cherry-specific welcome message
    setTimeout(() => {
        showFloatingMessage('🍒 Welcome to your special day, Cherry! 🍒');
    }, 2000);
    
    console.log('🎉 Birthday Website Loaded Successfully for Cherry! 🎉');
    console.log('🎂 Special shortcuts: SPACE = confetti, M = music, S = surprise');
});