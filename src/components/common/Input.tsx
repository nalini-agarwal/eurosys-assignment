import type { InputHTMLAttributes } from 'react';
import { forwardRef } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, className = '', id, ...props }, ref) => {
    const inputId = id || `input-${Math.random().toString(36).slice(2, 9)}`;

    return (
      <div className={`flex flex-col gap-2 ${className}`}>
        {label && (
          <label htmlFor={inputId} className="text-sm font-medium text-text-secondary">
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={`
            w-full px-4 py-3 bg-bg-tertiary border rounded-lg text-text-primary text-[0.9375rem]
            transition-all duration-150 ease-out
            placeholder:text-text-muted
            focus:outline-none focus:border-accent focus:ring-4 focus:ring-accent/15
            disabled:opacity-60 disabled:cursor-not-allowed
            ${error ? 'border-status-revoked focus:ring-status-revoked/15' : 'border-border-primary'}
          `}
          {...props}
        />
        {hint && !error && <span className="text-xs text-text-muted">{hint}</span>}
        {error && <span className="text-xs text-status-revoked">{error}</span>}
      </div>
    );
  }
);

Input.displayName = 'Input';
