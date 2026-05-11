import { Transaction, Budget, UserProfile, Notification } from '../types';
import { subDays, formatISO } from 'date-fns';

const today = new Date();

export const INITIAL_PROFILE: UserProfile = {
  name: 'Alex Sterling',
  email: 'alex@finnova.io',
  currency: 'USD',
  avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
};

export const INITIAL_BUDGETS: Budget[] = [
  { id: '1', category: 'food', amount: 600, period: 'monthly' },
  { id: '2', category: 'housing', amount: 2000, period: 'monthly' },
  { id: '3', category: 'transportation', amount: 400, period: 'monthly' },
  { id: '4', category: 'entertainment', amount: 250, period: 'monthly' },
];

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 't1',
    amount: 5200,
    type: 'income',
    category: 'salary',
    description: 'Tech Corp Monthly Salary',
    date: formatISO(subDays(today, 2)),
  },
  {
    id: 't2',
    amount: 1850,
    type: 'expense',
    category: 'housing',
    description: 'Apartment Rent',
    date: formatISO(subDays(today, 3)),
  },
  {
    id: 't3',
    amount: 120,
    type: 'expense',
    category: 'utilities',
    description: 'Electric Bill',
    date: formatISO(subDays(today, 5)),
  },
  {
    id: 't4',
    amount: 65,
    type: 'expense',
    category: 'food',
    description: 'Whole Foods Market',
    date: formatISO(subDays(today, 6)),
  },
  {
    id: 't5',
    amount: 45,
    type: 'expense',
    category: 'transportation',
    description: 'Uber Rides',
    date: formatISO(subDays(today, 8)),
  },
  {
    id: 't6',
    amount: 350,
    type: 'income',
    category: 'investment',
    description: 'Stock Dividends',
    date: formatISO(subDays(today, 10)),
  },
  {
    id: 't7',
    amount: 12.99,
    type: 'expense',
    category: 'entertainment',
    description: 'Netflix Subscription',
    date: formatISO(subDays(today, 12)),
  },
  {
    id: 't8',
    amount: 85,
    type: 'expense',
    category: 'food',
    description: "Dinner at Mario's",
    date: formatISO(subDays(today, 15)),
  },
  {
    id: 't9',
    amount: 250,
    type: 'expense',
    category: 'saving',
    description: 'Transfer to Vanguard',
    date: formatISO(subDays(today, 18)),
  },
  {
    id: 't10',
    amount: 30,
    type: 'expense',
    category: 'personal',
    description: 'Gym Membership',
    date: formatISO(subDays(today, 20)),
  },
];

export const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: 'n1',
    title: 'Budget Alert',
    message: 'You have spent 85% of your Food budget this month.',
    date: formatISO(subDays(today, 1)),
    read: false,
    type: 'warning',
  },
  {
    id: 'n2',
    title: 'Salary Deposited',
    message: 'Your monthly salary has been successfully deposited.',
    date: formatISO(subDays(today, 2)),
    read: true,
    type: 'success',
  },
];
