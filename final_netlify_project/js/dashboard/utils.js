export const getDashboardElements = () => ({
    // Welcome Header
    userDisplayName: document.getElementById('user-display-name'),
    userMembership: document.getElementById('user-membership'),
    membershipTierElement: document.getElementById('membership-tier'), // New element
    currentDateElement: document.getElementById('current-date'),
    currentTimeElement: document.getElementById('current-time'),
    
    // Account Summary
    walletBalanceElement: document.getElementById('wallet-balance'),
    totalPortfolioValueElement: document.getElementById('total-portfolio-value'),
    pendingEarningsElement: document.getElementById('pending-earnings'),
    totalSharesOwnedElement: document.getElementById('total-shares-owned'),
    totalProfitLossElement: document.getElementById('total-profit-loss'),
    lastActivityDateElement: document.getElementById('last-activity-date'),
    
    // Tables
    portfolioList: document.getElementById('portfolio-list'),
    transactionsList: document.getElementById('transactions-list'),
    
    // Other
    logoutBtn: document.getElementById('logout-btn')
});

