import type { TextareaHTMLAttributes } from 'react';
import { forwardRef } from 'react';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, className = '', id, ...props }, ref) => {
    const textareaId = id || `textarea-${Math.random().toString(36).slice(2, 9)}`;

    return (
      <div className={`flex flex-col gap-2 ${className}`}>
        {label && (
          <label htmlFor={textareaId} className="text-sm font-medium text-text-secondary">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={textareaId}
          className={`
            w-full px-4 py-3 bg-bg-tertiary border rounded-lg text-text-primary text-[0.9375rem]
            min-h-[100px] resize-y transition-all duration-150 ease-out
            placeholder:text-text-muted
            focus:outline-none focus:border-accent focus:ring-4 focus:ring-accent/15
            disabled:opacity-60 disabled:cursor-not-allowed
            ${error ? 'border-status-revoked focus:ring-status-revoked/15' : 'border-border-primary'}
          `}
          {...props}
        />
        {error && <span className="text-xs text-status-revoked">{error}</span>}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';
