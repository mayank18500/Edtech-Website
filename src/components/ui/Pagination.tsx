import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/cn';
import { ICON_SIZES, ICON_STROKE_WIDTH } from '@/lib/icons';

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

export function Pagination({ currentPage, totalPages, onPageChange, className }: PaginationProps) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav
      aria-label="Pagination"
      className={cn('inline-flex items-center flex-wrap gap-1.5', className)}
    >
      <button
        type="button"
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage <= 1}
        aria-label="Previous page"
        className={cn(
          'inline-flex h-[40px] w-[40px] items-center justify-center rounded-[var(--radius-md)] border border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-secondary)]',
          'hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)] transition-colors cursor-pointer',
          'disabled:opacity-40 disabled:cursor-not-allowed'
        )}
      >
        <ChevronLeft size={ICON_SIZES.sm} strokeWidth={ICON_STROKE_WIDTH} />
      </button>

      {pages.map((page) => {
        const active = page === currentPage;
        return (
          <button
            key={page}
            type="button"
            onClick={() => onPageChange(page)}
            aria-current={active ? 'page' : undefined}
            className={cn(
              'inline-flex h-[40px] min-w-[40px] items-center justify-center rounded-[var(--radius-md)] px-2.5 text-[13.5px] font-medium tabular-nums transition-colors cursor-pointer',
              active
                ? 'bg-[var(--brand-primary)] text-white shadow-[var(--shadow-brand)] border border-transparent'
                : 'border border-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)]'
            )}
          >
            {page}
          </button>
        );
      })}

      <button
        type="button"
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage >= totalPages}
        aria-label="Next page"
        className={cn(
          'inline-flex h-[40px] w-[40px] items-center justify-center rounded-[var(--radius-md)] border border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-secondary)]',
          'hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)] transition-colors cursor-pointer',
          'disabled:opacity-40 disabled:cursor-not-allowed'
        )}
      >
        <ChevronRight size={ICON_SIZES.sm} strokeWidth={ICON_STROKE_WIDTH} />
      </button>
    </nav>
  );
}

