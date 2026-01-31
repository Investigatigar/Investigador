
import React from 'react';
import { Shield, User, Clock, Box, Lock } from 'lucide-react';

const AuditLog: React.FC = () => {
  const logs = [
    { id: '1', user: 'Joao.Santos', action: 'Acesso Módulo OSINT: Alvo @suspect_lua', timestamp: '2024-05-21 11:20:00', block: '0x74a...8f2' },
    { id: '2', user: 'Sistema.SAIF', action: 'Gerado Relatório Forense #SIC-229', timestamp: '2024-05-21 11:15:30', block: '0xa12...bc4' },
    { id: '3', user: 'Joao.Santos', action: 'Comando Remoto: Sincronização MDM AO-9821', timestamp: '2024-05-21 11:02:11', block: '0x992...e4d' },
    { id: '4', user: 'Admin.Forensics', action: 'Configuração de Permissões: Investigador Costa', timestamp: '2024-05-21 10:45:00', block: '0xdd1...f11' },
    { id: '5', user: 'Joao.Santos', action: 'Download de Evidência EV-002', timestamp: '2024-05-21 10:30:12', block: '0x442...33b' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-bold text-white">Log de Auditoria Imutável</h3>
          <p className="text-slate-500 text-sm mt-1">Registos estruturados em Blockchain para transparência total do uso da plataforma.</p>
        </div>
        <div className="flex gap-3">
          <div className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-500 text-xs font-bold">
            <Lock className="w-4 h-4" /> BLOCKCHAIN VALIDADA
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {logs.map((log) => (
          <div key={log.id} className="bg-[#1e293b] border border-slate-800 p-4 rounded-2xl flex items-center justify-between hover:border-slate-700 transition-all group">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center border border-slate-700 group-hover:bg-blue-600 group-hover:border-blue-500 transition-colors">
                 <Box className="w-5 h-5 text-slate-400 group-hover:text-white" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                   <User className="w-3 h-3 text-blue-500" />
                   <span className="text-xs font-bold text-slate-200">{log.user}</span>
                   <span className="h-3 w-[1px] bg-slate-700"></span>
                   <Clock className="w-3 h-3 text-slate-500" />
                   <span className="text-[10px] text-slate-500">{log.timestamp}</span>
                </div>
                <p className="text-sm text-slate-400">{log.action}</p>
              </div>
            </div>
            <div className="text-right">
               <p className="text-[10px] text-slate-600 font-bold uppercase tracking-widest mb-1">Hash do Bloco</p>
               <code className="text-[11px] text-blue-400 bg-blue-500/5 px-2 py-1 rounded font-mono">{log.block}</code>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-slate-900/50 border border-slate-800 p-8 rounded-3xl text-center">
         <Shield className="w-12 h-12 text-slate-700 mx-auto mb-4" />
         <h4 className="text-slate-300 font-bold mb-2">Conformidade Artigo 7.º (Lei 7/17)</h4>
         <p className="text-xs text-slate-500 max-w-lg mx-auto leading-relaxed">
            Este log garante que todos os dados pessoais acedidos durante a investigação são registados, 
            impedindo o uso abusivo ou não autorizado da plataforma SAIF por parte dos agentes.
         </p>
      </div>
    </div>
  );
};

export default AuditLog;
