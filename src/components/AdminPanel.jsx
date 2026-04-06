import React, { useState } from 'react';
import { useFinance } from '../context/FinanceContext';
import { Download, Trash2 } from 'lucide-react';

export default function AdminPanel() {
  const { transactions, addTransaction, setFilters, filters } = useFinance();
  const [showExportMenu, setShowExportMenu] = useState(false);

  const exportToCSV = () => {
    const headers = ['Date', 'Description', 'Category', 'Type', 'Amount'];
    const rows = transactions.map(t => [
      t.date,
      t.description,
      t.category,
      t.type,
      t.amount
    ]);
    
    const csv = [headers, ...rows]
      .map(row => row.map(cell => `"${cell}"`).join(','))
      .join('\n');
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `finance_transactions_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const exportToJSON = () => {
    const json = JSON.stringify(transactions, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `finance_transactions_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="card bg-gradient-to-br from-red-50 dark:from-slate-700 to-slate-100 dark:to-slate-800">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Admin Controls</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Data Management</h3>
            <div className="space-y-3">
              <div className="relative">
                <button
                  onClick={() => setShowExportMenu(!showExportMenu)}
                  className="w-full btn-primary flex items-center justify-center gap-2"
                >
                  <Download size={18} />
                  Export Data
                </button>
                {showExportMenu && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-slate-700 shadow-lg rounded-lg overflow-hidden z-10 fade-in">
                    <button
                      onClick={exportToCSV}
                      className="w-full text-left px-4 py-3 hover:bg-slate-100 dark:hover:bg-slate-600 transition-colors text-slate-900 dark:text-white"
                    >
                      Export as CSV
                    </button>
                    <button
                      onClick={exportToJSON}
                      className="w-full text-left px-4 py-3 hover:bg-slate-100 dark:hover:bg-slate-600 transition-colors text-slate-900 dark:text-white border-t border-slate-200 dark:border-slate-600"
                    >
                      Export as JSON
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Statistics</h3>
            <div className="space-y-2 text-slate-700 dark:text-slate-300">
              <p><strong>Total Transactions:</strong> {transactions.length}</p>
              <p><strong>Income Transactions:</strong> {transactions.filter(t => t.type === 'income').length}</p>
              <p><strong>Expense Transactions:</strong> {transactions.filter(t => t.type === 'expense').length}</p>
              <p><strong>Date Range:</strong> {transactions.length > 0 ? `${transactions[transactions.length - 1].date} to ${transactions[0].date}` : 'N/A'}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Recent Activity</h2>
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {transactions.slice(0, 10).map(t => (
            <div
              key={t.id}
              className="flex justify-between items-center p-3 bg-slate-50 dark:bg-slate-700 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-600 transition-colors"
            >
              <div>
                <p className="font-medium text-slate-900 dark:text-white">{t.description}</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">{t.date} • {t.category}</p>
              </div>
              <span className={`font-semibold ${t.type === 'income' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                {t.type === 'income' ? '+' : '-'}₹{t.amount.toLocaleString('en-IN')}
              </span>
            </div>
          ))}
          {transactions.length === 0 && (
            <p className="text-center text-slate-500 dark:text-slate-400 py-8">No transactions yet</p>
          )}
        </div>
      </div>

      <div className="card bg-blue-50 dark:bg-slate-700">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Admin Guide</h3>
        <div className="space-y-3 text-slate-700 dark:text-slate-300 text-sm">
          <p>
            <strong>Add Transactions:</strong> Use the "Add Transaction" button in the Transactions tab to add new income or expense entries.
          </p>
          <p>
            <strong>Delete Transactions:</strong> Click the delete button on any transaction row to remove it.
          </p>
          <p>
            <strong>Export Data:</strong> Download your transactions in CSV or JSON format for external analysis or backup.
          </p>
          <p>
            <strong>Data Persistence:</strong> All changes are automatically saved to your browser's local storage.
          </p>
          <p>
            <strong>Role Management:</strong> Switch between Viewer and Admin roles using the button in the header. Only admins can modify data.
          </p>
        </div>
      </div>
    </div>
  );
}
