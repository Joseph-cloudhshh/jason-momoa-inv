import { showNotification } from './js/notifications.js'; // Import showNotification from the new module
import { initializeTheme, toggleTheme } from './js/theme-switcher.js'; // Import theme functions
import { initHeroSlideshow } from './js/components/hero-slideshow.js';
import { initInvestmentCards } from './js/components/investment-cards.js';
import { initFaqAccordion } from './js/components/faq-accordion.js';
import { initTeamCarousel } from './js/components/team-carousel.js';
import { initMobileMenu } from './js/components/mobile-menu.js';

document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initializeTheme(); // Initialize theme on page load

    const themeToggleButton = document.getElementById('theme-toggle-btn'); // Get the theme toggle button

    if (themeToggleButton) {
        themeToggleButton.addEventListener('click', toggleTheme); // Add event listener
    }

    // Initialize Hero Slideshow
    initHeroSlideshow('hero');

    // Initialize Investment Cards
    initInvestmentCards('investment-grid');

    // Initialize FAQ Accordion
    initFaqAccordion('faq-items');

    // Initialize Team Carousel
    initTeamCarousel('top-team');

    // Newsletter form handling
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = e.target.querySelector('input[type="email"]').value;
            showNotification(`Thank you for subscribing with ${email}! You'll receive updates on sustainable investments.`, 'success');
            e.target.reset();
        });
    }

    // PWA Service Worker Registration
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('/sw.js')
                .then(registration => {
                    console.log('ServiceWorker registration successful with scope: ', registration.scope);
                })
                .catch(err => {
                    console.log('ServiceWorker registration failed: ', err);
                });
        });
    }
});