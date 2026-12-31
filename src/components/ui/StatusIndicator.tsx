import { cn } from '@/lib/cn';

export type StatusTone = 'operational' | 'active' | 'pending' | 'issue' | 'offline';

export interface StatusIndicatorProps {
  status: StatusTone;
  label: string;
  pulse?: boolean;
  className?: string;
}

const STATUS_DOT: Record<StatusTone, string> = {
  operational: 'bg-[var(--status-success)]',
  active: 'bg-[var(--brand-primary)]',
  pending: 'bg-[var(--status-warning)]',
  issue: 'bg-[var(--status-error)]',
  offline: 'bg-[var(--text-muted)]',
};

export function StatusIndicator({ status, label, pulse = false, className }: StatusIndicatorProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 text-[13px] font-medium text-[var(--text-secondary)]',
        className
      )}
    >
      <span className="relative inline-flex h-2.5 w-2.5 shrink-0 items-center justify-center">
        {pulse && (
          <span
            className={cn(
              'absolute inline-flex h-full w-full rounded-full opacity-55 animate-ping',
              STATUS_DOT[status]
            )}
            aria-hidden="true"
          />
        )}
        <span
          className={cn('relative inline-flex h-2 w-2 rounded-full', STATUS_DOT[status])}
          aria-hidden="true"
        />
      </span>
      <span>{label}</span>
    </span>
  );
}

