
import React from 'react';
import { NAV_ITEMS } from '../constants';
import { Shield } from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (id: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  return (
    <div className="w-64 bg-[#1e293b] border-r border-slate-800 flex flex-col h-full shadow-2xl">
      <div className="p-6 flex items-center gap-3">
        <div className="p-2 bg-blue-600 rounded-lg shadow-lg shadow-blue-500/20">
          <Shield className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="font-bold text-lg text-slate-100 tracking-tight">SAIF</h1>
          <p className="text-[10px] text-blue-400 font-bold uppercase tracking-widest">Angola Forense</p>
        </div>
      </div>

      <nav className="flex-1 mt-6 px-3 space-y-1">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 ${
              activeTab === item.id 
                ? 'bg-blue-600/10 text-blue-400 border border-blue-500/20 shadow-inner' 
                : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
            }`}
          >
            {item.icon}
            {item.label}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold">
              JS
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-semibold text-slate-200 truncate">João Santos</p>
              <p className="text-[10px] text-slate-500 truncate">Investigador Sénior</p>
            </div>
          </div>
          <button className="w-full text-[10px] py-1.5 border border-slate-700 rounded-lg text-slate-400 hover:bg-slate-700 hover:text-white transition-colors">
            Sair do Sistema
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
