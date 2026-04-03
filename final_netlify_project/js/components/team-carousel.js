export const initTeamCarousel = (containerId) => {
    const container = document.getElementById(containerId);
    if (!container) {
        console.error(`Team carousel container with ID '${containerId}' not found.`);
        return;
    }

    const teamData = [
        {
            name: "Jason Momoa",
            role: "Founder & CEO",
            avatar: "WhatsApp Image 2025-07-11 at 10.48.24_ea96b7a9.jpg",
            bio: "Actor, entrepreneur, and environmental advocate leading sustainable investments."
        },
        {
            name: "Blaine Halvorson",
            role: "Investment Buddy & PA",
            avatar: "https://images.websim.com/avatar/blainehalvorson",
            bio: "Jason's personal assistant and investment partner, managing day-to-day operations."
        },
        {
            name: "Adria Arjona",
            role: "Vice PA & Caretaker",
            avatar: "https://images.websim.com/avatar/adriaarjona",
            bio: "Vice personal assistant and caretaker, ensuring smooth operations and care."
        },
        {
            name: "Brandt Joel",
            role: "Personal Agent",
            avatar: "https://images.websim.com/avatar/brandtjoel",
            bio: "Personal agent managing professional relationships and opportunities."
        },
        {
            name: "Coni Momoa",
            role: "No. 1 Supporter (My Heroine)",
            avatar: "https://images.websim.com/avatar/conimomoa",
            bio: "Jason's mother and greatest inspiration, providing unwavering support and love."
        }
    ];

    const teamGrid = container.querySelector('.top-team-grid');
    const prevBtn = container.querySelector('.team-scroll-prev');
    const nextBtn = container.querySelector('.team-scroll-next');
    const dotsContainer = container.querySelector('.team-dots');
    const scrollWrapper = container.querySelector('.team-scroll-wrapper'); // Get the scroll wrapper

    // Create team cards
    teamGrid.innerHTML = teamData.map((member, index) => `
        <div class="team-card" data-index="${index}">
            <img src="${member.avatar}" alt="${member.name}" class="team-avatar">
            <h3>${member.name}</h3>
            <p class="team-role">${member.role}</p>
            <p class="team-bio">${member.bio}</p>
        </div>
    `).join('');

    // Create dots for navigation
    dotsContainer.innerHTML = teamData.map((_, index) =>
        `<button class="team-dot ${index === 0 ? 'active' : ''}" data-index="${index}" aria-label="Go to team member ${index + 1}"></button>`
    ).join('');

    const teamCards = container.querySelectorAll('.team-card');
    const dots = container.querySelectorAll('.team-dot');
    let currentIndex = 0;

    function updateCarousel(isInitialLoad = false) {
        if (teamCards.length === 0) return;

        const targetCard = teamCards[currentIndex];
        // Use scrollIntoView to smoothly scroll to the target card, centering it
        // Only scroll if it's not the initial load to prevent page jump
        if (!isInitialLoad) {
            targetCard.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        }
        
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentIndex);
        });
    }

    function nextSlide() {
        currentIndex = (currentIndex + 1) % teamData.length;
        updateCarousel();
    }

    function prevSlide() {
        currentIndex = (currentIndex - 1 + teamData.length) % teamData.length;
        updateCarousel();
    }

    // Event listeners
    nextBtn.addEventListener('click', () => {
        nextSlide();
    });

    prevBtn.addEventListener('click', () => {
        prevSlide();
    });

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentIndex = index;
            updateCarousel();
        });
    });

    // Touch/swipe support for mobile - kept for manual navigation
    let touchStartX = 0;
    let touchEndX = 0;

    scrollWrapper.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });

    scrollWrapper.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) { // Swiped left, go to next
                nextSlide();
            } else { // Swiped right, go to previous
                prevSlide();
            }
        }
    }

    // Initialize the carousel without forcing a scroll on page load
    updateCarousel(true);
};