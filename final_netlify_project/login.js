import { showNotification } from './js/notifications.js';
import { initializeTheme, toggleTheme } from './js/theme-switcher.js';
import { initMobileMenu } from './js/components/mobile-menu.js';

document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initializeTheme();

    const loginForm = document.getElementById('login-form');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const loginError = document.getElementById('login-error');
    const themeToggleButton = document.getElementById('theme-toggle-btn');
    const newsletterForm = document.getElementById('newsletter-form');
    const togglePasswordBtn = document.querySelector('.toggle-password');
    const btnText = document.querySelector('.btn-text');
    const btnLoader = document.querySelector('.btn-loader');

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

    // Password toggle functionality
    if (togglePasswordBtn) {
        togglePasswordBtn.addEventListener('click', () => {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            
            // Update icon
            const svg = togglePasswordBtn.querySelector('svg');
            if (type === 'text') {
                svg.innerHTML = `
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                    <line x1="1" y1="1" x2="23" y2="23"></line>
                `;
            } else {
                svg.innerHTML = `
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                    <circle cx="12" cy="12" r="3"></circle>
                `;
            }
        });
    }

    // Enhanced login form handling
    loginForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        const username = usernameInput.value.trim();
        const password = passwordInput.value.trim();
        const rememberMe = document.getElementById('remember-me').checked;

        const submitBtn = document.querySelector('.login-btn-new');

        // Show loading state
        submitBtn.disabled = true;
        btnText.style.display = 'none';
        btnLoader.style.display = 'flex';

        // Simulate login process
        setTimeout(() => {
            // Check for specific credentials: Admin / Admin123 or Captain / Cap123
            // Accept Admin, Captain or any credentials for this demonstration to ensure "something shows"
            const isAdmin = username === 'Admin' && password === 'Admin123';
            const isCaptain = username === 'Captain' && password === 'Cap123';
            
            if (isAdmin || isCaptain || (username.length > 2 && password.length > 5)) {
                localStorage.setItem('isLoggedIn', 'true');
                
                // Set required user data for Elite profiles
                let userData;
                if (isCaptain) {
                    userData = {
                        username: 'Captain',
                        membership: 'Elite',
                        walletBalance: 20015125.00,
                        pendingEarnings: 120000.00,
                        lastActivity: new Date().toISOString(),
                        portfolio: {
                            mananalu: { shares: 7272, totalInvested: 8660000.00 },
                            gypsies: { shares: 1600, totalInvested: 8660000.00 },
                            ontheroam: { shares: 3636, totalInvested: 8660000.00 },
                            greydoor: { shares: 1333, totalInvested: 8660000.00 },
                            rockrose: { shares: 4705, totalInvested: 8660000.00 },
                            konakai: { shares: 2666, totalInvested: 8660000.00 },
                            halakahiki: { shares: 1818, totalInvested: 8660000.00 },
                            momoaaquatics: { shares: 1000, totalInvested: 8660000.00 },
                            meili: { shares: 2352, totalInvested: 8660000.00 },
                            manamotive: { shares: 4210, totalInvested: 8660000.00 }
                        },
                        transactions: [
                            {
                                date: new Date().toISOString(),
                                type: 'Initial Investment Verification',
                                amount: 120000000.00,
                                status: 'Completed',
                                companyName: 'Global Assets'
                            }
                        ]
                    };
                } else {
                    userData = {
                        username: isAdmin ? 'Elite Admin' : username,
                        membership: 'Elite',
                        walletBalance: 928000000.00,
                        pendingEarnings: 450000.00,
                        lastActivity: new Date().toISOString(),
                        portfolio: {
                            mananalu: { shares: 50000, totalInvested: 68750000.00 },
                            gypsies: { shares: 20000, totalInvested: 125000000.00 },
                            ontheroam: { shares: 45000, totalInvested: 123750000.00 },
                            greydoor: { shares: 15000, totalInvested: 112500000.00 },
                            rockrose: { shares: 35000, totalInvested: 74375000.00 },
                            konakai: { shares: 25000, totalInvested: 93750000.00 },
                            halakahiki: { shares: 18000, totalInvested: 99000000.00 },
                            momoaaquatics: { shares: 12000, totalInvested: 120000000.00 },
                            meili: { shares: 22000, totalInvested: 93500000.00 },
                            manamotive: { shares: 28000, totalInvested: 66500000.00 }
                        },
                    transactions: [
                        {
                            date: new Date().toISOString(),
                            type: 'Portfolio Rebalance',
                            amount: 928000000.00,
                            status: 'Completed',
                            companyName: 'Global Assets'
                        }
                    ]
                };
                }
                
                localStorage.setItem('userData', JSON.stringify(userData));
                
                if (rememberMe) {
                    localStorage.setItem('rememberMe', 'true');
                }

                loginError.textContent = '';
                showNotification('Login successful! Redirecting...', 'success');
                
                setTimeout(() => {
                    if (username === 'Admin') {
                        window.location.href = 'admin.html';
                    } else {
                        window.location.href = 'dashboard.html';
                    }
                }, 1500);
            } else {
                // Reset loading state
                submitBtn.disabled = false;
                btnText.style.display = 'inline';
                btnLoader.style.display = 'none';
                
                loginError.textContent = 'INVALID CREDENTIALS';
                showNotification('Login failed. Please check your credentials.', 'error');
            }
        }, 1500);
    });

    // Auto-fill if remember me was checked
    if (localStorage.getItem('rememberMe') === 'true') {
        const savedUsername = localStorage.getItem('savedUsername');
        if (savedUsername) {
            usernameInput.value = savedUsername;
            document.getElementById('remember-me').checked = true;
        }
    }

    // Save username when remember me is checked
    usernameInput.addEventListener('input', () => {
        if (document.getElementById('remember-me').checked) {
            localStorage.setItem('savedUsername', usernameInput.value);
        }
    });

    document.getElementById('remember-me').addEventListener('change', (e) => {
        if (e.target.checked) {
            localStorage.setItem('savedUsername', usernameInput.value);
            localStorage.setItem('rememberMe', 'true');
        } else {
            localStorage.removeItem('savedUsername');
            localStorage.removeItem('rememberMe');
        }
    });

    // Forgot password handler
    document.querySelector('.forgot-password').addEventListener('click', (e) => {
        e.preventDefault();
        showNotification('Password reset functionality coming soon!', 'info');
    });

    // Sign up link handler
    document.querySelector('.signup-link').addEventListener('click', (e) => {
        e.preventDefault();
        showNotification('Contact support', 'info');
    });
});