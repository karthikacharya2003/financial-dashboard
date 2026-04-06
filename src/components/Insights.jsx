import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';

const Insights = () => {
  const { transactions } = useContext(AppContext);

  const getHighestCategory = () => {
    const categories = {};
    transactions
      .filter(t => t.type === 'expense')
      .forEach(t => {
        categories[t.category] = (categories[t.category] || 0) + t.amount;
      });

    const highest = Object.entries(categories).sort((a, b) => b[1] - a[1])[0];
    return highest ? `${highest[0]} ($${highest[1].toFixed(2)})` : 'N/A';
  };

  const getMonthlyComparison = () => {
    const months = {};
    transactions.forEach(t => {
      const month = new Date(t.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long' });
      if (!months[month]) {
        months[month] = { income: 0, expense: 0 };
      }
      if (t.type === 'income') {
        months[month].income += t.amount;
      } else {
        months[month].expense += t.amount;
      }
    });

    const entries = Object.entries(months);
    if (entries.length < 2) return 'Insufficient data';

    const latest = entries[entries.length - 1];
    const previous = entries[entries.length - 2];

    const latestSpend = latest[1].expense;
    const prevSpend = previous[1].expense;
    const change = ((latestSpend - prevSpend) / prevSpend * 100).toFixed(1);

    return `${change > 0 ? '📈' : '📉'} ${Math.abs(change)}% ${change > 0 ? 'increase' : 'decrease'}`;
  };

  const getSavingsRate = () => {
    const totalIncome = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    const totalExpense = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    if (totalIncome === 0) return 'N/A';
    const rate = ((totalIncome - totalExpense) / totalIncome * 100).toFixed(1);
    return `${rate}%`;
  };

  return (
    <div className="insights-section">
      <h2>💡 Insights</h2>
      <div className="insights-grid">
        <div className="insight-card">
          <p className="insight-label">Top Spending Category</p>
          <p className="insight-value">{getHighestCategory()}</p>
        </div>
        <div className="insight-card">
          <p className="insight-label">Monthly Trend</p>
          <p className="insight-value">{getMonthlyComparison()}</p>
        </div>
        <div className="insight-card">
          <p className="insight-label">Savings Rate</p>
          <p className="insight-value">{getSavingsRate()}</p>
        </div>
      </div>
    </div>
  );
};

export default Insights;