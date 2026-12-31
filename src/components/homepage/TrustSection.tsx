import { CalendarDays, FileCheck2, Headset, Lock, Receipt } from 'lucide-react';
import { TRUST_POINTS } from '@/data/homepageData';
import { EditorialReveal } from '@/design-system/animations';
import { ICON_STROKE_WIDTH } from '@/lib/icons';

const TRUST_ICONS = {
  info: FileCheck2,
  session: CalendarDays,
  pricing: Receipt,
  payment: Lock,
  support: Headset,
} as const;

export function TrustSection() {
  return (
    <section id="trust" className="py-20 md:py-28 bg-[#F7F6F2] scroll-mt-20">
      <div className="ds-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Editorial Heading */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <span className="inline-flex items-center rounded-full bg-[#FEF3E2] text-[#915916] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.09em] mb-4">
              Trust & Clarity
            </span>
            <h2 className="type-display-lg text-[#111426]">
              Everything should be simple. Even the small details.
            </h2>
            <p className="mt-4 text-[16.5px] leading-[1.65] text-[#3D456B]">
              Clear information helps students make confident choices without guesswork or cluttered
              fine print.
            </p>
          </div>

          {/* Right Clean Editorial Rows */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {TRUST_POINTS.map((point, idx) => {
              const Icon = TRUST_ICONS[point.id];
              return (
                <EditorialReveal key={point.id} delay={idx * 0.05}>
                  <div className="group flex items-start gap-4 sm:gap-5 rounded-[24px] border border-[#111426]/8 bg-white p-5 sm:p-6 shadow-[var(--shadow-xs)] hover:shadow-[var(--shadow-md)] hover:-translate-y-0.5 transition-all duration-300">
                    <span
                      style={{ backgroundColor: point.bg, color: point.accent }}
                      className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[16px]"
                    >
                      <Icon size={22} strokeWidth={ICON_STROKE_WIDTH} />
                    </span>
                    <div>
                      <h3 className="text-[17.5px] font-semibold tracking-[-0.015em] text-[#111426]">
                        {point.title}
                      </h3>
                      <p className="mt-1 text-[14.5px] leading-[1.55] text-[#3D456B]">
                        {point.description}
                      </p>
                    </div>
                  </div>
                </EditorialReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

