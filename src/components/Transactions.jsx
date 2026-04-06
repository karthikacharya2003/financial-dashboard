import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { categories } from '../data/mockData';

const Transactions = () => {
  const {
    filteredTransactions,
    selectedRole,
    selectedCategory,
    setSelectedCategory,
    searchTerm,
    setSearchTerm,
    sortBy,
    setSortBy,
    addTransaction,
  } = useContext(AppContext);

  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    amount: '',
    category: 'Groceries',
    type: 'expense',
  });

  const handleAddTransaction = (e) => {
    e.preventDefault();
    if (formData.amount && formData.date) {
      addTransaction({
        ...formData,
        amount: parseFloat(formData.amount),
      });
      setFormData({
        date: new Date().toISOString().split('T')[0],
        amount: '',
        category: 'Groceries',
        type: 'expense',
      });
      setShowAddForm(false);
    }
  };

  return (
    <div className="transactions-section">
      <div className="transactions-header">
        <h2>💳 Transactions</h2>
        {selectedRole === 'admin' && (
          <button
            className="btn btn-primary"
            onClick={() => setShowAddForm(!showAddForm)}
          >
            {showAddForm ? 'Cancel' : '+ Add Transaction'}
          </button>
        )}
      </div>

      {showAddForm && selectedRole === 'admin' && (
        <form className="add-transaction-form" onSubmit={handleAddTransaction}>
          <input
            type="date"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            required
          />
          <input
            type="number"
            placeholder="Amount"
            value={formData.amount}
            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
            required
          />
          <select
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          >
            {categories.slice(1).map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
          <select
            value={formData.type}
            onChange={(e) => setFormData({ ...formData, type: e.target.value })}
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
          <button type="submit" className="btn btn-primary">Save</button>
        </form>
      )}

      <div className="filters">
        <input
          type="text"
          placeholder="🔍 Search category..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="filter-select"
        >
          {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
        </select>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="filter-select"
        >
          <option value="date">Sort: Newest</option>
          <option value="amount">Sort: Highest Amount</option>
        </select>
      </div>

      <div className="transactions-list">
        {filteredTransactions.length === 0 ? (
          <p className="empty-state">No transactions found</p>
        ) : (
          filteredTransactions.map(transaction => (
            <div key={transaction.id} className={`transaction-item ${transaction.type}`}>
              <div className="transaction-info">
                <p className="category">{transaction.category}</p>
                <p className="date">{new Date(transaction.date).toLocaleDateString()}</p>
              </div>
              <p className={`amount ${transaction.type}`}>
                {transaction.type === 'income' ? '+' : '-'}${transaction.amount.toFixed(2)}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Transactions;