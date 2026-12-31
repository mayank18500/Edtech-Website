import React, { useId } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';

export interface TabItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  badge?: string | number;
  disabled?: boolean;
  content: React.ReactNode;
}

export interface TabsProps {
  items: TabItem[];
  activeId: string;
  onChange: (id: string) => void;
  variant?: 'pill' | 'underline';
  className?: string;
}

export function Tabs({
  items,
  activeId,
  onChange,
  variant = 'pill',
  className,
}: TabsProps) {
  const layoutGroup = useId();
  const activeItem = items.find((item) => item.id === activeId) ?? items[0];

  return (
    <div className={cn('w-full', className)}>
      <div
        role="tablist"
        aria-orientation="horizontal"
        className={cn(
          'flex items-center overflow-x-auto max-w-full',
          variant === 'pill'
            ? 'inline-flex gap-1 rounded-[var(--radius-md)] bg-[var(--bg-surface-sunken)] p-1 border border-[var(--border-subtle)]'
            : 'gap-6 border-b border-[var(--border-default)]'
        )}
      >
        {items.map((item) => {
          const isActive = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              disabled={item.disabled}
              onClick={() => onChange(item.id)}
              className={cn(
                'relative inline-flex items-center gap-2 whitespace-nowrap text-[13.5px] font-medium transition-colors cursor-pointer shrink-0',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)]',
                'disabled:opacity-45 disabled:cursor-not-allowed',
                variant === 'pill'
                  ? 'min-h-[38px] px-3.5 rounded-[9px]'
                  : 'min-h-[44px] px-1 pb-3 -mb-px',
                isActive
                  ? 'text-[var(--text-primary)]'
                  : 'text-[var(--text-tertiary)] hover:text-[var(--text-primary)]'
              )}
            >
              {isActive && variant === 'pill' && (
                <motion.span
                  layoutId={`tab-pill-${layoutGroup}`}
                  transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                  className="absolute inset-0 rounded-[9px] bg-[var(--bg-surface)] shadow-[var(--shadow-sm)] border border-[var(--border-subtle)]"
                  aria-hidden="true"
                />
              )}
              {isActive && variant === 'underline' && (
                <motion.span
                  layoutId={`tab-underline-${layoutGroup}`}
                  transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                  className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-[var(--brand-primary)]"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10 inline-flex items-center gap-2">
                {item.icon}
                <span>{item.label}</span>
                {item.badge !== undefined && (
                  <span
                    className={cn(
                      'inline-flex items-center justify-center rounded-full px-1.5 py-0.5 text-[10.5px] font-semibold tabular-nums leading-none',
                      isActive
                        ? 'bg-[var(--brand-primary-soft)] text-[var(--brand-primary-text)]'
                        : 'bg-[var(--bg-surface-hover)] text-[var(--text-muted)]'
                    )}
                  >
                    {item.badge}
                  </span>
                )}
              </span>
            </button>
          );
        })}
      </div>

      {activeItem && (
        <motion.div
          key={activeItem.id}
          role="tabpanel"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4"
        >
          {activeItem.content}
        </motion.div>
      )}
    </div>
  );
}

