import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, TrendingDown, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/cn';
import { ICON_SIZES, ICON_STROKE_WIDTH } from '@/lib/icons';

/* Base Card */
export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  padding?: 'none' | 'sm' | 'md' | 'lg';
  interactive?: boolean;
  elevated?: boolean;
}

const PADDING_MAP = {
  none: 'p-0',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
} as const;

export function Card({
  className,
  padding = 'md',
  interactive = false,
  elevated = false,
  children,
  ...props
}: CardProps) {
  const classes = cn(
    'rounded-[var(--radius-xl)] border border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-primary)]',
    elevated ? 'shadow-[var(--shadow-md)]' : 'shadow-[var(--shadow-xs)]',
    interactive &&
      'transition-[border-color,box-shadow] duration-[var(--duration-fast)] ease-[var(--ease-standard)] hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-md)]',
    PADDING_MAP[padding],
    className
  );

  if (interactive) {
    return (
      <motion.div
        whileHover={{ y: -2 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className={classes}
        {...(props as React.ComponentPropsWithoutRef<typeof motion.div>)}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
}

/* Product Card Foundation (Structural Specimen — No Real Storefront Data) */
export interface ProductCardProps {
  badge?: React.ReactNode;
  mediaSlot: React.ReactNode;
  overline?: string;
  title: string;
  description: string;
  meta?: React.ReactNode;
  price?: string;
  priceNote?: string;
  action?: React.ReactNode;
  className?: string;
}

export function ProductCard({
  badge,
  mediaSlot,
  overline,
  title,
  description,
  meta,
  price,
  priceNote,
  action,
  className,
}: ProductCardProps) {
  return (
    <Card padding="none" interactive className={cn('group flex flex-col overflow-hidden rounded-[var(--radius-2xl)]', className)}>
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-surface-sunken)] border-b border-[var(--border-subtle)]">
        <div className="h-full w-full transition-transform duration-500 ease-[var(--ease-standard)] group-hover:scale-[1.05]">
          {mediaSlot}
        </div>
        {badge && <div className="absolute top-3.5 left-3.5 z-10">{badge}</div>}
      </div>

      <div className="flex flex-1 flex-col p-5">
        {overline && (
          <span className="type-overline text-[var(--brand-primary-text)] mb-1.5">{overline}</span>
        )}
        <h4 className="type-h4 text-[var(--text-primary)]">{title}</h4>
        <p className="type-body-sm text-[var(--text-secondary)] mt-1.5 line-clamp-2">
          {description}
        </p>

        {meta && <div className="mt-4">{meta}</div>}

        <div className="mt-auto pt-5 flex items-center justify-between gap-3 border-t border-[var(--border-subtle)] mt-5">
          {price !== undefined ? (
            <div className="flex flex-col">
              <span className="text-[19px] font-semibold tracking-[-0.02em] text-[var(--text-primary)] tabular-nums leading-none">
                {price}
              </span>
              {priceNote && (
                <span className="text-[11px] text-[var(--text-muted)] mt-1">{priceNote}</span>
              )}
            </div>
          ) : (
            <span />
          )}
          {action}
        </div>
      </div>
    </Card>
  );
}

/* Category Card Foundation */
export interface CategoryCardProps {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  countLabel?: string;
  accentColor?: 'violet' | 'emerald' | 'amber' | 'navy';
  onClick?: () => void;
  className?: string;
}

const CATEGORY_ACCENT = {
  violet: 'bg-[var(--brand-primary-soft)] text-[var(--brand-primary-text)] border-[var(--brand-primary-border)]',
  emerald: 'bg-[var(--status-success-soft)] text-[var(--status-success-text)] border-[var(--status-success-border)]',
  amber: 'bg-[var(--status-warning-soft)] text-[var(--status-warning-text)] border-[var(--status-warning-border)]',
  navy: 'bg-[var(--brand-secondary-soft)] text-[var(--brand-secondary-text)] border-[var(--border-default)]',
} as const;

export function CategoryCard({
  icon,
  title,
  subtitle,
  countLabel,
  accentColor = 'violet',
  onClick,
  className,
}: CategoryCardProps) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.99 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'group w-full text-left rounded-[var(--radius-xl)] border border-[var(--border-default)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-xs)] cursor-pointer',
        'transition-[border-color,box-shadow] duration-[var(--duration-fast)] hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-md)]',
        'focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--ring-focus)]',
        className
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className={cn(
            'inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] border',
            CATEGORY_ACCENT[accentColor]
          )}
        >
          {icon}
        </span>
        <ArrowUpRight
          size={ICON_SIZES.sm}
          strokeWidth={ICON_STROKE_WIDTH}
          className="text-[var(--text-muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--text-primary)]"
          aria-hidden="true"
        />
      </div>

      <h4 className="type-h4 mt-4 text-[var(--text-primary)]">{title}</h4>
      <p className="type-body-sm mt-1 text-[var(--text-secondary)]">{subtitle}</p>
      {countLabel && (
        <span className="mt-3.5 inline-block text-[12px] font-medium text-[var(--text-tertiary)] tabular-nums">
          {countLabel}
        </span>
      )}
    </motion.button>
  );
}

/* Feature Card Foundation */
export interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  tag?: React.ReactNode;
  className?: string;
}

export function FeatureCard({ icon, title, description, tag, className }: FeatureCardProps) {
  return (
    <Card padding="lg" className={cn('relative flex flex-col', className)}>
      <div className="flex items-center justify-between gap-3 mb-5">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-[var(--radius-lg)] bg-[var(--bg-surface-sunken)] border border-[var(--border-subtle)] text-[var(--brand-primary)]">
          {icon}
        </div>
        {tag}
      </div>
      <h4 className="type-h4 text-[var(--text-primary)]">{title}</h4>
      <p className="type-body-sm text-[var(--text-secondary)] mt-2">{description}</p>
    </Card>
  );
}

/* Information Card Foundation */
export interface InfoCardProps {
  tone?: 'neutral' | 'info' | 'success' | 'warning' | 'error';
  icon?: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
  className?: string;
}

const INFO_TONE_STYLES = {
  neutral: 'bg-[var(--bg-surface-subtle)] border-[var(--border-default)] text-[var(--text-primary)]',
  info: 'bg-[var(--status-info-soft)] border-[var(--status-info-border)] text-[var(--status-info-text)]',
  success:
    'bg-[var(--status-success-soft)] border-[var(--status-success-border)] text-[var(--status-success-text)]',
  warning:
    'bg-[var(--status-warning-soft)] border-[var(--status-warning-border)] text-[var(--status-warning-text)]',
  error: 'bg-[var(--status-error-soft)] border-[var(--status-error-border)] text-[var(--status-error-text)]',
} as const;

export function InfoCard({
  tone = 'neutral',
  icon,
  title,
  description,
  action,
  className,
}: InfoCardProps) {
  return (
    <div
      className={cn(
        'flex flex-col sm:flex-row sm:items-start gap-3.5 rounded-[var(--radius-lg)] border p-4 sm:p-5',
        INFO_TONE_STYLES[tone],
        className
      )}
    >
      {icon && <span className="shrink-0 mt-0.5">{icon}</span>}
      <div className="flex-1 min-w-0">
        <p className="text-[14px] font-semibold tracking-[-0.01em] text-[var(--text-primary)]">
          {title}
        </p>
        <p className="mt-1 text-[13.5px] leading-[1.55] text-[var(--text-secondary)]">
          {description}
        </p>
      </div>
      {action && <div className="shrink-0 mt-2 sm:mt-0">{action}</div>}
    </div>
  );
}

/* Statistics Card Foundation */
export interface StatCardProps {
  label: string;
  value: string;
  delta?: string;
  deltaDirection?: 'up' | 'down' | 'neutral';
  hint?: string;
  icon?: React.ReactNode;
  className?: string;
}

export function StatCard({
  label,
  value,
  delta,
  deltaDirection = 'up',
  hint,
  icon,
  className,
}: StatCardProps) {
  return (
    <Card padding="md" className={cn('flex flex-col', className)}>
      <div className="flex items-center justify-between gap-2">
        <span className="text-[13px] font-medium text-[var(--text-tertiary)]">{label}</span>
        {icon && <span className="text-[var(--text-muted)]">{icon}</span>}
      </div>

      <div className="mt-3 flex items-baseline gap-2.5 flex-wrap">
        <span className="text-[30px] font-semibold tracking-[-0.03em] leading-none text-[var(--text-primary)] tabular-nums">
          {value}
        </span>
        {delta && (
          <span
            className={cn(
              'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11.5px] font-medium tabular-nums',
              deltaDirection === 'up' &&
                'bg-[var(--status-success-soft)] text-[var(--status-success-text)]',
              deltaDirection === 'down' &&
                'bg-[var(--status-error-soft)] text-[var(--status-error-text)]',
              deltaDirection === 'neutral' &&
                'bg-[var(--bg-surface-sunken)] text-[var(--text-secondary)]'
            )}
          >
            {deltaDirection === 'up' && <TrendingUp size={12} strokeWidth={2} aria-hidden="true" />}
            {deltaDirection === 'down' && (
              <TrendingDown size={12} strokeWidth={2} aria-hidden="true" />
            )}
            {delta}
          </span>
        )}
      </div>

      {hint && <span className="mt-2.5 text-[12px] text-[var(--text-muted)]">{hint}</span>}
    </Card>
  );
}

/* Glass Surface Foundation */
export interface GlassSurfaceProps extends React.HTMLAttributes<HTMLDivElement> {
  padding?: 'sm' | 'md' | 'lg';
}

export function GlassSurface({ className, padding = 'md', children, ...props }: GlassSurfaceProps) {
  return (
    <div
      className={cn(
        'rounded-[var(--radius-xl)] border border-white/40 dark:border-white/10 backdrop-blur-xl shadow-[var(--shadow-md)]',
        'bg-[var(--bg-glass)]',
        PADDING_MAP[padding],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

