
export enum CaseStatus {
  ACTIVE = 'ATIVO',
  CLOSED = 'ARQUIVADO',
  PENDING = 'PENDENTE',
  URGENT = 'URGENTE'
}

export interface Case {
  id: string;
  title: string;
  category: 'BURLA_MULTICAIXA' | 'TRAFICO' | 'CIBERCRIME' | 'DESAPARECIDO';
  province: string;
  investigator: string;
  status: CaseStatus;
  createdAt: string;
}

export interface Evidence {
  id: string;
  filename: string;
  type: string;
  size: string;
  hash: string;
  timestamp: string;
  caseId: string;
}

export interface AuditLog {
  id: string;
  user: string;
  action: string;
  timestamp: string;
  blockHash: string;
}

export interface OSINTResult {
  source: string;
  content: string;
  relevance: number;
}
