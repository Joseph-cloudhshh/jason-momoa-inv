// js/ui-render.js
import { getUserData } from './data-store.js';
import { companies } from './companies-data.js';
import Chart from 'chart.js';

let portfolioChartInstance = null;
let performanceChartInstance = null;

// Error boundaries for elements
const safeUpdateText = (el, text) => {
    if (el) el.textContent = text;
};

export const updateDateTime = (currentDateElement, currentTimeElement) => {
    const now = new Date();
    const dateOptions = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    const timeOptions = { 
        hour: '2-digit', 
        minute: '2-digit',
        second: '2-digit',
        hour12: true 
    };
    
    if (currentDateElement) currentDateElement.textContent = now.toLocaleDateString('en-US', dateOptions).toUpperCase();
    if (currentTimeElement) currentTimeElement.textContent = now.toLocaleTimeString('en-US', timeOptions);
};

export const updateDashboardUI = (elements) => {
    const userData = getUserData();
    if (!userData) return;

    // Welcome Header
    safeUpdateText(elements.userDisplayName, userData.username);
    
    // Update header membership status
    if (elements.userMembership) {
        elements.userMembership.textContent = userData.membership;
    }

    // Update Membership Tier card
    if (elements.membershipTierElement) {
        elements.membershipTierElement.textContent = userData.membership;
        elements.membershipTierElement.className = `summary-value tier-badge ${userData.membership.toLowerCase().replace(' ', '-')}`;
    }
    
    updateDateTime(elements.currentDateElement, elements.currentTimeElement);

    // Account Summary
    if (elements.walletBalanceElement) elements.walletBalanceElement.textContent = userData.walletBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    if (elements.pendingEarningsElement) elements.pendingEarningsElement.textContent = userData.pendingEarnings.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    
    if (elements.lastActivityDateElement) {
        try {
            elements.lastActivityDateElement.textContent = new Date(userData.lastActivity).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' });
        } catch(e) {
            elements.lastActivityDateElement.textContent = 'Just now';
        }
    }

    let totalPortfolioValue = 0;
    let totalShares = 0;
    let totalInvestedOverall = 0;

    // Shares Breakdown Table
    elements.portfolioList.innerHTML = '';
    const ownedCompanyKeys = Object.keys(userData.portfolio).filter(companyKey =>
        userData.portfolio[companyKey] && userData.portfolio[companyKey].shares > 0
    ).sort((a, b) => companies[a].name.localeCompare(companies[b].name));

    if (ownedCompanyKeys.length === 0) {
        elements.portfolioList.innerHTML = `<tr><td colspan="5" style="text-align: center; padding: 20px; color: var(--text-dark);">
            You currently have no investments. Start building your portfolio!
        </td></tr>`;
    } else {
        ownedCompanyKeys.forEach(companyKey => {
            const companyInfo = companies[companyKey];
            const userPortfolioEntry = userData.portfolio[companyKey];
            const userShares = userPortfolioEntry.shares;
            const userTotalInvested = userPortfolioEntry.totalInvested;

            const currentValue = userShares * companyInfo.sharePrice;
            const gainsLossesCompany = currentValue - userTotalInvested;
            const percentageChange = userTotalInvested === 0 ? 0 : (gainsLossesCompany / userTotalInvested) * 100;
            const changeClass = percentageChange >= 0 ? 'gain' : 'loss';

            totalPortfolioValue += currentValue;
            totalShares += userShares;
            totalInvestedOverall += userTotalInvested;

            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${companyInfo.name}</td>
                <td>${userShares}</td>
                <td>$${companyInfo.sharePrice.toFixed(2)}</td>
                <td>$${currentValue.toFixed(2)}</td>
                <td class="${changeClass}">${percentageChange.toFixed(2)}%</td>
            `;
            elements.portfolioList.appendChild(row);
        });
    }

    elements.totalPortfolioValueElement.textContent = totalPortfolioValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    elements.totalSharesOwnedElement.textContent = totalShares.toLocaleString();

    // Calculate Eco Impact Score (Simplified logic based on portfolio diversity and focus)
    const ecoImpactScoreElement = document.getElementById('eco-impact-score');
    if (ecoImpactScoreElement) {
        const score = Math.min(100, 85 + (ownedCompanyKeys.length * 1.5));
        ecoImpactScoreElement.textContent = `${Math.floor(score)}/100`;
        const miniFill = ecoImpactScoreElement.parentElement.querySelector('.mini-progress .fill');
        if (miniFill) miniFill.style.width = `${score}%`;
    }

    const totalPL = totalPortfolioValue - totalInvestedOverall;
    if (elements.totalProfitLossElement) {
        elements.totalProfitLossElement.textContent = `${totalPL >= 0 ? '+' : ''}$${totalPL.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
        elements.totalProfitLossElement.className = `summary-value ${totalPL >= 0 ? 'gain' : 'loss'}`;
    }

    // Overall Change Percent Calculation
    const overallChangePercentElement = document.getElementById('overall-change-percent');
    if (overallChangePercentElement) {
        const overallChangePercent = totalInvestedOverall === 0 ? 0 : (totalPL / totalInvestedOverall) * 100;
        overallChangePercentElement.textContent = `${overallChangePercent >= 0 ? '+' : ''}${overallChangePercent.toFixed(2)}%`;
        overallChangePercentElement.className = `summary-value ${overallChangePercent >= 0 ? 'gain' : 'loss'}`;
    }

    // Update/Render Pie Chart
    setTimeout(() => {
        renderPortfolioChart(userData);
        renderPerformanceChart(userData);
    }, 100);

    // Transaction History Table - Updated without date
    elements.transactionsList.innerHTML = '';
    if (userData.transactions.length === 0) {
        elements.transactionsList.innerHTML = `<tr><td colspan="3" style="text-align: center; padding: 20px; color: var(--text-dark);">
            No transactions yet.
        </td></tr>`;
    } else {
        userData.transactions.forEach(tx => {
            const amountPrefix = (tx.type.includes('Deposit') || tx.type.includes('Profit')) ? '+' : '-';
            const amountClass = (tx.type.includes('Deposit') || tx.type.includes('Profit')) ? 'gain' : 'loss';
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${tx.type}${tx.companyName ? ` (${tx.companyName})` : ''}</td>
                <td class="${amountClass}">${amountPrefix}${(tx.amount || 0).toFixed(2)}</td>
                <td>${tx.status}</td>
            `;
            elements.transactionsList.appendChild(row);
        });
    }
};

const renderPortfolioChart = (userData) => {
    const ctx = document.getElementById('portfolioPieChart');
    if (!ctx) return;

    const labels = [];
    const data = [];
    const backgroundColors = [
        '#D4AF37', '#1A2E44', '#4CAF50', '#F44336', '#FFD700', 
        '#00FF41', '#FF3131', '#E5E4E2', '#CD7F32', '#C0C0C0'
    ];

    Object.keys(userData.portfolio).forEach(key => {
        const company = companies[key];
        const shares = userData.portfolio[key].shares;
        if (shares > 0 && company) {
            labels.push(company.name);
            data.push(shares * company.sharePrice);
        }
    });

    if (portfolioChartInstance) {
        portfolioChartInstance.destroy();
    }

    const isDark = document.body.classList.contains('dark-theme');

    portfolioChartInstance = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: backgroundColors,
                borderWidth: 1,
                borderColor: 'rgba(255, 255, 255, 0.1)'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: isDark ? '#FFFFFF' : '#000000',
                        font: { family: 'Outfit', size: 11 }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: (context) => {
                            const label = context.label || '';
                            const value = context.parsed || 0;
                            return `${label}: $${value.toLocaleString()}`;
                        }
                    }
                }
            },
            cutout: '60%'
        }
    });
};

const renderPerformanceChart = (userData) => {
    const ctx = document.getElementById('portfolioLineChart');
    if (!ctx) return;

    if (performanceChartInstance) {
        performanceChartInstance.destroy();
    }

    const isDark = document.body.classList.contains('dark-theme');
    const accentColor = '#D4AF37';

    // Generate dynamic labels for the last 7 months based on current date
    const labels = [];
    const now = new Date();
    for (let i = 6; i >= 0; i--) {
        const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
        labels.push(d.toLocaleString('default', { month: 'short' }));
    }

    // Simulated data points for growth with some variation
    const dataPoints = [72, 75, 78, 82, 80, 84, 88]; 

    performanceChartInstance = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Growth Index',
                data: dataPoints,
                borderColor: accentColor,
                backgroundColor: 'rgba(212, 175, 55, 0.1)',
                fill: true,
                tension: 0.4,
                pointRadius: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                y: {
                    display: false,
                    beginAtZero: false
                },
                x: {
                    grid: { display: false },
                    ticks: {
                        color: isDark ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.5)',
                        font: { family: 'Outfit', size: 10 }
                    }
                }
            }
        }
    });
};