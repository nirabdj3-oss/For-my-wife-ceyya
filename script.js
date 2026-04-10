// Cursor following effect
const cursor = document.querySelector('.cursor');
document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

// Typing effect for greeting
const greetingText = "Hey You Know What! You're the most adorable human i ever met! 💖";
const greetingElement = document.querySelector('.greeting');
let charIndex = 0;

function typeGreeting() {
    if (charIndex < greetingText.length) {
        greetingElement.textContent += greetingText.charAt(charIndex);
        charIndex++;
        setTimeout(typeGreeting, 100);
    }
}

// Global Audio Logic
const music = new Audio('birthdaysong.mp3'); 
music.loop = true;

// Create floating elements
const floatingElements = ['💖', '✨', '🌸', '💫', '💕'];
function createFloating() {
    const element = document.createElement('div');
    element.className = 'floating';
    element.textContent = floatingElements[Math.floor(Math.random() * floatingElements.length)];
    element.style.left = Math.random() * 100 + 'vw';
    element.style.top = Math.random() * 100 + 'vh';
    element.style.fontSize = (Math.random() * 20 + 20) + 'px';
    document.body.appendChild(element);

    gsap.to(element, {
        y: -500,
        x: Math.random() * 100 - 50,
        rotation: Math.random() * 360,
        duration: Math.random() * 5 + 5,
        opacity: 1,
        ease: "none",
        onComplete: () => element.remove()
    });
}

window.addEventListener('load', () => {
    gsap.to('h1', { opacity: 1, duration: 1, y: 20, ease: "bounce.out" });
    gsap.to('.cta-button', { opacity: 1, duration: 1, y: -20, ease: "back.out" });
    typeGreeting();
    setInterval(createFloating, 1000);
});

// Button Click & Music Start
document.querySelectorAll('.cta-button').forEach(button => {
    button.addEventListener('mouseenter', () => gsap.to(button, { scale: 1.1, duration: 0.3 }));
    button.addEventListener('mouseleave', () => gsap.to(button, { scale: 1, duration: 0.3 }));

    button.addEventListener('click', () => {
        // Play music on interaction
        music.play().then(() => {
            localStorage.setItem('musicPlaying', 'true');
            // Save progress every 500ms
            setInterval(() => {
                localStorage.setItem('musicTime', music.currentTime);
            }, 500);

            gsap.to('body', {
                opacity: 0,
                duration: 1,
                onComplete: () => {
                    window.location.href = 'cause.html';
                }
            });
        }).catch(err => {
            console.log("Music play blocked:", err);
            window.location.href = 'cause.html';
        });
    });
});