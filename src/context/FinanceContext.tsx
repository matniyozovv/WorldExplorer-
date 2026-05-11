import React, { createContext, useContext, ReactNode, useMemo, useCallback } from 'react';
import { Transaction, Budget, UserProfile, Notification } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { INITIAL_TRANSACTIONS, INITIAL_BUDGETS, INITIAL_PROFILE, INITIAL_NOTIFICATIONS } from '../data/mockData';

interface FinanceContextType {
  transactions: Transaction[];
  budgets: Budget[];
  profile: UserProfile;
  notifications: Notification[];
  addTransaction: (tx: Omit<Transaction, 'id' | 'date'>) => void;
  deleteTransaction: (id: string) => void;
  updateBudget: (budget: Budget) => void;
  updateProfile: (profile: Partial<UserProfile>) => void;
  markNotificationRead: (id: string) => void;
  clearAllData: () => void;
  
  // Computed stats
  totalIncome: number;
  totalExpense: number;
  balance: number;
  savings: number;
}

const FinanceContext = createContext<FinanceContextType | undefined>(undefined);

export function FinanceProvider({ children }: { children: ReactNode }) {
  const [transactions, setTransactions] = useLocalStorage<Transaction[]>('finnova_transactions', INITIAL_TRANSACTIONS);
  const [budgets, setBudgets] = useLocalStorage<Budget[]>('finnova_budgets', INITIAL_BUDGETS);
  const [profile, setProfile] = useLocalStorage<UserProfile>('finnova_profile', INITIAL_PROFILE);
  const [notifications, setNotifications] = useLocalStorage<Notification[]>('finnova_notifications', INITIAL_NOTIFICATIONS);

  const addTransaction = useCallback((txData: Omit<Transaction, 'id' | 'date'>) => {
    const newTx: Transaction = {
      ...txData,
      id: `tx_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
      date: new Date().toISOString(),
    };
    setTransactions(prev => [newTx, ...prev]);
  }, [setTransactions]);

  const deleteTransaction = useCallback((id: string) => {
    setTransactions(prev => prev.filter(tx => tx.id !== id));
  }, [setTransactions]);

  const updateBudget = useCallback((budget: Budget) => {
    setBudgets(prev => {
      const exists = prev.find(b => b.id === budget.id);
      if (exists) {
        return prev.map(b => b.id === budget.id ? budget : b);
      }
      return [...prev, budget];
    });
  }, [setBudgets]);

  const updateProfile = useCallback((updates: Partial<UserProfile>) => {
    setProfile(prev => ({ ...prev, ...updates }));
  }, [setProfile]);

  const markNotificationRead = useCallback((id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  }, [setNotifications]);

  const clearAllData = useCallback(() => {
    setTransactions([]);
    setBudgets([]);
    setNotifications([]);
  }, [setTransactions, setBudgets, setNotifications]);

  const stats = useMemo(() => {
    let income = 0;
    let expense = 0;
    let saving = 0;
    
    transactions.forEach(tx => {
      if (tx.type === 'income') income += tx.amount;
      else if (tx.type === 'expense') expense += tx.amount;
      
      if (tx.category === 'saving') saving += tx.amount;
    });

    return {
      totalIncome: income,
      totalExpense: expense,
      balance: income - expense,
      savings: saving,
    };
  }, [transactions]);

  const value = {
    transactions,
    budgets,
    profile,
    notifications,
    addTransaction,
    deleteTransaction,
    updateBudget,
    updateProfile,
    markNotificationRead,
    clearAllData,
    ...stats,
  };

  return (
    <FinanceContext.Provider value={value}>
      {children}
    </FinanceContext.Provider>
  );
}

export function useFinance() {
  const context = useContext(FinanceContext);
  if (context === undefined) {
    throw new Error('useFinance must be used within a FinanceProvider');
  }
  return context;
}
