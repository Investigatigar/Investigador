
import React from 'react';
import { Case, CaseStatus } from '../types';
import { Plus, Filter, MoreVertical, Briefcase } from 'lucide-react';

const CaseManagement: React.FC<{ cases: Case[] }> = ({ cases }) => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-2xl font-bold text-white">Gestão de Casos Criminais</h3>
          <p className="text-slate-500 text-sm mt-1">Investigações em curso sob mandado do Juiz de Garantias.</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-blue-500/20 transition-all">
          <Plus className="w-5 h-5" /> Abrir Novo Caso
        </button>
      </div>

      <div className="flex gap-2 pb-2 overflow-x-auto">
        {['Todos', 'Ativos', 'Urgentes', 'Pequisa/Suspensos'].map((f, i) => (
          <button key={i} className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
            i === 0 ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
          }`}>
            {f}
          </button>
        ))}
        <button className="ml-auto flex items-center gap-2 px-3 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-slate-400 text-xs">
          <Filter className="w-3.5 h-3.5" /> Filtrar Província
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cases.map((c) => (
          <div key={c.id} className="bg-[#1e293b] border border-slate-800 rounded-2xl overflow-hidden shadow-sm hover:border-slate-600 transition-all flex flex-col group">
            <div className="p-5 border-b border-slate-800/50 flex items-start justify-between">
              <div className="p-2 bg-slate-900 rounded-xl">
                 <Briefcase className="w-5 h-5 text-blue-500" />
              </div>
              <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${
                c.status === CaseStatus.URGENT ? 'bg-red-500/10 text-red-500' : 'bg-blue-500/10 text-blue-500'
              }`}>
                {c.status}
              </span>
            </div>
            
            <div className="p-5 flex-1">
              <p className="text-[10px] text-blue-400 font-bold uppercase tracking-widest mb-1">{c.category.replace('_', ' ')}</p>
              <h4 className="text-slate-100 font-bold mb-4 group-hover:text-blue-400 transition-colors">{c.title}</h4>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                   <span className="text-slate-500">Província:</span>
                   <span className="text-slate-200">{c.province}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                   <span className="text-slate-500">Investigador:</span>
                   <span className="text-slate-200">{c.investigator}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                   <span className="text-slate-500">Data de Abertura:</span>
                   <span className="text-slate-200">{c.createdAt}</span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-slate-900/50 border-t border-slate-800 flex items-center justify-between">
              <div className="flex -space-x-2">
                 <div className="w-6 h-6 rounded-full border-2 border-slate-900 bg-blue-500 flex items-center justify-center text-[10px] font-bold">JS</div>
                 <div className="w-6 h-6 rounded-full border-2 border-slate-900 bg-purple-500 flex items-center justify-center text-[10px] font-bold">RC</div>
              </div>
              <button className="text-[10px] font-bold text-slate-400 hover:text-white transition-colors">GERIR EVIDÊNCIAS</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CaseManagement;
