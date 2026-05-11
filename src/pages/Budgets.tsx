import React, { useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { formatCurrency } from '../lib/utils';
import { Plus } from 'lucide-react';

export function Budgets() {
  const { budgets, transactions, profile } = useFinance();

  // Calculate spent amounts per budget based on current month transactions
  const budgetProgress = useMemo(() => {
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();

    const currentMonthTx = transactions.filter(tx => {
      const txDate = new Date(tx.date);
      return tx.type === 'expense' && 
             txDate.getMonth() === currentMonth && 
             txDate.getFullYear() === currentYear;
    });

    return budgets.map(budget => {
      const spent = currentMonthTx
        .filter(tx => tx.category === budget.category)
        .reduce((sum, tx) => sum + tx.amount, 0);
      
      const percentage = Math.min((spent / budget.amount) * 100, 100);
      
      let statusColor = 'bg-emerald-500';
      if (percentage >= 90) statusColor = 'bg-red-500';
      else if (percentage >= 75) statusColor = 'bg-yellow-500';

      return {
        ...budget,
        spent,
        percentage,
        statusColor
      };
    });
  }, [budgets, transactions]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Budgets</h1>
          <p className="text-gray-400 mt-1">Keep track of your spending limits for the month.</p>
        </div>
        <Button variant="primary" className="gap-2">
          <Plus className="w-4 h-4" />
          Create Budget
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {budgetProgress.map(bp => (
          <Card key={bp.id} glass className="p-6">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-surface-200 border border-white/5 flex items-center justify-center capitalize font-semibold text-brand-primary">
                  {bp.category.substring(0, 2)}
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-white capitalize">{bp.category}</h3>
                  <p className="text-sm text-gray-400">{bp.period} budget</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-white">{formatCurrency(bp.spent, profile.currency)}</p>
                <p className="text-xs text-gray-400">of {formatCurrency(bp.amount, profile.currency)}</p>
              </div>
            </div>

            <div className="mt-6">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-400">{bp.percentage.toFixed(1)}%</span>
                <span className="font-medium text-white">Left: {formatCurrency(Math.max(0, bp.amount - bp.spent), profile.currency)}</span>
              </div>
              <div className="h-3 w-full bg-surface-200 rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all duration-1000 ${bp.statusColor}`} 
                  style={{ width: `${bp.percentage}%` }}
                />
              </div>
            </div>
          </Card>
        ))}
        {budgetProgress.length === 0 && (
          <div className="col-span-full py-12 text-center text-gray-500 glass-panel rounded-2xl border border-white/5">
            You haven't set up any budgets yet.
          </div>
        )}
      </div>
    </div>
  );
}
