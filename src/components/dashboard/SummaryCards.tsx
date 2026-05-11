import React from 'react';
import { Card, AnimatedCard } from '../ui/Card';
import { formatCurrency } from '../../lib/utils';
import { ArrowUpRight, ArrowDownRight, Wallet, Target, TrendingUp } from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import { motion } from 'motion/react';

export function DashboardSummary() {
  const { totalIncome, totalExpense, balance, savings, profile } = useFinance();

  const cards = [
    {
      title: 'Total Balance',
      amount: balance,
      icon: Wallet,
      trend: '+12.5%',
      trendUp: true,
      color: 'text-blue-500',
      bg: 'bg-blue-500/10',
    },
    {
      title: 'Total Income',
      amount: totalIncome,
      icon: ArrowUpRight,
      trend: '+8.2%',
      trendUp: true,
      color: 'text-emerald-500',
      bg: 'bg-emerald-500/10',
    },
    {
      title: 'Total Expenses',
      amount: totalExpense,
      icon: ArrowDownRight,
      trend: '-2.4%',
      trendUp: false,
      color: 'text-red-500',
      bg: 'bg-red-500/10',
    },
    {
      title: 'Total Savings',
      amount: savings,
      icon: Target,
      trend: '+15.3%',
      trendUp: true,
      color: 'text-violet-500',
      bg: 'bg-violet-500/10',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, i) => (
        <AnimatedCard
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1, duration: 0.4 }}
          key={card.title} 
          glass 
          className="p-6 relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 p-4 opacity-10 transform translate-x-4 -translate-y-4 group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform">
            <card.icon className={`w-24 h-24 ${card.color}`} />
          </div>
          
          <div className="flex justify-between items-start mb-4">
            <div className={`p-3 rounded-xl ${card.bg}`}>
              <card.icon className={`w-6 h-6 ${card.color}`} />
            </div>
            <div className={`flex items-center gap-1 text-sm font-medium ${card.trendUp ? 'text-emerald-500' : 'text-danger'}`}>
              <span>{card.trend}</span>
              {card.trendUp ? <TrendingUp className="w-4 h-4" /> : <TrendingUp className="w-4 h-4 rotate-180" />}
            </div>
          </div>
          
          <div>
            <p className="text-gray-400 text-sm font-medium mb-1">{card.title}</p>
            <h3 className="text-3xl font-bold tracking-tight text-white">
              {formatCurrency(card.amount, profile.currency)}
            </h3>
          </div>
        </AnimatedCard>
      ))}
    </div>
  );
}
