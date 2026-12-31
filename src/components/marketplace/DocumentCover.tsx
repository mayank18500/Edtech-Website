import { cn } from '@/lib/cn';

const COVER_PALETTES = {
  violet: {
    bg: 'linear-gradient(155deg, #7358EB 0%, #5236C9 100%)',
    chip: 'rgba(255,255,255,0.22)',
    accentDot: '#F4B65D',
    stripe: 'rgba(255,255,255,0.16)',
  },
  emerald: {
    bg: 'linear-gradient(155deg, #20B99A 0%, #107C67 100%)',
    chip: 'rgba(255,255,255,0.22)',
    accentDot: '#F4B65D',
    stripe: 'rgba(255,255,255,0.18)',
  },
  amber: {
    bg: 'linear-gradient(155deg, #F4B65D 0%, #D98924 100%)',
    chip: 'rgba(17,20,38,0.14)',
    accentDot: '#111426',
    stripe: 'rgba(255,255,255,0.26)',
  },
  sky: {
    bg: 'linear-gradient(155deg, #38BDF8 0%, #0369A1 100%)',
    chip: 'rgba(255,255,255,0.22)',
    accentDot: '#F4B65D',
    stripe: 'rgba(255,255,255,0.16)',
  },
  peach: {
    bg: 'linear-gradient(155deg, #FB923C 0%, #DC4C3E 100%)',
    chip: 'rgba(255,255,255,0.24)',
    accentDot: '#FEF3E2',
    stripe: 'rgba(255,255,255,0.16)',
  },
  indigo: {
    bg: 'linear-gradient(155deg, #5C42D4 0%, #1E233E 100%)',
    chip: 'rgba(255,255,255,0.18)',
    accentDot: '#20B99A',
    stripe: 'rgba(255,255,255,0.12)',
  },
} as const;

export interface DocumentCoverProps {
  variant: keyof typeof COVER_PALETTES;
  classLevel: string;
  subjectCode: string;
  type: string;
  title: string;
  session?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Realistic-looking typographic educational document cover mockup.
 * Clearly labeled as a sample visual — zero stock photo bloat.
 */
export function DocumentCover({
  variant,
  classLevel,
  subjectCode,
  type,
  title,
  session = '2025–26',
  size = 'md',
  className,
}: DocumentCoverProps) {
  const pal = COVER_PALETTES[variant];
  const isAmber = variant === 'amber';
  const ink = isAmber ? 'text-[#111426]' : 'text-white';
  const inkMuted = isAmber ? 'text-[#111426]/70' : 'text-white/75';

  return (
    <div
      style={{ background: pal.bg }}
      className={cn(
        'relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-black/10 shadow-[0_18px_36px_-14px_rgba(17,20,38,0.28)] select-none',
        size === 'sm' && 'w-[144px] h-[188px] p-3.5',
        size === 'md' && 'w-[162px] h-[210px] p-4',
        size === 'lg' && 'w-[200px] h-[258px] p-5',
        ink,
        className
      )}
    >
      {/* Subtle spine crease */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-2.5 bg-gradient-to-r from-black/22 to-transparent"
      />
      {/* Diagonal editorial sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full"
        style={{ backgroundColor: pal.stripe }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 -left-6 h-20 w-20 rounded-full opacity-60"
        style={{ backgroundColor: pal.stripe }}
      />

      {/* Top metadata */}
      <div className="relative z-10 flex items-center justify-between gap-1.5">
        <span
          className="inline-flex items-center rounded-full px-2 py-0.5 text-[9.5px] font-semibold tracking-[0.02em] backdrop-blur-sm"
          style={{ backgroundColor: pal.chip }}
        >
          {classLevel}
        </span>
        <span className="font-mono text-[9.5px] font-semibold opacity-80 tabular-nums">
          #{subjectCode}
        </span>
      </div>

      {/* Main typographic cover block */}
      <div className="relative z-10 my-auto pt-2">
        <span
          className="inline-block h-1.5 w-6 rounded-full mb-2"
          style={{ backgroundColor: pal.accentDot }}
        />
        <p className={cn('text-[9px] font-semibold uppercase tracking-[0.09em]', inkMuted)}>
          {type}
        </p>
        <p
          className={cn(
            'mt-1 font-semibold leading-[1.15] tracking-[-0.02em] line-clamp-3',
            size === 'sm' ? 'text-[12.5px]' : size === 'lg' ? 'text-[17px]' : 'text-[14px]'
          )}
        >
          {title}
        </p>
      </div>

      {/* Bottom footer */}
      <div className="relative z-10 pt-2 border-t border-white/20 flex items-center justify-between gap-1.5 whitespace-nowrap">
        <span className={cn('font-medium tracking-[0.03em] uppercase shrink-0', size === 'sm' ? 'text-[7px]' : 'text-[8px]', inkMuted)}>
          Sample · {session}
        </span>
        <span className={cn('font-semibold opacity-90 shrink-0', size === 'sm' ? 'text-[7px]' : 'text-[8px]')}>
          Study Store
        </span>
      </div>
    </div>
  );
}
