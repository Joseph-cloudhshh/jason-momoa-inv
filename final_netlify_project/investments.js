import { companies } from 'companies-data';
import { initializeTheme, toggleTheme } from './js/theme-switcher.js';
import { initMobileMenu } from './js/components/mobile-menu.js';

document.addEventListener('DOMContentLoaded', () => {
    initializeTheme();
    initMobileMenu();

    const grid = document.getElementById('investment-grid');
    const searchInput = document.getElementById('investment-search');
    const filterChips = document.querySelectorAll('.chip');
    const themeToggle = document.getElementById('theme-toggle-btn');

    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }

    let currentFilter = 'all';
    let searchTerm = '';

    const renderGrid = () => {
        const filtered = Object.keys(companies).filter(key => {
            const company = companies[key];
            const matchesSearch = company.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                                company.description.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesFilter = currentFilter === 'all' || company.category === currentFilter;
            return matchesSearch && matchesFilter;
        });

        if (filtered.length === 0) {
            grid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 100px 0;">
                <h3 style="opacity: 0.5;">No ventures match your criteria.</h3>
            </div>`;
            return;
        }

        grid.innerHTML = filtered.map(key => {
            const company = companies[key];
            const soldOut = company.sharesSold >= company.totalShares;
            return `
                <a href="investment-details.html?company=${key}" class="investment-card fade-in">
                    <img src="${company.logo}" alt="${company.name} Logo">
                    <span class="category-tag" style="font-size: 0.6em; text-transform: uppercase; color: var(--accent-gold); font-weight: 900; letter-spacing: 1px;">${company.category}</span>
                    <h3>${company.name}</h3>
                    <p>${company.description}</p>
                    <div class="investment-details">
                        <p>Share Price: <span>$${company.sharePrice.toLocaleString()}</span></p>
                        <p>Status: <span style="color: ${soldOut ? 'var(--error-red)' : 'var(--success-green)'}">${soldOut ? 'Fully Funded' : 'Open for Investment'}</span></p>
                    </div>
                </a>
            `;
        }).join('');

        // Trigger animations
        setTimeout(() => {
            const cards = document.querySelectorAll('.investment-card');
            cards.forEach((card, idx) => {
                setTimeout(() => card.classList.add('fade-in'), idx * 50);
            });
        }, 10);
    };

    searchInput.addEventListener('input', (e) => {
        searchTerm = e.target.value;
        renderGrid();
    });

    filterChips.forEach(chip => {
        chip.addEventListener('click', () => {
            filterChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            currentFilter = chip.dataset.filter;
            renderGrid();
        });
    });

    renderGrid();
});