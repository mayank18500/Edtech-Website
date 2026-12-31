import React from 'react';
import { cn } from '@/lib/cn';

export interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center text-center rounded-[var(--radius-xl)] border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface-subtle)] px-6 py-12',
        className
      )}
    >
      <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-[var(--radius-lg)] bg-[var(--bg-surface)] border border-[var(--border-default)] text-[var(--text-tertiary)] shadow-[var(--shadow-sm)]">
        {icon}
      </div>
      <h4 className="type-h4 text-[var(--text-primary)]">{title}</h4>
      <p className="mt-1.5 max-w-[38ch] type-body-sm text-[var(--text-secondary)]">{description}</p>
      {action && <div className="mt-5 flex flex-wrap justify-center gap-2.5">{action}</div>}
    </div>
  );
}

