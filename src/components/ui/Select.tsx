import React, { useId } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/cn';
import { ICON_SIZES, ICON_STROKE_WIDTH } from '@/lib/icons';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  hint?: string;
  error?: string;
  success?: string;
  placeholder?: string;
  options: SelectOption[];
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, hint, error, success, placeholder, options, className, id, disabled, ...props }, ref) => {
    const generatedId = useId();
    const selectId = id ?? generatedId;
    const messageId = `${selectId}-message`;

    return (
      <div className="flex flex-col gap-1.5 w-full">
        {label && (
          <label
            htmlFor={selectId}
            className="text-[13px] font-medium text-[var(--text-primary)] tracking-[-0.005em]"
          >
            {label}
          </label>
        )}

        <div className="relative flex items-center">
          <select
            ref={ref}
            id={selectId}
            disabled={disabled}
            aria-invalid={Boolean(error) || undefined}
            aria-describedby={error || success || hint ? messageId : undefined}
            className={cn(
              'w-full min-h-[44px] appearance-none rounded-[var(--radius-md)] border bg-[var(--bg-surface)] px-3.5 pr-10 text-[14px] text-[var(--text-primary)]',
              'shadow-[var(--shadow-xs)] cursor-pointer',
              'transition-[border-color,box-shadow] duration-[var(--duration-micro)] ease-[var(--ease-standard)]',
              'hover:border-[var(--border-strong)] focus:outline-none focus:ring-4',
              'disabled:cursor-not-allowed disabled:opacity-60 disabled:bg-[var(--bg-surface-sunken)]',
              error
                ? 'border-[var(--status-error)] focus:border-[var(--status-error)] focus:ring-[var(--status-error-soft)]'
                : success
                  ? 'border-[var(--status-success)] focus:border-[var(--status-success)] focus:ring-[var(--status-success-soft)]'
                  : 'border-[var(--border-default)] focus:border-[var(--border-focus)] focus:ring-[var(--ring-focus)]',
              className
            )}
            {...props}
          >
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {options.map((opt) => (
              <option key={opt.value} value={opt.value} disabled={opt.disabled}>
                {opt.label}
              </option>
            ))}
          </select>

          <ChevronDown
            size={ICON_SIZES.sm}
            strokeWidth={ICON_STROKE_WIDTH}
            className="pointer-events-none absolute right-3.5 text-[var(--text-muted)]"
            aria-hidden="true"
          />
        </div>

        {(error || success || hint) && (
          <p
            id={messageId}
            className={cn(
              'text-[12px] leading-[1.4]',
              error
                ? 'text-[var(--status-error-text)]'
                : success
                  ? 'text-[var(--status-success-text)]'
                  : 'text-[var(--text-tertiary)]'
            )}
          >
            {error ?? success ?? hint}
          </p>
        )}
      </div>
    );
  }
);
Select.displayName = 'Select';

