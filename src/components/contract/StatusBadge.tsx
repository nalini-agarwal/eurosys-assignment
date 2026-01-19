import type { ContractStatus } from '../../types';
import { STATUS_LABELS } from '../../types';
import { Badge } from '../common';

interface StatusBadgeProps {
  status: ContractStatus;
  size?: 'sm' | 'md';
}

const statusVariantMap: Record<ContractStatus, 'info' | 'success' | 'warning' | 'danger' | 'muted'> = {
  created: 'info',
  approved: 'success',
  sent: 'warning',
  signed: 'success',
  locked: 'muted',
  revoked: 'danger',
};

export function StatusBadge({ status, size = 'md' }: StatusBadgeProps) {
  return (
    <Badge variant={statusVariantMap[status]} size={size} dot>
      <span className="capitalize">{STATUS_LABELS[status]}</span>
    </Badge>
  );
}
