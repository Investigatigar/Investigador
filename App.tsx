
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import CaseManagement from './components/CaseManagement';
import OSINTModule from './components/OSINTModule';
import MobileForensics from './components/MobileForensics';
import GeoLocation from './components/GeoLocation';
import ChainOfCustody from './components/ChainOfCustody';
import AuditLog from './components/AuditLog';
import { Case, CaseStatus } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [cases, setCases] = useState<Case[]>([
    { id: '1', title: 'Operação Multicaixa Limpa', category: 'BURLA_MULTICAIXA', province: 'Luanda', investigator: 'Inspector Santos', status: CaseStatus.URGENT, createdAt: '2024-05-20' },
    { id: '2', title: 'Busca de Menor Desaparecida', category: 'DESAPARECIDO', province: 'Benguela', investigator: 'Sub-Insp. Costa', status: CaseStatus.ACTIVE, createdAt: '2024-05-21' },
    { id: '3', title: 'Rede de Tráfico de Dados', category: 'CIBERCRIME', province: 'Huambo', investigator: 'Perito Silva', status: CaseStatus.PENDING, createdAt: '2024-05-18' }
  ]);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard cases={cases} />;
      case 'cases': return <CaseManagement cases={cases} />;
      case 'osint': return <OSINTModule />;
      case 'mobile': return <MobileForensics />;
      case 'geo': return <GeoLocation />;
      case 'custody': return <ChainOfCustody />;
      case 'audit': return <AuditLog />;
      default: return <Dashboard cases={cases} />;
    }
  };

  return (
    <div className="flex h-screen bg-[#0f172a] overflow-hidden">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="flex-1 flex flex-col min-w-0">
        <Header activeTab={activeTab} />
        <main className="flex-1 overflow-y-auto p-6 bg-[#0f172a]/50">
          <div className="max-w-7xl mx-auto space-y-6">
            {renderContent()}
          </div>
        </main>
        
        {/* Footer Legal Status Bar */}
        <footer className="h-8 bg-blue-900/20 border-t border-blue-900/30 px-4 flex items-center justify-between text-[10px] text-blue-400 font-medium">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
              CONFORMIDADE LEI 7/17 & 11/17 (ANGOLA)
            </span>
            <span>JURISDIÇÃO: PGR / SIC</span>
          </div>
          <div className="flex items-center gap-4">
            <span>TLS 1.3 ENCRYPTED</span>
            <span>AUTO-HASH SHA-256 ACTIVE</span>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default App;
