import React, { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { cn } from '@/lib/cn';

/**
 * ScrollProgressBar
 * Ultra-thin top progress rail linked smoothly to document scroll.
 */
export function ScrollProgressBar({ className }: { className?: string }) {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        scaleX,
        background: 'linear-gradient(90deg, #7358EB 0%, #20B99A 55%, #F4B65D 100%)',
      }}
      className={cn(
        'fixed top-0 left-0 right-0 h-[2.5px] origin-left z-[calc(var(--z-header)+2)] pointer-events-none',
        className
      )}
    />
  );
}

/**
 * ParallaxLayer
 * Gentle scroll-linked vertical drift (and optional subtle rotation) without hijacking scroll.
 */
export function ParallaxLayer({
  children,
  offset = 36,
  rotate = 0,
  className,
}: {
  children: React.ReactNode;
  offset?: number;
  rotate?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);
  const r = useTransform(scrollYProgress, [0, 1], [-rotate, rotate]);

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y, rotate: rotate ? r : undefined, willChange: 'transform' }}>
        {children}
      </motion.div>
    </div>
  );
}

/**
 * TextReveal
 * Editorial baseline/masked entrance for expressive headings as they enter the viewport.
 */
export function TextReveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={cn('overflow-hidden', className)}>
      <motion.div
        initial={{ y: 18, opacity: 1 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{
          duration: 0.44,
          delay,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * EditorialReveal
 * Smooth scale + lift reveal for editorial cards, mockups, and story modules.
 */
export function EditorialReveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0.92, y: 18, scale: 0.99 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.4, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * HorizontalStoryTrack
 * Smooth horizontal storytelling strip using native scroll snapping (touch/trackpad friendly).
 */
export function HorizontalStoryTrack({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 pt-1 -mx-4 px-4 sm:mx-0 sm:px-0 no-scrollbar scroll-smooth',
        className
      )}
    >
      {children}
    </div>
  );
}

/**
 * ThemeBand
 * Full-width editorial section wrapper enabling seamless light → pastel → Midnight Navy rhythm.
 */
export function ThemeBand({
  tone = 'ivory',
  id,
  className,
  children,
}: {
  tone?: 'ivory' | 'surface' | 'aurora' | 'sunset' | 'mint' | 'navy';
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  const toneStyles = {
    ivory: 'bg-[var(--bg-canvas)] text-[var(--text-primary)]',
    surface: 'bg-[var(--bg-surface)] text-[var(--text-primary)] border-y border-[var(--border-subtle)]',
    aurora: 'text-[var(--text-primary)] border-y border-[var(--border-subtle)]',
    sunset: 'text-[var(--text-primary)] border-y border-[var(--border-subtle)]',
    mint: 'text-[var(--text-primary)] border-y border-[var(--border-subtle)]',
    navy: 'dark text-[#F7F6F2] border-y border-white/10',
  } as const;

  const bgInline: React.CSSProperties | undefined =
    tone === 'aurora'
      ? { background: 'var(--gradient-aurora-soft)' }
      : tone === 'sunset'
        ? { background: 'var(--gradient-sunset-mist)' }
        : tone === 'mint'
          ? { background: 'var(--gradient-mint-breeze)' }
          : tone === 'navy'
            ? { background: 'var(--gradient-navy)' }
            : undefined;

  return (
    <section
      id={id}
      data-theme={tone === 'navy' ? 'dark' : undefined}
      style={bgInline}
      className={cn('relative w-full scroll-mt-20 overflow-x-clip', toneStyles[tone], className)}
    >
      {children}
    </section>
  );
}
