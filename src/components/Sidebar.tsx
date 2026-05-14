import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  CreditCard, 
  Building2, 
  FileCheck, 
  Bell, 
  Settings,
  LogOut
} from 'lucide-react';
import { cn } from '../lib/utils';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  role: 'tenant' | 'landlord';
}

export default function Sidebar({ activeTab, onTabChange, role }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'tenants', label: role === 'landlord' ? 'Tenants' : 'My Lease', icon: Users },
    { id: 'payments', label: 'Payments', icon: CreditCard },
    { id: 'properties', label: 'Properties', icon: Building2 },
    { id: 'reports', label: 'Reports', icon: FileCheck },
    { id: 'notifications', label: 'Notifications', icon: Bell },
  ];

  return (
    <aside className="fixed left-0 top-0 hidden h-full w-64 flex-col bg-on-background py-8 lg:flex">
      <div className="px-8 mb-12">
        <h1 className="text-2xl font-black text-white">RentalPro</h1>
        <p className="text-xs text-white/40 uppercase tracking-widest mt-1">Management Suite</p>
      </div>

      <nav className="flex-1 space-y-2 px-4">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onTabChange(item.id)}
            className={cn(
              "flex w-full items-center gap-4 rounded-xl px-4 py-3 transition-all duration-200",
              activeTab === item.id 
                ? "bg-primary-container/20 text-primary-fixed border-l-4 border-primary-fixed" 
                : "text-white/60 hover:bg-white/5 hover:text-white"
            )}
          >
            <item.icon size={20} />
            <span className="font-bold">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="mt-auto px-4 space-y-2">
        <button className="flex w-full items-center gap-4 rounded-xl px-4 py-3 text-white/60 transition-all hover:bg-white/5 hover:text-white">
          <Settings size={20} />
          <span className="font-bold">Settings</span>
        </button>
        
        <div className="mt-4 flex items-center gap-3 rounded-2xl bg-white/5 p-4">
          <div className="size-10 rounded-full border-2 border-primary-fixed overflow-hidden bg-primary-fixed-dim">
            <img 
              src={role === 'tenant' ? "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=100" : "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100"} 
              alt="User"
              className="size-full object-cover"
            />
          </div>
          <div className="overflow-hidden">
            <p className="text-sm font-bold text-white truncate">{role === 'tenant' ? 'Alex Johnson' : 'Alex Thompson'}</p>
            <p className="text-[10px] text-white/40">{role === 'tenant' ? 'Active Tenant' : 'Premium Landlord'}</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
