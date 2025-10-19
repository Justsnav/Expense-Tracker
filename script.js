let transactions = [];
let currentFilter = 'all';

// Set today's date as default
document.getElementById('date').valueAsDate = new Date();

// Form submission
document.getElementById('transactionForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const transaction = {
        id: Date.now(),
        description: document.getElementById('description').value,
        amount: parseFloat(document.getElementById('amount').value),
        type: document.getElementById('type').value,
        category: document.getElementById('category').value,
        date: document.getElementById('date').value
    };

    transactions.push(transaction);
    updateUI();
    e.target.reset();
    document.getElementById('date').valueAsDate = new Date();
});

// Filter buttons
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        renderTransactions();
    });
});

function updateUI() {
    calculateTotals();
    renderTransactions();
}

function calculateTotals() {
    const income = transactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);

    const expense = transactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);

    const balance = income - expense;

    document.getElementById('totalBalance').textContent = `₹${balance.toFixed(2)}`;
    document.getElementById('totalIncome').textContent = `₹${income.toFixed(2)}`;
    document.getElementById('totalExpense').textContent = `₹${expense.toFixed(2)}`;
}

function renderTransactions() {
    const listEl = document.getElementById('transactionList');
    
    let filtered = transactions;
    if (currentFilter !== 'all') {
        filtered = transactions.filter(t => t.type === currentFilter);
    }

    if (filtered.length === 0) {
        listEl.innerHTML = '<div class="empty-state"><p>No transactions to display.</p></div>';
        return;
    }

    // Sort by date (newest first)
    filtered.sort((a, b) => new Date(b.date) - new Date(a.date));

    listEl.innerHTML = filtered.map(t => `
        <div class="transaction-item">
            <div class="transaction-details">
                <h4>${t.description}</h4>
                <p>${t.category} • ${new Date(t.date).toLocaleDateString()}</p>
            </div>
            <div class="transaction-amount ${t.type}">
                ${t.type === 'income' ? '+' : '-'}₹${t.amount.toFixed(2)}
            </div>
            <button class="delete-btn" onclick="deleteTransaction(${t.id})">✕</button>
        </div>
    `).join('');
}

function deleteTransaction(id) {
    transactions = transactions.filter(t => t.id !== id);
    updateUI();
}

// Initialize
updateUI();