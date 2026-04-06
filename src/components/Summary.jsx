import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';

const Summary = () => {
  const { transactions } = useContext(AppContext);

  const totalBalance = transactions.reduce((sum, t) => {
    return t.type === 'income' ? sum + t.amount : sum - t.amount;
  }, 5000); // Starting balance

  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="summary-container">
      <div className="summary-card">
        <h3>💰 Total Balance</h3>
        <p className="amount balance">${totalBalance.toFixed(2)}</p>
      </div>
      <div className="summary-card">
        <h3>📈 Income</h3>
        <p className="amount income">${totalIncome.toFixed(2)}</p>
      </div>
      <div className="summary-card">
        <h3>📉 Expenses</h3>
        <p className="amount expense">${totalExpenses.toFixed(2)}</p>
      </div>
    </div>
  );
};

export default Summary;