import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '@/lib/cn';
import { dropdownVariants } from '@/design-system/animations';

export interface DropdownMenuItem {
  id: string;
  label: string;
  description?: string;
  icon?: React.ReactNode;
  danger?: boolean;
  disabled?: boolean;
  onSelect?: () => void;
}

export interface DropdownProps {
  trigger: React.ReactNode;
  items: DropdownMenuItem[];
  align?: 'left' | 'right';
  label?: string;
  className?: string;
}

export function Dropdown({
  trigger,
  items,
  align = 'left',
  label = 'Options menu',
  className,
}: DropdownProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [open]);

  return (
    <div ref={containerRef} className={cn('relative inline-flex', className)}>
      <div
        onClick={() => setOpen((prev) => !prev)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setOpen((prev) => !prev);
          }
        }}
        role="button"
        tabIndex={0}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={label}
        className="inline-flex cursor-pointer"
      >
        {trigger}
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            variants={dropdownVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className={cn(
              'absolute top-full mt-2 z-[var(--z-dropdown)] min-w-[230px] rounded-[var(--radius-lg)]',
              'border border-[var(--border-default)] bg-[var(--bg-surface-elevated)] p-1.5 shadow-[var(--shadow-lg)]',
              align === 'right' ? 'right-0' : 'left-0'
            )}
          >
            {items.map((item) => (
              <button
                key={item.id}
                type="button"
                role="menuitem"
                disabled={item.disabled}
                onClick={() => {
                  item.onSelect?.();
                  setOpen(false);
                }}
                className={cn(
                  'flex w-full min-h-[42px] items-start gap-2.5 rounded-[var(--radius-sm)] px-3 py-2 text-left text-[13.5px] transition-colors cursor-pointer',
                  'disabled:opacity-45 disabled:cursor-not-allowed',
                  item.danger
                    ? 'text-[var(--status-error-text)] hover:bg-[var(--status-error-soft)]'
                    : 'text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)]'
                )}
              >
                {item.icon && (
                  <span className="mt-0.5 shrink-0 opacity-80" aria-hidden="true">
                    {item.icon}
                  </span>
                )}
                <span className="flex flex-col min-w-0">
                  <span className="font-medium leading-tight">{item.label}</span>
                  {item.description && (
                    <span className="mt-0.5 text-[12px] text-[var(--text-tertiary)] leading-snug">
                      {item.description}
                    </span>
                  )}
                </span>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

