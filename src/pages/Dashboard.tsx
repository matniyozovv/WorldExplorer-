import React from 'react';
import { DashboardSummary } from '../components/dashboard/SummaryCards';
import { ExpenseBarChart, CategoryPieChart } from '../components/dashboard/Charts';
import { RecentTransactions } from '../components/dashboard/RecentTransactions';

export function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Dashboard</h1>
          <p className="text-gray-400 mt-1">Welcome back, here's what's happening with your finances.</p>
        </div>
        <div className="flex items-center gap-3">
          <select className="bg-surface-200 border border-white/10 text-white text-sm rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-brand-primary">
            <option>Last 30 Days</option>
            <option>This Month</option>
            <option>This Year</option>
          </select>
        </div>
      </div>

      <DashboardSummary />
      
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <ExpenseBarChart />
        <CategoryPieChart />
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <RecentTransactions />
        
        {/* Quick Transfer Widget or Goals */}
        <div className="glass-panel p-6 rounded-2xl border border-white/5 shadow-xl bg-surface-100 flex flex-col items-center justify-center text-center">
             <div className="w-16 h-16 rounded-full bg-gradient-to-br from-brand-secondary to-purple-600 flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
             </div>
             <h3 className="text-lg font-bold text-white mb-2">Create New Goal</h3>
             <p className="text-sm text-gray-400 mb-6">Set aside money for your next big purchase or vacation.</p>
             <button className="bg-white/10 hover:bg-white/20 text-white px-6 py-2 rounded-xl transition-colors font-medium">Get Started</button>
        </div>
      </div>

    </div>
  );
}
