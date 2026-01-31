
import React, { useState } from 'react';
import { Hash, FileText, Download, ShieldCheck, Clock, ExternalLink } from 'lucide-react';

const ChainOfCustody: React.FC = () => {
  const [evidenceList] = useState([
    { id: 'EV-001', name: 'audio_gravacao_multicaixa.mp3', type: 'Audio', size: '12.4 MB', hash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855', timestamp: '2024-05-20 14:30:12' },
    { id: 'EV-002', name: 'print_conversa_whatsapp.png', type: 'Imagem', size: '2.1 MB', hash: '5feceb66ffc86f38d952786c6d696c79c2dbc239dd4e91b46729d73a27fb57e9', timestamp: '2024-05-20 14:35:45' },
    { id: 'EV-003', name: 'relatorio_extracao_mdm.pdf', type: 'Documento', size: '45.8 MB', hash: '6b86b273ff34fce19d6b804eff5a3f5747ada4eaa22f1d49c01e52ddb7875b4b', timestamp: '2024-05-21 09:12:00' },
  ]);

  return (
    <div className="space-y-6">
      <div className="bg-[#1e293b] border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-slate-800/30">
          <div>
            <h4 className="text-lg font-bold text-slate-100 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-500" /> Cadeia de Custódia Digital
            </h4>
            <p className="text-xs text-slate-500 mt-1">Garantia de integridade da prova forense via algoritmos SHA-256 e Log Blockchain.</p>
          </div>
          <button className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all">
            <Download className="w-4 h-4" /> Certificar Nova Prova
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-900/50 text-slate-400 text-[10px] uppercase tracking-widest border-b border-slate-800">
                <th className="px-6 py-4 font-bold">Ref. ID</th>
                <th className="px-6 py-4 font-bold">Ficheiro / Evidência</th>
                <th className="px-6 py-4 font-bold">SHA-256 Signature (Integridade)</th>
                <th className="px-6 py-4 font-bold">Data/Hora Registo</th>
                <th className="px-6 py-4 font-bold text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="text-sm divide-y divide-slate-800">
              {evidenceList.map((ev) => (
                <tr key={ev.id} className="hover:bg-slate-800/30 transition-colors group">
                  <td className="px-6 py-4 font-mono text-xs text-blue-400">#{ev.id}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-slate-800 rounded-lg">
                        <FileText className="w-4 h-4 text-slate-400" />
                      </div>
                      <div>
                        <p className="text-slate-200 font-medium text-xs">{ev.name}</p>
                        <p className="text-[10px] text-slate-500">{ev.type} • {ev.size}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 max-w-xs">
                      <div className="p-1 bg-emerald-500/10 rounded">
                        <Hash className="w-3 h-3 text-emerald-500" />
                      </div>
                      <code className="text-[10px] text-emerald-400 truncate bg-emerald-500/5 px-2 py-1 rounded border border-emerald-500/20 block">
                        {ev.hash}
                      </code>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-500 flex items-center gap-2">
                    <Clock className="w-3 h-3" />
                    <span className="text-[11px]">{ev.timestamp}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-1.5 hover:bg-slate-700 rounded-lg text-slate-400 hover:text-white"><ExternalLink className="w-4 h-4" /></button>
                      <button className="p-1.5 hover:bg-slate-700 rounded-lg text-slate-400 hover:text-white"><Download className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-indigo-900/10 border border-indigo-900/30 p-6 rounded-2xl">
         <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-indigo-500/10 rounded-2xl flex items-center justify-center border border-indigo-500/20">
               <ShieldCheck className="w-6 h-6 text-indigo-500" />
            </div>
            <div>
              <h5 className="text-sm font-bold text-indigo-400 mb-1">Verificação Automática de Integridade</h5>
              <p className="text-xs text-indigo-300/60 leading-relaxed">
                Cada ficheiro extraído passa pelo sistema de auto-hash SHA-256 no momento da ingestão. 
                Qualquer alteração posterior, por mínima que seja, invalidará a prova para uso em tribunal (Cadeia de Custódia Violada).
              </p>
            </div>
         </div>
      </div>
    </div>
  );
};

export default ChainOfCustody;
