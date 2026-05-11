import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { Button } from '../ui/Button';
import { useFinance } from '../../context/FinanceContext';
import { TransactionCategory, TransactionType } from '../../types';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export function AddTransactionModal({ isOpen, onClose }: Props) {
  const { addTransaction } = useFinance();
  const [type, setType] = useState<TransactionType>('expense');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<TransactionCategory>('food');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !description) return;

    addTransaction({
      type,
      amount: parseFloat(amount),
      description,
      category
    });
    
    // Reset and close
    setAmount('');
    setDescription('');
    onClose();
  };

  const categories: TransactionCategory[] = [
    'housing', 'transportation', 'food', 'utilities', 'insurance', 
    'medical', 'saving', 'personal', 'entertainment', 'salary', 'investment', 'other'
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[70] w-full max-w-lg"
          >
            <div className="bg-surface-100 border border-white/10 shadow-2xl rounded-2xl overflow-hidden m-4">
              <div className="p-6 border-b border-white/5 flex justify-between items-center bg-surface-200">
                <h2 className="text-xl font-bold text-white">Add Transaction</h2>
                <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-6">
                
                {/* Type Selection */}
                <div className="flex bg-surface-200 p-1 rounded-xl">
                  <button
                    type="button"
                    onClick={() => setType('expense')}
                    className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${type === 'expense' ? 'bg-surface-300 text-white shadow-sm' : 'text-gray-400 hover:text-gray-200'}`}
                  >
                    Expense
                  </button>
                  <button
                    type="button"
                    onClick={() => setType('income')}
                    className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${type === 'income' ? 'bg-surface-300 text-white shadow-sm' : 'text-gray-400 hover:text-gray-200'}`}
                  >
                    Income
                  </button>
                </div>

                {/* Amount */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400">Amount</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">$</span>
                    <input
                      type="number"
                      step="0.01"
                      required
                      value={amount}
                      onChange={e => setAmount(e.target.value)}
                      className="w-full bg-surface-200 border border-white/10 rounded-xl py-3 pl-8 pr-4 text-white font-medium focus:outline-none focus:ring-2 focus:ring-brand-primary"
                      placeholder="0.00"
                    />
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400">Description</label>
                  <input
                    type="text"
                    required
                    value={description}
                    onChange={e => setDescription(e.target.value)}
                    className="w-full bg-surface-200 border border-white/10 rounded-xl py-3 px-4 text-white font-medium focus:outline-none focus:ring-2 focus:ring-brand-primary"
                    placeholder="e.g. Grocery shopping"
                  />
                </div>

                {/* Category */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400">Category</label>
                  <select
                    value={category}
                    onChange={e => setCategory(e.target.value as TransactionCategory)}
                    className="w-full bg-surface-200 border border-white/10 rounded-xl py-3 px-4 text-white font-medium focus:outline-none focus:ring-2 focus:ring-brand-primary capitalize"
                  >
                    {categories.map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div className="pt-2 flex gap-3">
                  <Button type="button" variant="secondary" className="flex-1" onClick={onClose}>Cancel</Button>
                  <Button type="submit" variant="primary" className="flex-1">Save Transaction</Button>
                </div>

              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
