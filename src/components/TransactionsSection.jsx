import React, { useState } from 'react';
import { useFinance } from '../context/FinanceContext';
import { Trash2, Edit2, Plus } from 'lucide-react';

export default function TransactionsSection() {
  const { role, filters, setFilters, getFilteredTransactions, deleteTransaction, updateTransaction, addTransaction } = useFinance();
  const [editingId, setEditingId] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    amount: '',
    category: 'Groceries',
    type: 'expense',
    description: '',
  });

  const filteredTransactions = getFilteredTransactions();
  const categories = ['Salary', 'Groceries', 'Transport', 'Entertainment', 'Bills', 'Healthcare', 'Shopping', 'Other'];

  const handleAddTransaction = (e) => {
    e.preventDefault();
    if (formData.amount && formData.description) {
      addTransaction({
        ...formData,
        amount: parseFloat(formData.amount),
      });
      setFormData({
        date: new Date().toISOString().split('T')[0],
        amount: '',
        category: 'Groceries',
        type: 'expense',
        description: '',
      });
      setShowAddForm(false);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters({ ...filters, [name]: value });
  };

  return (
    <div className="space-y-6">
      <div className="card">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Filters</h2>
          {role === 'admin' && (
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="btn-primary flex items-center gap-2"
            >
              <Plus size={18} />
              Add Transaction
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <input
            type="text"
            name="search"
            placeholder="Search by description..."
            value={filters.search}
            onChange={handleFilterChange}
            className="input-field"
          />
          <select
            name="category"
            value={filters.category}
            onChange={handleFilterChange}
            className="select-field"
          >
            <option value="">All Categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          <select
            name="type"
            value={filters.type}
            onChange={handleFilterChange}
            className="select-field"
          >
            <option value="">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
          <input
            type="date"
            name="startDate"
            value={filters.startDate}
            onChange={handleFilterChange}
            className="input-field"
          />
          <input
            type="date"
            name="endDate"
            value={filters.endDate}
            onChange={handleFilterChange}
            className="input-field"
          />
        </div>
      </div>

      {showAddForm && role === 'admin' && (
        <div className="card bg-gradient-to-br from-blue-50 dark:from-slate-700 to-slate-100 dark:to-slate-800 fade-in">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Add New Transaction</h3>
          <form onSubmit={handleAddTransaction} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <input
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="input-field"
            />
            <input
              type="number"
              step="0.01"
              placeholder="Amount"
              value={formData.amount}
              onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
              className="input-field"
              required
            />
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="select-field"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              className="select-field"
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
            <input
              type="text"
              placeholder="Description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="input-field md:col-span-2 lg:col-span-1"
              required
            />
            <div className="flex gap-2 md:col-span-2 lg:col-span-5">
              <button type="submit" className="btn-primary">Add Transaction</button>
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="btn-secondary"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="card">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-6">
          All Transactions ({filteredTransactions.length})
        </h2>
        
        {filteredTransactions.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-slate-500 dark:text-slate-400 text-lg">No transactions found</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700">
                  <th className="text-left py-3 px-4 font-semibold text-slate-700 dark:text-slate-300">Date</th>
                  <th className="text-left py-3 px-4 font-semibold text-slate-700 dark:text-slate-300">Description</th>
                  <th className="text-left py-3 px-4 font-semibold text-slate-700 dark:text-slate-300">Category</th>
                  <th className="text-left py-3 px-4 font-semibold text-slate-700 dark:text-slate-300">Type</th>
                  <th className="text-right py-3 px-4 font-semibold text-slate-700 dark:text-slate-300">Amount</th>
                  {role === 'admin' && (
                    <th className="text-center py-3 px-4 font-semibold text-slate-700 dark:text-slate-300">Actions</th>
                  )}
                </tr>
              </thead>
              <tbody>
                {filteredTransactions.map(transaction => (
                  <tr
                    key={transaction.id}
                    className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                  >
                    <td className="py-3 px-4 text-slate-900 dark:text-white">{transaction.date}</td>
                    <td className="py-3 px-4 text-slate-900 dark:text-white">{transaction.description}</td>
                    <td className="py-3 px-4">
                      <span className="px-3 py-1 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-full text-sm">
                        {transaction.category}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        transaction.type === 'income'
                          ? 'badge-income'
                          : 'badge-expense'
                      }`}>
                        {transaction.type.charAt(0).toUpperCase() + transaction.type.slice(1)}
                      </span>
                    </td>
                    <td className={`py-3 px-4 text-right font-semibold ${
                      transaction.type === 'income'
                        ? 'text-green-600 dark:text-green-400'
                        : 'text-red-600 dark:text-red-400'
                    }`}>
                      {transaction.type === 'income' ? '+' : '-'}₹{transaction.amount.toLocaleString('en-IN')}
                    </td>
                    {role === 'admin' && (
                      <td className="py-3 px-4 text-center">
                        <button
                          onClick={() => deleteTransaction(transaction.id)}
                          className="btn-danger inline-flex items-center gap-1"
                        >
                          <Trash2 size={16} />
                          Delete
                        </button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
