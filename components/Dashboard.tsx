
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Case } from '../types';
// Added Activity to the lucide-react imports to fix the error on line 40
import { TrendingUp, Users, AlertTriangle, FileCheck, Activity } from 'lucide-react';

const data = [
  { name: 'Jan', casos: 40 },
  { name: 'Fev', casos: 30 },
  { name: 'Mar', casos: 65 },
  { name: 'Abr', casos: 45 },
  { name: 'Mai', casos: 90 },
  { name: 'Jun', casos: 70 },
];

const StatCard = ({ title, value, icon, color, trend }: any) => (
  <div className="bg-[#1e293b] border border-slate-800 p-6 rounded-2xl shadow-sm">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm font-medium text-slate-400 mb-1">{title}</p>
        <h3 className="text-2xl font-bold text-slate-100">{value}</h3>
        {trend && (
          <p className={`text-[10px] mt-2 flex items-center gap-1 ${trend > 0 ? 'text-green-400' : 'text-red-400'}`}>
            <TrendingUp className="w-3 h-3" />
            {trend > 0 ? '+' : ''}{trend}% em relação ao mês anterior
          </p>
        )}
      </div>
      <div className={`p-3 rounded-xl ${color} bg-opacity-10`}>
        {React.cloneElement(icon, { className: `w-6 h-6 ${color.replace('bg-', 'text-')}` })}
      </div>
    </div>
  </div>
);

const Dashboard: React.FC<{ cases: Case[] }> = ({ cases }) => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Fixed: Activity icon now properly imported */}
        <StatCard title="Casos Ativos" value={cases.length} icon={<Activity />} color="bg-blue-500" trend={12} />
        <StatCard title="Suspeitos Monitorados" value="124" icon={<Users />} color="bg-purple-500" trend={5} />
        <StatCard title="Alertas Críticos" value="8" icon={<AlertTriangle />} color="bg-orange-500" trend={-2} />
        <StatCard title="Provas Certificadas" value="1,452" icon={<FileCheck />} color="bg-emerald-500" trend={24} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[#1e293b] border border-slate-800 p-6 rounded-2xl">
          <div className="flex items-center justify-between mb-6">
            <h4 className="font-semibold text-slate-100">Tendência de Crimes Informáticos (Angola)</h4>
            <select className="bg-slate-900 border border-slate-700 text-xs rounded-lg px-2 py-1 text-slate-400">
              <option>Últimos 6 meses</option>
              <option>Este ano</option>
            </select>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorCasos" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                  itemStyle={{ color: '#f8fafc' }}
                />
                <Area type="monotone" dataKey="casos" stroke="#3b82f6" fillOpacity={1} fill="url(#colorCasos)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-[#1e293b] border border-slate-800 p-6 rounded-2xl">
          <h4 className="font-semibold text-slate-100 mb-6">Distribuição Geográfica (Focos Criminais)</h4>
          <div className="h-72 flex items-center justify-center">
             {/* Simulated Map / Bar chart for provinces */}
             <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[
                { name: 'Luanda', val: 85 },
                { name: 'Benguela', val: 45 },
                { name: 'Huambo', val: 32 },
                { name: 'Cabinda', val: 18 },
                { name: 'Namibe', val: 12 },
              ]}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{ fill: '#334155' }}
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                />
                <Bar dataKey="val" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-[#1e293b] border border-slate-800 rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-slate-800">
          <h4 className="font-semibold text-slate-100">Casos Críticos Recentes</h4>
        </div>
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-800/50 text-slate-400 text-xs uppercase tracking-wider">
              <th className="px-6 py-4 font-medium">ID do Caso</th>
              <th className="px-6 py-4 font-medium">Título</th>
              <th className="px-6 py-4 font-medium">Província</th>
              <th className="px-6 py-4 font-medium">Status</th>
              <th className="px-6 py-4 font-medium">Ação</th>
            </tr>
          </thead>
          <tbody className="text-sm text-slate-300 divide-y divide-slate-800">
            {cases.slice(0, 5).map(c => (
              <tr key={c.id} className="hover:bg-slate-800/30 transition-colors">
                <td className="px-6 py-4 font-mono">#{c.id.padStart(4, '0')}</td>
                <td className="px-6 py-4 font-medium">{c.title}</td>
                <td className="px-6 py-4">{c.province}</td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                    c.status === 'URGENTE' ? 'bg-red-500/10 text-red-500' : 'bg-blue-500/10 text-blue-500'
                  }`}>
                    {c.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <button className="text-blue-400 hover:underline">Ver Detalhes</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;
