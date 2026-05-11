import React, { useState, useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { formatCurrency, formatDate } from '../lib/utils';
import { Search, Filter, ArrowUpDown, Trash2, Tag, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function Transactions() {
  const { transactions, deleteTransaction, profile } = useFinance();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all'); // all, income, expense
  
  const filteredTransactions = useMemo(() => {
    return transactions.filter(tx => {
      const matchesSearch = tx.description.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            tx.category.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = filterType === 'all' || tx.type === filterType;
      
      return matchesSearch && matchesType;
    });
  }, [transactions, searchTerm, filterType]);

  return (
    <div className="space-y-6 flex flex-col h-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Transactions</h1>
          <p className="text-gray-400 mt-1">Manage and view all your financial activities.</p>
        </div>
        <Button variant="primary">Add Transaction</Button>
      </div>

      <Card glass className="p-4 sm:p-6 flex-1 flex flex-col min-h-0">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search by description or category..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-surface-200 border border-white/5 rounded-xl py-2 pl-10 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-brand-primary/50"
            />
          </div>
          <div className="flex gap-2">
            <select 
              value={filterType} 
              onChange={(e) => setFilterType(e.target.value)}
              className="bg-surface-200 border border-white/5 rounded-xl px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-brand-primary/50 cursor-pointer"
            >
              <option value="all">All Types</option>
              <option value="income">Income Only</option>
              <option value="expense">Expense Only</option>
            </select>
            <Button variant="outline" size="icon" className="shrink-0"><Filter className="w-5 h-5" /></Button>
            <Button variant="outline" size="icon" className="shrink-0"><ArrowUpDown className="w-5 h-5" /></Button>
          </div>
        </div>

        <div className="flex-1 overflow-auto rounded-xl border border-white/5 bg-surface-100/50">
          <table className="w-full text-left border-collapse">
            <thead className="bg-surface-200/50 sticky top-0 z-10 backdrop-blur-md">
              <tr>
                <th className="p-4 text-sm font-medium text-gray-400">Transaction</th>
                <th className="p-4 text-sm font-medium text-gray-400 hidden sm:table-cell">Category</th>
                <th className="p-4 text-sm font-medium text-gray-400 hidden md:table-cell">Date</th>
                <th className="p-4 text-sm font-medium text-gray-400 text-right">Amount</th>
                <th className="p-4 text-sm font-medium text-gray-400 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {filteredTransactions.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-gray-500">
                      No transactions found matching your criteria.
                    </td>
                  </tr>
                ) : (
                  filteredTransactions.map(tx => (
                    <motion.tr 
                      key={tx.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="border-b border-white/5 hover:bg-white/5 transition-colors group"
                    >
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-lg ${tx.type === 'income' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'}`}>
                            {tx.type === 'income' ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                          </div>
                          <div>
                            <p className="font-medium text-white">{tx.description}</p>
                            <p className="text-xs text-gray-500 sm:hidden capitalize">{tx.category} • {formatDate(tx.date)}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 hidden sm:table-cell">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-surface-200 text-gray-300 border border-white/5 capitalize">
                          <Tag className="w-3 h-3" />
                          {tx.category}
                        </span>
                      </td>
                      <td className="p-4 hidden md:table-cell text-sm text-gray-400">
                        {formatDate(tx.date)}
                      </td>
                      <td className={`p-4 text-right font-medium ${tx.type === 'income' ? 'text-emerald-500' : 'text-white'}`}>
                        {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount, profile.currency)}
                      </td>
                      <td className="p-4 text-right">
                        <button 
                          onClick={() => deleteTransaction(tx.id)}
                          className="p-2 text-gray-500 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </motion.tr>
                  ))
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
