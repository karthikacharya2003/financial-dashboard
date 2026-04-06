import React, { createContext, useState, useCallback } from 'react';
import { mockTransactions } from '../data/mockData';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(mockTransactions);
  const [filteredTransactions, setFilteredTransactions] = useState(mockTransactions);
  const [selectedRole, setSelectedRole] = useState('viewer');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('date');

  // Filter and Sort Logic
  const applyFilters = useCallback(() => {
    let result = transactions;

    // Category filter
    if (selectedCategory !== 'All') {
      result = result.filter(t => t.category === selectedCategory);
    }

    // Search filter
    if (searchTerm) {
      result = result.filter(t =>
        t.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Sorting
    if (sortBy === 'date') {
      result.sort((a, b) => new Date(b.date) - new Date(a.date));
    } else if (sortBy === 'amount') {
      result.sort((a, b) => b.amount - a.amount);
    }

    setFilteredTransactions(result);
  }, [transactions, selectedCategory, searchTerm, sortBy]);

  // Apply filters whenever dependencies change
  React.useEffect(() => {
    applyFilters();
  }, [applyFilters]);

  // Add transaction (Admin only)
  const addTransaction = (newTransaction) => {
    if (selectedRole === 'admin') {
      const transaction = {
        id: Math.max(...transactions.map(t => t.id)) + 1,
        ...newTransaction
      };
      setTransactions([transaction, ...transactions]);
    }
  };

  const value = {
    transactions,
    filteredTransactions,
    selectedRole,
    setSelectedRole,
    selectedCategory,
    setSelectedCategory,
    searchTerm,
    setSearchTerm,
    sortBy,
    setSortBy,
    addTransaction,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};