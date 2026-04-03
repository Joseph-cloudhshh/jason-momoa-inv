import { initializeTheme, toggleTheme } from './theme-switcher.js';
import { showNotification } from './notifications.js';
import { companies } from './companies-data.js';
import { getUserData } from './data-store.js';
import { initMobileMenu } from './components/mobile-menu.js';

document.addEventListener('DOMContentLoaded', () => {
    initializeTheme();
    initMobileMenu();
    setupEventListeners();
    loadInvestmentDetails();
});

const setupEventListeners = () => {
    const themeToggleButton = document.getElementById('theme-toggle-btn');
    const newsletterForm = document.getElementById('newsletter-form');

    if (themeToggleButton) {
        themeToggleButton.addEventListener('click', toggleTheme);
    }

    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = e.target.querySelector('input[type="email"]').value;
            showNotification(`Thank you for subscribing with ${email}!`, 'success');
            e.target.reset();
        });
    }

    // Attach buy/sell logic to the main panel (will be dynamically created)
    document.getElementById('detail-content').addEventListener('click', (e) => {
        if (e.target.id === 'buy-shares-btn') {
            handleBuyRequest();
        }
    });
};

const handleBuyRequest = () => {
    // Since this is a static simulation, purchasing is done via email request.
    const companyKey = document.getElementById('buy-shares-btn').dataset.companyKey;
    const shareInput = document.getElementById('share-amount-input');
    const sharesToBuy = parseInt(shareInput.value);

    if (isNaN(sharesToBuy) || sharesToBuy <= 0) {
        showNotification("Please enter a valid number of shares to buy.", "error");
        return;
    }

    const companyInfo = companies[companyKey];
    if (!companyInfo) {
        showNotification("Investment opportunity not found.", "error");
        return;
    }

    const cost = sharesToBuy * companyInfo.sharePrice;

    const subject = encodeURIComponent(`Request to Buy ${sharesToBuy} Shares in ${companyInfo.name}`);
    const body = encodeURIComponent(`Hello,\n\nI would like to purchase ${sharesToBuy} shares in ${companyInfo.name}.\n\nEstimated Cost: $${cost.toFixed(2)} USD\n\nPlease send instructions on how to finalize this purchase.\n\nBest regards,\n[Your Name]`);

    window.location.href = `mailto:JasonMomoa-Investment@usa.com?subject=${subject}&body=${body}`;
    showNotification(`Request to purchase ${sharesToBuy} shares in ${companyInfo.name} sent to support via email.`, 'info');
    shareInput.value = ''; // Clear input after requesting
};

const loadInvestmentDetails = () => {
    const params = new URLSearchParams(window.location.search);
    const companyKey = params.get('company');
    const detailContent = document.getElementById('detail-content');

    if (!companyKey || !companies[companyKey]) {
        detailContent.innerHTML = '<div class="error-state"><h3>Investment Not Found</h3><p>The specified investment opportunity could not be located.</p></div>';
        document.title = "Not Found";
        return;
    }

    const company = companies[companyKey];
    document.title = `${company.name} - Investment Details`;

    const userData = getUserData();
    const userInvestment = userData.portfolio[companyKey] || { shares: 0, totalInvested: 0 };

    const totalShares = company.totalShares.toLocaleString();
    const sharesSold = company.sharesSold.toLocaleString();
    const availableShares = Math.max(0, company.totalShares - company.sharesSold).toLocaleString();
    const sharePrice = company.sharePrice.toFixed(2);

    const percentageSold = ((company.sharesSold / company.totalShares) * 100).toFixed(1);

    let userSharesDisplay = userInvestment.shares > 0
        ? `${userInvestment.shares.toLocaleString()} shares (Value: $${(userInvestment.shares * company.sharePrice).toFixed(2)})`
        : 'None';

    detailContent.innerHTML = `
        <div class="detail-header">
            <img src="${company.logo}" alt="${company.name} Logo" class="logo">
            <h2>${company.name}</h2>
            <p>${company.description}</p>
        </div>

        <div class="stat-grid">
            <div class="stat-card">
                <h4>Current Share Price</h4>
                <p class="value">$${sharePrice}</p>
            </div>
            <div class="stat-card">
                <h4>Total Shares Issued</h4>
                <p class="value">${totalShares}</p>
            </div>
            <div class="stat-card">
                <h4>Shares Sold / Distribution</h4>
                <p class="value">${sharesSold} (${percentageSold}%)</p>
            </div>
            <div class="stat-card">
                <h4>Shares Available Now</h4>
                <p class="value">${availableShares}</p>
            </div>
        </div>
        
        <div class="share-distribution">
            <h3>Share Distribution Overview</h3>
            <p>Total shares sold and distributed across all investors.</p>
            <div class="progress-bar-container">
                <div class="progress-bar" style="width: ${percentageSold}%;"></div>
                <div class="progress-text">${percentageSold}% of total shares distributed</div>
            </div>
        </div>

        <div class="description-box">
            <h3>Investment Thesis & Impact Focus</h3>
            <p>${company.description}.</p>
            <p>This venture aligns with Jason Momoa's commitment to sustainability and authentic storytelling. Investments here directly fund [Specific project example based on company theme]. We project steady growth driven by strong consumer demand for ethically sourced and environmentally conscious brands.</p>
            <!-- Detailed content here could be expanded if the company data provided more text -->
            <p><strong>Your Current Holding:</strong> ${userSharesDisplay}</p>
        </div>

        <div class="buy-action-panel">
            <h3>Ready to Invest in ${company.name}?</h3>
            <p style="text-align: center; font-size: 0.9em; max-width: 400px; color: rgba(255, 255, 255, 0.9);">Due to the high-value nature of these shares, investments are processed securely via direct request to our management team.</p>
            <div class="buy-controls">
                <input type="number" id="share-amount-input" placeholder="Shares (Min 1)" min="1" value="1">
                <button id="buy-shares-btn" data-company-key="${companyKey}" class="btn-primary">Request to Buy</button>
            </div>
        </div>
    `;
};