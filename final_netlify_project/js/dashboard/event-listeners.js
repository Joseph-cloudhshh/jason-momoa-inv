import { toggleTheme } from '../theme-switcher.js';
import { showNotification } from '../notifications.js';

export const setupDashboardEventListeners = (uiElements) => {
    const themeToggleButton = document.getElementById('theme-toggle-btn');
    const newsletterForm = document.getElementById('newsletter-form');
    const logoutBtn = uiElements.logoutBtn;

    if (themeToggleButton) {
        themeToggleButton.addEventListener('click', toggleTheme);
    }

    // Newsletter form handling
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = e.target.querySelector('input[type="email"]').value;
            showNotification(`Thank you for subscribing with ${email}! You'll receive updates on sustainable investments.`, 'success');
            e.target.reset();
        });
    }

    // Logout button
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            localStorage.removeItem('isLoggedIn');
            localStorage.removeItem('userData');
            showNotification('Logged out successfully!', 'success');
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 500);
        });
    }
};