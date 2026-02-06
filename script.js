document.addEventListener('DOMContentLoaded', () => {
    const noBtn = document.getElementById('no-btn');
    const yesBtn = document.getElementById('yes-btn');
    const mainCard = document.getElementById('main-card');
    const successMessage = document.getElementById('success-message');

    function moveNoButton() {
        // Calculate the "anchor" position - let's stay around the main card
        const cardRect = mainCard.getBoundingClientRect();

        // We want the button to stay within a small radius of the card
        // say, +/- 150px from the card's center
        const centerX = cardRect.left + cardRect.width / 2;
        const centerY = cardRect.top + cardRect.height / 2;

        const maxOffset = 150; // Maximum distance to move from center

        // Generate random offsets
        const offsetX = (Math.random() - 0.5) * (maxOffset * 2);
        const offsetY = (Math.random() - 0.5) * (maxOffset * 2);

        // Calculate new potential position (centered on button)
        let newX = centerX + offsetX - (noBtn.offsetWidth / 2);
        let newY = centerY + offsetY - (noBtn.offsetHeight / 2);

        // Boundary checks (Screen edges)
        // Keep at least 20px from screen edges
        const margin = 20;
        newX = Math.max(margin, Math.min(window.innerWidth - noBtn.offsetWidth - margin, newX));
        newY = Math.max(margin, Math.min(window.innerHeight - noBtn.offsetHeight - margin, newY));

        // Apply
        noBtn.style.position = 'fixed'; // Escape normal flow to move freely
        noBtn.style.left = `${newX}px`;
        noBtn.style.top = `${newY}px`;

        // Slight rotation for playfulness
        const rotation = (Math.random() - 0.5) * 20;
        noBtn.style.transform = `rotate(${rotation}deg)`;
    }

    // Trigger more easily - mouseover is standard
    noBtn.addEventListener('mouseover', moveNoButton);

    // For mobile/touch
    noBtn.addEventListener('touchstart', (e) => {
        e.preventDefault();
        moveNoButton();
    });

    noBtn.addEventListener('click', (e) => {
        e.preventDefault();
        moveNoButton();
    });

    yesBtn.addEventListener('click', () => {
        mainCard.style.display = 'none';
        successMessage.classList.remove('hidden');
        triggerConfetti();
    });

    function triggerConfetti() {
        const duration = 3000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        const random = function (min, max) {
            return Math.random() * (max - min) + min;
        };

        const interval = setInterval(function () {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);

            // Random bursts
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: random(0.1, 0.3), y: Math.random() - 0.2 } }));
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: random(0.7, 0.9), y: Math.random() - 0.2 } }));
        }, 250);
    }
});
