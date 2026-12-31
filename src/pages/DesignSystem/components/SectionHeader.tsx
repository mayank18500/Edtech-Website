import React from 'react';
import { TextReveal } from '@/design-system/animations';
import { cn } from '@/lib/cn';

interface SectionHeaderProps {
  index?: string;
  eyebrow: string;
  title: string;
  description: string;
  align?: 'left' | 'center';
  tone?: 'default' | 'inverse';
  className?: string;
  rightSlot?: React.ReactNode;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'default',
  className,
  rightSlot,
}: SectionHeaderProps) {
  const isCentered = align === 'center';
  const isInverse = tone === 'inverse';

  return (
    <div
      className={cn(
        'mb-10 md:mb-14',
        isCentered
          ? 'text-center flex flex-col items-center'
          : 'flex flex-col md:flex-row md:items-end justify-between gap-5',
        className
      )}
    >
      <div className={cn(isCentered ? 'max-w-[66ch]' : 'max-w-[62ch]')}>
        <span
          className={cn(
            'inline-flex items-center rounded-full px-3 py-1 type-overline mb-4 border',
            isInverse
              ? 'bg-white/10 border-white/15 text-[#C2B6F8]'
              : 'bg-[var(--bg-surface)] border-[var(--border-default)] text-[var(--brand-primary-text)] shadow-[var(--shadow-xs)]'
          )}
        >
          {eyebrow}
        </span>

        <TextReveal>
          <h2
            className={cn(
              'type-display-lg !text-[clamp(1.875rem,3.6vw,3rem)] !leading-[1.08]',
              isInverse ? 'text-[#F7F6F2]' : 'text-[var(--text-primary)]'
            )}
          >
            {title}
          </h2>
        </TextReveal>

        <p
          className={cn(
            'type-body-lg mt-4 leading-[1.6]',
            isInverse ? 'text-[#C3C8DB]' : 'text-[var(--text-secondary)]'
          )}
        >
          {description}
        </p>
      </div>

      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </div>
  );
}
