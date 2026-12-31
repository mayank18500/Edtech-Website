import React, { useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { cn } from '@/lib/cn';

/**
 * InteractiveTiltCard
 * Playful 3D pointer-tracked tilt + sunlit radial spotlight sheen for product cards.
 */
export function InteractiveTiltCard({
  children,
  className,
  maxTilt = 7,
  glowColor = 'rgba(115, 88, 235, 0.14)',
}: {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  glowColor?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);
  const [hovered, setHovered] = useState(false);

  const rotateX = useSpring(useTransform(mouseY, [0, 1], [maxTilt, -maxTilt]), {
    stiffness: 260,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-maxTilt, maxTilt]), {
    stiffness: 260,
    damping: 22,
  });
  const spotlight = useMotionTemplate`radial-gradient(280px circle at ${glowX}% ${glowY}%, ${glowColor}, transparent 72%)`;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mouseX.set(px);
    mouseY.set(py);
    glowX.set(px * 100);
    glowY.set(py * 100);
  };

  const handleLeave = () => {
    setHovered(false);
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div style={{ perspective: 950 }} className={cn('h-full', className)}>
      <motion.div
        ref={ref}
        onMouseEnter={() => setHovered(true)}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        whileTap={{ scale: 0.985 }}
        className="relative h-full rounded-[var(--radius-2xl)] will-change-transform"
      >
        {children}
        <motion.div
          aria-hidden="true"
          style={{ background: spotlight }}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.25 }}
          className="pointer-events-none absolute inset-0 rounded-[var(--radius-2xl)] z-20"
        />
      </motion.div>
    </div>
  );
}

/**
 * MagneticElement
 * Subtle playful magnetic pull toward the pointer on desktop hover.
 */
export function MagneticElement({
  children,
  strength = 10,
  className,
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const x = useSpring(0, { stiffness: 300, damping: 20 });
  const y = useSpring(0, { stiffness: 300, damping: 20 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * strength;
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * strength;
    x.set(dx);
    y.set(dy);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ x, y }}
      className={cn('inline-flex', className)}
    >
      {children}
    </motion.div>
  );
}

/**
 * KineticMarquee
 * Playful, silky infinite ribbon divider between sections. Pauses smoothly on hover.
 */
export function KineticMarquee({
  items,
  speed = 26,
  tone = 'light',
  className,
}: {
  items: string[];
  speed?: number;
  tone?: 'light' | 'violet' | 'navy';
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const repeated = [...items, ...items, ...items, ...items];

  const toneClass =
    tone === 'violet'
      ? 'bg-[#7358EB] text-white border-y border-white/15'
      : tone === 'navy'
        ? 'bg-[#111426] text-[#F7F6F2] border-y border-white/10'
        : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border-y border-[var(--border-subtle)]';

  const dotClass =
    tone === 'violet' ? 'bg-[#F4B65D]' : tone === 'navy' ? 'bg-[#20B99A]' : 'bg-[#7358EB]';

  return (
    <div
      className={cn(
        'relative w-full overflow-hidden py-3.5 select-none group',
        toneClass,
        className
      )}
    >
      <div
        className={cn(
          'flex w-max items-center gap-7 whitespace-nowrap',
          !prefersReduced && 'animate-[ds-marquee_var(--marquee-speed)_linear_infinite] group-hover:[animation-play-state:paused]'
        )}
        style={{ ['--marquee-speed' as string]: `${speed}s` }}
      >
        {repeated.map((text, idx) => (
          <span key={`${text}-${idx}`} className="inline-flex items-center gap-7">
            <span className="text-[13.5px] font-semibold tracking-[-0.01em]">{text}</span>
            <span
              className={cn('h-2 w-2 rounded-full shrink-0 opacity-85', dotClass)}
              aria-hidden="true"
            />
          </span>
        ))}
      </div>
    </div>
  );
}

/**
 * WavyDivider
 * Joyful organic SVG wave seamlessly bridging contrasting section backgrounds.
 */
export function WavyDivider({
  fill = 'var(--bg-surface)',
  flip = false,
  className,
}: {
  fill?: string;
  flip?: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn('w-full overflow-hidden leading-none pointer-events-none', flip && 'rotate-180', className)}
    >
      <svg
        viewBox="0 0 1440 72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="block w-full h-[36px] sm:h-[52px] lg:h-[64px]"
      >
        <path
          d="M0 32C180 68 360 4 540 28C720 52 900 72 1080 38C1260 4 1380 18 1440 30V72H0V32Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}

/**
 * ScrollLinkedSticker
 * Playful floating pill sticker that gently rotates and drifts as you scroll past it.
 */
export function ScrollLinkedSticker({
  children,
  rotateRange = [-6, 6],
  drift = 20,
  className,
}: {
  children: React.ReactNode;
  rotateRange?: [number, number];
  drift?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const rotate = useTransform(scrollYProgress, [0, 1], rotateRange);
  const y = useTransform(scrollYProgress, [0, 1], [drift, -drift]);

  if (prefersReduced) {
    return <div className={cn('inline-flex', className)}>{children}</div>;
  }

  return (
    <div ref={ref} className={cn('inline-flex', className)}>
      <motion.div
        style={{ rotate, y }}
        whileHover={{ scale: 1.07, rotate: 0 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: 'spring', stiffness: 360, damping: 20 }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * ScrollConnectorTrack
 * Animated vertical gradient line that draws itself between product cards as you scroll.
 */
export function ScrollConnectorLine({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 75%', 'end 65%'],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 160, damping: 28 });

  return (
    <div ref={ref} className={cn('relative', className)}>
      {/* Background track */}
      <div
        aria-hidden="true"
        className="hidden md:block absolute left-1/2 -translate-x-1/2 top-4 bottom-4 w-[3px] rounded-full bg-[var(--border-default)]"
      />
      {/* Animated gradient fill line */}
      <motion.div
        aria-hidden="true"
        style={{
          scaleY: prefersReduced ? 1 : scaleY,
          background: 'linear-gradient(180deg, #7358EB 0%, #20B99A 52%, #F4B65D 100%)',
        }}
        className="hidden md:block origin-top absolute left-1/2 -translate-x-1/2 top-4 bottom-4 w-[3px] rounded-full"
      />
      {children}
    </div>
  );
}

