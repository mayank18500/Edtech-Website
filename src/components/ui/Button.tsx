import React from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/cn';
import { ICON_SIZES, ICON_STROKE_WIDTH } from '@/lib/icons';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive';
export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  loadingText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--brand-primary)] text-[var(--text-on-brand)] border border-transparent shadow-[var(--shadow-brand)] hover:bg-[var(--brand-primary-hover)] active:bg-[var(--brand-primary-active)]',
  secondary:
    'bg-[var(--brand-secondary)] text-[var(--text-inverse)] border border-transparent shadow-[var(--shadow-sm)] hover:bg-[var(--brand-secondary-hover)] active:bg-[var(--brand-secondary-active)]',
  outline:
    'bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-default)] shadow-[var(--shadow-xs)] hover:bg-[var(--bg-surface-hover)] hover:border-[var(--border-strong)] active:bg-[var(--bg-surface-sunken)]',
  ghost:
    'bg-transparent text-[var(--text-primary)] border border-transparent hover:bg-[var(--bg-surface-hover)] active:bg-[var(--bg-surface-sunken)]',
  destructive:
    'bg-[var(--status-error)] text-white border border-transparent shadow-[var(--shadow-xs)] hover:bg-[var(--status-error-hover)] active:opacity-90',
};

const SIZE_STYLES: Record<ButtonSize, string> = {
  sm: 'min-h-[38px] px-3.5 text-[13px] gap-1.5 rounded-[var(--radius-sm)]',
  md: 'min-h-[44px] px-5 text-[14px] gap-2 rounded-[var(--radius-md)]',
  lg: 'min-h-[50px] px-6 text-[15px] gap-2.5 rounded-[var(--radius-md)]',
  icon: 'h-[44px] w-[44px] p-0 rounded-[var(--radius-md)] shrink-0',
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      loading = false,
      loadingText,
      leftIcon,
      rightIcon,
      fullWidth = false,
      disabled,
      type = 'button',
      children,
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || loading;

    return (
      <motion.button
        ref={ref}
        type={type}
        disabled={isDisabled}
        aria-busy={loading || undefined}
        whileHover={isDisabled ? undefined : { y: -1.5 }}
        whileTap={isDisabled ? undefined : { scale: 0.97, y: 0 }}
        transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          'inline-flex items-center justify-center font-medium tracking-[-0.005em] whitespace-nowrap select-none cursor-pointer',
          'transition-[background-color,border-color,box-shadow,color] duration-[var(--duration-micro)] ease-[var(--ease-standard)]',
          'focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--ring-focus)] focus-visible:border-[var(--border-focus)]',
          'disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none disabled:pointer-events-none',
          VARIANT_STYLES[variant],
          SIZE_STYLES[size],
          fullWidth && 'w-full',
          className
        )}
        {...(props as React.ComponentPropsWithoutRef<typeof motion.button>)}
      >
        {loading ? (
          <>
            <Loader2
              size={size === 'sm' ? ICON_SIZES.sm : ICON_SIZES.sm}
              strokeWidth={ICON_STROKE_WIDTH}
              className="animate-spin shrink-0"
              aria-hidden="true"
            />
            {size !== 'icon' && <span>{loadingText ?? children}</span>}
          </>
        ) : (
          <>
            {leftIcon && <span className="inline-flex shrink-0">{leftIcon}</span>}
            {children}
            {rightIcon && <span className="inline-flex shrink-0">{rightIcon}</span>}
          </>
        )}
      </motion.button>
    );
  }
);

Button.displayName = 'Button';

