import { getUserData, setUserData, addTransaction } from './js/data-store.js';
import { showNotification } from './js/notifications.js';
import { updateDashboardUI } from './js/ui-render.js';
import { initializeTheme, toggleTheme } from './js/theme-switcher.js';
import { companies } from './js/companies-data.js';
import { setupDashboardEventListeners } from './js/dashboard/event-listeners.js';
import { initializeDashboardButtons } from './js/dashboard/button-actions.js';
import { getDashboardElements } from './js/dashboard/utils.js';
import { renderSummarySection } from 'dashboard-summary-renderer';
import { renderActionButtons } from 'dashboard-actions-renderer';
import { renderDashboardSections } from 'dashboard-sections-renderer';
import { initMobileMenu } from './js/components/mobile-menu.js';

document.addEventListener('DOMContentLoaded', async () => {
    initMobileMenu();
    initializeTheme();

    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (!isLoggedIn) {
        window.location.href = 'login.html';
        return;
    }

    // Render static HTML structures dynamically
    renderSummarySection('dashboard-summary-placeholder');
    renderDashboardSections('dashboard-sections-placeholder');
    // Render actions into the container created by sections-renderer
    renderActionButtons('sidebar-actions-container');

    // Get UI elements
    const uiElements = getDashboardElements();
    
    // The data-store handles default user state, but let's ensure consistency here
    const userData = getUserData();

    // Initialize dashboard functionality
    initializeDashboardButtons(uiElements);
    setupDashboardEventListeners(uiElements);

    // Initial UI render
    try {
        updateDashboardUI(uiElements);
        
        // Start real-time clock
        setInterval(() => {
            const { updateDateTime } = uiElements; // This is a bit wrong in original logic, let's fix the call
            import('./js/ui-render.js').then(module => {
                module.updateDateTime(uiElements.currentDateElement, uiElements.currentTimeElement);
            });
        }, 1000);
        
        // Generate AI Insight
        const aiInsightBox = document.getElementById('ai-portfolio-insight');
        if (aiInsightBox) {
            const portfolioSummary = Object.keys(userData.portfolio)
                .map(key => `${companies[key]?.name || key}: ${userData.portfolio[key].shares} shares`)
                .join(', ');
            
            const currentDateStr = new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
            window.websim.chat.completions.create({
                messages: [
                    {
                        role: "system",
                        content: `You are an AI investment assistant for Jason Momoa's platform. Current Date: ${currentDateStr}. Provide a one-sentence, encouraging, and highly professional insight about the user's current portfolio holdings, specifically mentioning the current market outlook for this month.`
                    },
                    {
                        role: "user",
                        content: `User Portfolio: ${portfolioSummary}. Total Balance: $${userData.walletBalance}. Current Month: ${currentDateStr}.`
                    }
                ]
            }).then(completion => {
                aiInsightBox.textContent = completion.content;
            }).catch(err => {
                aiInsightBox.textContent = "Your portfolio shows strong alignment with sustainable growth frontiers. Keep building the future.";
            });
        }

        // Run amount replacement after dynamic render
        const { replaceFifteenWithSixty } = await import('/js/replace-amount.js');
        replaceFifteenWithSixty();
    } catch (error) {
        console.error("Initial UI Render failed:", error);
        // Fallback render to at least show something
        if (uiElements.userDisplayName) uiElements.userDisplayName.textContent = userData.username;
    }
});