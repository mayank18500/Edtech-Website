import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, CheckCircle2, FileText, LayoutList, Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui';
import { DocumentCover } from '@/components/marketplace/DocumentCover';
import { ICON_STROKE_WIDTH } from '@/lib/icons';

const SPREADS = [
  {
    id: 'formatting',
    label: 'Clean PDF Layout',
    icon: FileText,
    accent: '#7358EB',
    surface: 'var(--gradient-aurora-soft)',
    title: 'Designed for calm, distraction-free reading.',
    description:
      'Consistent typography, generous line spacing, and clearly labelled academic sessions make digital study files effortless to read on phones, tablets, or print.',
    bullets: ['Clear heading hierarchy', 'Balanced margins for printing', 'Session & version headers'],
    coverVariant: 'violet' as const,
    coverClass: 'Class 10',
    coverCode: '212',
    coverType: 'Solved TMA',
    coverTitle: 'Science & Technology Guide',
  },
  {
    id: 'structure',
    label: 'Structured Answers',
    icon: LayoutList,
    accent: '#19A087',
    surface: 'var(--gradient-mint-breeze)',
    title: 'Every topic broken into crisp, scannable blocks.',
    description:
      'Instead of walls of cramped text, sample layouts group concepts, aims, observations, and key points cleanly so students never lose their place.',
    bullets: ['Point-wise formatting', 'Visual callout sections', 'Easy index navigation'],
    coverVariant: 'emerald' as const,
    coverClass: 'Class 12',
    coverCode: '302',
    coverType: 'Study Material',
    coverTitle: 'English Core Complete Notes',
  },
  {
    id: 'revision',
    label: 'Quick Revision',
    icon: BookOpen,
    accent: '#DC942D',
    surface: 'var(--gradient-sunset-mist)',
    title: 'Formula sheets and summaries at a glance.',
    description:
      'Purpose-built revision pages help learners review essentials quickly without flipping endlessly across messy folders.',
    bullets: ['High-clarity formula boxes', 'Concise chapter recaps', 'Organised for quick recall'],
    coverVariant: 'amber' as const,
    coverClass: 'Class 12',
    coverCode: '312',
    coverType: 'Practical File',
    coverTitle: 'Physics Lab Record Manual',
  },
];

export function ResourceCraftPreview() {
  const [activeId, setActiveId] = useState(SPREADS[0].id);
  const current = SPREADS.find((s) => s.id === activeId) ?? SPREADS[0];

  return (
    <section className="py-20 md:py-28 bg-[#F7F6F2] overflow-x-clip">
      <div className="ds-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-[58ch]">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#111426]/10 text-[#5C42D4] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.09em] mb-4 shadow-xs">
              <Sparkles size={12} />
              Inside Every Resource
            </span>
            <h2 className="type-display-lg text-[#111426]">
              Crafted to look great on every screen.
            </h2>
          </div>

          {/* Interactive switcher tabs */}
          <div className="inline-flex flex-wrap gap-1.5 rounded-full bg-white p-1.5 border border-[#111426]/8 shadow-[var(--shadow-xs)] w-fit">
            {SPREADS.map((spread) => {
              const Icon = spread.icon;
              const active = spread.id === activeId;
              return (
                <button
                  key={spread.id}
                  type="button"
                  onClick={() => setActiveId(spread.id)}
                  className={`relative inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[13px] font-medium transition-colors cursor-pointer ${
                    active ? 'text-white' : 'text-[#3D456B] hover:text-[#111426]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="craft-spread-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#111426]"
                      aria-hidden="true"
                    />
                  )}
                  <Icon size={14} strokeWidth={ICON_STROKE_WIDTH} className="relative z-10" />
                  <span className="relative z-10 whitespace-nowrap">{spread.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Studio Spread Showcase Stage */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0.4, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0.4, y: -8 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            style={{ background: current.surface }}
            className="rounded-[36px] border border-[#111426]/8 p-7 sm:p-10 lg:p-14 shadow-[var(--shadow-sm)] grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
          >
            {/* Copy column */}
            <div className="lg:col-span-5">
              <Badge variant="neutral" size="sm" className="bg-white/90 text-[#111426] border-black/8 mb-4">
                Sample Layout Preview
              </Badge>
              <h3 className="type-h2 text-[#111426]">{current.title}</h3>
              <p className="mt-3.5 text-[15.5px] leading-[1.65] text-[#3D456B]">
                {current.description}
              </p>

              <ul className="mt-6 space-y-2.5">
                {current.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-2.5 text-[14px] font-medium text-[#111426]">
                    <CheckCircle2 size={16} style={{ color: current.accent }} className="shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Layered visual desk mockup */}
            <div className="lg:col-span-7 relative flex items-center justify-center min-h-[290px] sm:min-h-[340px]">
              {/* Simulated crisp open PDF sheet */}
              <div className="hidden sm:flex flex-col w-full max-w-[440px] rounded-[24px] bg-white/96 border border-[#111426]/8 shadow-[0_26px_64px_-22px_rgba(17,20,38,0.2)] p-6 ml-20">
                <div className="flex items-center justify-between border-b border-[#111426]/8 pb-3.5">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#565F85]">
                      Sample Page Specimen
                    </p>
                    <p className="text-[13.5px] font-semibold text-[#111426] mt-0.5">
                      {current.coverClass} · {current.coverType}
                    </p>
                  </div>
                  <span
                    className="h-7 px-2.5 rounded-full inline-flex items-center text-[10.5px] font-semibold text-white"
                    style={{ backgroundColor: current.accent }}
                  >
                    #{current.coverCode}
                  </span>
                </div>

                <div className="mt-5 space-y-3">
                  <div className="h-3 w-3/4 rounded-full bg-[#111426]/80" />
                  <div className="h-2 w-full rounded-full bg-[#111426]/10" />
                  <div className="h-2 w-11/12 rounded-full bg-[#111426]/10" />
                  <div className="h-2 w-4/5 rounded-full bg-[#111426]/10" />

                  <div
                    className="mt-4 rounded-[14px] p-4 border border-[#111426]/6"
                    style={{ backgroundColor: `${current.accent}12` }}
                  >
                    <div className="h-2.5 w-1/2 rounded-full mb-2" style={{ backgroundColor: current.accent, opacity: 0.75 }} />
                    <div className="h-2 w-full rounded-full bg-[#111426]/12 mb-1.5" />
                    <div className="h-2 w-3/4 rounded-full bg-[#111426]/10" />
                  </div>
                </div>
              </div>

              {/* Overlapping realistic cover */}
              <div className="sm:absolute sm:left-4 lg:left-0 sm:bottom-4 -rotate-[4deg] transition-transform duration-500 hover:rotate-0 hover:-translate-y-2">
                <DocumentCover
                  variant={current.coverVariant}
                  classLevel={current.coverClass}
                  subjectCode={current.coverCode}
                  type={current.coverType}
                  title={current.coverTitle}
                  size="lg"
                />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

