import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { Eye, FolderCheck, Search } from 'lucide-react';
import { HOW_IT_WORKS_STEPS } from '@/data/homepageData';
import { EditorialReveal } from '@/design-system/animations';
import { ICON_STROKE_WIDTH } from '@/lib/icons';

const STEP_ICONS = [Search, Eye, FolderCheck];

export function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 80%', 'end 60%'],
  });
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 28 });

  return (
    <section
      id="how-it-works"
      ref={ref}
      className="py-20 md:py-28 scroll-mt-20 overflow-x-clip"
      style={{ background: 'var(--gradient-aurora-soft)' }}
    >
      <div className="ds-container">
        <div className="text-center max-w-[58ch] mx-auto mb-14 md:mb-16">
          <span className="inline-flex items-center rounded-full bg-white/85 border border-[#111426]/10 text-[#5C42D4] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.09em] mb-4 shadow-xs">
            Simple Flow
          </span>
          <h2 className="type-display-lg text-[#111426]">Three simple steps. That's it.</h2>
          <p className="mt-3 text-[17px] text-[#3D456B]">
            Planned to be calm, clear, and effortless from discovery to your library.
          </p>
        </div>

        {/* Horizontal Storytelling Line (Desktop) */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-[44px] left-[16%] right-[16%] h-[4px] rounded-full opacity-25"
            style={{
              background: 'linear-gradient(90deg, #7358EB 0%, #20B99A 52%, #F4B65D 100%)',
            }}
          />
          <motion.div
            aria-hidden="true"
            style={{
              scaleX: prefersReduced ? 1 : scaleX,
              background: 'linear-gradient(90deg, #7358EB 0%, #20B99A 52%, #F4B65D 100%)',
            }}
            className="hidden lg:block origin-left absolute top-[44px] left-[16%] right-[16%] h-[4px] rounded-full"
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 relative z-10">
            {HOW_IT_WORKS_STEPS.map((step, idx) => {
              const Icon = STEP_ICONS[idx];
              return (
                <EditorialReveal key={step.number} delay={idx * 0.08}>
                  <div className="h-full rounded-[28px] bg-white/92 backdrop-blur-md border border-[#111426]/8 p-7 sm:p-8 shadow-[var(--shadow-sm)] flex flex-col items-start lg:items-center lg:text-center">
                    <div className="flex items-center gap-4 lg:flex-col lg:gap-3 mb-6">
                      <span
                        style={{ backgroundColor: step.accent }}
                        className="inline-flex h-[56px] w-[56px] items-center justify-center rounded-full text-white shadow-[var(--shadow-md)] ring-4 ring-white"
                      >
                        <Icon size={24} strokeWidth={ICON_STROKE_WIDTH} />
                      </span>
                      <span
                        style={{ backgroundColor: step.pastel, color: step.accent }}
                        className="font-mono text-[11.5px] font-bold uppercase tracking-[0.06em] px-3 py-1 rounded-full"
                      >
                        Step {step.number}
                      </span>
                    </div>

                    <h3 className="text-[21px] font-semibold tracking-[-0.02em] text-[#111426]">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-[1.6] text-[#3D456B] max-w-[30ch]">
                      {step.description}
                    </p>
                  </div>
                </EditorialReveal>
              );
            })}
          </div>
        </div>

        <p className="mt-10 text-center text-[12.5px] font-medium text-[#565F85]">
          Purchasing, payment checkout, and personal student library access will be enabled in upcoming phases.
        </p>
      </div>
    </section>
  );
}
