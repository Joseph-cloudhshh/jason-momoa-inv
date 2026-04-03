import { companies } from '../companies-data.js';

export const initInvestmentCards = (containerId) => {
    const container = document.getElementById(containerId);
    if (!container) {
        console.error(`Investment cards container with ID '${containerId}' not found.`);
        return;
    }

    container.innerHTML = Object.keys(companies).map(companyKey => {
        const companyInfo = companies[companyKey];
        const availableShares = Math.max(0, companyInfo.totalShares - companyInfo.sharesSold);
        const availableSharesDisplay = availableShares === 0 ? 
            `<span style="color: var(--error-red);">Sold Out</span>` : 
            `${availableShares.toLocaleString()}`;

        return `
            <a href="investment-details.html?company=${companyKey}" class="investment-card" data-company="${companyKey}">
                <img src="${companyInfo.logo}" alt="${companyInfo.name} Logo">
                <h3>${companyInfo.name}</h3>
                <p>${companyInfo.description}</p>
                <div class="investment-details">
                    <p>Current Share Price: $<span id="${companyKey}-price">${companyInfo.sharePrice.toFixed(2)}</span></p>
                    <p>Available Shares: <span id="${companyKey}-available-shares">${availableSharesDisplay}</span></p>
                    <p>Shares Sold: <span id="${companyKey}-sold-shares">${companyInfo.sharesSold.toLocaleString()}</span></p>
                </div>
            </a>
        `;
    }).join('');

    const investmentCards = container.querySelectorAll('.investment-card');

    const observerOptions = {
        root: null, // viewport as the root
        rootMargin: '0px',
        threshold: 0.2 // Trigger when 20% of the item is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target); // Stop observing once it's animated
            }
        });
    }, observerOptions);

    investmentCards.forEach(card => observer.observe(card));
};