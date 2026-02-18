// Finanças Pessoais - App JavaScript

// =========================
// DATA STORAGE
// =========================

const STORAGE_KEYS = {
    TRANSACTIONS: 'financeTransactions',
    BUDGETS: 'financeBudgets',
    GOALS: 'financeGoals'
};

// Categories
const CATEGORIES = {
    income: [
        'Salário',
        'Freelance',
        'Investimentos',
        'Bonificação',
        'Outros'
    ],
    expense: [
        'Alimentação',
        'Transporte',
        'Moradia',
        'Saúde',
        'Educação',
        'Lazer',
        'Vestuário',
        'Contas',
        'Outros'
    ]
};

// =========================
// UTILITY FUNCTIONS
// =========================

function formatCurrency(value) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(value);
}

function formatDate(dateString) {
    const date = new Date(dateString + 'T00:00:00');
    return new Intl.DateTimeFormat('pt-BR').format(date);
}

function getCurrentMonth() {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
}

function getStorage(key) {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
}

function setStorage(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

// =========================
// TAB NAVIGATION
// =========================

function switchTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });

    // Remove active class from all nav tabs
    document.querySelectorAll('.nav-tab').forEach(btn => {
        btn.classList.remove('active');
    });

    // Show selected tab
    document.getElementById(tabName).classList.add('active');

    // Add active class to clicked button
    event.target.classList.add('active');

    // Refresh data for specific tabs
    if (tabName === 'dashboard') {
        updateDashboard();
    } else if (tabName === 'transactions') {
        displayAllTransactions();
    } else if (tabName === 'budget') {
        displayBudgets();
    } else if (tabName === 'goals') {
        displayGoals();
    } else if (tabName === 'reports') {
        updateReports();
    }
}

// =========================
// TRANSACTIONS
// =========================

function addTransaction(transaction) {
    const transactions = getStorage(STORAGE_KEYS.TRANSACTIONS);
    transaction.id = Date.now();
    transactions.push(transaction);
    setStorage(STORAGE_KEYS.TRANSACTIONS, transactions);
    updateDashboard();
    displayAllTransactions();
}

function deleteTransaction(id) {
    let transactions = getStorage(STORAGE_KEYS.TRANSACTIONS);
    transactions = transactions.filter(t => t.id !== id);
    setStorage(STORAGE_KEYS.TRANSACTIONS, transactions);
    updateDashboard();
    displayAllTransactions();
}

function getTransactionsByMonth(month) {
    const transactions = getStorage(STORAGE_KEYS.TRANSACTIONS);
    return transactions.filter(t => t.date.substring(0, 7) === month);
}

function displayTransaction(transaction) {
    const typeClass = transaction.type === 'income' ? 'income' : 'expense';
    const symbol = transaction.type === 'income' ? '+' : '-';

    return `
        <div class="transaction-item">
            <div class="transaction-info">
                <span class="transaction-category">${transaction.category}</span>
                <div class="transaction-description">${transaction.description}</div>
                <div class="transaction-date">${formatDate(transaction.date)}</div>
            </div>
            <div class="transaction-amount ${typeClass}">${symbol} ${formatCurrency(transaction.amount)}</div>
            <button class="btn btn-danger btn-sm" onclick="deleteTransaction(${transaction.id})">🗑️</button>
        </div>
    `;
}

function displayAllTransactions() {
    const transactions = getStorage(STORAGE_KEYS.TRANSACTIONS);
    const container = document.getElementById('allTransactions');

    if (transactions.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📭</div>
                <p>Nenhuma transação encontrada. Adicione sua primeira transação!</p>
            </div>
        `;
        return;
    }

    // Sort by date (most recent first)
    transactions.sort((a, b) => new Date(b.date) - new Date(a.date));

    container.innerHTML = transactions.map(displayTransaction).join('');
}

function displayRecentTransactions() {
    const transactions = getStorage(STORAGE_KEYS.TRANSACTIONS);
    const container = document.getElementById('recentTransactions');

    if (transactions.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📭</div>
                <p>Nenhuma transação encontrada</p>
            </div>
        `;
        return;
    }

    // Get last 5 transactions
    const recent = transactions
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, 5);

    container.innerHTML = recent.map(displayTransaction).join('');
}

function filterTransactions() {
    const typeFilter = document.getElementById('filterType').value;
    const categoryFilter = document.getElementById('filterCategory').value;

    let transactions = getStorage(STORAGE_KEYS.TRANSACTIONS);

    if (typeFilter !== 'all') {
        transactions = transactions.filter(t => t.type === typeFilter);
    }

    if (categoryFilter !== 'all') {
        transactions = transactions.filter(t => t.category === categoryFilter);
    }

    const container = document.getElementById('allTransactions');

    if (transactions.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">🔍</div>
                <p>Nenhuma transação encontrada com esses filtros</p>
            </div>
        `;
        return;
    }

    transactions.sort((a, b) => new Date(b.date) - new Date(a.date));
    container.innerHTML = transactions.map(displayTransaction).join('');
}

// =========================
// BUDGET
// =========================

function addBudget(budget) {
    const budgets = getStorage(STORAGE_KEYS.BUDGETS);
    const month = getCurrentMonth();

    // Check if budget already exists for this category and month
    const existingIndex = budgets.findIndex(b =>
        b.category === budget.category && b.month === month
    );

    if (existingIndex >= 0) {
        budgets[existingIndex] = { ...budget, month };
    } else {
        budgets.push({ ...budget, month });
    }

    setStorage(STORAGE_KEYS.BUDGETS, budgets);
    displayBudgets();
}

function displayBudgets() {
    const budgets = getStorage(STORAGE_KEYS.BUDGETS);
    const month = getCurrentMonth();
    const monthBudgets = budgets.filter(b => b.month === month);
    const transactions = getTransactionsByMonth(month);

    const container = document.getElementById('budgetList');

    if (monthBudgets.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📋</div>
                <p>Nenhum orçamento definido para este mês</p>
            </div>
        `;
        return;
    }

    container.innerHTML = monthBudgets.map(budget => {
        const spent = transactions
            .filter(t => t.type === 'expense' && t.category === budget.category)
            .reduce((sum, t) => sum + t.amount, 0);

        const percentage = (spent / budget.limit) * 100;
        let progressClass = '';

        if (percentage >= 90) {
            progressClass = 'danger';
        } else if (percentage >= 70) {
            progressClass = 'warning';
        }

        return `
            <div class="budget-item">
                <div class="budget-header">
                    <span class="budget-category">${budget.category}</span>
                    <span class="budget-values">${formatCurrency(spent)} / ${formatCurrency(budget.limit)}</span>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill ${progressClass}" style="width: ${Math.min(percentage, 100)}%"></div>
                </div>
            </div>
        `;
    }).join('');
}

// =========================
// GOALS
// =========================

function addGoal(goal) {
    const goals = getStorage(STORAGE_KEYS.GOALS);
    goal.id = Date.now();
    goals.push(goal);
    setStorage(STORAGE_KEYS.GOALS, goals);
    displayGoals();
    updateDashboard();
}

function updateGoalProgress(id, newAmount) {
    const goals = getStorage(STORAGE_KEYS.GOALS);
    const goal = goals.find(g => g.id === id);

    if (goal) {
        goal.current = newAmount;
        setStorage(STORAGE_KEYS.GOALS, goals);
        displayGoals();
        updateDashboard();
    }
}

function deleteGoal(id) {
    let goals = getStorage(STORAGE_KEYS.GOALS);
    goals = goals.filter(g => g.id !== id);
    setStorage(STORAGE_KEYS.GOALS, goals);
    displayGoals();
    updateDashboard();
}

function displayGoals() {
    const goals = getStorage(STORAGE_KEYS.GOALS);
    const container = document.getElementById('goalsList');

    if (goals.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">🎯</div>
                <p>Nenhuma meta definida. Crie sua primeira meta financeira!</p>
            </div>
        `;
        return;
    }

    container.innerHTML = goals.map(goal => {
        const percentage = (goal.current / goal.target) * 100;
        const remaining = goal.target - goal.current;

        let progressClass = '';
        if (percentage >= 100) {
            progressClass = 'success';
        } else if (percentage >= 70) {
            progressClass = 'warning';
        }

        return `
            <div class="goal-item">
                <div class="goal-header">
                    <div class="goal-title">${goal.name}</div>
                    <div class="goal-progress">${percentage.toFixed(1)}%</div>
                </div>
                <div class="budget-header">
                    <span>${formatCurrency(goal.current)} / ${formatCurrency(goal.target)}</span>
                    ${goal.deadline ? `<span>Meta: ${formatDate(goal.deadline)}</span>` : ''}
                </div>
                <div class="progress-bar">
                    <div class="progress-fill ${progressClass}" style="width: ${Math.min(percentage, 100)}%"></div>
                </div>
                <div style="margin-top: 15px; display: flex; gap: 10px;">
                    <input type="number" id="goalAmount${goal.id}" step="0.01" placeholder="Adicionar valor" style="flex: 1; padding: 8px;">
                    <button class="btn btn-success btn-sm" onclick="addToGoal(${goal.id})">➕ Adicionar</button>
                    <button class="btn btn-danger btn-sm" onclick="deleteGoal(${goal.id})">🗑️</button>
                </div>
                ${remaining > 0 ? `<p style="margin-top: 10px; color: var(--text-muted); font-size: 0.9rem;">Faltam ${formatCurrency(remaining)} para atingir a meta</p>` : '<p style="margin-top: 10px; color: var(--success); font-size: 0.9rem;">🎉 Meta atingida!</p>'}
            </div>
        `;
    }).join('');
}

function addToGoal(id) {
    const input = document.getElementById(`goalAmount${id}`);
    const amount = parseFloat(input.value);

    if (amount && amount > 0) {
        const goals = getStorage(STORAGE_KEYS.GOALS);
        const goal = goals.find(g => g.id === id);

        if (goal) {
            goal.current = (goal.current || 0) + amount;
            setStorage(STORAGE_KEYS.GOALS, goals);
            displayGoals();
            updateDashboard();
            input.value = '';
        }
    }
}

// =========================
// DASHBOARD
// =========================

function calculateFinancialSummary() {
    const month = getCurrentMonth();
    const transactions = getTransactionsByMonth(month);

    const income = transactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);

    const expense = transactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);

    const balance = income - expense;

    return { income, expense, balance };
}

function updateDashboard() {
    const summary = calculateFinancialSummary();
    const goals = getStorage(STORAGE_KEYS.GOALS);
    const activeGoals = goals.filter(g => g.current < g.target).length;

    // Update header
    document.getElementById('headerIncome').textContent = formatCurrency(summary.income);
    document.getElementById('headerExpense').textContent = formatCurrency(summary.expense);
    document.getElementById('headerBalance').textContent = formatCurrency(summary.balance);

    // Update header balance color
    const balanceEl = document.getElementById('headerBalance');
    balanceEl.classList.remove('positive', 'negative', 'neutral');
    if (summary.balance > 0) {
        balanceEl.classList.add('positive');
    } else if (summary.balance < 0) {
        balanceEl.classList.add('negative');
    } else {
        balanceEl.classList.add('neutral');
    }

    // Update dashboard cards
    document.getElementById('totalIncome').textContent = formatCurrency(summary.income);
    document.getElementById('totalExpense').textContent = formatCurrency(summary.expense);
    document.getElementById('currentBalance').textContent = formatCurrency(summary.balance);
    document.getElementById('activeGoals').textContent = activeGoals;

    // Update recent transactions
    displayRecentTransactions();

    // Update monthly chart
    updateMonthlyChart();
}

// =========================
// CHARTS
// =========================

let monthlyChartInstance = null;
let categoryChartInstance = null;
let evolutionChartInstance = null;

function updateMonthlyChart() {
    const ctx = document.getElementById('monthlyChart');
    if (!ctx) return;

    const month = getCurrentMonth();
    const transactions = getTransactionsByMonth(month);

    // Group by day
    const dailyData = {};
    transactions.forEach(t => {
        const day = t.date.substring(8, 10);
        if (!dailyData[day]) {
            dailyData[day] = { income: 0, expense: 0 };
        }
        if (t.type === 'income') {
            dailyData[day].income += t.amount;
        } else {
            dailyData[day].expense += t.amount;
        }
    });

    const days = Object.keys(dailyData).sort();
    const incomeData = days.map(day => dailyData[day].income);
    const expenseData = days.map(day => dailyData[day].expense);

    if (monthlyChartInstance) {
        monthlyChartInstance.destroy();
    }

    monthlyChartInstance = new Chart(ctx, {
        type: 'line',
        data: {
            labels: days.map(d => `Dia ${d}`),
            datasets: [
                {
                    label: 'Receitas',
                    data: incomeData,
                    borderColor: '#10b981',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    tension: 0.4
                },
                {
                    label: 'Despesas',
                    data: expenseData,
                    borderColor: '#ef4444',
                    backgroundColor: 'rgba(239, 68, 68, 0.1)',
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: {
                        color: '#f1f5f9'
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        color: '#94a3b8',
                        callback: function(value) {
                            return 'R$ ' + value.toLocaleString('pt-BR');
                        }
                    },
                    grid: {
                        color: 'rgba(148, 163, 184, 0.1)'
                    }
                },
                x: {
                    ticks: {
                        color: '#94a3b8'
                    },
                    grid: {
                        color: 'rgba(148, 163, 184, 0.1)'
                    }
                }
            }
        }
    });
}

function updateReports() {
    updateCategoryChart();
    updateEvolutionChart();
}

function updateCategoryChart() {
    const ctx = document.getElementById('categoryChart');
    if (!ctx) return;

    const month = getCurrentMonth();
    const transactions = getTransactionsByMonth(month);
    const expenses = transactions.filter(t => t.type === 'expense');

    // Group by category
    const categoryData = {};
    expenses.forEach(t => {
        if (!categoryData[t.category]) {
            categoryData[t.category] = 0;
        }
        categoryData[t.category] += t.amount;
    });

    const categories = Object.keys(categoryData);
    const amounts = Object.values(categoryData);

    if (categoryChartInstance) {
        categoryChartInstance.destroy();
    }

    const colors = [
        '#6366f1', '#ef4444', '#f59e0b', '#10b981', '#3b82f6',
        '#8b5cf6', '#ec4899', '#14b8a6', '#f97316', '#06b6d4'
    ];

    categoryChartInstance = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: categories,
            datasets: [{
                data: amounts,
                backgroundColor: colors,
                borderColor: '#1e293b',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'right',
                    labels: {
                        color: '#f1f5f9',
                        padding: 15,
                        font: {
                            size: 12
                        }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = formatCurrency(context.parsed);
                            return `${label}: ${value}`;
                        }
                    }
                }
            }
        }
    });
}

function updateEvolutionChart() {
    const ctx = document.getElementById('evolutionChart');
    if (!ctx) return;

    const transactions = getStorage(STORAGE_KEYS.TRANSACTIONS);

    // Group by month
    const monthlyData = {};
    transactions.forEach(t => {
        const month = t.date.substring(0, 7);
        if (!monthlyData[month]) {
            monthlyData[month] = { income: 0, expense: 0 };
        }
        if (t.type === 'income') {
            monthlyData[month].income += t.amount;
        } else {
            monthlyData[month].expense += t.amount;
        }
    });

    const months = Object.keys(monthlyData).sort().slice(-6); // Last 6 months
    const incomeData = months.map(m => monthlyData[m].income);
    const expenseData = months.map(m => monthlyData[m].expense);
    const balanceData = months.map(m => monthlyData[m].income - monthlyData[m].expense);

    const monthNames = months.map(m => {
        const [year, month] = m.split('-');
        const date = new Date(year, month - 1);
        return date.toLocaleDateString('pt-BR', { month: 'short', year: 'numeric' });
    });

    if (evolutionChartInstance) {
        evolutionChartInstance.destroy();
    }

    evolutionChartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: monthNames,
            datasets: [
                {
                    label: 'Receitas',
                    data: incomeData,
                    backgroundColor: 'rgba(16, 185, 129, 0.8)'
                },
                {
                    label: 'Despesas',
                    data: expenseData,
                    backgroundColor: 'rgba(239, 68, 68, 0.8)'
                },
                {
                    label: 'Saldo',
                    data: balanceData,
                    type: 'line',
                    borderColor: '#6366f1',
                    backgroundColor: 'rgba(99, 102, 241, 0.1)',
                    tension: 0.4,
                    fill: true
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: {
                        color: '#f1f5f9'
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        color: '#94a3b8',
                        callback: function(value) {
                            return 'R$ ' + value.toLocaleString('pt-BR');
                        }
                    },
                    grid: {
                        color: 'rgba(148, 163, 184, 0.1)'
                    }
                },
                x: {
                    ticks: {
                        color: '#94a3b8'
                    },
                    grid: {
                        color: 'rgba(148, 163, 184, 0.1)'
                    }
                }
            }
        }
    });
}

// =========================
// FORM HANDLERS
// =========================

function updateCategoryOptions() {
    const type = document.getElementById('transactionType').value;
    const categorySelect = document.getElementById('transactionCategory');

    categorySelect.innerHTML = '';
    CATEGORIES[type].forEach(cat => {
        const option = document.createElement('option');
        option.value = cat;
        option.textContent = cat;
        categorySelect.appendChild(option);
    });
}

function populateFilters() {
    const filterCategory = document.getElementById('filterCategory');

    // Add all categories
    const allCategories = [...CATEGORIES.income, ...CATEGORIES.expense];
    const uniqueCategories = [...new Set(allCategories)];

    uniqueCategories.forEach(cat => {
        const option = document.createElement('option');
        option.value = cat;
        option.textContent = cat;
        filterCategory.appendChild(option);
    });
}

function populateBudgetCategories() {
    const budgetCategory = document.getElementById('budgetCategory');

    budgetCategory.innerHTML = '';
    CATEGORIES.expense.forEach(cat => {
        const option = document.createElement('option');
        option.value = cat;
        option.textContent = cat;
        budgetCategory.appendChild(option);
    });
}

// =========================
// INITIALIZATION
// =========================

document.addEventListener('DOMContentLoaded', function() {
    // Set today's date as default
    document.getElementById('transactionDate').valueAsDate = new Date();

    // Populate categories
    updateCategoryOptions();
    populateFilters();
    populateBudgetCategories();

    // Update type change listener
    document.getElementById('transactionType').addEventListener('change', updateCategoryOptions);

    // Transaction form
    document.getElementById('transactionForm').addEventListener('submit', function(e) {
        e.preventDefault();

        const transaction = {
            type: document.getElementById('transactionType').value,
            category: document.getElementById('transactionCategory').value,
            amount: parseFloat(document.getElementById('transactionAmount').value),
            date: document.getElementById('transactionDate').value,
            description: document.getElementById('transactionDescription').value
        };

        addTransaction(transaction);

        // Reset form
        this.reset();
        document.getElementById('transactionDate').valueAsDate = new Date();
        updateCategoryOptions();

        alert('Transação adicionada com sucesso!');
    });

    // Budget form
    document.getElementById('budgetForm').addEventListener('submit', function(e) {
        e.preventDefault();

        const budget = {
            category: document.getElementById('budgetCategory').value,
            limit: parseFloat(document.getElementById('budgetLimit').value)
        };

        addBudget(budget);

        // Reset form
        this.reset();

        alert('Orçamento definido com sucesso!');
    });

    // Goal form
    document.getElementById('goalForm').addEventListener('submit', function(e) {
        e.preventDefault();

        const goal = {
            name: document.getElementById('goalName').value,
            target: parseFloat(document.getElementById('goalTarget').value),
            current: parseFloat(document.getElementById('goalCurrent').value) || 0,
            deadline: document.getElementById('goalDeadline').value
        };

        addGoal(goal);

        // Reset form
        this.reset();

        alert('Meta criada com sucesso!');
    });

    // Initial dashboard update
    updateDashboard();
});
