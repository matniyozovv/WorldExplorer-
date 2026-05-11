import React, { useMemo } from 'react';
import { Card } from '../components/ui/Card';
import { useFinance } from '../context/FinanceContext';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend, PieChart, Pie, Cell } from 'recharts';

export function Analytics() {
  const { transactions } = useFinance();
  
  // Weekly trend for the current month
  const weeklyData = useMemo(() => {
    // Basic mock of weekly structure for illustration
    return [
      { name: 'Week 1', expense: 400, income: 1200 },
      { name: 'Week 2', expense: 300, income: 0 },
      { name: 'Week 3', expense: 550, income: 500 },
      { name: 'Week 4', expense: 200, income: 800 },
    ];
  }, [transactions]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Analytics</h1>
        <p className="text-gray-400 mt-1">Deep dive into your financial habits and trends.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card glass className="p-6 h-[400px]">
          <h3 className="text-lg font-bold text-white mb-6">Weekly Trends</h3>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
              <XAxis dataKey="name" stroke="#6b7280" tick={{ fill: '#6b7280' }} tickLine={false} axisLine={false} />
              <YAxis stroke="#6b7280" tick={{ fill: '#6b7280' }} tickLine={false} axisLine={false} />
              <Tooltip cursor={{ fill: '#ffffff05' }} contentStyle={{ backgroundColor: '#1a1a24', border: '1px solid #ffffff10', borderRadius: '12px' }}/>
              <Legend />
              <Bar dataKey="income" fill="#10b981" radius={[4, 4, 0, 0]} />
              <Bar dataKey="expense" fill="#ef4444" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card glass className="p-6">
          <h3 className="text-lg font-bold text-white mb-6">Spending Breakdown by Category</h3>
          <div className="space-y-4">
             {/* Just some progress bars to simulate analytics */}
             {['housing', 'food', 'transportation', 'entertainment'].map((cat, i) => (
                <div key={cat}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="capitalize text-white font-medium">{cat}</span>
                    <span className="text-gray-400">{30 - (i * 5)}%</span>
                  </div>
                  <div className="h-2 w-full bg-surface-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-brand-primary rounded-full" 
                      style={{ width: `${30 - (i * 5)}%` }}
                    />
                  </div>
                </div>
             ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
