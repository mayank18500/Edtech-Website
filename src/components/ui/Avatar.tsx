import { cn } from '@/lib/cn';

export interface AvatarProps {
  src?: string;
  alt?: string;
  initials: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  tone?: 'navy' | 'violet' | 'emerald' | 'amber';
  status?: 'online' | 'away' | 'offline';
  className?: string;
}

const SIZE_CLASSES = {
  sm: 'h-8 w-8 text-[11px]',
  md: 'h-10 w-10 text-[13px]',
  lg: 'h-12 w-12 text-[15px]',
  xl: 'h-16 w-16 text-[19px]',
} as const;

const TONE_CLASSES = {
  navy: 'bg-[var(--brand-secondary)] text-[var(--text-inverse)]',
  violet: 'bg-[var(--brand-primary)] text-white',
  emerald: 'bg-[var(--status-success)] text-white',
  amber: 'bg-[var(--status-warning)] text-[#111426]',
} as const;

const STATUS_COLOR = {
  online: 'bg-[var(--status-success)]',
  away: 'bg-[var(--status-warning)]',
  offline: 'bg-[var(--text-muted)]',
} as const;

export function Avatar({
  src,
  alt,
  initials,
  size = 'md',
  tone = 'navy',
  status,
  className,
}: AvatarProps) {
  return (
    <span className={cn('relative inline-flex shrink-0 select-none', className)}>
      <span
        className={cn(
          'inline-flex items-center justify-center overflow-hidden rounded-full font-semibold tracking-[-0.02em] ring-2 ring-[var(--bg-surface)]',
          SIZE_CLASSES[size],
          !src && TONE_CLASSES[tone]
        )}
      >
        {src ? (
          <img src={src} alt={alt ?? initials} className="h-full w-full object-cover" />
        ) : (
          <span aria-label={alt ?? initials}>{initials}</span>
        )}
      </span>
      {status && (
        <span
          aria-label={`Status: ${status}`}
          className={cn(
            'absolute bottom-0 right-0 block rounded-full ring-2 ring-[var(--bg-surface)]',
            size === 'sm' ? 'h-2.5 w-2.5' : 'h-3 w-3',
            STATUS_COLOR[status]
          )}
        />
      )}
    </span>
  );
}

