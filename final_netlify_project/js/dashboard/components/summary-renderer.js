// js/dashboard/components/summary-renderer.js

export function renderSummarySection(targetElementId) {
    const target = document.getElementById(targetElementId);
    if (!target) return;

    target.innerHTML = `
        <div class="summary-area-wrapper" style="grid-area: summary;">
            <div class="account-summary-grid">
                <div class="summary-card enhanced-glass">
                    <h3>Total Portfolio Value</h3>
                    <p class="summary-value">$<span id="total-portfolio-value">0.00</span></p>
                </div>
                <div class="summary-card enhanced-glass">
                    <h3>Available Balance</h3>
                    <p class="summary-value">$<span id="wallet-balance">0.00</span></p>
                </div>
                <div class="summary-card enhanced-glass">
                    <h3>Total Profit/Loss</h3>
                    <p class="summary-value" id="total-profit-loss">$0.00</p>
                </div>
                <div class="summary-card enhanced-glass">
                    <h3>Overall Change %</h3>
                    <p class="summary-value" id="overall-change-percent">+0.00%</p>
                </div>
                <div class="summary-card enhanced-glass sustainability-card">
                    <h3>Eco-Impact Score</h3>
                    <p class="summary-value" id="eco-impact-score">98/100</p>
                    <div class="mini-progress"><div class="fill" style="width: 98%;"></div></div>
                </div>
                <div class="summary-card enhanced-glass">
                    <h3>Pending Earnings</h3>
                    <p class="summary-value">$<span id="pending-earnings">0.00</span></p>
                </div>
                <div class="summary-card enhanced-glass">
                    <h3>Membership Tier</h3>
                    <p id="membership-tier" class="summary-value tier-badge">Elite</p>
                </div>
                <div class="summary-card enhanced-glass">
                    <h3>Total Shares</h3>
                    <p class="summary-value"><span id="total-shares-owned">0</span></p>
                </div>
                <div class="summary-card last-activity-card enhanced-glass">
                    <h3>Security Status</h3>
                    <p class="summary-value" style="font-size: 1.2em; color: var(--success-green);">Encrypted</p>
                </div>
            </div>
        </div>

        <div class="distribution-area" style="grid-area: distribution;">
            <div class="chart-container enhanced-glass" style="height: 100%; min-height: 300px; padding: 25px;">
                <h3 class="section-heading" style="margin-top:0; font-size: 1em; letter-spacing: 2px;">Portfolio Asset Mix</h3>
                <div style="flex: 1; width: 100%; position: relative;">
                    <canvas id="portfolioPieChart"></canvas>
                </div>
            </div>
        </div>
    `;
}