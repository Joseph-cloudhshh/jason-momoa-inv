import { showNotification } from './js/notifications.js';
import { initializeTheme, toggleTheme } from './js/theme-switcher.js';
import { initMobileMenu } from './js/components/mobile-menu.js';

document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initializeTheme(); // Initialize theme on page load

    const themeToggleButton = document.getElementById('theme-toggle-btn');
    const newsletterForm = document.getElementById('newsletter-form'); // Get newsletter form

    if (themeToggleButton) {
        themeToggleButton.addEventListener('click', toggleTheme);
    }

    // Newsletter form handling for donate.html footer
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = e.target.querySelector('input[type="email"]').value;
            showNotification(`Thank you for subscribing with ${email}! You'll receive updates on sustainable investments.`, 'success');
            e.target.reset();
        });
    }

    // The 'Contact Support Now' button now uses a mailto: link directly in HTML,
    // so no JavaScript event listener is needed for its primary function.
    // If there were other dynamic behaviors intended, they would be re-added here.
});