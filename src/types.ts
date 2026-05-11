export type TransactionType = 'income' | 'expense';

export type TransactionCategory =
  | 'housing'
  | 'transportation'
  | 'food'
  | 'utilities'
  | 'insurance'
  | 'medical'
  | 'saving'
  | 'personal'
  | 'entertainment'
  | 'salary'
  | 'investment'
  | 'other';

export interface Transaction {
  id: string;
  amount: number;
  type: TransactionType;
  category: TransactionCategory;
  description: string;
  date: string; // ISO format
}

export interface Budget {
  id: string;
  category: TransactionCategory;
  amount: number;
  period: 'monthly' | 'yearly';
}

export interface UserProfile {
  name: string;
  email: string;
  currency: string;
  avatarUrl?: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  date: string;
  read: boolean;
  type: 'info' | 'warning' | 'success';
}
