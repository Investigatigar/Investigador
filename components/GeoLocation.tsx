
import React from 'react';
import { MapPin, Navigation, Signal, Layers, Search } from 'lucide-react';

const GeoLocation: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1 bg-[#1e293b] border border-slate-800 rounded-3xl overflow-hidden relative shadow-2xl h-[600px]">
          {/* Simulated Map Background */}
          <div className="absolute inset-0 bg-[#0f172a] overflow-hidden">
             <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#334155 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/5 rounded-full blur-3xl"></div>
             
             {/* Map UI Elements */}
             <div className="absolute top-4 left-4 z-10 space-y-2">
               <div className="bg-slate-900/80 backdrop-blur-md border border-slate-700 p-2 rounded-xl flex items-center gap-2 shadow-xl">
                 <input type="text" placeholder="Coordenadas ou Localização..." className="bg-transparent border-none text-xs text-white px-2 focus:outline-none w-48" />
                 <Search className="w-4 h-4 text-slate-400" />
               </div>
               <div className="bg-slate-900/80 backdrop-blur-md border border-slate-700 p-2 rounded-xl flex flex-col gap-2">
                 <button className="p-1.5 bg-blue-600 text-white rounded-lg"><Layers className="w-4 h-4" /></button>
                 <button className="p-1.5 hover:bg-slate-800 text-slate-400 rounded-lg"><Navigation className="w-4 h-4" /></button>
               </div>
             </div>

             {/* Simulated Tracking Markers */}
             <div className="absolute top-[40%] left-[45%] group cursor-pointer">
                <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center animate-ping absolute -inset-0"></div>
                <div className="relative p-1 bg-blue-600 rounded-full border-2 border-white shadow-lg">
                  <MapPin className="w-4 h-4 text-white" />
                </div>
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 hidden group-hover:block whitespace-nowrap bg-slate-900 border border-slate-700 p-2 rounded-lg text-[10px] text-white z-20 shadow-2xl">
                   <p className="font-bold">SUSPEITO_001</p>
                   <p className="text-slate-400">Precisão: 8.5m (LUA-CELL-432)</p>
                </div>
             </div>
             
             {/* Triangulation Lines */}
             <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40">
               <line x1="20%" y1="30%" x2="45%" y2="40%" stroke="#3b82f6" strokeWidth="1" strokeDasharray="4" />
               <line x1="70%" y1="20%" x2="45%" y2="40%" stroke="#3b82f6" strokeWidth="1" strokeDasharray="4" />
               <circle cx="20%" cy="30%" r="4" fill="#3b82f6" />
               <circle cx="70%" cy="20%" r="4" fill="#3b82f6" />
             </svg>
          </div>

          <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
            <div className="bg-slate-900/90 backdrop-blur border border-slate-700 p-4 rounded-2xl flex items-center gap-6 shadow-2xl max-w-lg">
               <div className="flex items-center gap-3 pr-6 border-r border-slate-800">
                  <div className="w-10 h-10 bg-orange-500/20 rounded-xl flex items-center justify-center">
                    <Signal className="w-6 h-6 text-orange-500" />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Antena Unitel (Active)</p>
                    <p className="text-xs text-white font-mono">LUA-TORRE-BENFICA-04</p>
                  </div>
               </div>
               <div>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Última Atualização</p>
                  <p className="text-xs text-slate-200">Há 24 segundos (Tempo Real)</p>
               </div>
            </div>
            <div className="flex gap-2">
               <button className="bg-red-600 text-white px-6 py-2 rounded-xl text-sm font-bold shadow-lg shadow-red-500/20 hover:bg-red-500 transition-colors">
                 Cerca Virtual Geofence
               </button>
            </div>
          </div>
        </div>

        <div className="w-full lg:w-80 space-y-4">
           <div className="bg-[#1e293b] border border-slate-800 p-6 rounded-2xl">
              <h5 className="text-sm font-bold text-slate-100 mb-4">Dispositivos em Monitoramento</h5>
              <div className="space-y-3">
                {[
                  { name: 'Terminal AO-921', status: 'Rastreando', dist: '1.2km' },
                  { name: 'Terminal AO-112', status: 'Offline', dist: '8.4km' },
                  { name: 'Terminal AO-554', status: 'Rastreando', dist: '0.4km' },
                ].map((d, i) => (
                  <div key={i} className="p-3 bg-slate-900 rounded-xl border border-slate-800 flex items-center justify-between">
                    <div>
                      <p className="text-xs text-slate-100 font-medium">{d.name}</p>
                      <p className="text-[10px] text-slate-500">{d.dist} de proximidade</p>
                    </div>
                    <div className={`w-2 h-2 rounded-full ${d.status === 'Rastreando' ? 'bg-emerald-500 animate-pulse' : 'bg-slate-700'}`}></div>
                  </div>
                ))}
              </div>
           </div>

           <div className="bg-blue-900/20 border border-blue-800/30 p-6 rounded-2xl">
              <h5 className="text-xs font-bold text-blue-400 mb-2 uppercase tracking-widest">Tecnologia Triangulação</h5>
              <p className="text-[11px] text-blue-300/70 leading-relaxed mb-4">
                Utilizando o sistema de parceria com Unitel/Movicel para triangulação via RSSI e TOA (Time of Arrival).
              </p>
              <div className="h-1 bg-blue-900 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500 w-3/4 animate-shimmer"></div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default GeoLocation;
