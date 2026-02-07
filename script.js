document.addEventListener('DOMContentLoaded', () => {
    const startScreen = document.getElementById('startScreen');
    const questionScreen = document.getElementById('questionScreen');
    const startBtn = document.getElementById('startBtn');
    const yesBtn = document.getElementById('yesBtn');
    const noBtn = document.getElementById('noBtn');
    const question = document.getElementById('question');
    const successContainer = document.getElementById('successContainer');
    const successMessage = document.getElementById('successMessage');
    const bgMusic = document.getElementById('bgMusic');
    const successSound = document.getElementById('successSound');
    const dragon = document.getElementById('dragon'); // Dragon Element
    const messageContainer = document.getElementById('messageContainer');

    // Start Button Logic
    if (startBtn) {
        startBtn.addEventListener('click', () => {
            startScreen.style.display = 'none';
            questionScreen.style.display = 'flex';
            
            // Play music on start
            if (bgMusic) {
                bgMusic.volume = 0.3;
                bgMusic.play().catch(e => console.log("Audio play failed:", e));
            }
        });
    }

    // URL Param Logic
    const urlParams = new URLSearchParams(window.location.search);
    const name = urlParams.get('name');
    if (name) {
        successMessage.textContent = `${name}, wiedziałem!!! 💖`;
    }

    // No Button Logic
    const noTexts = [
        "Takiego cute smoka mam dla Ciebie 🐉 Na pewno nie?",
        "Zastanów się jeszcze raz 🥺",
        "ALE SERIO 👀",
        "pLOSsEEe ❤️",
        "Ostatnia szansa 😏",
        "No weź no 😭",
        "Tam na dole jest inny przycisk 💔",
        "Przemyśl to 🤔"
    ];
    let noClickCount = 0;
    
    function moveNoButton() {
        const maxX = window.innerWidth - noBtn.offsetWidth;
        const maxY = window.innerHeight - noBtn.offsetHeight;
        
        let randomX, randomY;
        let safe = false;
        
        // Dragon Dimensions (approx based on CSS)
        const dragonWidth = 250;
        const dragonHeight = 250; 
        
        while (!safe) {
            randomX = Math.random() * maxX;
            randomY = Math.random() * maxY;
            
            // Check if overlaps with dragon (Bottom-Right corner)
            // Dragon is fixed at bottom right
            const dragonLeftX = window.innerWidth - dragonWidth;
            const dragonTopY = window.innerHeight - dragonHeight;
            
            const overlapsDragon = (randomX + noBtn.offsetWidth > dragonLeftX) && (randomY + noBtn.offsetHeight > dragonTopY);
            
            // Also avoid the Yes Button if possible (simple check)
            const yesRect = yesBtn.getBoundingClientRect();
            const overlapsYes = (
                randomX < yesRect.right + 20 &&
                randomX + noBtn.offsetWidth > yesRect.left - 20 &&
                randomY < yesRect.bottom + 20 &&
                randomY + noBtn.offsetHeight > yesRect.top - 20
            );

            if (!overlapsDragon && !overlapsYes) {
                safe = true;
            }
        }

        noBtn.style.position = 'fixed'; // Use fixed to position relative to viewport
        noBtn.style.left = `${randomX}px`;
        noBtn.style.top = `${randomY}px`;
    }

    noBtn.addEventListener('click', () => {
        noClickCount++;
        
        // Show Dragon on first click
        if (noClickCount === 1) {
            if (dragon) dragon.classList.add('visible');
            if (messageContainer) messageContainer.classList.add('visible');
        }

        // Change text in message container
        const textIndex = Math.min(noClickCount - 1, noTexts.length - 1); // Adjust index since we shifted content logic
        if (noClickCount === 1) {
             messageContainer.innerText = noTexts[0];
        } else {
             messageContainer.innerText = noTexts[Math.min(noClickCount - 1, noTexts.length - 1)];
        }

        // Move button randomly
        moveNoButton();

        // Shrink No button
        const currentScale = 1 - noClickCount * 0.1;
        const noScale = Math.max(0.5, currentScale);
        noBtn.style.transform = `scale(${noScale})`;
        noBtn.style.opacity = Math.max(0.5, 1 - noClickCount * 0.05);
        
        // Make Yes button bigger
        const currentYesScale = 1 + (noClickCount * 0.2); // +20% each time
        yesBtn.style.transform = `scale(${currentYesScale})`;
        
        // Play music on first interaction if not playing (browsers block autoplay)
        if (bgMusic && bgMusic.paused) {
            bgMusic.volume = 0.3;
            bgMusic.play().catch(e => console.log("Audio play failed:", e));
        }
    });

    // Make No button run away on hover after some clicks
    noBtn.addEventListener('mouseover', () => {
        if (noClickCount >= 3) { // Start running away earlier
            moveNoButton();
        }
    });

    // Yes Button Logic
    yesBtn.addEventListener('click', () => {
        successContainer.classList.add('visible');
        if (successSound) {
             successSound.volume = 0.5;
             successSound.play().catch(e => console.log("Audio play failed:", e));
        }
        
        // Confetti explosion
        for(let i=0; i<5; i++) {
            setTimeout(createConfettiExplosion, i * 300);
        }
        
        // Hide initial container content to focus on success
        questionScreen.style.display = 'none';
    });

    // Floating Hearts
    function createHeart() {
        const heart = document.createElement('div');
        heart.classList.add('floating-heart');
        // Randomize position
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = Math.random() * 3 + 4 + 's'; // 4-7s
        document.body.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 7000); // Cleanup
    }

    setInterval(createHeart, 300);

    // Confetti
    function createConfettiExplosion() {
        const colors = ['#ff4d6d', '#ffb703', '#8338ec', '#3a86ff', '#ffffff'];
        
        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.classList.add('confetti');
            
            // Random properties
            const bg = colors[Math.floor(Math.random() * colors.length)];
            const left = Math.random() * 100 + 'vw';
            const animDuration = Math.random() * 2 + 2 + 's';
            const size = Math.random() * 10 + 5 + 'px';
            
            confetti.style.backgroundColor = bg;
            confetti.style.left = left;
            confetti.style.width = size;
            confetti.style.height = size;
            confetti.style.animationDuration = animDuration;
            
            // Start from top
            confetti.style.top = '-20px';
            
            successContainer.appendChild(confetti);
            
            setTimeout(() => {
                confetti.remove();
            }, 4000);
        }
    }
});
