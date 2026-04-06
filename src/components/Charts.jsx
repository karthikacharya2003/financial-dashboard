import React, { useContext } from 'react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { AppContext } from '../context/AppContext';

const Charts = () => {
  const { transactions } = useContext(AppContext);

  const getTrendData = () => {
    const days = {};
    let balance = 5000;
    
    transactions.forEach(t => {
      const date = t.date;
      if (!days[date]) {
        days[date] = balance;
      }
      balance += t.type === 'income' ? t.amount : -t.amount;
    });

    return Object.entries(days).map(([date, bal]) => ({
      date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      balance: bal
    })).reverse();
  };

  const getCategoryData = () => {
    const categories = {};
    transactions
      .filter(t => t.type === 'expense')
      .forEach(t => {
        categories[t.category] = (categories[t.category] || 0) + t.amount;
      });

    return Object.entries(categories).map(([name, value]) => ({
      name,
      value
    }));
  };

  const COLORS = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#14b8a6'];

  const trendData = getTrendData();
  const categoryData = getCategoryData();

  return (
    <div className="charts-container">
      <div className="chart">
        <h3>📊 Balance Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={trendData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="balance" fill="#3b82f6" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="chart">
        <h3>🥧 Spending by Category</h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={categoryData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {categoryData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Charts;