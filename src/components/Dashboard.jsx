import React, { useState } from 'react';
import { useFinance } from '../context/FinanceContext';
import Header from './Header';
import Overview from './Overview';
import TransactionsSection from './TransactionsSection';
import InsightsSection from './InsightsSection';
import AdminPanel from './AdminPanel';

export default function Dashboard() {
  const { role } = useFinance();
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="min-h-screen pb-16">
      <Header />
      
      <div className="dashboard-container py-8">
        <div className="mb-8 flex gap-2 flex-wrap">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              activeTab === 'overview'
                ? 'bg-blue-500 text-white shadow-lg'
                : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('transactions')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              activeTab === 'transactions'
                ? 'bg-blue-500 text-white shadow-lg'
                : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
          >
            Transactions
          </button>
          <button
            onClick={() => setActiveTab('insights')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              activeTab === 'insights'
                ? 'bg-blue-500 text-white shadow-lg'
                : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
          >
            Insights
          </button>
          {role === 'admin' && (
            <button
              onClick={() => setActiveTab('admin')}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                activeTab === 'admin'
                  ? 'bg-red-500 text-white shadow-lg'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
            >
              Admin
            </button>
          )}
        </div>

        <div className="fade-in">
          {activeTab === 'overview' && <Overview />}
          {activeTab === 'transactions' && <TransactionsSection />}
          {activeTab === 'insights' && <InsightsSection />}
          {activeTab === 'admin' && role === 'admin' && <AdminPanel />}
        </div>
      </div>
    </div>
  );
}
