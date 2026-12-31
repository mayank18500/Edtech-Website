import { motion } from 'framer-motion';
import { ArrowUpRight, Eye } from 'lucide-react';
import { Badge, Button } from '@/components/ui';
import { DocumentCover } from './DocumentCover';
import type { SampleResource } from '@/data/homepageData';
import { cn } from '@/lib/cn';
import { ICON_STROKE_WIDTH } from '@/lib/icons';

export interface MarketplaceProductCardProps {
  resource: SampleResource;
  onPreview: (resource: SampleResource) => void;
  onViewDetails: (resource: SampleResource) => void;
  className?: string;
}

/**
 * Reusable marketplace ProductCard engineered for both Phase 2 Homepage
 * carousel and Phase 3 catalogue grid.
 */
export function MarketplaceProductCard({
  resource,
  onPreview,
  onViewDetails,
  className,
}: MarketplaceProductCardProps) {
  return (
    <motion.article
      whileHover={{ y: -5 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'group flex flex-col h-full rounded-[26px] border border-[var(--border-default)] bg-[var(--bg-surface)]',
        'shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-lg)] hover:border-[var(--border-strong)]',
        'overflow-hidden transition-[border-color,box-shadow] duration-300',
        className
      )}
    >
      {/* Visual Cover Stage */}
      <div
        className="relative h-[238px] w-full flex items-center justify-center p-5 overflow-hidden border-b border-[var(--border-subtle)]"
        style={{ background: resource.pastelBg }}
      >
        {/* Top corner badges */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 z-10">
          <Badge variant="neutral" size="sm" className="bg-white/90 text-[#111426] border-black/8 shadow-xs">
            {resource.type}
          </Badge>
          <span className="inline-flex items-center rounded-full bg-white/85 text-[#565F85] px-2.5 py-0.5 text-[10.5px] font-semibold border border-black/6">
            Sample
          </span>
        </div>

        {/* Cover mockup with smooth zoom + slight straighten on hover */}
        <div className="mt-4 transition-transform duration-500 ease-[var(--ease-standard)] group-hover:scale-[1.06] group-hover:-rotate-1 -rotate-2">
          <DocumentCover
            variant={resource.coverVariant}
            classLevel={resource.classLevel}
            subjectCode={resource.code}
            type={resource.type}
            title={resource.title}
            size="sm"
          />
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-[12px] font-medium text-[var(--text-tertiary)]">
          <span>{resource.classLevel} · {resource.subject}</span>
        </div>

        <h3 className="mt-2 text-[17.5px] font-semibold leading-[1.28] tracking-[-0.02em] text-[var(--text-primary)] line-clamp-2">
          {resource.title}
        </h3>

        <p className="mt-1.5 text-[12px] font-medium text-[var(--text-muted)]">
          {resource.session}
        </p>

        {/* Bottom Price & Actions */}
        <div className="mt-auto pt-5 flex items-end justify-between gap-3 border-t border-[var(--border-subtle)] mt-5">
          <div>
            <p className="text-[11px] text-[var(--text-muted)] leading-none mb-1">Sample price</p>
            <p className="text-[22px] font-semibold tracking-[-0.03em] text-[var(--text-primary)] tabular-nums leading-none">
              ₹{resource.price}
            </p>
          </div>

          <div className="flex items-center gap-1.5">
            <Button
              size="sm"
              variant="outline"
              onClick={() => onPreview(resource)}
              className="rounded-full min-h-[38px] px-3"
              leftIcon={<Eye size={14} strokeWidth={ICON_STROKE_WIDTH} />}
            >
              Preview
            </Button>
            <Button
              size="sm"
              variant="primary"
              onClick={() => onViewDetails(resource)}
              className="rounded-full min-h-[38px] px-3.5"
              rightIcon={<ArrowUpRight size={14} strokeWidth={ICON_STROKE_WIDTH} />}
            >
              Details
            </Button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

