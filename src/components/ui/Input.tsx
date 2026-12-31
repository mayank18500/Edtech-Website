import React, { useId, useState } from 'react';
import { AlertCircle, CheckCircle2, Eye, EyeOff, Mail, Search, X } from 'lucide-react';
import { cn } from '@/lib/cn';
import { ICON_SIZES, ICON_STROKE_WIDTH } from '@/lib/icons';

export type FieldState = 'default' | 'error' | 'success';

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  hint?: string;
  error?: string;
  success?: string;
  state?: FieldState;
  leftIcon?: React.ReactNode;
  rightElement?: React.ReactNode;
  clearable?: boolean;
  onClear?: () => void;
}

function resolveState(state?: FieldState, error?: string, success?: string): FieldState {
  if (state) return state;
  if (error) return 'error';
  if (success) return 'success';
  return 'default';
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      hint,
      error,
      success,
      state,
      leftIcon,
      rightElement,
      clearable,
      onClear,
      className,
      id,
      disabled,
      value,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const messageId = `${inputId}-message`;
    const resolvedState = resolveState(state, error, success);
    const hasValue = value !== undefined && String(value).length > 0;

    return (
      <div className="flex flex-col gap-1.5 w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="text-[13px] font-medium text-[var(--text-primary)] tracking-[-0.005em]"
          >
            {label}
            {props.required && (
              <span className="ml-0.5 text-[var(--status-error)]" aria-hidden="true">
                *
              </span>
            )}
          </label>
        )}

        <div className="relative flex items-center">
          {leftIcon && (
            <span
              className="pointer-events-none absolute left-3.5 inline-flex items-center text-[var(--text-muted)]"
              aria-hidden="true"
            >
              {leftIcon}
            </span>
          )}

          <input
            ref={ref}
            id={inputId}
            disabled={disabled}
            value={value}
            aria-invalid={resolvedState === 'error' || undefined}
            aria-describedby={error || success || hint ? messageId : undefined}
            className={cn(
              'w-full min-h-[44px] rounded-[var(--radius-md)] border bg-[var(--bg-surface)] px-3.5 text-[14px] text-[var(--text-primary)]',
              'placeholder:text-[var(--text-muted)] shadow-[var(--shadow-xs)]',
              'transition-[border-color,box-shadow,background-color] duration-[var(--duration-micro)] ease-[var(--ease-standard)]',
              'hover:border-[var(--border-strong)]',
              'focus:outline-none focus:ring-4',
              'disabled:cursor-not-allowed disabled:opacity-60 disabled:bg-[var(--bg-surface-sunken)]',
              leftIcon && 'pl-10',
              (rightElement || clearable || resolvedState !== 'default') && 'pr-10',
              resolvedState === 'error' &&
                'border-[var(--status-error)] focus:border-[var(--status-error)] focus:ring-[color:var(--status-error-soft)]',
              resolvedState === 'success' &&
                'border-[var(--status-success)] focus:border-[var(--status-success)] focus:ring-[color:var(--status-success-soft)]',
              resolvedState === 'default' &&
                'border-[var(--border-default)] focus:border-[var(--border-focus)] focus:ring-[var(--ring-focus)]',
              className
            )}
            {...props}
          />

          <div className="absolute right-2.5 inline-flex items-center gap-1">
            {clearable && hasValue && !disabled && (
              <button
                type="button"
                onClick={onClear}
                aria-label="Clear input"
                className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[var(--text-muted)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
              >
                <X size={14} strokeWidth={ICON_STROKE_WIDTH} />
              </button>
            )}
            {rightElement}
            {!rightElement && resolvedState === 'error' && (
              <AlertCircle
                size={ICON_SIZES.sm}
                strokeWidth={ICON_STROKE_WIDTH}
                className="text-[var(--status-error)] mr-1"
                aria-hidden="true"
              />
            )}
            {!rightElement && resolvedState === 'success' && (
              <CheckCircle2
                size={ICON_SIZES.sm}
                strokeWidth={ICON_STROKE_WIDTH}
                className="text-[var(--status-success)] mr-1"
                aria-hidden="true"
              />
            )}
          </div>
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
Input.displayName = 'Input';

export const SearchInput = React.forwardRef<HTMLInputElement, InputProps>(
  ({ placeholder = 'Search design tokens or components...', ...props }, ref) => (
    <Input
      ref={ref}
      type="search"
      placeholder={placeholder}
      leftIcon={<Search size={ICON_SIZES.sm} strokeWidth={ICON_STROKE_WIDTH} />}
      {...props}
    />
  )
);
SearchInput.displayName = 'SearchInput';

export const EmailInput = React.forwardRef<HTMLInputElement, InputProps>(
  ({ placeholder = 'student@example.com', ...props }, ref) => (
    <Input
      ref={ref}
      type="email"
      autoComplete="email"
      placeholder={placeholder}
      leftIcon={<Mail size={ICON_SIZES.sm} strokeWidth={ICON_STROKE_WIDTH} />}
      {...props}
    />
  )
);
EmailInput.displayName = 'EmailInput';

export const PasswordInput = React.forwardRef<HTMLInputElement, InputProps>(
  ({ placeholder = 'Enter password', ...props }, ref) => {
    const [visible, setVisible] = useState(false);

    return (
      <Input
        ref={ref}
        type={visible ? 'text' : 'password'}
        placeholder={placeholder}
        rightElement={
          <button
            type="button"
            onClick={() => setVisible((prev) => !prev)}
            aria-label={visible ? 'Hide password' : 'Show password'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] text-[var(--text-muted)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
          >
            {visible ? (
              <EyeOff size={ICON_SIZES.sm} strokeWidth={ICON_STROKE_WIDTH} />
            ) : (
              <Eye size={ICON_SIZES.sm} strokeWidth={ICON_STROKE_WIDTH} />
            )}
          </button>
        }
        {...props}
      />
    );
  }
);
PasswordInput.displayName = 'PasswordInput';

