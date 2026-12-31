import React from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/cn';

export type BadgeVariant = 'neutral' | 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info';
export type BadgeSize = 'sm' | 'md';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: BadgeSize;
  dot?: boolean;
  icon?: React.ReactNode;
}

const BADGE_STYLES: Record<BadgeVariant, string> = {
  neutral:
    'bg-[var(--bg-surface-sunken)] text-[var(--text-secondary)] border-[var(--border-default)]',
  primary:
    'bg-[var(--brand-primary-soft)] text-[var(--brand-primary-text)] border-[var(--brand-primary-border)]',
  secondary:
    'bg-[var(--brand-secondary)] text-[var(--text-inverse)] border-transparent',
  success:
    'bg-[var(--status-success-soft)] text-[var(--status-success-text)] border-[var(--status-success-border)]',
  warning:
    'bg-[var(--status-warning-soft)] text-[var(--status-warning-text)] border-[var(--status-warning-border)]',
  error:
    'bg-[var(--status-error-soft)] text-[var(--status-error-text)] border-[var(--status-error-border)]',
  info:
    'bg-[var(--status-info-soft)] text-[var(--status-info-text)] border-[var(--status-info-border)]',
};

const DOT_STYLES: Record<BadgeVariant, string> = {
  neutral: 'bg-[var(--text-muted)]',
  primary: 'bg-[var(--brand-primary)]',
  secondary: 'bg-[var(--text-inverse)]',
  success: 'bg-[var(--status-success)]',
  warning: 'bg-[var(--status-warning)]',
  error: 'bg-[var(--status-error)]',
  info: 'bg-[var(--status-info)]',
};

export function Badge({
  variant = 'neutral',
  size = 'md',
  dot = false,
  icon,
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border font-medium whitespace-nowrap leading-none',
        size === 'sm' ? 'px-2 py-1 text-[11px]' : 'px-2.5 py-1 text-[12px]',
        BADGE_STYLES[variant],
        className
      )}
      {...props}
    >
      {dot && (
        <span
          className={cn('h-1.5 w-1.5 rounded-full shrink-0', DOT_STYLES[variant])}
          aria-hidden="true"
        />
      )}
      {icon && <span className="inline-flex shrink-0">{icon}</span>}
      {children}
    </span>
  );
}

export interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
  active?: boolean;
  onRemove?: () => void;
}

export function Tag({ active = false, onRemove, className, children, ...props }: TagProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border px-2.5 py-1.5 text-[12.5px] font-medium leading-none transition-colors',
        active
          ? 'bg-[var(--brand-primary-soft)] border-[var(--brand-primary-border)] text-[var(--brand-primary-text)]'
          : 'bg-[var(--bg-surface)] border-[var(--border-default)] text-[var(--text-secondary)]',
        className
      )}
      {...props}
    >
      <span>{children}</span>
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          aria-label={`Remove ${typeof children === 'string' ? children : 'tag'}`}
          className="inline-flex h-4 w-4 items-center justify-center rounded-full hover:bg-black/10 dark:hover:bg-white/10 transition-colors cursor-pointer"
        >
          <X size={11} strokeWidth={2.25} />
        </button>
      )}
    </span>
  );
}

