
import React from 'react';
import { 
  Shield, 
  Search, 
  Smartphone, 
  MapPin, 
  Lock, 
  FileText, 
  Activity, 
  AlertCircle,
  Database,
  Link,
  Cpu,
  Hash
} from 'lucide-react';

export const PROVINCES = [
  "Luanda", "Bengo", "Benguela", "Bié", "Cabinda", "Cunene", "Huambo", "Huíla", 
  "Kuando Kubango", "Kwanza Norte", "Kwanza Sul", "Lunda Norte", "Lunda Sul", 
  "Malanje", "Moxico", "Namibe", "Uíge", "Zaire"
];

export const NAV_ITEMS = [
  { id: 'dashboard', label: 'Painel Geral', icon: <Activity className="w-5 h-5" /> },
  { id: 'cases', label: 'Gestão de Casos', icon: <FileText className="w-5 h-5" /> },
  { id: 'osint', label: 'Módulo OSINT', icon: <Search className="w-5 h-5" /> },
  { id: 'mobile', label: 'Perícia Móvel (MDM)', icon: <Smartphone className="w-5 h-5" /> },
  { id: 'geo', label: 'Geolocalização', icon: <MapPin className="w-5 h-5" /> },
  { id: 'custody', label: 'Cadeia de Custódia', icon: <Hash className="w-5 h-5" /> },
  { id: 'audit', label: 'Audit Log (Blockchain)', icon: <Lock className="w-5 h-5" /> }
];
