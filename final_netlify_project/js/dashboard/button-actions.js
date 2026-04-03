import { getUserData, setUserData, addTransaction } from '../data-store.js';
import { showNotification } from '../notifications.js';
import { updateDashboardUI } from '../ui-render.js';
import { companies } from '../companies-data.js';

// PDF-LIB is imported globally in dashboard.html head
// Note: pdf-lib typically exports as PDFLib global variable
const { PDFDocument, rgb } = window.PDFLib || {}; 

// Helper function to format currency
const formatCurrency = (amount) => `$${(amount || 0).toFixed(2)}`;

/**
 * Generates a simulated investment account statement PDF.
 * This is client-side implementation using pdf-lib.
 */
const generateSimulatedStatement = async (userData) => {
    // Check if PDF library loaded correctly
    if (!PDFDocument || !rgb) {
        throw new Error("PDF library (pdf-lib) not loaded properly.");
    }
    
    const pdfDoc = await PDFDocument.create();
    const page = pdfDoc.addPage([600, 800]);
    const { width, height } = page.getSize();
    const font = await pdfDoc.embedFont(PDFDocument.StandardFonts.Helvetica);

    let y = height - 50;
    const padding = 50;
    const lineHeight = 15;

    const drawText = (text, size, x = padding, color = rgb(0, 0, 0)) => {
        page.drawText(text, { x, y, size, font, color });
        y -= lineHeight;
    };

    drawText('Jason Momoa Investments', 24, padding, rgb(0.1, 0.1, 0.3));
    drawText('Investment Account Statement (Simulated)', 18, padding, rgb(0.2, 0.4, 0.6));
    y -= 15;
    
    // Draw date on the right
    page.drawText(`Generated on: ${new Date().toLocaleDateString()}`, { x: width - 200, y: y + lineHeight * 2, size: 10, font });
    
    drawText(`Account Holder: ${userData.username}`, 12);
    drawText(`Membership Tier: ${userData.membership}`, 12);
    y -= 25;

    // Summary Section
    drawText('Account Summary', 16, padding, rgb(0.4, 0.2, 0));
    y -= 5;
    drawText(`Total Portfolio Value: ${formatCurrency(userData.totalPortfolioValue)} USD`, 12);
    drawText(`Available Balance: ${formatCurrency(userData.walletBalance)} USD`, 12);
    drawText(`Total Shares Held: ${userData.totalSharesOwned} Shares`, 12);
    y -= 30;

    // Portfolio Holdings Table
    drawText('Portfolio Holdings', 16, padding, rgb(0.4, 0.2, 0));
    y -= 5;
    
    const tableHeaders = ['Company', 'Shares', 'Current Price', 'Total Value'];
    let xOffset = padding;
    const colWidths = [150, 80, 100, 100];
    
    // Draw headers
    tableHeaders.forEach((header, index) => {
        page.drawText(header, { x: xOffset, y, size: 10, font: font, color: rgb(0.1, 0.1, 0.3) });
        xOffset += colWidths[index];
    });
    y -= 10;
    page.drawLine({
        start: { x: padding, y: y },
        end: { x: padding + 430, y: y },
        thickness: 1,
        color: rgb(0.8, 0.8, 0.8),
    });
    y -= 5;
    
    const ownedCompanyKeys = Object.keys(userData.portfolio).filter(key => userData.portfolio[key].shares > 0);
    ownedCompanyKeys.forEach(companyKey => {
        const companyInfo = companies[companyKey];
        const userShares = userData.portfolio[companyKey].shares;
        const currentValue = userShares * companyInfo.sharePrice;
        
        xOffset = padding;
        const rowData = [
            companyInfo.name,
            userShares.toString(),
            formatCurrency(companyInfo.sharePrice),
            formatCurrency(currentValue)
        ];
        
        rowData.forEach((data, index) => {
            page.drawText(data, { x: xOffset, y, size: 9, font: font });
            xOffset += colWidths[index];
        });
        y -= lineHeight;
    });

    // Important disclaimer
    y = 50;
    page.drawText('Disclaimer: This is a simulated statement for demonstration purposes only. Not financial advice.', {
        x: padding,
        y,
        size: 8,
        font,
        color: rgb(0.5, 0.5, 0.5)
    });

    const pdfBytes = await pdfDoc.save();
    return pdfBytes;
};

const handleDownloadStatement = async (userData) => {
    if (!window.PDFLib) {
        showNotification('PDF features are still loading or unavailable.', 'error');
        return;
    }

    showNotification('Generating PDF statement...', 'info');
    
    // We need to calculate total values (since the stored user data is raw)
    const dataForPdf = { ...userData };
    
    let totalPortfolioValue = 0;
    let totalSharesOwned = 0;
    // Calculate required values from current portfolio data structure
    Object.keys(userData.portfolio).forEach(companyKey => {
        const companyInfo = companies[companyKey];
        const userShares = userData.portfolio[companyKey].shares;
        if(userShares > 0 && companyInfo) {
            totalPortfolioValue += userShares * companyInfo.sharePrice;
            totalSharesOwned += userShares;
        }
    });
    dataForPdf.totalPortfolioValue = totalPortfolioValue;
    dataForPdf.totalSharesOwned = totalSharesOwned;

    try {
        const pdfBytes = await generateSimulatedStatement(dataForPdf);
        
        const blob = new Blob([pdfBytes], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `JasonMomoa_Investment_Statement_${new Date().toISOString().slice(0, 10)}.pdf`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        showNotification('Statement downloaded successfully!', 'success');
    } catch (error) {
        console.error('Error generating PDF:', error);
        showNotification('Failed to generate statement. PDF library issue or rendering error.', 'error');
    }
};

export const initializeDashboardButtons = (uiElements) => {
    const depositBtn = document.getElementById('depositBtn');
    const withdrawBtn = document.getElementById('withdrawBtn');
    const buyBtn = document.getElementById('buyBtn');
    const redeemBtn = document.getElementById('redeemBtn');
    const downloadBtn = document.getElementById('downloadBtn');

    // Set up email functionality for all buttons
    if (depositBtn) {
        depositBtn.addEventListener('click', () => {
            const subject = encodeURIComponent('Deposit Funds Request');
            const body = encodeURIComponent('Hello,\n\nI would like to deposit funds into my investment account.\n\nPlease provide me with the necessary instructions and payment methods available.\n\nBest regards,\n[Your Name]');
            window.location.href = `mailto:JasonMomoa-Investment@usa.com?subject=${subject}&body=${body}`;
        });
    }

    if (withdrawBtn) {
        withdrawBtn.addEventListener('click', () => {
            const currentBalance = getUserData().walletBalance;
            const subject = encodeURIComponent('Withdrawal Request');
            const body = encodeURIComponent(`Hello,\n\nI would like to request a withdrawal from my investment account.\n\nCurrent balance: $${currentBalance.toFixed(2)}\n\nPlease provide me with the withdrawal process and available methods.\n\nBest regards,\n[Your Name]`);
            window.location.href = `mailto:JasonMomoa-Investment@usa.com?subject=${subject}&body=${body}`;
        });
    }

    if (buyBtn) {
        buyBtn.addEventListener('click', () => {
            const subject = encodeURIComponent('Buy More Shares Request');
            const body = encodeURIComponent('Hello,\n\nI am interested in purchasing more shares.\n\nPlease provide me with:\n- Available investment opportunities\n- Current share prices\n- Minimum investment amounts\n- Payment methods accepted\n\nBest regards,\n[Your Name]');
            window.location.href = `mailto:JasonMomoa-Investment@usa.com?subject=${subject}&body=${body}`;
        });
    }

    if (redeemBtn) {
        redeemBtn.addEventListener('click', () => {
            const portfolio = getUserData().portfolio;
            const portfolioText = Object.entries(portfolio).map(([key, value]) => 
                '- ' + (companies[key] ? companies[key].name : key) + ': ' + value.shares + ' shares'
            ).join('\n');
            
            const subject = encodeURIComponent('Redeem Shares Request');
            const body = encodeURIComponent(`Hello,\n\nI would like to redeem some of my shares.\n\nCurrent portfolio:\n${portfolioText}\n\nPlease provide me with the redemption process and current share values.\n\nBest regards,\n[Your Name]`);
            window.location.href = `mailto:JasonMomoa-Investment@usa.com?subject=${subject}&body=${body}`;
        });
    }

    if (downloadBtn) {
        downloadBtn.addEventListener('click', () => {
            handleDownloadStatement(getUserData());
        });
    }
};