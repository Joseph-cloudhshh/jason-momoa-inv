// js/data-store.js

// Initial user data structure - Reframed for Elite Portfolio
const ELITE_BALANCE = 928000000.00;
const CAPTAIN_TOTAL_VALUE = 120000000.00;
const CAPTAIN_WALLET = 20015125.00;

let userData = null;

try {
    const savedData = localStorage.getItem('userData');
    userData = savedData ? JSON.parse(savedData) : null;
} catch (e) {
    console.warn("Failed to parse userData from localStorage", e);
}

// Force update balance and membership if user is the designated Elite Investor
const syncEliteProfile = (data) => {
    if (data && (data.username === 'Elite Investor' || data.username === 'Elite Admin' || data.username === 'Admin')) {
        data.walletBalance = ELITE_BALANCE;
        data.membership = 'Elite';
        // Ensure portfolio is populated for the demo account
        if (!data.portfolio || Object.keys(data.portfolio).length === 0) {
            data.portfolio = {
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
            };
        }
    } else if (data && data.username === 'Captain') {
        data.walletBalance = CAPTAIN_WALLET;
        data.membership = 'Elite';
        // Portfolio configured to reach $100M current value. 
        // Adjusted totalInvested to ~86.6M to show a 15.4% gain (Impact Change %).
        data.portfolio = {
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
        };
        // Add verification transaction for Captain
        if (!data.transactions || data.transactions.length === 0) {
            data.transactions = [
                {
                    date: new Date().toISOString(),
                    type: 'Initial Investment Verification',
                    amount: 120000000.00,
                    status: 'Completed',
                    companyName: 'Global Assets'
                }
            ];
        }
    }
    return data;
};

if (userData) {
    userData = syncEliteProfile(userData);
} else {
    userData = {
    username: 'Elite Investor', 
    membership: 'Elite',
    walletBalance: ELITE_BALANCE,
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

export const saveUserData = () => {
    userData.lastActivity = new Date().toISOString(); // Update last activity on every save
    localStorage.setItem('userData', JSON.stringify(userData));
};

export const getUserData = () => userData;

export const setUserData = (newUserData) => {
    userData = { ...userData, ...newUserData };
    saveUserData();
};

// Modified to accept additional transaction details for richer statement
export const addTransaction = (type, amount, status = 'Completed', shares = 0, companyName = '') => {
    const transaction = {
        date: new Date().toISOString(),
        type: type,
        amount: amount, // Store as number, format on display
        status: status,
        ...(shares > 0 && { shares }),
        ...(companyName && { companyName })
    };
    userData.transactions.unshift(transaction); // Add to the beginning for reverse chronological
    // Keep only last 20 transactions for simplicity, or implement pagination
    if (userData.transactions.length > 20) {
        userData.transactions = userData.transactions.slice(0, 20);
    }
    saveUserData();
};