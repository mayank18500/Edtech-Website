import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/cn';
import { ICON_SIZES, ICON_STROKE_WIDTH } from '@/lib/icons';

export interface AccordionItem {
  id: string;
  title: string;
  subtitle?: string;
  content: React.ReactNode;
}

export interface AccordionProps {
  items: AccordionItem[];
  multiple?: boolean;
  defaultOpenIds?: string[];
  className?: string;
}

export function Accordion({
  items,
  multiple = false,
  defaultOpenIds = [],
  className,
}: AccordionProps) {
  const [openIds, setOpenIds] = useState<string[]>(defaultOpenIds);

  const toggle = (id: string) => {
    setOpenIds((prev) => {
      const exists = prev.includes(id);
      if (exists) return prev.filter((item) => item !== id);
      return multiple ? [...prev, id] : [id];
    });
  };

  return (
    <div
      className={cn(
        'divide-y divide-[var(--border-default)] rounded-[var(--radius-xl)] border border-[var(--border-default)] bg-[var(--bg-surface)] overflow-hidden',
        className
      )}
    >
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        return (
          <div key={item.id}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => toggle(item.id)}
              className={cn(
                'flex w-full min-h-[56px] items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer',
                'transition-colors hover:bg-[var(--bg-surface-subtle)]',
                'focus-visible:outline-none focus-visible:ring-inset focus-visible:ring-2 focus-visible:ring-[var(--border-focus)]'
              )}
            >
              <div className="min-w-0">
                <p className="text-[14.5px] font-medium text-[var(--text-primary)] tracking-[-0.01em]">
                  {item.title}
                </p>
                {item.subtitle && (
                  <p className="mt-0.5 text-[12.5px] text-[var(--text-tertiary)]">
                    {item.subtitle}
                  </p>
                )}
              </div>
              <motion.span
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="shrink-0 text-[var(--text-muted)]"
                aria-hidden="true"
              >
                <ChevronDown size={ICON_SIZES.md} strokeWidth={ICON_STROKE_WIDTH} />
              </motion.span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="px-5 pb-5 pt-0.5 text-[14px] leading-[1.6] text-[var(--text-secondary)]">
                    {item.content}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

