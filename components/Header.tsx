
import React from 'react';
import { Bell, Search, Settings, HelpCircle } from 'lucide-react';
import { NAV_ITEMS } from '../constants';

interface HeaderProps {
  activeTab: string;
}

const Header: React.FC<HeaderProps> = ({ activeTab }) => {
  const currentTitle = NAV_ITEMS.find(i => i.id === activeTab)?.label || 'Sistema';

  return (
    <header className="h-16 bg-[#1e293b]/50 backdrop-blur-md border-b border-slate-800 px-6 flex items-center justify-between sticky top-0 z-10">
      <div className="flex items-center gap-4">
        <h2 className="text-lg font-semibold text-slate-100">{currentTitle}</h2>
        <div className="h-4 w-[1px] bg-slate-700"></div>
        <span className="text-xs font-mono text-slate-500">ID_SESSÃO: {Math.random().toString(36).substr(2, 9).toUpperCase()}</span>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative group">
          <input 
            type="text" 
            placeholder="Pesquisar evidência..." 
            className="bg-slate-900 border border-slate-700 rounded-full py-1.5 px-4 pl-10 text-sm text-slate-300 focus:outline-none focus:ring-1 focus:ring-blue-500/50 w-64 transition-all focus:w-80"
          />
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
        </div>
        
        <button className="p-2 text-slate-400 hover:text-white transition-colors relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-[#1e293b]"></span>
        </button>
        
        <button className="p-2 text-slate-400 hover:text-white transition-colors">
          <Settings className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
};

export default Header;
