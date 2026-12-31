import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, BookMarked, Check, GraduationCap } from 'lucide-react';
import { EditorialReveal, InteractiveTiltCard } from '@/design-system/animations';
import { DocumentCover } from '@/components/marketplace/DocumentCover';
import { ICON_STROKE_WIDTH } from '@/lib/icons';

const CLASS_PANELS = [
  {
    id: 'class-10',
    route: '/class-10',
    eyebrow: 'Secondary Level',
    title: 'Class 10',
    subtitle: 'Explore Class 10 resources.',
    bullets: ['Subject-based learning resources', 'TMAs and practical materials'],
    cta: 'Open Class 10',
    gradient: 'linear-gradient(145deg, #F3F0FF 0%, #E7E1FF 52%, #FFF7EA 100%)',
    accent: '#7358EB',
    glow: 'rgba(115, 88, 235, 0.24)',
    icon: BookMarked,
    coverVariant: 'violet' as const,
    coverCode: '211',
    coverType: 'Exam Prep',
    coverTitle: 'Mathematics Revision Kit',
    secondaryVariant: 'peach' as const,
    secondaryCode: '216',
    secondaryType: 'Practical',
    secondaryTitle: 'Home Science File',
  },
  {
    id: 'class-12',
    route: '/class-12',
    eyebrow: 'Senior Secondary',
    title: 'Class 12',
    subtitle: 'Explore Class 12 resources.',
    bullets: ['Subject-based learning resources', 'TMAs and practical materials'],
    cta: 'Open Class 12',
    gradient: 'linear-gradient(145deg, #E8FAF5 0%, #D4F5EB 50%, #EDF5FF 100%)',
    accent: '#148671',
    glow: 'rgba(32, 185, 154, 0.24)',
    icon: GraduationCap,
    coverVariant: 'emerald' as const,
    coverCode: '302',
    coverType: 'Study Material',
    coverTitle: 'English Core Notes',
    secondaryVariant: 'amber' as const,
    secondaryCode: '312',
    secondaryType: 'Practical',
    secondaryTitle: 'Physics Lab Manual',
  },
];

export function ClassSelector() {
  const navigate = useNavigate();

  return (
    <section id="classes" className="py-20 md:py-28 bg-[var(--bg-surface)] scroll-mt-20">
      <div className="ds-container">
        <div className="max-w-[58ch] mb-12">
          <span className="inline-flex items-center rounded-full bg-[#EEEBFE] text-[#5C42D4] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.09em] mb-4">
            Choose Your Class
          </span>
          <h2 className="type-display-lg text-[#111426]">Your journey starts here.</h2>
          <p className="mt-3 text-[18px] text-[#3D456B] leading-[1.6]">
            Find the resources made for your class.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {CLASS_PANELS.map((panel, idx) => {
            const Icon = panel.icon;
            return (
              <EditorialReveal key={panel.id} delay={idx * 0.08}>
                <InteractiveTiltCard maxTilt={5} glowColor={panel.glow}>
                  <motion.button
                    type="button"
                    onClick={() => navigate(panel.route)}
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.99 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                    style={{ background: panel.gradient }}
                    className="group relative w-full h-full min-h-[360px] rounded-[32px] border border-[#111426]/8 p-7 sm:p-9 text-left overflow-hidden shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-lg)] transition-shadow cursor-pointer flex flex-col justify-between"
                  >
                    <div className="relative z-20 max-w-[340px]">
                      <span className="inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-[11.5px] font-semibold text-[#111426] shadow-xs">
                        <Icon size={14} strokeWidth={ICON_STROKE_WIDTH} style={{ color: panel.accent }} />
                        {panel.eyebrow}
                      </span>

                      <h3 className="mt-5 text-[clamp(2rem,3.6vw,2.75rem)] font-semibold tracking-[-0.035em] leading-none text-[#111426]">
                        {panel.title}
                      </h3>

                      <p className="mt-2.5 text-[16px] font-medium text-[#2A3154]">
                        {panel.subtitle}
                      </p>

                      <ul className="mt-5 space-y-2">
                        {panel.bullets.map((b) => (
                          <li key={b} className="flex items-center gap-2 text-[14px] text-[#3D456B]">
                            <span
                              className="h-5 w-5 rounded-full bg-white/90 flex items-center justify-center shrink-0"
                              style={{ color: panel.accent }}
                            >
                              <Check size={12} strokeWidth={2.5} />
                            </span>
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="relative z-20 mt-8 inline-flex items-center gap-2 rounded-full bg-[#111426] text-white px-5 py-2.5 text-[13.5px] font-semibold shadow-sm w-fit group-hover:bg-[#7358EB] transition-colors">
                      <span>{panel.cta}</span>
                      <ArrowUpRight
                        size={16}
                        className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </div>

                    {/* Layered floating covers on right side */}
                    <div
                      aria-hidden="true"
                      className="hidden sm:block pointer-events-none absolute -right-5 bottom-[-18px] w-[260px] h-[240px]"
                    >
                      <div className="absolute right-20 bottom-6 rotate-[-10deg] transition-transform duration-500 group-hover:-translate-y-2 group-hover:rotate-[-13deg]">
                        <DocumentCover
                          variant={panel.secondaryVariant}
                          classLevel={panel.title}
                          subjectCode={panel.secondaryCode}
                          type={panel.secondaryType}
                          title={panel.secondaryTitle}
                          size="sm"
                        />
                      </div>
                      <div className="absolute right-2 bottom-2 rotate-[7deg] transition-transform duration-500 group-hover:-translate-y-4 group-hover:rotate-[4deg]">
                        <DocumentCover
                          variant={panel.coverVariant}
                          classLevel={panel.title}
                          subjectCode={panel.coverCode}
                          type={panel.coverType}
                          title={panel.coverTitle}
                          size="md"
                        />
                      </div>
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

