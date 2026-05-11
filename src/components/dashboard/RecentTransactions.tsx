import React from 'react';
import { Card } from '../ui/Card';
import { useFinance } from '../../context/FinanceContext';
import { formatCurrency, formatDate } from '../../lib/utils';
import { ShoppingBag, Coffee, Home, Zap, HeartPulse, GraduationCap, Car, ArrowUpRight, ArrowDownRight, Tag } from 'lucide-react';
import { TransactionCategory } from '../../types';

const CATEGORY_ICONS: Record<TransactionCategory, any> = {
  food: Coffee,
  housing: Home,
  utilities: Zap,
  medical: HeartPulse,
  saving: GraduationCap,
  transportation: Car,
  personal: ShoppingBag,
  entertainment: Tag,
  salary: ArrowUpRight,
  investment: ArrowUpRight,
  insurance: Zap,
  other: Tag,
};

const CATEGORY_COLORS: Record<TransactionCategory, string> = {
  food: 'text-orange-500 bg-orange-500/10',
  housing: 'text-blue-500 bg-blue-500/10',
  utilities: 'text-yellow-500 bg-yellow-500/10',
  medical: 'text-red-500 bg-red-500/10',
  saving: 'text-violet-500 bg-violet-500/10',
  transportation: 'text-cyan-500 bg-cyan-500/10',
  personal: 'text-pink-500 bg-pink-500/10',
  entertainment: 'text-purple-500 bg-purple-500/10',
  salary: 'text-emerald-500 bg-emerald-500/10',
  investment: 'text-emerald-400 bg-emerald-400/10',
  insurance: 'text-slate-500 bg-slate-500/10',
  other: 'text-gray-500 bg-gray-500/10',
};

export function RecentTransactions() {
  const { transactions, profile } = useFinance();
  const recent = transactions.slice(0, 5);

  return (
    <Card glass className="p-6 col-span-1 lg:col-span-2">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-white">Recent Transactions</h3>
        <button className="text-sm text-brand-primary hover:text-blue-400 transition-colors">View All</button>
      </div>

      <div className="space-y-4">
        {recent.length === 0 ? (
          <div className="py-8 text-center text-gray-500">No recent transactions</div>
        ) : (
          recent.map(tx => {
            const Icon = CATEGORY_ICONS[tx.category] || Tag;
            const colorClass = CATEGORY_COLORS[tx.category] || CATEGORY_COLORS.other;

            return (
              <div key={tx.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-colors group">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-xl ${colorClass}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-medium text-white group-hover:text-brand-primary transition-colors">{tx.description}</h4>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <span className="capitalize">{tx.category}</span>
                      <span>•</span>
                      <span>{formatDate(tx.date)}</span>
                    </div>
                  </div>
                </div>
                
                <div className={`font-semibold ${tx.type === 'income' ? 'text-emerald-500' : 'text-white'}`}>
                  {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount, profile.currency)}
                </div>
              </div>
            );
          })
        )}
      </div>
    </Card>
  );
}
