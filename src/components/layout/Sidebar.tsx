import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, PieChart, ArrowRightLeft, Target, FileText, Settings, Wallet } from 'lucide-react';
import { cn } from '../../lib/utils';
import { motion } from 'motion/react';

const NAV_ITEMS = [
  { name: 'Dashboard', path: '/', icon: LayoutDashboard },
  { name: 'Analytics', path: '/analytics', icon: PieChart },
  { name: 'Transactions', path: '/transactions', icon: ArrowRightLeft },
  { name: 'Budgets', path: '/budgets', icon: Target },
  { name: 'Reports', path: '/reports', icon: FileText },
  { name: 'Settings', path: '/settings', icon: Settings },
];

export function Sidebar({ className, onClickItem }: { className?: string, onClickItem?: () => void }) {
  return (
    <aside className={cn('flex flex-col w-64 h-full border-r border-white/5 bg-surface-100/50 backdrop-blur-xl', className)}>
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-primary to-brand-secondary flex items-center justify-center shadow-lg shadow-brand-primary/20">
          <Wallet className="text-white w-6 h-6" />
        </div>
        <span className="text-xl font-bold tracking-tight text-white">Finnova</span>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={onClickItem}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group relative',
                isActive
                  ? 'text-white'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              )
            }
          >
            {({ isActive }) => (
              <>
                <item.icon className={cn('w-5 h-5 transition-colors', isActive ? 'text-brand-primary' : '')} />
                <span className="font-medium">{item.name}</span>
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="absolute inset-0 bg-brand-primary/10 rounded-xl border border-brand-primary/20 -z-10"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 mt-auto">
        <div className="p-4 rounded-xl glass-panel relative overflow-hidden group border border-brand-primary/20">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/10 to-brand-secondary/10 opacity-50 group-hover:opacity-100 transition-opacity"></div>
          <h4 className="text-sm font-semibold mb-1 relative z-10 text-white">Pro Plan</h4>
          <p className="text-xs text-gray-400 mb-3 relative z-10">Get advanced AI insights.</p>
          <button className="relative z-10 w-full bg-brand-primary hover:bg-blue-600 text-white text-xs font-medium py-2 rounded-lg transition-colors">
            Upgrade
          </button>
        </div>
      </div>
    </aside>
  );
}
