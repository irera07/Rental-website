import React from 'react';
import { Search, Bell, User } from 'lucide-react';

export default function TopBar() {
  return (
    <header className="fixed top-0 right-0 z-40 flex h-16 w-full items-center justify-between border-b border-surface-variant bg-surface/80 px-8 backdrop-blur-md lg:w-[calc(100%-256px)]">
      <div className="flex-1 max-w-md">
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors" />
          <input 
            type="text" 
            placeholder="Search transactions, properties..." 
            className="w-full rounded-full border-none bg-surface-container-high py-2 pl-10 pr-4 text-sm font-medium focus:ring-2 focus:ring-primary/20 outline-none transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 rounded-full hover:bg-surface-container-highest transition-colors relative">
          <Bell size={20} className="text-on-surface-variant" />
          <span className="absolute top-2 right-2 size-2 rounded-full bg-late-red border-2 border-white"></span>
        </button>
        
        <div className="h-8 w-px bg-surface-variant mx-2"></div>
        
        <button className="flex items-center gap-2 p-1 rounded-full hover:bg-surface-container-highest transition-colors">
          <div className="size-8 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container">
            <User size={16} />
          </div>
        </button>
      </div>
    </header>
  );
}
