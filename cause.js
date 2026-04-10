// Reasons database
const reasons = [
    { text: "You’re such a kind and wonderful person, and I feel lucky to share such a good bond with you. 💖", emoji: "🌟", gif: "gif1.gif" },
    { text: "May your day be filled with love, laughter, and endless joy. 🌸 ", emoji: "💗", gif: "gif2.gif" },
    { text: "Wishing you success, happiness, and everything your heart desires and hope we always stay togather. ✨ ", emoji: "💕", gif: "gif1.gif" },
    { text: "Stay the amazing girl you are—always spreading positivity around. Have the happiest year ahead! I love u :3 🥳 ", emoji: "🌟", gif: "gif2.gif" }
];

// Music Persistence Logic
const music = new Audio('birthdaysong.mp3');
music.loop = true;

window.addEventListener('load', () => {
    const isPlaying = localStorage.getItem('musicPlaying');
    const savedTime = localStorage.getItem('musicTime');
    
    if (isPlaying === 'true') {
        music.currentTime = savedTime || 0;
        music.play().catch(err => console.log("Audio resume failed:", err));
        
        // Keep saving time so the next page knows where we are
        setInterval(() => {
            localStorage.setItem('musicTime', music.currentTime);
        }, 500);
    }
});

// State management
let currentReasonIndex = 0;
const reasonsContainer = document.getElementById('reasons-container');
const shuffleButton = document.querySelector('.shuffle-button');
const reasonCounter = document.querySelector('.reason-counter');
let isTransitioning = false;

function createReasonCard(reason) {
    const card = document.createElement('div');
    card.className = 'reason-card';
    const text = document.createElement('div');
    text.className = 'reason-text';
    text.innerHTML = `${reason.emoji} ${reason.text}`;
    const gifOverlay = document.createElement('div');
    gifOverlay.className = 'gif-overlay';
    gifOverlay.innerHTML = `<img src="${reason.gif}" alt="Friendship Memory">`;
    card.appendChild(text);
    card.appendChild(gifOverlay);
    gsap.from(card, { opacity: 0, y: 50, duration: 0.5, ease: "back.out" });
    return card;
}

function displayNewReason() {
    if (isTransitioning) return;
    isTransitioning = true;
    if (currentReasonIndex < reasons.length) {
        const card = createReasonCard(reasons[currentReasonIndex]);
        reasonsContainer.appendChild(card);
        reasonCounter.textContent = `Reason ${currentReasonIndex + 1} of ${reasons.length}`;
        currentReasonIndex++;
        if (currentReasonIndex === reasons.length) {
            gsap.to(shuffleButton, {
                scale: 1.1, duration: 0.5, ease: "elastic.out",
                onComplete: () => {
                    shuffleButton.textContent = "Enter Our Storylane 💫";
                    shuffleButton.classList.add('story-mode');
                }
            });
        }
        createFloatingElement();
        setTimeout(() => { isTransitioning = false; }, 500);
    } else {
        gsap.to('body', {
            opacity: 0, duration: 1,
            onComplete: () => { window.location.href = 'last.html'; }
        });
    }
}

shuffleButton.addEventListener('click', () => {
    gsap.to(shuffleButton, { scale: 0.9, duration: 0.1, yoyo: true, repeat: 1 });
    displayNewReason();
});

function createFloatingElement() {
    const elements = ['🌸', '✨', '💖', '🦋', '⭐'];
    const element = document.createElement('div');
    element.className = 'floating';
    element.textContent = elements[Math.floor(Math.random() * elements.length)];
    element.style.left = Math.random() * window.innerWidth + 'px';
    element.style.top = Math.random() * window.innerHeight + 'px';
    document.body.appendChild(element);
    gsap.to(element, { y: -500, duration: 15, opacity: 0, onComplete: () => element.remove() });
}

setInterval(createFloatingElement, 2000);