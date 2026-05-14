/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import AuthScreen from './screens/Auth';
import TenantDashboard from './screens/TenantDashboard';
import LandlordDashboard from './screens/LandlordDashboard';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';

export default function App() {
  const [role, setRole] = useState<'tenant' | 'landlord' | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');

  if (!role) {
    return <AuthScreen onLogin={setRole} />;
  }

  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary-container selection:text-on-primary-container">
      <Sidebar 
        role={role} 
        activeTab={activeTab} 
        onTabChange={setActiveTab} 
      />
      
      <TopBar />

      <main className="lg:ml-64 pt-16 min-h-screen transition-all duration-300">
        <div className="p-8 max-w-7xl mx-auto">
          {role === 'tenant' ? (
            <TenantDashboard />
          ) : (
            <LandlordDashboard />
          )}
        </div>
      </main>

      {/* Floating Back Button (for demo purposes) */}
      <button 
        onClick={() => setRole(null)}
        className="fixed bottom-6 left-6 z-50 bg-white/20 backdrop-blur hover:bg-white/40 text-on-background px-4 py-2 rounded-full text-xs font-black transition-all border border-black/10"
      >
        Sign Out
      </button>
    </div>
  );
}

