import { useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, BookOpen, CheckCircle2, FileText, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui';
import { MagneticElement, ParallaxLayer } from '@/design-system/animations';
import { DocumentCover } from '@/components/marketplace/DocumentCover';
import { ICON_STROKE_WIDTH } from '@/lib/icons';

export interface HeroSectionProps {
  onQuickFilter: (filter: string) => void;
}

const QUICK_FILTERS = [
  { label: 'Class 10', value: 'Class 10' },
  { label: 'Class 12', value: 'Class 12' },
  { label: 'TMAs', value: 'TMA' },
  { label: 'Practical Files', value: 'Practical File' },
  { label: 'Study Materials', value: 'Study Material' },
];

export function HeroSection({ onQuickFilter }: HeroSectionProps) {
  const navigate = useNavigate();
  const prefersReduced = useReducedMotion();

  const scrollToClasses = () => {
    document.getElementById('classes')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      className="relative w-full overflow-x-clip"
      style={{ background: 'var(--gradient-hero-warm)' }}
    >
      {/* Subtle architectural hairline grid fading cleanly behind hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.3]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(17,20,38,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,20,38,0.05) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 75% 65% at 50% 42%, black 25%, transparent 80%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 75% 65% at 50% 42%, black 25%, transparent 80%)',
        }}
      />

      <div className="ds-container relative z-10 pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left: Editorial Copy & Discovery */}
          <div className="lg:col-span-6">
            <motion.div
              initial={prefersReduced ? false : { y: 10 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 rounded-full bg-white/90 backdrop-blur-md border border-[#111426]/10 px-3.5 py-1.5 text-[12px] font-medium text-[#2A3154] shadow-[var(--shadow-xs)] mb-6"
            >
              <span className="h-2 w-2 rounded-full bg-[#20B99A]" aria-hidden="true" />
              <span>Independent Digital Marketplace · Class 10 & 12</span>
            </motion.div>

            <motion.h1
              initial={prefersReduced ? false : { y: 14 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.42, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="type-display-xl text-[#111426] tracking-[-0.045em] !leading-[1.01]"
            >
              Everything you need.
              <br />
              <span className="text-gradient-vibrant">One place.</span>
            </motion.h1>

            <motion.p
              initial={prefersReduced ? false : { y: 12 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.42, delay: 0.09, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 text-[17.5px] sm:text-[19px] leading-[1.58] text-[#3D456B] max-w-[46ch]"
            >
              Discover organised study materials, TMAs, practical resources and more — all designed
              to make your NIOS learning journey simpler.
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={prefersReduced ? false : { y: 10 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.42, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <MagneticElement strength={9}>
                <Button
                  size="lg"
                  variant="primary"
                  onClick={() => navigate('/explore')}
                  className="rounded-full px-7 min-h-[52px]"
                  rightIcon={<ArrowRight size={17} strokeWidth={ICON_STROKE_WIDTH} />}
                >
                  Explore Resources
                </Button>
              </MagneticElement>

              <MagneticElement strength={7}>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={scrollToClasses}
                  className="rounded-full px-7 min-h-[52px] bg-white/90 text-[#111426] border-[#111426]/12 hover:bg-white"
                >
                  Find Your Class
                </Button>
              </MagneticElement>
            </motion.div>

            {/* Instant Marketplace Quick-Filter Discovery Row */}
            <div className="mt-9 pt-6 border-t border-[#111426]/8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.09em] text-[#565F85] mb-3">
                Jump directly to sample resources
              </p>
              <div className="flex flex-wrap gap-2">
                {QUICK_FILTERS.map((chip) => (
                  <button
                    key={chip.value}
                    type="button"
                    onClick={() => onQuickFilter(chip.value)}
                    className="inline-flex items-center rounded-full border border-[#111426]/10 bg-white/85 hover:bg-[#111426] hover:text-white hover:border-[#111426] px-3.5 py-1.5 text-[12.5px] font-medium text-[#2A3154] shadow-[0_1px_2px_rgba(17,20,38,0.03)] transition-all duration-200 cursor-pointer"
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Apple-Grade Floating Product Showcase Stage */}
          <div className="lg:col-span-6 relative">
            <div
              className="relative mx-auto max-w-[560px] h-[390px] sm:h-[455px] lg:h-[490px] rounded-[36px] border border-white/85 shadow-[0_32px_80px_-28px_rgba(17,20,38,0.16)] overflow-hidden flex items-center justify-center"
              style={{
                background:
                  'radial-gradient(circle at 22% 18%, rgba(255,255,255,0.96) 0%, rgba(242,238,255,0.8) 45%, rgba(232,250,245,0.78) 100%)',
              }}
            >
              {/* Soft studio spotlight halo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 right-8 h-56 w-56 rounded-full blur-3xl opacity-70"
                style={{ background: 'radial-gradient(circle, rgba(244,182,93,0.45), transparent 72%)' }}
              />

              {/* Back-left amber cover */}
              <ParallaxLayer
                offset={22}
                rotate={-2}
                className="absolute left-[1%] sm:left-[5%] top-[19%] z-10 -rotate-[12deg] scale-[0.76] sm:scale-[0.88] origin-center"
              >
                <div className="animate-float-delayed">
                  <DocumentCover
                    variant="amber"
                    classLevel="Class 12"
                    subjectCode="312"
                    type="Practical File"
                    title="Physics Lab Record Manual"
                    size="md"
                  />
                </div>
              </ParallaxLayer>

              {/* Back-right emerald cover */}
              <ParallaxLayer
                offset={-16}
                rotate={2}
                className="absolute right-[1%] sm:right-[5%] top-[20%] z-10 rotate-[11deg] scale-[0.76] sm:scale-[0.88] origin-center"
              >
                <div className="animate-float-slow">
                  <DocumentCover
                    variant="emerald"
                    classLevel="Class 12"
                    subjectCode="302"
                    type="Study Material"
                    title="English Core Complete Notes"
                    size="md"
                  />
                </div>
              </ParallaxLayer>

              {/* Centerpiece hero cover */}
              <ParallaxLayer offset={10} className="relative z-20 -mt-4 scale-[0.86] sm:scale-[0.98]">
                <motion.div
                  whileHover={prefersReduced ? undefined : { y: -8, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                  className="-rotate-[2deg]"
                >
                  <DocumentCover
                    variant="violet"
                    classLevel="Class 10"
                    subjectCode="212"
                    type="Solved TMA"
                    title="Science & Technology Guide"
                    size="lg"
                  />
                </motion.div>
              </ParallaxLayer>

              {/* Crisp floating top badge */}
              <div className="hidden sm:flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-md border border-[#111426]/8 px-3.5 py-1.5 shadow-[0_12px_28px_-10px_rgba(17,20,38,0.16)] absolute top-5 left-5 z-30">
                <Sparkles size={13} className="text-[#7358EB]" />
                <span className="text-[11.5px] font-semibold text-[#111426]">
                  Sample Edition Gallery
                </span>
              </div>

              {/* Glass bottom product quick-spec bar inside stage */}
              <div className="absolute bottom-4 left-4 right-4 z-30 rounded-[20px] bg-white/90 backdrop-blur-xl border border-white/85 shadow-[0_14px_34px_-12px_rgba(17,20,38,0.16)] px-4 py-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="h-9 w-9 rounded-[12px] bg-[#EEEBFE] text-[#5C42D4] flex items-center justify-center shrink-0">
                    <FileText size={16} strokeWidth={ICON_STROKE_WIDTH} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[12.5px] font-semibold text-[#111426] truncate">
                      Organised PDF Structure
                    </p>
                    <p className="text-[11px] text-[#565F85] truncate">
                      Clean layouts · Session labelled
                    </p>
                  </div>
                </div>
                <div className="hidden sm:flex items-center gap-3 text-[11.5px] font-medium text-[#0F6858] shrink-0">
                  <span className="inline-flex items-center gap-1">
                    <CheckCircle2 size={13} /> Sample Preview
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#565F85]">
                    <BookOpen size={13} /> 2025–26
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
