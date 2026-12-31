import { useMemo, useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SAMPLE_RESOURCES, type SampleResource } from '@/data/homepageData';
import { MarketplaceProductCard } from '@/components/marketplace/ResourceCard';
import { cn } from '@/lib/cn';
import { ICON_STROKE_WIDTH } from '@/lib/icons';

export interface FeaturedResourcesProps {
  activeFilter: string;
  onFilterChange: (filter: string) => void;
  onPreview: (resource: SampleResource) => void;
  onViewDetails: (resource: SampleResource) => void;
}

const FILTER_OPTIONS = [
  'All',
  'Class 10',
  'Class 12',
  'TMA',
  'Practical File',
  'Study Material',
  'Exam Preparation',
];

export function FeaturedResources({
  activeFilter,
  onFilterChange,
  onPreview,
  onViewDetails,
}: FeaturedResourcesProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  const filteredResources = useMemo(() => {
    if (activeFilter === 'All') return SAMPLE_RESOURCES;
    return SAMPLE_RESOURCES.filter(
      (item) => item.classLevel === activeFilter || item.type === activeFilter
    );
  }, [activeFilter]);

  const scrollByAmount = (direction: 'prev' | 'next') => {
    const el = trackRef.current;
    if (!el) return;
    const distance = Math.min(el.clientWidth * 0.8, 380);
    el.scrollBy({
      left: direction === 'next' ? distance : -distance,
      behavior: 'smooth',
    });
  };

  return (
    <section id="featured" className="py-20 md:py-28 bg-[#F7F6F2] scroll-mt-20 overflow-x-clip">
      <div className="ds-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-[58ch]">
            <span className="inline-flex items-center rounded-full bg-white border border-[#111426]/10 text-[#5C42D4] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.09em] mb-4 shadow-xs">
              Curated Marketplace Samples
            </span>
            <h2 className="type-display-lg text-[#111426]">
              Popular picks for your preparation.
            </h2>
            <p className="mt-3 text-[17.5px] text-[#3D456B] leading-[1.6]">
              Explore resources students are looking for.{' '}
              <span className="text-[13.5px] text-[#565F85]">
                (Sample demonstration items.)
              </span>
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollByAmount('prev')}
              aria-label="Scroll previous resources"
              className="inline-flex h-[46px] w-[46px] items-center justify-center rounded-full border border-[#111426]/12 bg-white text-[#111426] shadow-[var(--shadow-xs)] hover:bg-[#111426] hover:text-white transition-colors cursor-pointer"
            >
              <ChevronLeft size={20} strokeWidth={ICON_STROKE_WIDTH} />
            </button>
            <button
              type="button"
              onClick={() => scrollByAmount('next')}
              aria-label="Scroll next resources"
              className="inline-flex h-[46px] w-[46px] items-center justify-center rounded-full border border-[#111426]/12 bg-white text-[#111426] shadow-[var(--shadow-xs)] hover:bg-[#111426] hover:text-white transition-colors cursor-pointer"
            >
              <ChevronRight size={20} strokeWidth={ICON_STROKE_WIDTH} />
            </button>
          </div>
        </div>

        {/* Interactive Marketplace Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-2 mb-6">
          {FILTER_OPTIONS.map((option) => {
            const active = activeFilter === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => {
                  onFilterChange(option);
                  trackRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
                }}
                className={cn(
                  'relative shrink-0 min-h-[40px] px-4 rounded-full text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap',
                  active
                    ? 'text-white'
                    : 'text-[#3D456B] bg-white/85 border border-[#111426]/8 hover:text-[#111426] hover:bg-white'
                )}
              >
                {active && (
                  <motion.span
                    layoutId="featured-filter-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#111426] shadow-sm"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{option}</span>
              </button>
            );
          })}
        </div>

        {/* Carousel */}
        <div className="relative">
          <div
            ref={trackRef}
            className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-6 pt-2 -mx-4 px-4 sm:mx-0 sm:px-0 no-scrollbar scroll-smooth"
          >
            {filteredResources.map((resource) => (
              <motion.div
                layout
                key={resource.id}
                initial={{ opacity: 0.9, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="snap-start shrink-0 w-[84vw] max-w-[320px] sm:w-[320px] lg:w-[336px]"
              >
                <MarketplaceProductCard
                  resource={resource}
                  onPreview={onPreview}
                  onViewDetails={onViewDetails}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
