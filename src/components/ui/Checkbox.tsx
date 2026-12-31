import React, { useId } from 'react';
import { Check, Minus } from 'lucide-react';
import { cn } from '@/lib/cn';

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  description?: string;
  indeterminate?: boolean;
  error?: string;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, description, indeterminate = false, error, className, id, disabled, checked, ...props }, ref) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;

    return (
      <div className={cn('flex flex-col gap-1', className)}>
        <label
          htmlFor={inputId}
          className={cn(
            'group inline-flex items-start gap-3 min-h-[32px] select-none',
            disabled ? 'cursor-not-allowed opacity-55' : 'cursor-pointer'
          )}
        >
          <span className="relative mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center">
            <input
              ref={ref}
              id={inputId}
              type="checkbox"
              checked={checked}
              disabled={disabled}
              aria-invalid={Boolean(error) || undefined}
              className="peer sr-only"
              {...props}
            />
            <span
              className={cn(
                'flex h-5 w-5 items-center justify-center rounded-[6px] border bg-[var(--bg-surface)] transition-all duration-[var(--duration-micro)] ease-[var(--ease-standard)]',
                'peer-focus-visible:ring-4 peer-focus-visible:ring-[var(--ring-focus)] peer-focus-visible:border-[var(--border-focus)]',
                error
                  ? 'border-[var(--status-error)]'
                  : 'border-[var(--border-strong)] group-hover:border-[var(--brand-primary)]',
                (checked || indeterminate) &&
                  'border-[var(--brand-primary)] bg-[var(--brand-primary)] text-white shadow-[var(--shadow-xs)]'
              )}
            >
              {indeterminate ? (
                <Minus size={13} strokeWidth={2.5} aria-hidden="true" />
              ) : checked ? (
                <Check size={13} strokeWidth={2.5} aria-hidden="true" />
              ) : null}
            </span>
          </span>

          {(label || description) && (
            <span className="flex flex-col">
              {label && (
                <span className="text-[14px] font-medium leading-[1.35] text-[var(--text-primary)]">
                  {label}
                </span>
              )}
              {description && (
                <span className="mt-0.5 text-[12.5px] leading-[1.45] text-[var(--text-tertiary)]">
                  {description}
                </span>
              )}
            </span>
          )}
        </label>
        {error && (
          <p className="pl-8 text-[12px] text-[var(--status-error-text)]">{error}</p>
        )}
      </div>
    );
  }
);
Checkbox.displayName = 'Checkbox';

