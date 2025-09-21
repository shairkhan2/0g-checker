// Enhanced script.js with animation integration

// Get elements from HTML
const prizePoolInput = document.getElementById('prizePool');
const addressInput = document.getElementById('addressInput');
const calculateBtn = document.getElementById('calculateBtn');
const resultsDiv = document.getElementById('results');
const searchInput = document.getElementById('searchInput');
const tableBody = document.getElementById('minerTableBody');
const paginationControls = document.querySelector('.pagination-buttons') || document.getElementById('pagination-controls');
const paginationInfo = document.getElementById('paginationInfo');

let allMinerData = null;
let currentPage = 1;
const rowsPerPage = 25;

/**
 * Creates individual pagination button with enhanced styling.
 * @param {string} text - Button text (e.g., '1', 'Next', '...').
 * @param {number} pageNum - Target page number. If 0, button is disabled.
 * @returns {HTMLButtonElement} - The created button element.
 */
function createPageButton(text, pageNum = 0) {
    const btn = document.createElement('button');
    btn.classList.add('page-btn');
    btn.innerHTML = text;

    if (text === '...' || text === '…') {
        btn.disabled = true;
    } else {
        btn.addEventListener('click', () => {
            if (currentPage !== pageNum) {
                currentPage = pageNum;
                refreshTable();
                
                // Animate page transition
                if (window.animateTableUpdate) {
                    window.animateTableUpdate();
                }
            }
        });
    }

    if (currentPage === pageNum) {
        btn.classList.add('active');
    }
    
    return btn;
}

/**
 * Creates and displays pagination buttons intelligently.
 * @param {Array} items - Array of data to paginate.
 * @param {HTMLElement} wrapper - Div element to contain buttons.
 * @param {number} rows_per_page - Number of items per page.
 */
function setupPagination(items, wrapper, rows_per_page) {
    if (!wrapper) return;
    
    wrapper.innerHTML = "";
    const pageCount = Math.ceil(items.length / rows_per_page);
    
    if (pageCount <= 1) return;

    // Previous button
    const prevBtn = createPageButton('<i class="fas fa-chevron-left"></i>', currentPage - 1);
    if (currentPage === 1) prevBtn.disabled = true;
    wrapper.appendChild(prevBtn);

    if (pageCount <= 7) {
        // Show all pages if 7 or fewer
        for (let i = 1; i <= pageCount; i++) {
            wrapper.appendChild(createPageButton(i, i));
        }
    } else {
        // Smart pagination for many pages
        const pagesToShow = [];
        pagesToShow.push(1);

        if (currentPage > 4) {
            pagesToShow.push('…');
        }

        let start = Math.max(2, currentPage - 1);
        let end = Math.min(pageCount - 1, currentPage + 1);
        
        for (let i = start; i <= end; i++) {
            pagesToShow.push(i);
        }

        if (currentPage < pageCount - 3) {
            pagesToShow.push('…');
        }

        if (pageCount > 1) {
            pagesToShow.push(pageCount);
        }

        const uniquePages = [...new Set(pagesToShow)];

        uniquePages.forEach(page => {
            wrapper.appendChild(createPageButton(page, page === '…' ? 0 : page));
        });
    }

    // Next button
    const nextBtn = createPageButton('<i class="fas fa-chevron-right"></i>', currentPage + 1);
    if (currentPage === pageCount) nextBtn.disabled = true;
    wrapper.appendChild(nextBtn);
    
    // Update pagination info
    updatePaginationInfo(items.length, rows_per_page);
}


/**
 * Updates pagination information display.
 * @param {number} totalItems - Total number of items.
 * @param {number} rows_per_page - Items per page.
 */
function updatePaginationInfo(totalItems, rows_per_page) {
    if (paginationInfo) {
        const start = (currentPage - 1) * rows_per_page + 1;
        const end = Math.min(currentPage * rows_per_page, totalItems);
        const totalPages = Math.ceil(totalItems / rows_per_page);
        
        paginationInfo.innerHTML = `
            Showing <strong>${start}-${end}</strong> of <strong>${totalItems.toLocaleString()}</strong> miners 
            (Page <strong>${currentPage}</strong> of <strong>${totalPages}</strong>)
        `;
    }
}

/**
 * Populates table with data for current page with enhanced styling.
 * @param {Array} miners - Array of filtered miner objects.
 * @param {number} prizePool - Total prize amount.
 */
function populateTable(miners, prizePool) {
    tableBody.innerHTML = '';
    
    let start = (currentPage - 1) * rowsPerPage;
    let end = start + rowsPerPage;
    let paginatedMiners = miners.slice(start, end);

    const totalOverallRewards = allMinerData.total_rewards_all_miners;

    paginatedMiners.forEach((miner, index) => {
        const row = document.createElement('tr');
        const rank = start + index + 1;
        const truncatedAddress = `${miner.miner.substring(0, 6)}...${miner.miner.substring(miner.miner.length - 4)}`;
        const percentage = miner.totalReward_OG / totalOverallRewards;
        const allocation = percentage * prizePool;

        // Add rank styling for top miners
        let rankDisplay = rank;
        if (rank === 1) {
            rankDisplay = '<i class="fas fa-crown" style="color: #FFD700;"></i> 1';
        } else if (rank === 2) {
            rankDisplay = '<i class="fas fa-medal" style="color: #C0C0C0;"></i> 2';
        } else if (rank === 3) {
            rankDisplay = '<i class="fas fa-medal" style="color: #CD7F32;"></i> 3';
        }

        row.innerHTML = `
            <td>${rankDisplay}</td>
            <td><span class="address-cell">${truncatedAddress}</span></td>
            <td><span class="win-count">${miner.winCount.toLocaleString()}</span></td>
            <td><span class="reward-amount">${miner.totalReward_OG.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span></td>
            <td><strong class="allocation-amount">${allocation.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong></td>
        `;
        
        // Add click handler for address copying
        const addressCell = row.querySelector('.address-cell');
        addressCell.addEventListener('click', () => {
            navigator.clipboard.writeText(miner.miner).then(() => {
                showToast('Address copied to clipboard!');
            });
        });
        
        tableBody.appendChild(row);
    });
}

/**
 * Main function to refresh table AND pagination.
 */
function refreshTable() {
    if (!allMinerData) return;
    
    const currentPrizePool = parseFloat(prizePoolInput.value) || 0;
    const searchTerm = searchInput.value.toLowerCase();
    
    const sortedMiners = allMinerData.miners.sort((a, b) => b.totalReward_OG - a.totalReward_OG);
    
    const filteredMiners = sortedMiners.filter(miner => 
        miner.miner.toLowerCase().includes(searchTerm)
    );
    
    populateTable(filteredMiners, currentPrizePool);
    setupPagination(filteredMiners, paginationControls, rowsPerPage);
}

/**
 * Loads miner data from JSON file with loading animation.
 */
async function loadMinerData() {
    try {
        // Show loading state
        if (document.getElementById('loadingOverlay')) {
            document.getElementById('loadingOverlay').classList.add('show');
        }
        
        const response = await fetch('./miners_data.json');
        allMinerData = await response.json();
        console.log("Data loaded successfully.");
        
        // Hide loading and refresh table
        setTimeout(() => {
            if (document.getElementById('loadingOverlay')) {
                document.getElementById('loadingOverlay').classList.remove('show');
            }
            refreshTable();
        }, 1000);
        
    } catch (error) {
        console.error("Failed to load miner data:", error);
        if (document.getElementById('loadingOverlay')) {
            document.getElementById('loadingOverlay').classList.remove('show');
        }
        showResults('error', 'Failed to load data. Please refresh the page.');
    }
}

/**
 * Handles calculation for a specific address with enhanced animations.
 */
function handleCalculation() {
    if (!allMinerData) return;
    
    const prizePool = parseFloat(prizePoolInput.value);
    const address = addressInput.value.trim().toLowerCase();
    
    if (!address) {
        showResults('error', 'Please enter a miner address.');
        return;
    }
    
    if (isNaN(prizePool) || prizePool <= 0) {
        showResults('error', 'Please enter a valid prize pool amount.');
        return;
    }
    
    const miner = allMinerData.miners.find(m => m.miner.toLowerCase() === address);
    
    if (miner) {
        const totalOverallRewards = allMinerData.total_rewards_all_miners;
        const percentage = miner.totalReward_OG / totalOverallRewards;
        const allocation = percentage * prizePool;
        
        const resultHTML = `
            <div class="result-header">
                <i class="fas fa-check-circle"></i>
                <strong>Address Found!</strong>
            </div>
            <div class="result-stats">
                <div class="stat-row">
                    <span class="stat-label">Reward Contribution:</span>
                    <span class="stat-value">${(percentage * 100).toFixed(4)}%</span>
                </div>
                <div class="stat-row">
                    <span class="stat-label">Win Count:</span>
                    <span class="stat-value">${miner.winCount.toLocaleString()}</span>
                </div>
                <div class="stat-row highlight">
                    <span class="stat-label">Estimated Allocation:</span>
                    <span class="stat-value">${allocation.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} OG</span>
                </div>
            </div>
        `;
        
        showResults('success', resultHTML);
    } else {
        showResults('error', '<i class="fas fa-exclamation-triangle"></i> Address not found. Please check your address and try again.');
    }
}

/**
 * Shows results with animation.
 * @param {string} type - 'success' or 'error'
 * @param {string} content - HTML content to display
 */
function showResults(type, content) {
    resultsDiv.className = `results-container ${type}`;
    resultsDiv.innerHTML = content;
    
    // Use animation if available
    if (window.animateResults) {
        window.animateResults(resultsDiv, type);
    } else {
        resultsDiv.classList.add('show');
    }
}

/**
 * Shows a toast notification.
 * @param {string} message - Message to display
 */
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fas fa-check"></i> ${message}`;
    toast.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--success-gradient);
        color: white;
        padding: 12px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        z-index: 10000;
        font-weight: 500;
        opacity: 0;
        transform: translateX(100%);
        transition: all 0.3s ease;
    `;
    
    document.body.appendChild(toast);
    
    // Animate in
    setTimeout(() => {
        toast.style.opacity = '1';
        toast.style.transform = 'translateX(0)';
    }, 100);
    
    // Animate out and remove
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => document.body.removeChild(toast), 300);
    }, 3000);
}

// Enhanced Event Listeners with debouncing and animations
calculateBtn.addEventListener('click', handleCalculation);

// Debounced input handlers for better performance
let prizePoolTimeout;
prizePoolInput.addEventListener('input', () => {
    clearTimeout(prizePoolTimeout);
    prizePoolTimeout = setTimeout(refreshTable, 300);
});

let searchTimeout;
searchInput.addEventListener('input', () => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
        currentPage = 1;
        refreshTable();
    }, 300);
});

// Filter button handlers
document.addEventListener('DOMContentLoaded', () => {
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter;
            handleFilter(filter);
        });
    });
});

/**
 * Handles filter button clicks.
 * @param {string} filter - Filter type ('all', 'top', 'recent')
 */
function handleFilter(filter) {
    currentPage = 1;
    
    switch(filter) {
        case 'top':
            // Show only top 10 miners
            if (allMinerData) {
                const topMiners = allMinerData.miners
                    .sort((a, b) => b.totalReward_OG - a.totalReward_OG)
                    .slice(0, 10);
                populateTable(topMiners, parseFloat(prizePoolInput.value) || 0);
                setupPagination(topMiners, paginationControls, rowsPerPage);
            }
            break;
        case 'recent':
            // Could implement recent activity filter if data available
            refreshTable();
            break;
        default:
            refreshTable();
            break;
    }
}

// Enhanced keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + Enter to calculate
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        handleCalculation();
    }
    
    // Escape to clear results
    if (e.key === 'Escape') {
        resultsDiv.classList.remove('show');
        setTimeout(() => {
            resultsDiv.innerHTML = '';
            resultsDiv.className = 'results-container';
        }, 300);
    }
    
    // Ctrl/Cmd + K to focus search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        searchInput.focus();
    }
});

// Initialize the application
loadMinerData();