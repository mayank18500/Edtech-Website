import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, BookOpen, ClipboardCheck, FileText, FlaskConical } from 'lucide-react';
import { CATEGORY_ITEMS } from '@/data/homepageData';
import { EditorialReveal, InteractiveTiltCard } from '@/design-system/animations';
import { ICON_STROKE_WIDTH } from '@/lib/icons';

const CATEGORY_ICONS = {
  tmas: ClipboardCheck,
  'practical-files': FlaskConical,
  'study-materials': BookOpen,
  'exam-preparation': FileText,
} as const;

export function CategorySection() {
  const navigate = useNavigate();

  return (
    <section id="categories" className="py-20 md:py-28 bg-[var(--bg-surface)] scroll-mt-20">
      <div className="ds-container">
        <div className="max-w-[58ch] mb-12">
          <span className="inline-flex items-center rounded-full bg-[#D9F6F0] text-[#0F6858] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.09em] mb-4">
            Browse by Type
          </span>
          <h2 className="type-display-lg text-[#111426]">Find exactly what you need.</h2>
          <p className="mt-3 text-[18px] text-[#3D456B] leading-[1.6]">
            Everything organised to help you prepare better.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {CATEGORY_ITEMS.map((cat, idx) => {
            const Icon = CATEGORY_ICONS[cat.id];
            const spanClass =
              idx === 0
                ? 'md:col-span-7'
                : idx === 1
                  ? 'md:col-span-5'
                  : idx === 2
                    ? 'md:col-span-5'
                    : 'md:col-span-7';
            return (
              <EditorialReveal key={cat.id} delay={idx * 0.06} className={spanClass}>
                <InteractiveTiltCard maxTilt={5} glowColor={`${cat.accent}24`}>
                  <motion.button
                    type="button"
                    onClick={() => navigate(cat.href)}
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.99 }}
                    style={{ background: cat.surface }}
                    className="group relative w-full h-full min-h-[228px] rounded-[28px] border border-[#111426]/8 p-7 sm:p-8 text-left overflow-hidden shadow-[var(--shadow-xs)] hover:shadow-[var(--shadow-md)] transition-shadow cursor-pointer flex flex-col justify-between"
                  >
                    {/* Playful decorative layered mini sheet art */}
                    <div
                      aria-hidden="true"
                      className="hidden sm:flex flex-col gap-2 pointer-events-none absolute -right-5 -bottom-6 w-40 h-40 rounded-[22px] bg-white/75 border border-black/5 p-4 shadow-[0_14px_30px_-14px_rgba(17,20,38,0.16)] rotate-[12deg] transition-transform duration-500 group-hover:rotate-[6deg] group-hover:-translate-y-2 group-hover:-translate-x-1"
                    >
                      <span
                        className="h-8 w-8 rounded-[10px] flex items-center justify-center text-white"
                        style={{ backgroundColor: cat.accent }}
                      >
                        <Icon size={16} strokeWidth={ICON_STROKE_WIDTH} />
                      </span>
                      <div className="mt-1 space-y-1.5">
                        <div className="h-2 w-24 rounded-full bg-[#111426]/12" />
                        <div className="h-2 w-16 rounded-full bg-[#111426]/8" />
                        <div className="h-2 w-20 rounded-full bg-[#111426]/8" />
                      </div>
                    </div>

                    <div className="relative z-10 flex items-start justify-between gap-4">
                      <span
                        className="inline-flex h-12 w-12 items-center justify-center rounded-[16px] bg-white/95 shadow-xs"
                        style={{ color: cat.accent }}
                      >
                        <Icon size={22} strokeWidth={ICON_STROKE_WIDTH} />
                      </span>

                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/85 text-[#111426] group-hover:bg-[#111426] group-hover:text-white transition-colors">
                        <ArrowUpRight
                          size={18}
                          className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </span>
                    </div>

                    <div className="relative z-10 mt-8 max-w-[300px]">
                      <div className="flex flex-wrap items-center gap-2 mb-2.5">
                        <span
                          className="text-[11px] font-semibold uppercase tracking-[0.07em]"
                          style={{ color: cat.accent }}
                        >
                          {cat.badge}
                        </span>
                        <span className="h-1 w-1 rounded-full bg-[#111426]/25" />
                        <span className="text-[11.5px] font-medium text-[#565F85]">
                          {cat.tagText}
                        </span>
                      </div>
                      <h3 className="text-[24px] font-semibold tracking-[-0.025em] text-[#111426]">
                        {cat.title}
                      </h3>
                      <p className="mt-1.5 text-[14.5px] leading-[1.55] text-[#3D456B]">
                        {cat.description}
                      </p>
                    </div>
                  </motion.button>
                </InteractiveTiltCard>
              </EditorialReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

