export const initHeroSlideshow = (containerId) => {
    const heroSection = document.getElementById(containerId);
    if (!heroSection) {
        console.error(`Hero slideshow container with ID '${containerId}' not found.`);
        return;
    }

    const heroSlides = [
        'HD-wallpaper-see-2019-jason-momoa.jpg',
        'Jason_Momoa_Wallpaper_1714626423.jpg',
        'ROADTOPALOMA-superJumbo-v2.jpg'
    ];

    heroSection.innerHTML = `
        <div class="hero-slideshow-container">
            ${heroSlides.map((src, index) => `
                <div class="hero-slide-item" style="background-image: url('${src}');" data-index="${index}"></div>
            `).join('')}
        </div>
        <div class="hero-content">
            <h2>Guardians of Tomorrow: Invest in Nature, Craft, and Community with Jason Momoa.</h2>
            <p>Join a movement empowering sustainable innovation, preserving our planet, and uplifting authentic craftsmanship. Your investments forge a legacy of positive impact.</p>
            <a href="#investments" class="btn-primary">Explore Opportunities</a>
        </div>
    `;

    const slideshowItems = heroSection.querySelectorAll('.hero-slide-item');
    let currentSlideIndex = 0;
    const slideIntervalDuration = 5000; // 5 seconds between slide starts
    const slideTransitionDuration = 1000; // 1 second, matches CSS transition

    // Initialize the first slide
    if (slideshowItems.length > 0) {
        slideshowItems[currentSlideIndex].classList.add('current');
        // Set initial transform for other slides to be ready for entering
        slideshowItems.forEach((item, index) => {
            if (index !== currentSlideIndex) {
                item.style.transform = 'translateX(100%)'; // Position non-current slides off-screen right
            }
        });
    }

    function advanceSlideshow() {
        if (slideshowItems.length < 2) return; // Need at least two slides for animation

        const prevSlide = slideshowItems[currentSlideIndex];
        currentSlideIndex = (currentSlideIndex + 1) % slideshowItems.length;
        const nextSlide = slideshowItems[currentSlideIndex];

        // The previous slide starts moving left
        prevSlide.classList.remove('current');
        prevSlide.classList.add('leaving');

        // The next slide starts moving to the center
        nextSlide.style.transform = 'translateX(0)'; // Explicitly set it to move to center
        nextSlide.classList.add('current');

        // Clean up classes after transition completes
        setTimeout(() => {
            prevSlide.classList.remove('leaving');
            // Reset position of the leaving slide to be off-screen right, ready for next cycle
            prevSlide.style.transform = 'translateX(100%)';
        }, slideTransitionDuration); // Wait for transition to finish
    }

    // Start the slideshow if there are multiple images
    if (slideshowItems.length > 1) {
        setInterval(advanceSlideshow, slideIntervalDuration);
    }
};