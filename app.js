// ========== Data ==========
const portfolioData = [
    { id: 1, name: 'Китай акции (MCHI)', type: 'stock', ticker: 'MCHI', class: 'Акции', region: 'Китай', amount: 250, share: 25, cagrPessimistic: -5, cagrBase: 10, cagrOptimistic: 19, status: 'active' },
    { id: 2, name: 'Россия акции (TMOS)', type: 'stock', ticker: 'TMOS', class: 'Акции', region: 'Россия', amount: 200, share: 20, cagrPessimistic: -10, cagrBase: 10, cagrOptimistic: 25, status: 'active' },
    { id: 3, name: 'Россия облигации (SBGB)', type: 'bond', ticker: 'SBGB', class: 'Облигации', region: 'Россия', amount: 250, share: 25, cagrPessimistic: 6, cagrBase: 13, cagrOptimistic: 17, status: 'active' },
    { id: 4, name: 'Китай облигации (CNYB)', type: 'bond', ticker: 'CNYB', class: 'Облигации', region: 'Китай', amount: 150, share: 15, cagrPessimistic: 1, cagrBase: 3, cagrOptimistic: 6, status: 'active' },
    { id: 5, name: 'Bitcoin', type: 'crypto', ticker: 'BTC', class: 'Криптовалюта', region: 'Глобальный', amount: 100, share: 10, cagrPessimistic: -20, cagrBase: 19, cagrOptimistic: 44, status: 'active' },
    { id: 6, name: 'Ethereum', type: 'crypto', ticker: 'ETH', class: 'Криптовалюта', region: 'Глобальный', amount: 50, share: 5, cagrPessimistic: -30, cagrBase: 22, cagrOptimistic: 50, status: 'active' }
];

const clientsData = [
    { id: 1, name: 'Monako', email: 'monako@example.com', portfolio: 'Портфель Китай-Россия', amount: 1000, return: 11.4, risk: 'moderate', status: 'active', lastActive: '2026-12-27' },
    { id: 2, name: 'Алексей Петров', email: 'alex@example.com', portfolio: 'Консервативный', amount: 5000, return: 6.2, risk: 'conservative', status: 'active', lastActive: '2026-12-26' },
    { id: 3, name: 'Елена Смирнова', email: 'elena@example.com', portfolio: 'Агрессивный рост', amount: 15000, return: 18.5, risk: 'aggressive', status: 'active', lastActive: '2026-12-25' },
    { id: 4, name: 'Иван Козлов', email: 'ivan@example.com', portfolio: 'Сбалансированный', amount: 8000, return: 9.1, risk: 'moderate', status: 'pending', lastActive: '2026-12-24' },
    { id: 5, name: 'Мария Волкова', email: 'maria@example.com', portfolio: 'Дивидендный', amount: 12000, return: 7.8, risk: 'conservative', status: 'active', lastActive: '2026-12-23' }
];

const portfoliosData = [
    { id: 1, name: 'Портфель Китай-Россия', client: 'Monako', value: 1000, change: 38.3, assets: ['MCHI', 'TMOS', 'SBGB', 'CNYB', 'BTC', 'ETH'], color: '#2563eb' },
    { id: 2, name: 'Консервативный', client: 'Алексей Петров', value: 5000, change: 6.2, assets: ['ОФЗ', 'Treasury', 'Золото'], color: '#10b981' },
    { id: 3, name: 'Агрессивный рост', client: 'Елена Смирнова', value: 15000, change: 18.5, assets: ['NVDA', 'TSLA', 'BTC', 'ETH', 'SOL'], color: '#f59e0b' },
    { id: 4, name: 'Сбалансированный', client: 'Иван Козлов', value: 8000, change: 9.1, assets: ['SPY', 'BND', 'VTI', 'GLD'], color: '#8b5cf6' },
    { id: 5, name: 'Дивидендный', client: 'Мария Волкова', value: 12000, change: 7.8, assets: ['SCHD', 'VYM', 'JNJ', 'PG'], color: '#ec4899' },
    { id: 6, name: 'Технологический', client: 'Новый клиент', value: 0, change: 0, assets: ['QQQ', 'VGT', 'MSFT', 'AAPL'], color: '#06b6d4' }
];

// ========== Navigation ==========
document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        const page = item.dataset.page;
        document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
        item.classList.add('active');
        document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
        document.getElementById(`page-${page}`).classList.add('active');
        document.getElementById('page-title').textContent = item.textContent.trim();
        if (page === 'dashboard') initDashboard();
        if (page === 'scenarios') initScenarios();
        if (page === 'analytics') initAnalytics();
        if (page === 'clients') initClients();
    });
});

// ========== Dashboard ==========
function initDashboard() {
    renderPortfolioTable();
    renderPortfolioPieChart();
    renderScenariosLineChart();
}

function renderPortfolioTable() {
    const tbody = document.getElementById('portfolio-tbody');
    tbody.innerHTML = portfolioData.map(asset => {
        const endValueBase = asset.amount * Math.pow(1 + asset.cagrBase / 100, 3);
        const profit = endValueBase - asset.amount;
        const typeBadge = asset.type === 'stock' ? 'badge-stock' : asset.type === 'bond' ? 'badge-bond' : 'badge-crypto';
        const typeLabel = asset.type === 'stock' ? 'Акции' : asset.type === 'bond' ? 'Облигации' : 'Крипта';
        return `
            <tr>
                <td><strong>${asset.name}</strong></td>
                <td><span class="badge ${typeBadge}">${typeLabel}</span></td>
                <td>${asset.ticker}</td>
                <td>${asset.share}%</td>
                <td>$${asset.amount.toLocaleString()}</td>
                <td style="color: ${asset.cagrBase >= 0 ? 'var(--success)' : 'var(--danger)'}">${asset.cagrBase >= 0 ? '+' : ''}${asset.cagrBase}%</td>
                <td>$${endValueBase.toFixed(2)}</td>
                <td style="color: ${profit >= 0 ? 'var(--success)' : 'var(--danger)'}">${profit >= 0 ? '+' : ''}$${profit.toFixed(2)}</td>
                <td><span class="badge badge-active">Активен</span></td>
            </tr>
        `;
    }).join('');
}

function renderPortfolioPieChart() {
    const ctx = document.getElementById('portfolioPieChart');
    if (!ctx) return;
    if (window.portfolioPieChart) window.portfolioPieChart.destroy();
    
    window.portfolioPieChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: portfolioData.map(a => a.name),
            datasets: [{
                data: portfolioData.map(a => a.amount),
                backgroundColor: ['#ef4444', '#f97316', '#f59e0b', '#eab308', '#8b5cf6', '#a855f7'],
                borderWidth: 0,
                hoverOffset: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '65%',
            plugins: {
                legend: { position: 'right', labels: { boxWidth: 12, padding: 12, font: { size: 11 } } },
                tooltip: {
                    callbacks: {
                        label: (ctx) => {
                            const val = ctx.raw;
                            const pct = ((val / 1000) * 100).toFixed(1);
                            return ` $${val} (${pct}%)`;
                        }
                    }
                }
            }
        }
    });
}

function renderScenariosLineChart() {
    const ctx = document.getElementById('scenariosLineChart');
    if (!ctx) return;
    if (window.scenariosLineChart) window.scenariosLineChart.destroy();

    const years = ['Старт', 'Год 1', 'Год 2', 'Год 3'];
    
    const calcScenario = (cagrKey) => {
        const values = [1000];
        for (let year = 1; year <= 3; year++) {
            let total = 0;
            portfolioData.forEach(a => {
                const cagr = a[cagrKey] / 100;
                total += a.amount * Math.pow(1 + cagr, year);
            });
            values.push(total);
        }
        return values;
    };

    window.scenariosLineChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: years,
            datasets: [
                {
                    label: 'Пессимистичный',
                    data: calcScenario('cagrPessimistic'),
                    borderColor: '#ef4444',
                    backgroundColor: 'rgba(239, 68, 68, 0.08)',
                    fill: true,
                    tension: 0.4,
                    pointRadius: 5,
                    pointBackgroundColor: '#ef4444'
                },
                {
                    label: 'Базовый',
                    data: calcScenario('cagrBase'),
                    borderColor: '#2563eb',
                    backgroundColor: 'rgba(37, 99, 235, 0.08)',
                    fill: true,
                    tension: 0.4,
                    pointRadius: 5,
                    pointBackgroundColor: '#2563eb'
                },
                {
                    label: 'Оптимистичный',
                    data: calcScenario('cagrOptimistic'),
                    borderColor: '#10b981',
                    backgroundColor: 'rgba(16, 185, 129, 0.08)',
                    fill: true,
                    tension: 0.4,
                    pointRadius: 5,
                    pointBackgroundColor: '#10b981'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: { mode: 'index', intersect: false },
            plugins: {
                legend: { display: false },
                tooltip: {
                    callbacks: { label: (ctx) => ` ${ctx.dataset.label}: $${ctx.raw.toFixed(0)}` }
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    grid: { color: 'rgba(0,0,0,0.04)' },
                    ticks: { callback: v => '$' + v }
                },
                x: { grid: { display: false } }
            }
        }
    });
}

// ========== Scenarios ==========
function initScenarios() {
    renderScenarioDetails();
    renderComparisonBarChart();
}

function renderScenarioDetails() {
    const scenarios = {
        pessimistic: { cagrKey: 'cagrPessimistic', container: 'scenario-pessimistic' },
        base: { cagrKey: 'cagrBase', container: 'scenario-base' },
        optimistic: { cagrKey: 'cagrOptimistic', container: 'scenario-optimistic' }
    };

    Object.entries(scenarios).forEach(([key, config]) => {
        const container = document.getElementById(config.container);
        if (!container) return;
        container.innerHTML = portfolioData.map(asset => {
            const endValue = asset.amount * Math.pow(1 + asset[config.cagrKey] / 100, 3);
            const profit = endValue - asset.amount;
            const isPositive = profit >= 0;
            return `
                <div class="scenario-asset">
                    <span class="scenario-asset-name">${asset.ticker}</span>
                    <span class="scenario-asset-value ${isPositive ? 'positive' : 'negative'}">
                        ${isPositive ? '+' : ''}$${profit.toFixed(0)}
                    </span>
                </div>
            `;
        }).join('');
    });
}

function renderComparisonBarChart() {
    const ctx = document.getElementById('comparisonBarChart');
    if (!ctx) return;
    if (window.comparisonBarChart) window.comparisonBarChart.destroy();

    const labels = portfolioData.map(a => a.ticker);
    const pessimisticProfits = portfolioData.map(a => {
        const end = a.amount * Math.pow(1 + a.cagrPessimistic / 100, 3);
        return end - a.amount;
    });
    const baseProfits = portfolioData.map(a => {
        const end = a.amount * Math.pow(1 + a.cagrBase / 100, 3);
        return end - a.amount;
    });
    const optimisticProfits = portfolioData.map(a => {
        const end = a.amount * Math.pow(1 + a.cagrOptimistic / 100, 3);
        return end - a.amount;
    });

    window.comparisonBarChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels,
            datasets: [
                { label: 'Пессимистичный', data: pessimisticProfits, backgroundColor: '#ef4444', borderRadius: 4 },
                { label: 'Базовый', data: baseProfits, backgroundColor: '#2563eb', borderRadius: 4 },
                { label: 'Оптимистичный', data: optimisticProfits, backgroundColor: '#10b981', borderRadius: 4 }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { position: 'top', labels: { boxWidth: 12, padding: 16, font: { size: 11 } } },
                tooltip: { callbacks: { label: ctx => ` ${ctx.dataset.label}: $${ctx.raw.toFixed(0)}` } }
            },
            scales: {
                y: {
                    grid: { color: 'rgba(0,0,0,0.04)' },
                    ticks: { callback: v => '$' + v }
                },
                x: { grid: { display: false } }
            }
        }
    });
}

// ========== Analytics ==========
function initAnalytics() {
    renderAssetClassChart();
    renderRiskReturnChart();
    renderYearlyDynamicsChart();
}

function renderAssetClassChart() {
    const ctx = document.getElementById('assetClassChart');
    if (!ctx) return;
    if (window.assetClassChart) window.assetClassChart.destroy();

    const classes = { 'Акции': 0, 'Облигации': 0, 'Криптовалюта': 0 };
    portfolioData.forEach(a => { classes[a.class] += a.amount; });

    window.assetClassChart = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: Object.keys(classes),
            datasets: [{
                data: Object.values(classes),
                backgroundColor: ['#2563eb', '#10b981', '#f59e0b'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { position: 'bottom', labels: { boxWidth: 12, padding: 12, font: { size: 11 } } },
                tooltip: { callbacks: { label: ctx => ` ${ctx.label}: $${ctx.raw} (${((ctx.raw/1000)*100).toFixed(0)}%)` } }
            }
        }
    });
}

function renderRiskReturnChart() {
    const ctx = document.getElementById('riskReturnChart');
    if (!ctx) return;
    if (window.riskReturnChart) window.riskReturnChart.destroy();

    const riskMap = {
        'MCHI': { risk: 22, return: 10 },
        'TMOS': { risk: 28, return: 10 },
        'SBGB': { risk: 12, return: 13 },
        'CNYB': { risk: 5, return: 3 },
        'BTC': { risk: 55, return: 19 },
        'ETH': { risk: 65, return: 22 }
    };

    const colors = ['#ef4444', '#f97316', '#f59e0b', '#eab308', '#8b5cf6', '#a855f7'];

    window.riskReturnChart = new Chart(ctx, {
        type: 'bubble',
        data: {
            datasets: portfolioData.map((a, i) => ({
                label: a.ticker,
                data: [{ x: riskMap[a.ticker].risk, y: riskMap[a.ticker].return, r: a.share * 0.8 }],
                backgroundColor: colors[i] + '80',
                borderColor: colors[i],
                borderWidth: 2
            }))
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    callbacks: {
                        label: ctx => {
                            const asset = portfolioData[ctx.datasetIndex];
                            return ` ${asset.ticker}: Риск ${ctx.raw.x}%, Доходность ${ctx.raw.y}%`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    title: { display: true, text: 'Волатильность (риск), %' },
                    grid: { color: 'rgba(0,0,0,0.04)' },
                    min: 0, max: 80
                },
                y: {
                    title: { display: true, text: 'Ожидаемая доходность (CAGR), %' },
                    grid: { color: 'rgba(0,0,0,0.04)' },
                    min: -10, max: 30
                }
            }
        }
    });
}

function renderYearlyDynamicsChart() {
    const ctx = document.getElementById('yearlyDynamicsChart');
    if (!ctx) return;
    if (window.yearlyDynamicsChart) window.yearlyDynamicsChart.destroy();

    const years = [0, 1, 2, 3];
    const values = years.map(year => {
        let total = 0;
        portfolioData.forEach(a => {
            total += a.amount * Math.pow(1 + a.cagrBase / 100, year);
        });
        return total;
    });

    window.yearlyDynamicsChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Старт', 'Год 1', 'Год 2', 'Год 3'],
            datasets: [{
                label: 'Стоимость портфеля',
                data: values,
                backgroundColor: ['#94a3b8', '#60a5fa', '#3b82f6', '#2563eb'],
                borderRadius: 6,
                barThickness: 60
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: { callbacks: { label: ctx => ` $${ctx.raw.toFixed(0)}` } }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    grid: { color: 'rgba(0,0,0,0.04)' },
                    ticks: { callback: v => '$' + v }
                },
                x: { grid: { display: false } }
            }
        }
    });
}

// ========== Clients ==========
function initClients() {
    renderClientsTable();
}

function renderClientsTable() {
    const tbody = document.getElementById('clients-tbody');
    tbody.innerHTML = clientsData.map(client => {
        const riskClass = client.risk === 'conservative' ? 'risk-conservative' : client.risk === 'moderate' ? 'risk-moderate' : 'risk-aggressive';
        const riskLabel = client.risk === 'conservative' ? 'Консервативный' : client.risk === 'moderate' ? 'Умеренный' : 'Агрессивный';
        const statusBadge = client.status === 'active' ? 'badge-active' : client.status === 'pending' ? 'badge-pending' : 'badge-closed';
        const statusLabel = client.status === 'active' ? 'Активен' : client.status === 'pending' ? 'На рассмотрении' : 'Закрыт';
        return `
            <tr>
                <td>
                    <div class="client-name">
                        <div class="client-avatar">${client.name.charAt(0)}</div>
                        <div>
                            <div style="font-weight:600">${client.name}</div>
                            <div style="font-size:0.75rem;color:var(--gray-400)">${client.email}</div>
                        </div>
                    </div>
                </td>
                <td>${client.portfolio}</td>
                <td>$${client.amount.toLocaleString()}</td>
                <td style="color: ${client.return >= 0 ? 'var(--success)' : 'var(--danger)'}">${client.return >= 0 ? '+' : ''}${client.return}%</td>
                <td><span class="risk-profile ${riskClass}">${riskLabel}</span></td>
                <td><span class="badge ${statusBadge}">${statusLabel}</span></td>
                <td>${client.lastActive}</td>
                <td>
                    <button class="action-btn" title="Редактировать">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                    </button>
                    <button class="action-btn" title="Удалить">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                    </button>
                </td>
            </tr>
        `;
    }).join('');
}

// ========== Portfolios ==========
function renderPortfolios() {
    const grid = document.getElementById('portfolios-grid');
    grid.innerHTML = portfoliosData.map(p => `
        <div class="portfolio-card" onclick="openPortfolio(${p.id})">
            <div class="portfolio-card-header">
                <h3>${p.name}</h3>
                <span style="font-size:0.75rem;color:var(--gray-400)">${p.client}</span>
            </div>
            <div class="portfolio-card-value">$${p.value.toLocaleString()}</div>
            <div class="portfolio-card-change" style="color: ${p.change >= 0 ? 'var(--success)' : 'var(--danger)'}">
                ${p.change >= 0 ? '+' : ''}${p.change}% за 3 года
            </div>
            <div class="portfolio-card-assets">
                ${p.assets.map(a => `<span class="portfolio-asset-tag">${a}</span>`).join('')}
            </div>
        </div>
    `).join('');
}

function openPortfolio(id) {
    const portfolio = portfoliosData.find(p => p.id === id);
    alert(`Открыт портфель: ${portfolio.name}\nКлиент: ${portfolio.client}\nСумма: $${portfolio.value.toLocaleString()}`);
}

// ========== Reports ==========
function generateReport(type) {
    const output = document.getElementById('report-output');
    let content = '';

    switch(type) {
        case 'portfolio':
            content = `
                <div class="report-content">
                    <h3>Отчет по портфелю — Портфель Китай-Россия</h3>
                    <p><strong>Клиент:</strong> Monako | <strong>Дата:</strong> 27 декабря 2026</p>
                    <p><strong>Общая стоимость:</strong> $1,000 | <strong>Активов:</strong> 6 | <strong>Классов:</strong> 3</p>
                    <table>
                        <tr><th>Актив</th><th>Тип</th><th>Сумма</th><th>Доля</th><th>Базовый CAGR</th></tr>
                        ${portfolioData.map(a => `<tr><td>${a.name}</td><td>${a.class}</td><td>$${a.amount}</td><td>${a.share}%</td><td>${a.cagrBase}%</td></tr>`).join('')}
                    </table>
                    <p><strong>Рекомендация:</strong> Портфель умеренно-агрессивный. Основной риск — валютный (рубль) и геополитический. Рекомендуется ребалансировка раз в полгода.</p>
                </div>
            `;
            break;
        case 'scenarios':
            content = `
                <div class="report-content">
                    <h3>Сценарный анализ — 3 года</h3>
                    <table>
                        <tr><th>Сценарий</th><th>Итог</th><th>Доходность</th><th>CAGR</th></tr>
                        <tr><td>Пессимистичный</td><td>$881</td><td style="color:var(--danger)">−11.9%</td><td style="color:var(--danger)">−4.1%</td></tr>
                        <tr><td>Базовый</td><td>$1,383</td><td style="color:var(--success)">+38.3%</td><td style="color:var(--success)">+11.4%</td></tr>
                        <tr><td>Оптимистичный</td><td>$1,858</td><td style="color:var(--success)">+85.8%</td><td style="color:var(--success)">+22.9%</td></tr>
                    </table>
                    <p><strong>Ключевые драйверы базового сценария:</strong></p>
                    <ul>
                        <li>Восстановление китайских оценок (P/E расширение с 11.7 до ~13)</li>
                        <li>Снижение ключевой ставки ЦБ РФ до 10–11% к концу 2027</li>
                        <li>Умеренный рост Bitcoin до ~$168K</li>
                        <li>Реинвестирование купонов ОФЗ</li>
                    </ul>
                </div>
            `;
            break;
        case 'performance':
            content = `
                <div class="report-content">
                    <h3>Анализ доходности по активам</h3>
                    <table>
                        <tr><th>Актив</th><th>Пессимистичный</th><th>Базовый</th><th>Оптимистичный</th></tr>
                        ${portfolioData.map(a => `<tr><td>${a.ticker}</td><td>${a.cagrPessimistic}%</td><td>${a.cagrBase}%</td><td>${a.cagrOptimistic}%</td></tr>`).join('')}
                    </table>
                    <p><strong>Лидеры роста (базовый):</strong> SBGB (+$111), MCHI (+$83), BTC (+$69)</p>
                    <p><strong>Наибольший риск:</strong> ETH (волатильность ~65%), BTC (волатильность ~55%)</p>
                </div>
            `;
            break;
        case 'risk':
            content = `
                <div class="report-content">
                    <h3>Риск-анализ портфеля</h3>
                    <p><strong>1. Валютный риск:</strong> 40% портфеля в рублях (TMOS + SBGB). Ослабление рубля на 20%/год полностью съест доходность.</p>
                    <p><strong>2. Геополитический риск:</strong> Санкции против России ограничивают доступ нерезидентов. Китай под давлением торговых войн.</p>
                    <p><strong>3. Процентный риск:</strong> Длинные ОФЗ (SBGB) чувствительны к ставкам. Рост ставок → падение цены облигаций.</p>
                    <p><strong>4. Криптовалютный риск:</strong> 15% в BTC+ETH. Возможна просадка 50–80% в кризис.</p>
                    <p><strong>5. Концентрационный риск:</strong> Индекс Мосбиржи сильно концентрирован в сырьевых компаниях.</p>
                    <p><strong>Максимальная просадка:</strong> до −30% в пессимистичном сценарии.</p>
                </div>
            `;
            break;
    }
    output.innerHTML = content;
}

// ========== Modal ==========
function showAddModal() {
    document.getElementById('modal-title').textContent = 'Новая сделка';
    document.getElementById('modal-body').innerHTML = `
        <div class="form-group">
            <label>Актив</label>
            <select id="modal-asset">
                <option value="">Выберите актив</option>
                ${portfolioData.map(a => `<option value="${a.id}">${a.name}</option>`).join('')}
            </select>
        </div>
        <div class="form-group">
            <label>Сумма ($)</label>
            <input type="number" id="modal-amount" placeholder="Введите сумму">
        </div>
        <div class="form-group">
            <label>Тип операции</label>
            <select id="modal-type">
                <option value="buy">Покупка</option>
                <option value="sell">Продажа</option>
            </select>
        </div>
        <div class="form-actions">
            <button class="btn btn-secondary" onclick="closeModal()">Отмена</button>
            <button class="btn btn-primary" onclick="submitDeal()">Сохранить</button>
        </div>
    `;
    document.getElementById('modal-overlay').classList.add('active');
}

function showAddClientModal() {
    document.getElementById('modal-title').textContent = 'Добавить клиента';
    document.getElementById('modal-body').innerHTML = `
        <div class="form-group">
            <label>Имя</label>
            <input type="text" id="modal-client-name" placeholder="Введите имя">
        </div>
        <div class="form-group">
            <label>Email</label>
            <input type="email" id="modal-client-email" placeholder="email@example.com">
        </div>
        <div class="form-group">
            <label>Риск-профиль</label>
            <select id="modal-client-risk">
                <option value="conservative">Консервативный</option>
                <option value="moderate">Умеренный</option>
                <option value="aggressive">Агрессивный</option>
            </select>
        </div>
        <div class="form-actions">
            <button class="btn btn-secondary" onclick="closeModal()">Отмена</button>
            <button class="btn btn-primary" onclick="submitClient()">Добавить</button>
        </div>
    `;
    document.getElementById('modal-overlay').classList.add('active');
}

function closeModal() {
    document.getElementById('modal-overlay').classList.remove('active');
}

function submitDeal() {
    const assetId = document.getElementById('modal-asset').value;
    const amount = parseFloat(document.getElementById('modal-amount').value);
    if (!assetId || !amount) { alert('Заполните все поля'); return; }
    alert(`Сделка сохранена: Актив #${assetId}, Сумма $${amount}`);
    closeModal();
}

function submitClient() {
    const name = document.getElementById('modal-client-name').value;
    const email = document.getElementById('modal-client-email').value;
    const risk = document.getElementById('modal-client-risk').value;
    if (!name || !email) { alert('Заполните все поля'); return; }
    clientsData.push({
        id: clientsData.length + 1,
        name, email, portfolio: 'Новый', amount: 0, return: 0, risk, status: 'pending', lastActive: new Date().toISOString().split('T')[0]
    });
    renderClientsTable();
    closeModal();
}

// ========== Export ==========
function exportData() {
    const data = {
        portfolio: portfolioData,
        clients: clientsData,
        generated: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'investcrm-export.json';
    a.click();
    URL.revokeObjectURL(url);
}

// ========== Filter ==========
document.getElementById('filter-asset-type')?.addEventListener('change', (e) => {
    const filter = e.target.value;
    const rows = document.querySelectorAll('#portfolio-tbody tr');
    rows.forEach((row, i) => {
        const asset = portfolioData[i];
        row.style.display = (filter === 'all' || asset.type === filter) ? '' : 'none';
    });
});

// ========== Search ==========
document.getElementById('client-search')?.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    const rows = document.querySelectorAll('#clients-tbody tr');
    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(query) ? '' : 'none';
    });
});

// ========== Init ==========
document.addEventListener('DOMContentLoaded', () => {
    initDashboard();
    renderPortfolios();
});
