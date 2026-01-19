import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
  icon?: ReactNode;
  loading?: boolean;
}

const variantStyles = {
  primary: 'bg-accent text-text-inverse hover:bg-accent-light hover:shadow-lg hover:shadow-accent/20 hover:-translate-y-0.5',
  secondary: 'bg-bg-tertiary text-text-primary border border-border-primary hover:bg-bg-elevated hover:border-text-muted',
  ghost: 'bg-transparent text-text-secondary hover:bg-bg-tertiary hover:text-text-primary',
  danger: 'bg-status-revoked text-white hover:bg-red-600 hover:shadow-lg hover:shadow-status-revoked/20',
};

const sizeStyles = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3.5 text-base',
};

export function Button({
  variant = 'primary',
  size = 'md',
  children,
  icon,
  loading,
  disabled,
  className = '',
  ...props
}: ButtonProps) {
  return (
    <button
      className={`
        inline-flex items-center justify-center gap-2 border-none rounded-lg font-medium
        transition-all duration-150 ease-out whitespace-nowrap relative overflow-hidden
        disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
        ${variantStyles[variant]}
        ${sizeStyles[size]}
        ${className}
      `}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <span className="w-4 h-4 border-2 border-current border-r-transparent rounded-full animate-spin" />
      )}
      {!loading && icon && <span className="flex items-center justify-center">{icon}</span>}
      <span className="relative z-10">{children}</span>
    </button>
  );
}
