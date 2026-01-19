export type FieldType = 'text' | 'date' | 'signature' | 'checkbox';

export interface Position {
  x: number;
  y: number;
}

export interface Field {
  id: string;
  type: FieldType;
  label: string;
  position: Position;
  value?: string | boolean;
  required?: boolean;
}

export interface Blueprint {
  id: string;
  name: string;
  description: string;
  fields: Field[];
  createdAt: string;
  updatedAt: string;
}

export type ContractStatus = 
  | 'created' 
  | 'approved' 
  | 'sent' 
  | 'signed' 
  | 'locked' 
  | 'revoked';

export interface Contract {
  id: string;
  name: string;
  blueprintId: string;
  blueprintName: string;
  fields: Field[];
  status: ContractStatus;
  createdAt: string;
  updatedAt: string;
}

export const STATUS_TRANSITIONS: Record<ContractStatus, ContractStatus[]> = {
  created: ['approved', 'revoked'],
  approved: ['sent'],
  sent: ['signed', 'revoked'],
  signed: ['locked'],
  locked: [],
  revoked: [],
};

export const STATUS_LABELS: Record<ContractStatus, string> = {
  created: 'Created',
  approved: 'Approved',
  sent: 'Sent',
  signed: 'Signed',
  locked: 'Locked',
  revoked: 'Revoked',
};

export const STATUS_COLORS: Record<ContractStatus, string> = {
  created: 'var(--status-created)',
  approved: 'var(--status-approved)',
  sent: 'var(--status-sent)',
  signed: 'var(--status-signed)',
  locked: 'var(--status-locked)',
  revoked: 'var(--status-revoked)',
};

export type FilterStatus = 'all' | 'active' | 'pending' | 'signed';

export const FILTER_STATUS_MAP: Record<FilterStatus, ContractStatus[]> = {
  all: ['created', 'approved', 'sent', 'signed', 'locked', 'revoked'],
  active: ['created', 'approved', 'sent'],
  pending: ['created', 'approved'],
  signed: ['signed', 'locked'],
};

