import React, { useId } from 'react';
import { cn } from '@/lib/cn';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?: string;
  error?: string;
  success?: string;
  showCount?: boolean;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      label,
      hint,
      error,
      success,
      showCount = false,
      maxLength,
      value,
      className,
      id,
      rows = 4,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const areaId = id ?? generatedId;
    const messageId = `${areaId}-message`;
    const length = typeof value === 'string' ? value.length : 0;

    return (
      <div className="flex flex-col gap-1.5 w-full">
        {label && (
          <div className="flex items-center justify-between">
            <label
              htmlFor={areaId}
              className="text-[13px] font-medium text-[var(--text-primary)] tracking-[-0.005em]"
            >
              {label}
            </label>
            {showCount && (
              <span className="text-[12px] text-[var(--text-muted)] tabular-nums">
                {length}
                {maxLength ? ` / ${maxLength}` : ''}
              </span>
            )}
          </div>
        )}

        <textarea
          ref={ref}
          id={areaId}
          rows={rows}
          value={value}
          maxLength={maxLength}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={error || success || hint ? messageId : undefined}
          className={cn(
            'w-full min-h-[104px] rounded-[var(--radius-md)] border bg-[var(--bg-surface)] px-3.5 py-3 text-[14px] leading-[1.55] text-[var(--text-primary)]',
            'placeholder:text-[var(--text-muted)] shadow-[var(--shadow-xs)] resize-y',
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
        />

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
Textarea.displayName = 'Textarea';

