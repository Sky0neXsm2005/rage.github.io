// Global variables
let stats = {
    totalWords: 0,
    rageCount: 0,
    calmCount: 0
};

// Motivational quotes in Thai
const quotes = [
    "ความโกรธเป็นกรด ทำลายภาชนะที่บรรจุมากกว่าสิ่งที่เราหลั่งใส่",
    "การให้อภัยไม่ได้หมายความว่าเราอ่อนแอ แต่หมายความว่าเราแข็งแกร่งพอที่จะปล่อยวาง",
    "ความโกรธคือการลงโทษตัวเองด้วยความผิดของคนอื่น",
    "เมื่อเราโกรธ ให้นับหนึ่งถึงสิบ เมื่อโกรธมาก ให้นับถึงร้อย",
    "ความสุขไม่ได้มาจากการไม่มีปัญหา แต่มาจากความสามารถในการจัดการกับมัน",
    "วันเลวๆ ไม่ได้หมายความว่าชีวิตเลว",
    "บางครั้งเราต้องผ่านพายุเพื่อจะได้เห็นรุ้ง",
    "ความเจ็บปวดวันนี้คือความแข็งแกร่งของวันพรุ่งนี้",
    "อย่าให้ความโกรธของวันนี้ทำลายความสุขของวันพรุ่งนี้",
    "การหายใจลึกๆ คือกุญแจสำคัญในการควบคุมอารมณ์",
    "เราไม่สามารถควบคุมสิ่งที่เกิดขึ้นได้ แต่เราควบคุมปฏิกิริยาของเราได้",
    "ความโกรธเป็นเพียงสัญญาณว่าอะไรบางอย่างต้องการการเปลี่ยนแปลง"
];

// DOM Elements
const ventText = document.getElementById('ventText');
const angerMeter = document.getElementById('angerMeter');
const angerText = document.getElementById('angerText');
const rageBtn = document.getElementById('rageBtn');
const destroyBtn = document.getElementById('destroyBtn');
const calmBtn = document.getElementById('calmBtn');
const newQuoteBtn = document.getElementById('newQuoteBtn');
const quoteDisplay = document.getElementById('quoteDisplay');
const totalWordsEl = document.getElementById('totalWords');
const rageCountEl = document.getElementById('rageCount');
const calmCountEl = document.getElementById('calmCount');
const particlesContainer = document.getElementById('particles');

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    loadStats();
    updateStatsDisplay();
    startParticleSystem();
    
    // Display random quote on load
    displayRandomQuote();
});

// Text input monitoring
ventText.addEventListener('input', function() {
    const text = this.value;
    const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
    
    // Update anger meter based on text intensity
    const angerLevel = Math.min(100, Math.floor((text.length / 10) + (wordCount / 2)));
    updateAngerMeter(angerLevel);
    
    // Update word count
    stats.totalWords = Math.max(stats.totalWords, wordCount);
    updateStatsDisplay();
});

// Button event listeners
rageBtn.addEventListener('click', function() {
    releaseRage();
});

destroyBtn.addEventListener('click', function() {
    destroyAll();
});

calmBtn.addEventListener('click', function() {
    findPeace();
});

newQuoteBtn.addEventListener('click', function() {
    displayRandomQuote();
});

// Functions
function updateAngerMeter(level) {
    angerMeter.style.width = level + '%';
    angerText.textContent = level + '%';
    
    // Add visual effects based on anger level
    if (level > 80) {
        angerMeter.style.boxShadow = '0 0 30px rgba(255, 0, 0, 1)';
        document.body.classList.add('shake');
        setTimeout(() => document.body.classList.remove('shake'), 500);
    } else if (level > 50) {
        angerMeter.style.boxShadow = '0 0 20px rgba(255, 0, 0, 0.8)';
    } else {
        angerMeter.style.boxShadow = '0 0 10px rgba(255, 0, 0, 0.4)';
    }
}

function releaseRage() {
    const text = ventText.value.trim();
    if (!text) {
        alert('พิมพ์ความรู้สึกลงไปก่อนนะ!');
        return;
    }
    
    // Increase rage count
    stats.rageCount++;
    updateStatsDisplay();
    saveStats();
    
    // Visual effects
    createExplosion();
    flashScreen('red');
    
    // Shake effect
    document.body.classList.add('shake');
    setTimeout(() => document.body.classList.remove('shake'), 1000);
    
    // Success message
    setTimeout(() => {
        alert('💥 ระเบิดความโกรธสำเร็จ! รู้สึกดีขึ้นหรือยัง? 💥');
    }, 1000);
}

function destroyAll() {
    // Clear everything with dramatic effect
    ventText.value = '';
    updateAngerMeter(0);
    
    // Visual effects
    createMegaExplosion();
    flashScreen('orange');
    
    // Reset some stats
    stats.rageCount++;
    updateStatsDisplay();
    saveStats();
    
    setTimeout(() => {
        alert('💀 ทำลายล้างสำเร็จ! เริ่มใหม่ได้เลย! 💀');
    }, 1500);
}

function findPeace() {
    const text = ventText.value.trim();
    
    if (text) {
        // Gradual calm down
        let currentLevel = parseInt(angerText.textContent);
        const calmInterval = setInterval(() => {
            currentLevel -= 5;
            if (currentLevel <= 0) {
                currentLevel = 0;
                clearInterval(calmInterval);
                
                // Final calm message
                setTimeout(() => {
                    alert('✨ ใจเย็นลงแล้ว สู้ต่อไป! ✨');
                }, 500);
            }
            updateAngerMeter(currentLevel);
        }, 100);
        
        // Change background to calm mode
        document.body.classList.add('calm-mode');
        setTimeout(() => {
            document.body.classList.remove('calm-mode');
        }, 3000);
        
        stats.calmCount++;
        updateStatsDisplay();
        saveStats();
        
        // Show peaceful particles
        createPeacefulParticles();
    } else {
        displayRandomQuote();
        alert('✨ หาความสงบในจิตใจ ✨');
    }
}

function displayRandomQuote() {
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    quoteDisplay.textContent = randomQuote;
    
    // Add animation
    quoteDisplay.style.opacity = '0';
    setTimeout(() => {
        quoteDisplay.style.opacity = '1';
    }, 200);
}

function updateStatsDisplay() {
    totalWordsEl.textContent = stats.totalWords;
    rageCountEl.textContent = stats.rageCount;
    calmCountEl.textContent = stats.calmCount;
}

function saveStats() {
    // Since localStorage is not available, we'll just keep in memory
    // In a real environment, you would use localStorage.setItem('rageStats', JSON.stringify(stats));
}

function loadStats() {
    // Since localStorage is not available, start with default values
    // In a real environment, you would use JSON.parse(localStorage.getItem('rageStats') || '{}');
}

// Visual Effects
function flashScreen(color) {
    const flash = document.createElement('div');
    flash.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: ${color};
        opacity: 0.8;
        z-index: 9999;
        pointer-events: none;
        animation: flash 0.5s ease-out;
    `;
    
    // Add flash animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes flash {
            0% { opacity: 0.8; }
            50% { opacity: 0.3; }
            100% { opacity: 0; }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(flash);
    setTimeout(() => {
        document.body.removeChild(flash);
        document.head.removeChild(style);
    }, 500);
}

function createExplosion() {
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: fixed;
                width: 8px;
                height: 8px;
                background: ${Math.random() > 0.5 ? '#ff0000' : '#ff4400'};
                border-radius: 50%;
                top: 50%;
                left: 50%;
                pointer-events: none;
                z-index: 1000;
                animation: explodeParticle 1s ease-out forwards;
            `;
            
            // Random direction for explosion
            const angle = (Math.PI * 2 * i) / 20;
            const distance = 100 + Math.random() * 100;
            const endX = Math.cos(angle) * distance;
            const endY = Math.sin(angle) * distance;
            
            const style = document.createElement('style');
            style.textContent = `
                @keyframes explodeParticle {
                    0% {
                        transform: translate(-50%, -50%) scale(1);
                        opacity: 1;
                    }
                    100% {
                        transform: translate(calc(-50% + ${endX}px), calc(-50% + ${endY}px)) scale(0);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
            
            document.body.appendChild(particle);
            
            setTimeout(() => {
                document.body.removeChild(particle);
                document.head.removeChild(style);
            }, 1000);
        }, i * 50);
    }
}

function createMegaExplosion() {
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: fixed;
                width: ${4 + Math.random() * 12}px;
                height: ${4 + Math.random() * 12}px;
                background: ${['#ff0000', '#ff4400', '#ff6600', '#ffaa00'][Math.floor(Math.random() * 4)]};
                border-radius: 50%;
                top: ${Math.random() * 100}%;
                left: ${Math.random() * 100}%;
                pointer-events: none;
                z-index: 1000;
                animation: megaExplode 2s ease-out forwards;
            `;
            
            const style = document.createElement('style');
            style.textContent = `
                @keyframes megaExplode {
                    0% {
                        transform: scale(0) rotate(0deg);
                        opacity: 1;
                    }
                    50% {
                        transform: scale(1.5) rotate(180deg);
                        opacity: 0.8;
                    }
                    100% {
                        transform: scale(0) rotate(360deg);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
            
            document.body.appendChild(particle);
            
            setTimeout(() => {
                document.body.removeChild(particle);
                document.head.removeChild(style);
            }, 2000);
        }, i * 20);
    }
}

function createPeacefulParticles() {
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: fixed;
                width: 6px;
                height: 6px;
                background: ${['#00ff00', '#44ff44', '#88ff88', '#aaffaa'][Math.floor(Math.random() * 4)]};
                border-radius: 50%;
                top: ${Math.random() * 100}%;
                left: ${Math.random() * 100}%;
                pointer-events: none;
                z-index: 1000;
                animation: peaceful 3s ease-in-out forwards;
                box-shadow: 0 0 10px currentColor;
            `;
            
            const style = document.createElement('style');
            style.textContent = `
                @keyframes peaceful {
                    0% {
                        transform: scale(0) translateY(0);
                        opacity: 0;
                    }
                    50% {
                        transform: scale(1) translateY(-20px);
                        opacity: 1;
                    }
                    100% {
                        transform: scale(0) translateY(-40px);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
            
            document.body.appendChild(particle);
            
            setTimeout(() => {
                document.body.removeChild(particle);
                document.head.removeChild(style);
            }, 3000);
        }, i * 100);
    }
}

// Particle System
function startParticleSystem() {
    setInterval(() => {
        createFloatingParticle();
    }, 1000);
}

function createFloatingParticle() {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 2 + 's';
    particle.style.animationDuration = (3 + Math.random() * 2) + 's';
    
    // Random colors for particles
    const colors = ['#ff0000', '#ff4400', '#ff6600', '#ffaa00'];
    particle.style.background = colors[Math.floor(Math.random() * colors.length)];
    
    particlesContainer.appendChild(particle);
    
    // Remove particle after animation
    setTimeout(() => {
        if (particlesContainer.contains(particle)) {
            particlesContainer.removeChild(particle);
        }
    }, 5000);
}

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl + Enter to release rage
    if (e.ctrlKey && e.key === 'Enter') {
        e.preventDefault();
        releaseRage();
    }
    
    // Escape to find peace
    if (e.key === 'Escape') {
        e.preventDefault();
        findPeace();
    }
    
    // Delete to destroy all
    if (e.key === 'Delete' && e.ctrlKey) {
        e.preventDefault();
        destroyAll();
    }
});

// Additional easter eggs and effects
ventText.addEventListener('keydown', function(e) {
    // Add typing sound effect simulation
    if (e.key.length === 1) {
        // Create a subtle flash for intensive typing
        if (Math.random() < 0.1) {
            document.body.style.filter = 'brightness(1.1)';
            setTimeout(() => {
                document.body.style.filter = 'brightness(1)';
            }, 50);
        }
    }
});

// Responsive anger detection
setInterval(() => {
    const text = ventText.value.toLowerCase();
    const angerWords = [
        'โกรธ', 'เกลียด', 'โมโห', 'ขี้โมโห', 'เดือดดาล', 'โซ่', 'โซ', 
        'ห่วย', 'แย่', 'เซ็ง', 'บ้า', 'เปลี่ยว', 'โหด', 'ปฏิกิริยา',
        'หัวหน้า', 'งาน', 'เครียด', 'ไฟ', 'ล้มเหลว', 'ผิดหวัง'
    ];
    
    let angerScore = 0;
    angerWords.forEach(word => {
        if (text.includes(word)) {
            angerScore += 10;
        }
    });
    
    // Add score based on caps and exclamation marks
    angerScore += (text.match(/[A-Z]/g) || []).length * 2;
    angerScore += (text.match(/!/g) || []).length * 5;
    angerScore += (text.match(/\?{2,}/g) || []).length * 3;
    
    // Update meter if anger detected
    if (angerScore > 0) {
        const currentLevel = parseInt(angerText.textContent) || 0;
        const newLevel = Math.min(100, currentLevel + Math.floor(angerScore / 5));
        updateAngerMeter(newLevel);
    }
}, 2000);

// Initialize particle system on load
window.addEventListener('load', function() {
    // Create initial burst of particles
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            createFloatingParticle();
        }, i * 500);
    }
});

// Console easter egg
console.log(`
██████╗  █████╗  ██████╗ ███████╗    ███╗   ███╗ ██████╗ ██████╗ ███████╗
██╔══██╗██╔══██╗██╔════╝ ██╔════╝    ████╗ ████║██╔═══██╗██╔══██╗██╔════╝
██████╔╝███████║██║  ███╗█████╗      ██╔████╔██║██║   ██║██║  ██║█████╗  
██╔══██╗██╔══██║██║   ██║██╔══╝      ██║╚██╔╝██║██║   ██║██║  ██║██╔══╝  
██║  ██║██║  ██║╚██████╔╝███████╗    ██║ ╚═╝ ██║╚██████╔╝██████╔╝███████╗
╚═╝  ╚═╝╚═╝  ╚═╝ ╚═════╝ ╚══════╝    ╚═╝     ╚═╝ ╚═════╝ ╚═════╝ ╚══════╝

🔥 Welcome to RAGE MODE! 🔥
ระบายอารมณ์ให้หมดเลย! 

Tips:
- Ctrl + Enter: Release Fury
- Escape: Find Peace  
- Ctrl + Delete: Destroy All
- พิมพ์ให้เต็มที่! ที่นี่ปลอดภัย
`);

// Performance optimization
let isAnimating = false;

function optimizedAnimate(callback) {
    if (!isAnimating) {
        isAnimating = true;
        requestAnimationFrame(() => {
            callback();
            isAnimating = false;
        });
    }
}