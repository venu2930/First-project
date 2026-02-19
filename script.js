document.addEventListener('DOMContentLoaded', function() {
    const nameForm = document.getElementById('name-form');
    const nameInput = document.getElementById('name-input');
    const welcomeSection = document.getElementById('welcome-section');
    const nameDisplaySection = document.getElementById('name-display-section');
    const displayedName = document.getElementById('displayed-name');
    const letterContainer = displayedName.querySelector('.letter-container');
    const resetBtn = document.getElementById('reset-btn');

    // Array of available animation styles
    const animationStyles = [
        'anim-style-1', // Smooth Spin and Drop
        'anim-style-2', // Fluid Slide from Left
        'anim-style-3', // Smooth Bounce from Top
        'anim-style-4', // Elegant Scale and Rotate
        'anim-style-5', // 3D Flip and Reveal
        'anim-style-6', // Smooth Zoom and Fade
        'anim-style-7', // Fluid Wave Motion
        'anim-style-8'  // Smooth Elastic Pop
    ];

    // Characters for scramble effect
    const scrambleChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';

    function getRandomChar() {
        return scrambleChars[Math.floor(Math.random() * scrambleChars.length)];
    }

    function animateName(userName) {
        // Clear previous letters
        letterContainer.innerHTML = '';
        
        // Split name into characters (including spaces)
        const characters = userName.split('');
        
        // Randomly select animation styles for this display
        const selectedStyles = [];
        characters.forEach(() => {
            const randomStyle = animationStyles[Math.floor(Math.random() * animationStyles.length)];
            selectedStyles.push(randomStyle);
        });

        // Create letter elements with scramble effect
        characters.forEach((char, index) => {
            const letterSpan = document.createElement('span');
            letterSpan.className = 'letter';
            const targetChar = char === ' ' ? '\u00A0' : char;
            
            // Start with random scrambled character
            letterSpan.textContent = getRandomChar();
            letterSpan.dataset.target = targetChar;
            
            letterContainer.appendChild(letterSpan);
            
            // Scramble effect before revealing
            let scrambleCount = 0;
            const scrambleInterval = setInterval(() => {
                if (scrambleCount < 8) {
                    letterSpan.textContent = getRandomChar();
                    scrambleCount++;
                } else {
                    clearInterval(scrambleInterval);
                    letterSpan.textContent = targetChar;
                    
                    // Start the main animation
                    setTimeout(() => {
                        letterSpan.classList.add('animate', selectedStyles[index]);
                        
                        // After animation completes, add final glow effect
                        setTimeout(() => {
                            letterSpan.classList.remove(...animationStyles);
                            letterSpan.classList.add('final-state');
                        }, 900);
                    }, 50);
                }
            }, 30);
            
            // Start scramble after delay
            setTimeout(() => {
                // Scramble already started above
            }, index * 80);
        });
    }

    nameForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const userName = nameInput.value.trim();
        
        if (userName) {
            // Hide welcome section
            welcomeSection.classList.add('hidden');
            
            // Show name display section
            nameDisplaySection.classList.remove('hidden');
            
            // Animate the name with letter-by-letter animation
            animateName(userName);
            
            // Clear input
            nameInput.value = '';
        }
    });

    resetBtn.addEventListener('click', function() {
        // Clear letters
        letterContainer.innerHTML = '';
        
        // Hide name display section
        nameDisplaySection.classList.add('hidden');
        
        // Show welcome section
        welcomeSection.classList.remove('hidden');
        
        // Focus on input
        setTimeout(() => {
            nameInput.focus();
        }, 100);
    });
});
