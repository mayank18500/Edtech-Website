import { cn } from '@/lib/cn';

export interface DividerProps {
  label?: string;
  orientation?: 'horizontal' | 'vertical';
  className?: string;
}

export function Divider({ label, orientation = 'horizontal', className }: DividerProps) {
  if (orientation === 'vertical') {
    return (
      <span
        role="separator"
        aria-orientation="vertical"
        className={cn('inline-block w-px self-stretch bg-[var(--border-default)]', className)}
      />
    );
  }

  if (label) {
    return (
      <div role="separator" className={cn('flex items-center gap-3 w-full', className)}>
        <span className="h-px flex-1 bg-[var(--border-default)]" />
        <span className="type-overline text-[var(--text-muted)] shrink-0">{label}</span>
        <span className="h-px flex-1 bg-[var(--border-default)]" />
      </div>
    );
  }

  return <hr className={cn('w-full border-0 border-t border-[var(--border-default)]', className)} />;
}

