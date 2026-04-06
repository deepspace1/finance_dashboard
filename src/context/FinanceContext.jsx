import React, { createContext, useState, useCallback, useEffect } from 'react';

export const FinanceContext = createContext();

const mockTransactions = [
  { id: 1, date: '2026-04-05', amount: 2500, category: 'Salary', type: 'income', description: 'Monthly Salary' },
  { id: 2, date: '2026-04-04', amount: 150, category: 'Groceries', type: 'expense', description: 'Weekly groceries' },
  { id: 3, date: '2026-04-03', amount: 80, category: 'Transport', type: 'expense', description: 'Fuel' },
  { id: 4, date: '2026-04-02', amount: 500, category: 'Entertainment', type: 'expense', description: 'Movie tickets & dinner' },
  { id: 5, date: '2026-04-01', amount: 1200, category: 'Bills', type: 'expense', description: 'Electricity & Water' },
  { id: 6, date: '2026-03-31', amount: 350, category: 'Healthcare', type: 'expense', description: 'Doctor visit' },
  { id: 7, date: '2026-03-30', amount: 200, category: 'Shopping', type: 'expense', description: 'Clothes' },
  { id: 8, date: '2026-03-29', amount: 1500, category: 'Salary', type: 'income', description: 'Freelance project' },
  { id: 9, date: '2026-03-28', amount: 60, category: 'Entertainment', type: 'expense', description: 'Gaming subscription' },
  { id: 10, date: '2026-03-27', amount: 300, category: 'Groceries', type: 'expense', description: 'Monthly groceries' },
  { id: 11, date: '2026-03-26', amount: 120, category: 'Transport', type: 'expense', description: 'Taxi fare' },
  { id: 12, date: '2026-03-25', amount: 2500, category: 'Salary', type: 'income', description: 'Monthly Salary' },
  { id: 13, date: '2026-03-24', amount: 400, category: 'Shopping', type: 'expense', description: 'Books' },
  { id: 14, date: '2026-03-23', amount: 180, category: 'Healthcare', type: 'expense', description: 'Medicine' },
  { id: 15, date: '2026-03-22', amount: 2500, category: 'Salary', type: 'income', description: 'Monthly Salary' },
];

export const FinanceProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('transactions');
    return saved ? JSON.parse(saved) : mockTransactions;
  });
  
  const [role, setRole] = useState(() => localStorage.getItem('userRole') || 'viewer');
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    type: '',
    startDate: '',
    endDate: '',
  });
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');

  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('userRole', role);
  }, [role]);

  const addTransaction = useCallback((transaction) => {
    const newTransaction = {
      ...transaction,
      id: Math.max(...transactions.map(t => t.id), 0) + 1,
    };
    setTransactions([newTransaction, ...transactions]);
    return newTransaction;
  }, [transactions]);

  const updateTransaction = useCallback((id, updates) => {
    setTransactions(transactions.map(t => t.id === id ? { ...t, ...updates } : t));
  }, [transactions]);

  const deleteTransaction = useCallback((id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  }, [transactions]);

  const getFilteredTransactions = useCallback(() => {
    let filtered = transactions;

    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(t => 
        t.description.toLowerCase().includes(searchLower) ||
        t.category.toLowerCase().includes(searchLower)
      );
    }

    if (filters.category) {
      filtered = filtered.filter(t => t.category === filters.category);
    }

    if (filters.type) {
      filtered = filtered.filter(t => t.type === filters.type);
    }

    if (filters.startDate) {
      filtered = filtered.filter(t => t.date >= filters.startDate);
    }

    if (filters.endDate) {
      filtered = filtered.filter(t => t.date <= filters.endDate);
    }

    const sortMap = {
      date: (a, b) => new Date(b.date) - new Date(a.date),
      amount: (a, b) => b.amount - a.amount,
      category: (a, b) => a.category.localeCompare(b.category),
    };

    filtered.sort(sortMap[sortBy] || sortMap.date);
    if (sortOrder === 'asc') filtered.reverse();

    return filtered;
  }, [transactions, filters, sortBy, sortOrder]);

  const value = {
    transactions,
    role,
    setRole,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    filters,
    setFilters,
    sortBy,
    setSortBy,
    sortOrder,
    setSortOrder,
    getFilteredTransactions,
  };

  return (
    <FinanceContext.Provider value={value}>
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => {
  const context = React.useContext(FinanceContext);
  if (!context) {
    throw new Error('useFinance must be used within FinanceProvider');
  }
  return context;
};
