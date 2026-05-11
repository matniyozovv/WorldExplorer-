import React from 'react';
import { Search, Bell, Menu } from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import { Button } from '../ui/Button';

export function Topbar({ onMenuClick }: { onMenuClick?: () => void }) {
  const { profile, notifications } = useFinance();
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="h-20 px-6 border-b border-white/5 bg-background/80 backdrop-blur-md flex items-center justify-between sticky top-0 z-40">
      <div className="flex items-center gap-4">
        <button 
          className="lg:hidden p-2 text-gray-400 hover:text-white rounded-lg hover:bg-white/5"
          onClick={onMenuClick}
        >
          <Menu className="w-6 h-6" />
        </button>
        <div className="relative hidden md:block">
          <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input 
            type="text" 
            placeholder="Search transactions..." 
            className="w-64 lg:w-96 pl-10 pr-4 py-2 bg-surface-100 border border-white/5 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/50 focus:border-brand-primary placeholder:text-gray-500"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative p-2 text-gray-400 hover:text-white rounded-xl hover:bg-white/5 transition-colors">
          <Bell className="w-5 h-5" />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-danger ring-2 ring-background"></span>
          )}
        </button>
        
        <div className="flex items-center gap-3 pl-4 border-l border-white/10 relative group cursor-pointer">
          <div className="text-right hidden sm:block">
            <h3 className="text-sm font-medium text-white">{profile.name}</h3>
            <p className="text-xs text-gray-400">Free Account</p>
          </div>
          <div className="w-10 h-10 rounded-xl overflow-hidden border border-white/10">
            <img src={profile.avatarUrl} alt={profile.name} className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </header>
  );
}
