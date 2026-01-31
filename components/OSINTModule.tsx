
import React, { useState } from 'react';
import { Search, Loader2, Link2, Globe, FileSearch, ShieldCheck } from 'lucide-react';
import { correlateOSINTData } from '../services/geminiService';

const OSINTModule: React.FC = () => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<string | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query) return;
    setLoading(true);
    const result = await correlateOSINTData(query);
    setReport(result);
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-900/40 to-indigo-900/40 border border-blue-800/50 p-8 rounded-3xl">
        <div className="max-w-2xl">
          <h3 className="text-2xl font-bold text-white mb-2">Varredura OSINT Avançada</h3>
          <p className="text-blue-300 mb-6 text-sm">
            Cruzamento de dados em tempo real: Redes Sociais, Deep Web e Registros Públicos da AGT/BI em conformidade com o Artigo 14.º da Lei do Cibercrime.
          </p>
          <form onSubmit={handleSearch} className="flex gap-2">
            <div className="relative flex-1">
              <input 
                type="text" 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ex: @username, número de telefone, e-mail ou nome completo..."
                className="w-full bg-[#0f172a] border border-blue-800 text-white rounded-xl px-4 py-3 pl-11 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <Search className="w-5 h-5 text-blue-500 absolute left-4 top-1/2 -translate-y-1/2" />
            </div>
            <button 
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl font-semibold transition-all flex items-center gap-2 disabled:opacity-50"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Globe className="w-5 h-5" />}
              {loading ? 'Processando...' : 'Iniciar Varredura'}
            </button>
          </form>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {report ? (
            <div className="bg-[#1e293b] border border-slate-800 p-8 rounded-2xl shadow-xl animate-in slide-in-from-bottom-4 duration-500">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-emerald-500/10 rounded-lg">
                    <ShieldCheck className="w-6 h-6 text-emerald-500" />
                  </div>
                  <h4 className="text-lg font-bold text-slate-100">Relatório de Inteligência Gerado</h4>
                </div>
                <button className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1.5 rounded-lg border border-slate-700">
                  Exportar PDF (SIC)
                </button>
              </div>
              <div className="prose prose-invert max-w-none prose-p:text-slate-400 prose-headings:text-slate-100 prose-strong:text-blue-400 whitespace-pre-wrap font-sans text-sm leading-relaxed">
                {report}
              </div>
            </div>
          ) : (
            <div className="bg-slate-900/30 border border-slate-800 border-dashed p-20 rounded-2xl flex flex-col items-center justify-center text-center opacity-60">
              <div className="p-4 bg-slate-800 rounded-full mb-4">
                <FileSearch className="w-10 h-10 text-slate-600" />
              </div>
              <p className="text-slate-500 max-w-xs">Nenhum relatório gerado. Insira um alvo de investigação para iniciar a análise correlacional.</p>
            </div>
          )}
        </div>

        <div className="space-y-4">
          <div className="bg-[#1e293b] border border-slate-800 p-6 rounded-2xl">
            <h5 className="text-sm font-bold text-slate-200 mb-4 flex items-center gap-2">
              <Link2 className="w-4 h-4 text-blue-500" /> Fontes de Dados Ativas
            </h5>
            <div className="space-y-3">
              {[
                { name: 'Redes Sociais (Meta/X)', status: 'Online' },
                { name: 'Base de Dados Unitel/Movicel', status: 'Restrito' },
                { name: 'Registos Criminais SIC', status: 'Online' },
                { name: 'Dark Web Scraper (Tor)', status: 'Online' }
              ].map((source, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-slate-900 rounded-xl border border-slate-800">
                  <span className="text-xs text-slate-300">{source.name}</span>
                  <span className="text-[10px] font-bold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full">{source.status}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-orange-950/20 border border-orange-900/30 p-6 rounded-2xl">
            <h5 className="text-sm font-bold text-orange-400 mb-2">Aviso de Conformidade</h5>
            <p className="text-[11px] text-orange-300/80 leading-relaxed">
              Toda consulta neste módulo é registrada imutavelmente. O uso de dados de fontes abertas deve respeitar o princípio da proporcionalidade (Lei 7/17). Consultas indevidas estão sujeitas a sanções disciplinares e penais.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OSINTModule;
