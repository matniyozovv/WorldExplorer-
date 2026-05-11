import React, { useState } from 'react';
import { useFinance } from '../context/FinanceContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

export function Settings() {
  const { profile, updateProfile, clearAllData } = useFinance();
  const [formData, setFormData] = useState({
    name: profile.name,
    email: profile.email,
    currency: profile.currency
  });
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(formData);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleExport = () => {
    const dataStr = localStorage.getItem('finnova_transactions') || '[]';
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const exportFileDefaultName = 'finnova_transactions.json';
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Settings</h1>
        <p className="text-gray-400 mt-1">Manage your account settings and preferences.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <Card glass className="p-6">
            <h3 className="text-xl font-bold text-white mb-6">Profile Settings</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400">Full Name</label>
                  <input 
                    type="text" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-surface-200 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-brand-primary"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400">Email Address</label>
                  <input 
                    type="email" 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full bg-surface-200 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-brand-primary"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400">Base Currency</label>
                <select 
                  value={formData.currency}
                  onChange={(e) => setFormData({...formData, currency: e.target.value})}
                  className="w-full sm:w-1/2 bg-surface-200 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-brand-primary"
                >
                  <option value="USD">USD ($)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="GBP">GBP (£)</option>
                  <option value="JPY">JPY (¥)</option>
                </select>
              </div>

              <div className="pt-4 flex items-center gap-4">
                <Button type="submit" variant="primary">Save Changes</Button>
                {saved && <span className="text-emerald-500 text-sm font-medium">Changes saved successfully!</span>}
              </div>
            </form>
          </Card>

          <Card glass className="p-6 border-danger/20">
            <h3 className="text-xl font-bold text-danger mb-2">Danger Zone</h3>
            <p className="text-sm text-gray-400 mb-6">Permanently delete all your transactions, budgets, and settings data from this browser.</p>
            <Button variant="danger" onClick={() => {
              if (window.confirm("Are you sure? This action cannot be undone.")) {
                clearAllData();
              }
            }}>Clear All Data</Button>
          </Card>
        </div>

        <div className="space-y-6">
          <Card glass className="p-6 flex flex-col items-center text-center">
            <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-surface-200 mb-4">
              <img src={profile.avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
            </div>
            <h4 className="font-bold text-lg text-white mb-1">{profile.name}</h4>
            <p className="text-sm text-gray-400 mb-4">{profile.email}</p>
            <Button variant="outline" className="w-full">Change Avatar</Button>
          </Card>
          
          <Card glass className="p-6">
             <h3 className="font-bold text-white mb-2">Export Data</h3>
             <p className="text-sm text-gray-400 mb-4">Download your complete transaction history as a JSON file.</p>
             <Button variant="secondary" className="w-full" onClick={handleExport}>Download JSON</Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
