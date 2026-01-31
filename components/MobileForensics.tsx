
import React, { useState } from 'react';
import { Smartphone, Shield, Download, Lock, RefreshCcw, Wifi, Battery, MapPin } from 'lucide-react';

const MobileForensics: React.FC = () => {
  const [targetDevice, setTargetDevice] = useState({
    id: 'AO-MDM-9821',
    model: 'Samsung Galaxy S22 Ultra',
    status: 'Conectado (TLS 1.3)',
    battery: 84,
    location: 'Luanda, Mutamba',
    os: 'Android 13 (Forensic Agent v4.1)'
  });

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Device Status Card */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-[#1e293b] border border-slate-800 p-6 rounded-2xl text-center">
            <div className="relative inline-block mb-4">
              <div className="w-24 h-24 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto border-4 border-blue-500/20">
                <Smartphone className="w-12 h-12 text-blue-500" />
              </div>
              <div className="absolute bottom-1 right-1 w-6 h-6 bg-emerald-500 rounded-full border-4 border-[#1e293b] flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
              </div>
            </div>
            <h4 className="text-lg font-bold text-slate-100">{targetDevice.model}</h4>
            <p className="text-xs text-slate-500 mb-6 font-mono">{targetDevice.id}</p>
            
            <div className="space-y-3 text-left">
              <div className="flex items-center justify-between text-xs py-2 border-b border-slate-800">
                <span className="text-slate-500 flex items-center gap-2"><Wifi className="w-3 h-3" /> Conexão</span>
                <span className="text-emerald-400 font-bold">{targetDevice.status}</span>
              </div>
              <div className="flex items-center justify-between text-xs py-2 border-b border-slate-800">
                <span className="text-slate-500 flex items-center gap-2"><Battery className="w-3 h-3" /> Bateria</span>
                <span className="text-slate-200">{targetDevice.battery}%</span>
              </div>
              <div className="flex items-center justify-between text-xs py-2">
                <span className="text-slate-500 flex items-center gap-2"><MapPin className="w-3 h-3" /> Local</span>
                <span className="text-slate-200">{targetDevice.location}</span>
              </div>
            </div>
          </div>

          <div className="bg-red-950/20 border border-red-900/30 p-4 rounded-xl">
             <div className="flex items-center gap-2 text-red-400 font-bold text-xs mb-2">
               <Shield className="w-4 h-4" /> MANDADO JUDICIAL ATIVO
             </div>
             <p className="text-[10px] text-red-300/70">Ref: SIC/PGR-2024-0511-LUA. Válido até 30/06/2024.</p>
          </div>
        </div>

        {/* Action Panel */}
        <div className="lg:col-span-3 bg-[#1e293b] border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
          <div className="bg-slate-800/50 p-6 flex items-center justify-between border-b border-slate-700">
            <h4 className="font-bold text-slate-100">Painel de Coleta Remota (WebRTC Forensic)</h4>
            <div className="flex gap-2">
              <button className="bg-slate-900 hover:bg-slate-700 text-slate-300 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-700 flex items-center gap-2">
                <RefreshCcw className="w-3 h-3" /> Sincronizar Logs
              </button>
              <button className="bg-blue-600 hover:bg-blue-500 text-white px-3 py-1.5 rounded-lg text-xs font-bold shadow-lg shadow-blue-500/20 flex items-center gap-2">
                <Download className="w-3 h-3" /> Baixar Imagem Física
              </button>
            </div>
          </div>

          <div className="p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Logs de Chamadas', desc: 'Extrair histórico detalhado com metadados de sinal.', icon: <Smartphone />, color: 'blue' },
              { title: 'Mensagens Instantâneas', desc: 'Recuperar histórico de WhatsApp, Telegram e Signal.', icon: <Lock />, color: 'purple' },
              { title: 'Localização Histórica', desc: 'Mapa de deslocamentos baseado em torres GSM.', icon: <MapPin />, color: 'orange' },
              { title: 'Arquivos Multimédia', desc: 'Extração remota de fotos e vídeos com metadados EXIF.', icon: <Download />, color: 'emerald' },
              { title: 'Processos EDR', desc: 'Monitoramento de processos suspeitos em tempo real.', icon: <Shield />, color: 'indigo' },
              { title: 'Contas & Credenciais', desc: 'Mapeamento de serviços e-mail e nuvem vinculados.', icon: <Smartphone />, color: 'rose' },
            ].map((action, i) => (
              <div key={i} className="group p-6 bg-slate-900 border border-slate-800 rounded-2xl hover:border-blue-500/50 transition-all cursor-pointer">
                <div className={`w-10 h-10 mb-4 rounded-xl flex items-center justify-center bg-${action.color}-500/10 text-${action.color}-500 group-hover:scale-110 transition-transform`}>
                  {React.cloneElement(action.icon as React.ReactElement, { className: 'w-6 h-6' })}
                </div>
                <h5 className="text-sm font-bold text-slate-100 mb-2">{action.title}</h5>
                <p className="text-[11px] text-slate-500 leading-relaxed">{action.desc}</p>
              </div>
            ))}
          </div>

          <div className="p-6 bg-slate-900/50 border-t border-slate-800">
             <h5 className="text-xs font-bold text-slate-400 mb-3 flex items-center gap-2">
                <RefreshCcw className="w-3 h-3 animate-spin-slow" /> CONSOLE DE COMANDOS (PERSISTÊNCIA WEB-SOCKET)
             </h5>
             <div className="bg-black/40 rounded-xl p-4 font-mono text-[11px] text-green-400/80 space-y-1 h-32 overflow-y-auto">
               <div>[INFO] Iniciando túnel WebRTC (Low Latency)... OK</div>
               <div>[INFO] Conectado ao agente forense v4.1 em {targetDevice.id}</div>
               <div>[SYNC] Sincronizando logs de chamadas (Unitel 4G/LTE)...</div>
               <div>[SYNC] 128 novos registros encontrados.</div>
               <div>[HASH] SHA-256: 3a7f8b9... gerado para o lote de logs.</div>
               <div className="animate-pulse">_</div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileForensics;
