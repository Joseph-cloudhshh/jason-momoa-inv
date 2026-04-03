// js/dashboard/components/sections-renderer.js

export function renderDashboardSections(targetElementId) {
    const target = document.getElementById(targetElementId);
    if (!target) return;

    target.innerHTML = `
        <!-- Main Panel -->
        <div class="dashboard-main-content">
            <div class="ai-insights-section glass-effect enhanced-glass">
                <div class="ai-header">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-gold)" stroke-width="2"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z"></path><path d="M12 6v6l4 2"></path></svg>
                    <h3 class="ai-title">Momoa AI Insights</h3>
                </div>
                <p id="ai-portfolio-insight" class="ai-text">Analyzing your portfolio performance...</p>
            </div>

            <div class="performance-chart-section glass-effect enhanced-glass">
                 <h3 class="section-heading">Portfolio Growth (Estimated)</h3>
                 <div class="chart-wrapper">
                    <canvas id="portfolioLineChart"></canvas>
                 </div>
            </div>

            <div class="holdings-header-row">
                <h3 class="section-heading">Your Investment Holdings</h3>
                <span class="live-indicator"><span class="pulse-dot"></span> Real-time Market Data</span>
            </div>
            <div class="shares-breakdown-section glass-effect">
                <table id="shares-table">
                    <thead>
                        <tr>
                            <th>Investment</th>
                            <th>Shares</th>
                            <th>Current Price</th>
                            <th>Total Value</th>
                            <th>Change (%)</th>
                        </tr>
                    </thead>
                    <tbody id="portfolio-list"></tbody>
                </table>
            </div>

            <h3 class="section-heading">Transaction History</h3>
            <div class="transaction-history-section glass-effect">
                <table id="transactions-table">
                    <thead>
                        <tr>
                            <th>Type</th>
                            <th>Amount</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody id="transactions-list"></tbody>
                </table>
            </div>

            <h3 class="section-heading comments-section-title">Community Discussion</h3>
            <div class="comments-container glass-effect">
                <div id="comment-input-area" class="comment-input-area">
                    <textarea id="new-comment-content" placeholder="Share your thoughts on recent market trends..." rows="3"></textarea>
                    <div class="comment-input-controls">
                        <input type="number" id="new-comment-credits" placeholder="Tip Credits" min="0" value="0">
                        <label for="comment-image-upload" class="custom-file-upload">
                             <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7"></path><polyline points="16 5 21 10 16 15"></polyline><line x1="21" y1="10" x2="9" y2="10"></line></svg>
                             Attach
                        </label>
                        <input type="file" id="comment-image-upload" accept="image/*" multiple style="display:none;">
                        <button id="post-comment-btn" class="btn-primary">Post Update</button>
                    </div>
                    <div class="image-previews" id="image-previews"></div>
                </div>
                <div id="comments-list" class="comments-list"></div>
                <button id="load-more-comments-btn" class="btn-primary load-more-btn" style="display: none;">View Earlier Comments</button>
            </div>
        </div>

        <!-- Sidebar Components (Flattened for better Grid Layout control) -->
        <div class="sidebar-card account-actions-sidebar">
            <h3>Portfolio Actions</h3>
            <div id="sidebar-actions-container"></div>
        </div>

        <div class="sidebar-card security-support-section glass-effect">
            <h3>Priority Support</h3>
            <p>Private advisor access for Platinum members.</p>
            <a href="mailto:JasonMomoa-Investment@usa.com" class="btn-primary contact-support-link">
                Connect Now
            </a>
            <p class="support-note">Encrypted 256-bit secure session</p>
        </div>

        <div class="sidebar-card market-news-card glass-effect">
            <h3>Market News</h3>
            <div class="news-item">
                <span class="news-date">Today</span>
                <p>Mananalu Water expands to European markets.</p>
            </div>
            <div class="news-item">
                <span class="news-date">Yesterday</span>
                <p>Pride of Gypsies announces new documentary series.</p>
            </div>
        </div>

        <button id="logout-btn" class="btn-primary logout-btn">Sign Out Securely</button>
    `;
}