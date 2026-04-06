import React from 'react';
import { useFinance } from '../context/FinanceContext';
import { LogOut, LogIn } from 'lucide-react';

export default function Header() {
  const { role, setRole } = useFinance();

  const toggleRole = () => {
    setRole(role === 'admin' ? 'viewer' : 'admin');
  };

  return (
    <header className="bg-white dark:bg-slate-800 shadow-lg sticky top-0 z-40">
      <div className="dashboard-container py-6">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-blue-700">
              ₹
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Finance Dashboard</h1>
              <p className="text-sm text-slate-600 dark:text-slate-400">Track your financial activity</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-700 px-4 py-2 rounded-lg">
              <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Role:</span>
              <span className={`px-3 py-1 rounded-md font-medium text-white ${role === 'admin' ? 'bg-red-500' : 'bg-green-500'}`}>
                {role.toUpperCase()}
              </span>
            </div>

            <button
              onClick={toggleRole}
              className="flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors duration-200 font-medium"
            >
              {role === 'admin' ? (
                <>
                  <LogOut size={18} />
                  Switch to Viewer
                </>
              ) : (
                <>
                  <LogIn size={18} />
                  Switch to Admin
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
