import React, { useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Zap, TrendingUp, Target } from 'lucide-react';

export default function InsightsSection() {
  const { transactions } = useFinance();

  const insights = useMemo(() => {
    const expenses = transactions.filter(t => t.type === 'expense');
    
    const categorySpending = {};
    expenses.forEach(t => {
      categorySpending[t.category] = (categorySpending[t.category] || 0) + t.amount;
    });

    const highestCategory = Object.entries(categorySpending).sort(([, a], [, b]) => b - a)[0];
    
    const monthlyData = {};
    transactions.forEach(t => {
      const month = t.date.substring(0, 7);
      if (!monthlyData[month]) monthlyData[month] = { income: 0, expense: 0 };
      if (t.type === 'income') {
        monthlyData[month].income += t.amount;
      } else {
        monthlyData[month].expense += t.amount;
      }
    });

    const monthlyArray = Object.entries(monthlyData)
      .map(([month, data]) => ({
        month,
        ...data,
        savings: data.income - data.expense
      }))
      .sort((a, b) => a.month.localeCompare(b.month));

    const avgMonthlyExpense = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0) / (monthlyArray.length || 1);

    const totalIncome = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    const totalExpense = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpense) / totalIncome * 100).toFixed(1) : 0;

    return {
      highestCategory,
      monthlyArray,
      avgMonthlyExpense,
      savingsRate,
      categorySpending,
      categoryArray: Object.entries(categorySpending).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value),
    };
  }, [transactions]);

  const InsightCard = ({ icon: Icon, title, value, subtitle, color }) => (
    <div className="card fade-in">
      <div className="flex items-start gap-4">
        <div className={`p-3 rounded-lg ${color}`}>
          <Icon size={24} className="text-white" />
        </div>
        <div>
          <p className="text-sm font-medium text-slate-600 dark:text-slate-400">{title}</p>
          <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{value}</p>
          {subtitle && <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{subtitle}</p>}
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <InsightCard
          icon={Target}
          title="Highest Spending Category"
          value={insights.highestCategory ? insights.highestCategory[0] : 'N/A'}
          subtitle={insights.highestCategory ? `₹${insights.highestCategory[1].toLocaleString('en-IN')}` : ''}
          color="bg-gradient-to-br from-purple-500 to-purple-600"
        />
        <InsightCard
          icon={TrendingUp}
          title="Monthly Savings Rate"
          value={`${insights.savingsRate}%`}
          subtitle="Of total income saved"
          color="bg-gradient-to-br from-green-500 to-green-600"
        />
        <InsightCard
          icon={Zap}
          title="Avg Monthly Expense"
          value={`₹${Math.round(insights.avgMonthlyExpense).toLocaleString('en-IN')}`}
          subtitle="Last few months"
          color="bg-gradient-to-br from-orange-500 to-orange-600"
        />
      </div>

      <div className="card">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Monthly Summary</h2>
        {insights.monthlyArray.length > 0 ? (
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={insights.monthlyArray}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:stroke-slate-700" />
              <XAxis dataKey="month" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: '1px solid #475569',
                  borderRadius: '8px'
                }}
                labelStyle={{ color: '#e2e8f0' }}
                formatter={(value) => `₹${value.toLocaleString('en-IN')}`}
              />
              <Legend />
              <Bar dataKey="income" fill="#10b981" radius={[8, 8, 0, 0]} />
              <Bar dataKey="expense" fill="#ef4444" radius={[8, 8, 0, 0]} />
              <Bar dataKey="savings" fill="#3b82f6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-80 flex items-center justify-center text-slate-500">
            No monthly data available
          </div>
        )}
      </div>

      <div className="card">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Spending by Category</h2>
        {insights.categoryArray.length > 0 ? (
          <div className="space-y-3">
            {insights.categoryArray.map(({ name, value }) => {
              const maxValue = Math.max(...insights.categoryArray.map(c => c.value));
              const percentage = (value / maxValue) * 100;
              
              return (
                <div key={name} className="fade-in">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-medium text-slate-700 dark:text-slate-300">{name}</span>
                    <span className="text-slate-600 dark:text-slate-400">₹{value.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-purple-500 h-full rounded-full transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-slate-500 dark:text-slate-400">No expense data available</p>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Key Observations</h3>
          <ul className="space-y-3">
            <li className="flex gap-3">
              <span className="text-blue-500 font-bold">•</span>
              <span className="text-slate-700 dark:text-slate-300">
                Your top expense category is <strong>{insights.highestCategory?.[0]}</strong>, accounting for significant spending.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-green-500 font-bold">•</span>
              <span className="text-slate-700 dark:text-slate-300">
                You're saving <strong>{insights.savingsRate}%</strong> of your income monthly.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-purple-500 font-bold">•</span>
              <span className="text-slate-700 dark:text-slate-300">
                Your average monthly spending is <strong>₹{Math.round(insights.avgMonthlyExpense).toLocaleString('en-IN')}</strong>.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-orange-500 font-bold">•</span>
              <span className="text-slate-700 dark:text-slate-300">
                Consider budgeting strategies to optimize spending in high-expense categories.
              </span>
            </li>
          </ul>
        </div>

        <div className="card">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Recommendations</h3>
          <ul className="space-y-3">
            <li className="flex gap-3">
              <span className="bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0">1</span>
              <span className="text-slate-700 dark:text-slate-300">Track recurring expenses to identify cost-saving opportunities.</span>
            </li>
            <li className="flex gap-3">
              <span className="bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0">2</span>
              <span className="text-slate-700 dark:text-slate-300">Set category-wise spending limits and monitor monthly progress.</span>
            </li>
            <li className="flex gap-3">
              <span className="bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0">3</span>
              <span className="text-slate-700 dark:text-slate-300">Allocate saved amount towards emergency fund or investments.</span>
            </li>
            <li className="flex gap-3">
              <span className="bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0">4</span>
              <span className="text-slate-700 dark:text-slate-300">Review monthly expenses regularly to adjust budget accordingly.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
