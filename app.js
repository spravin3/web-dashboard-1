// Inflation Dashboard Application

// Sample inflation data (in real application, this would come from an API)
const inflationData = {
    countries: [
        { name: 'United States', current: 3.2, previous: 3.7, flag: '🇺🇸' },
        { name: 'United Kingdom', current: 4.6, previous: 6.7, flag: '🇬🇧' },
        { name: 'European Union', current: 2.9, previous: 5.3, flag: '🇪🇺' },
        { name: 'Japan', current: 3.3, previous: 3.2, flag: '🇯🇵' },
        { name: 'China', current: 0.2, previous: 0.7, flag: '🇨🇳' },
        { name: 'India', current: 5.5, previous: 6.8, flag: '🇮🇳' },
        { name: 'Brazil', current: 4.8, previous: 5.9, flag: '🇧🇷' },
        { name: 'Canada', current: 3.1, previous: 3.4, flag: '🇨🇦' },
        { name: 'Australia', current: 4.1, previous: 5.4, flag: '🇦🇺' },
        { name: 'Germany', current: 2.7, previous: 6.1, flag: '🇩🇪' },
        { name: 'France', current: 4.5, previous: 5.2, flag: '🇫🇷' },
        { name: 'South Korea', current: 2.3, previous: 5.1, flag: '🇰🇷' },
        { name: 'Mexico', current: 4.3, previous: 5.7, flag: '🇲🇽' },
        { name: 'Spain', current: 3.5, previous: 5.7, flag: '🇪🇸' },
        { name: 'Italy', current: 5.3, previous: 8.1, flag: '🇮🇹' }
    ],
    // Historical trend data (monthly data for 2023-2024)
    trends: {
        labels: ['Jan 23', 'Apr 23', 'Jul 23', 'Oct 23', 'Jan 24', 'Apr 24', 'Jul 24', 'Oct 24'],
        datasets: [
            {
                label: 'United States',
                data: [6.4, 4.9, 3.2, 3.7, 3.1, 3.5, 2.9, 3.2],
                borderColor: '#667eea',
                tension: 0.4
            },
            {
                label: 'European Union',
                data: [8.6, 7.0, 5.3, 2.9, 2.8, 2.4, 2.6, 2.9],
                borderColor: '#764ba2',
                tension: 0.4
            },
            {
                label: 'United Kingdom',
                data: [10.1, 8.7, 6.8, 4.6, 4.0, 2.3, 2.0, 4.6],
                borderColor: '#f093fb',
                tension: 0.4
            },
            {
                label: 'Japan',
                data: [4.3, 3.5, 3.3, 3.0, 2.2, 2.5, 2.8, 3.3],
                borderColor: '#4facfe',
                tension: 0.4
            },
            {
                label: 'China',
                data: [2.1, 0.1, 0.0, -0.2, -0.8, 0.3, 0.5, 0.2],
                borderColor: '#43e97b',
                tension: 0.4
            }
        ]
    }
};

// Initialize dashboard
function initDashboard() {
    updateStatistics();
    createBarChart();
    createTrendChart();
    populateTable();
    updateLastUpdateTime();
}

// Update statistics cards
function updateStatistics() {
    const rates = inflationData.countries.map(c => c.current);
    const avg = (rates.reduce((a, b) => a + b, 0) / rates.length).toFixed(2);
    const max = Math.max(...rates);
    const min = Math.min(...rates);

    const highestCountry = inflationData.countries.find(c => c.current === max);
    const lowestCountry = inflationData.countries.find(c => c.current === min);

    document.getElementById('global-avg').textContent = `${avg}%`;
    document.getElementById('highest').textContent = `${highestCountry.flag} ${max}%`;
    document.getElementById('lowest').textContent = `${lowestCountry.flag} ${min}%`;
    document.getElementById('countries-count').textContent = inflationData.countries.length;
}

// Create bar chart for current inflation rates
function createBarChart() {
    const ctx = document.getElementById('inflationChart').getContext('2d');

    // Sort countries by inflation rate
    const sortedData = [...inflationData.countries].sort((a, b) => b.current - a.current);

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: sortedData.map(c => `${c.flag} ${c.name}`),
            datasets: [{
                label: 'Current Inflation Rate (%)',
                data: sortedData.map(c => c.current),
                backgroundColor: sortedData.map((c, i) => {
                    const colors = [
                        'rgba(102, 126, 234, 0.8)',
                        'rgba(118, 75, 162, 0.8)',
                        'rgba(240, 147, 251, 0.8)',
                        'rgba(79, 172, 254, 0.8)',
                        'rgba(67, 233, 123, 0.8)'
                    ];
                    return colors[i % colors.length];
                }),
                borderColor: sortedData.map((c, i) => {
                    const colors = [
                        'rgba(102, 126, 234, 1)',
                        'rgba(118, 75, 162, 1)',
                        'rgba(240, 147, 251, 1)',
                        'rgba(79, 172, 254, 1)',
                        'rgba(67, 233, 123, 1)'
                    ];
                    return colors[i % colors.length];
                }),
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `Inflation Rate: ${context.parsed.y}%`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return value + '%';
                        }
                    },
                    title: {
                        display: true,
                        text: 'Inflation Rate (%)'
                    }
                }
            }
        }
    });
}

// Create trend line chart
function createTrendChart() {
    const ctx = document.getElementById('trendChart').getContext('2d');

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: inflationData.trends.labels,
            datasets: inflationData.trends.datasets.map(ds => ({
                ...ds,
                fill: false,
                borderWidth: 3,
                pointRadius: 4,
                pointHoverRadius: 6
            }))
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    callbacks: {
                        label: function(context) {
                            return `${context.dataset.label}: ${context.parsed.y}%`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return value + '%';
                        }
                    },
                    title: {
                        display: true,
                        text: 'Inflation Rate (%)'
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'Time Period'
                    }
                }
            },
            interaction: {
                mode: 'nearest',
                axis: 'x',
                intersect: false
            }
        }
    });
}

// Populate data table
function populateTable() {
    const tbody = document.getElementById('tableBody');
    tbody.innerHTML = '';

    // Sort by current rate (highest first)
    const sortedData = [...inflationData.countries].sort((a, b) => b.current - a.current);

    sortedData.forEach(country => {
        const change = country.current - country.previous;
        const changePercent = ((change / country.previous) * 100).toFixed(1);

        let status = 'Stable';
        let statusClass = 'status-stable';

        if (Math.abs(change) > 0.5) {
            if (change > 0) {
                status = 'Rising';
                statusClass = 'status-rising';
            } else {
                status = 'Falling';
                statusClass = 'status-falling';
            }
        }

        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${country.flag} ${country.name}</strong></td>
            <td><strong>${country.current}%</strong></td>
            <td>${country.previous}%</td>
            <td class="${change >= 0 ? 'change-positive' : 'change-negative'}">
                ${change >= 0 ? '+' : ''}${change.toFixed(1)}%
                (${changePercent >= 0 ? '+' : ''}${changePercent}%)
            </td>
            <td><span class="status-badge ${statusClass}">${status}</span></td>
        `;
        tbody.appendChild(row);
    });
}

// Update last update timestamp
function updateLastUpdateTime() {
    const now = new Date();
    const formatted = now.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    document.getElementById('lastUpdate').textContent = formatted;
}

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', initDashboard);

// Refresh data every 5 minutes (in a real app, this would fetch fresh data)
setInterval(() => {
    updateLastUpdateTime();
}, 300000);
