import type { ReactNode } from 'react';

interface BadgeProps {
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info' | 'muted';
  size?: 'sm' | 'md';
  children: ReactNode;
  dot?: boolean;
}

const variantStyles = {
  default: 'bg-bg-tertiary text-text-secondary',
  success: 'bg-status-approved/15 text-status-approved',
  warning: 'bg-accent/15 text-accent',
  danger: 'bg-status-revoked/15 text-status-revoked',
  info: 'bg-status-created/15 text-status-created',
  muted: 'bg-bg-tertiary text-text-muted',
};

const sizeStyles = {
  sm: 'px-2 py-0.5 text-[0.6875rem] uppercase tracking-wide',
  md: 'px-3 py-1 text-xs',
};

export function Badge({ variant = 'default', size = 'md', children, dot }: BadgeProps) {
  return (
    <span className={`inline-flex items-center gap-1.5 font-medium rounded-full whitespace-nowrap ${variantStyles[variant]} ${sizeStyles[size]}`}>
      {dot && <span className="w-1.5 h-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}
