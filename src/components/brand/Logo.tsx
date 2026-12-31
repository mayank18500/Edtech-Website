import { cn } from '@/lib/cn';

export interface LogoProps {
  /** Lockup variant */
  variant?: 'full' | 'mark' | 'wordmark';
  /** Visual surface treatment */
  tone?: 'auto' | 'light' | 'dark' | 'mono';
  /** Relative size */
  size?: 'sm' | 'md' | 'lg' | 'xl';
  /** Optional subtitle/tagline under wordmark */
  showTagline?: boolean;
  className?: string;
}

const SIZE_MAP = {
  sm: { mark: 28, title: 'text-[14px]', tag: 'text-[10px]', gap: 'gap-2' },
  md: { mark: 34, title: 'text-[16px]', tag: 'text-[11px]', gap: 'gap-2.5' },
  lg: { mark: 44, title: 'text-[20px]', tag: 'text-[12px]', gap: 'gap-3' },
  xl: { mark: 56, title: 'text-[26px]', tag: 'text-[13px]', gap: 'gap-3.5' },
} as const;

/**
 * NIOS Study Store geometric brand mark.
 * Represents two open, modular learning pages ascending with clarity —
 * deliberately editorial and independent (no government emblems or seals).
 */
export function BrandMark({
  size = 34,
  tone = 'auto',
  className,
}: {
  size?: number;
  tone?: 'auto' | 'light' | 'dark' | 'mono';
  className?: string;
}) {
  const isMono = tone === 'mono';
  const bgFill =
    tone === 'dark'
      ? '#111426'
      : tone === 'light'
        ? '#F7F6F2'
        : isMono
          ? 'currentColor'
          : 'var(--brand-secondary)';

  const primaryStroke =
    tone === 'light'
      ? '#111426'
      : tone === 'dark'
        ? '#F7F6F2'
        : isMono
          ? 'var(--bg-canvas)'
          : 'var(--bg-canvas)';

  const accentFill = isMono ? 'var(--bg-canvas)' : '#7358EB';
  const sparkFill = isMono ? 'var(--bg-canvas)' : '#20B99A';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn('shrink-0', className)}
    >
      <rect width="40" height="40" rx="11" fill={bgFill} />
      {/* Left ascending page plane */}
      <path
        d="M11 26.5V15.5C11 14.3954 11.8954 13.5 13 13.5H17.5C18.8807 13.5 20 14.6193 20 16V28C20 27.1716 19.3284 26.5 18.5 26.5H11Z"
        stroke={primaryStroke}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Right structured violet layer */}
      <path
        d="M20 16C20 14.6193 21.1193 13.5 22.5 13.5H27C28.1046 13.5 29 14.3954 29 15.5V26.5H21.5C20.6716 26.5 20 27.1716 20 28V16Z"
        fill={accentFill}
        fillOpacity={isMono ? 0.85 : 1}
      />
      {/* Subtle emerald clarity node */}
      <circle cx="24.5" cy="19.5" r="1.8" fill={sparkFill} />
      {/* Editorial base spine */}
      <path
        d="M12.5 29.5H27.5"
        stroke={primaryStroke}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeOpacity={0.45}
      />
    </svg>
  );
}

export function Logo({
  variant = 'full',
  tone = 'auto',
  size = 'md',
  showTagline = false,
  className,
}: LogoProps) {
  const dims = SIZE_MAP[size];

  const textColor =
    tone === 'dark'
      ? 'text-[#111426]'
      : tone === 'light'
        ? 'text-[#F7F6F2]'
        : 'text-[var(--text-primary)]';

  const subColor =
    tone === 'dark'
      ? 'text-[#3D456B]'
      : tone === 'light'
        ? 'text-[#C3C8DB]'
        : 'text-[var(--text-tertiary)]';

  return (
    <span className={cn('inline-flex items-center select-none', dims.gap, className)}>
      {variant !== 'wordmark' && (
        <BrandMark
          size={dims.mark}
          tone={tone === 'dark' ? 'dark' : tone === 'light' ? 'light' : tone}
        />
      )}
      {variant !== 'mark' && (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              'font-semibold tracking-[-0.03em] whitespace-nowrap',
              dims.title,
              textColor
            )}
          >
            NIOS{' '}
            <span className="font-normal opacity-80">Study Store</span>
          </span>
          {showTagline && (
            <span className={cn('mt-1 font-normal tracking-[-0.01em]', dims.tag, subColor)}>
              Your learning journey, made simpler.
            </span>
          )}
        </span>
      )}
    </span>
  );
}

