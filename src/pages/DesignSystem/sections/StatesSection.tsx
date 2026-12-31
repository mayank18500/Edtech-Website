import { useState } from 'react';
import { FolderOpen, RefreshCw, SearchX } from 'lucide-react';
import { Button, Card, EmptyState, SkeletonCard } from '@/components/ui';
import { SectionHeader } from '../components/SectionHeader';
import { ICON_SIZES, ICON_STROKE_WIDTH } from '@/lib/icons';

export function StatesSection() {
  const [showLoaded, setShowLoaded] = useState(false);

  return (
    <section id="states" className="scroll-mt-24">
      <SectionHeader
        index="10"
        eyebrow="Loading & Empty"
        title="Skeleton Loaders & Empty States"
        description="Calm shimmer placeholders preserve layout geometry while content loads. Empty states guide users clearly without dead ends."
        rightSlot={
          <Button
            size="sm"
            variant="outline"
            leftIcon={<RefreshCw size={14} strokeWidth={ICON_STROKE_WIDTH} />}
            onClick={() => setShowLoaded((prev) => !prev)}
          >
            {showLoaded ? 'Show Skeletons' : 'Simulate Loaded'}
          </Button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {!showLoaded ? (
          <>
            <SkeletonCard />
            <SkeletonCard />
          </>
        ) : (
          <>
            <Card padding="lg" className="flex flex-col justify-center min-h-[260px]">
              <p className="type-overline text-[var(--status-success-text)]">Loaded State</p>
              <h4 className="type-h4 mt-2 text-[var(--text-primary)]">Layout Preserved</h4>
              <p className="type-body-sm mt-2 text-[var(--text-secondary)]">
                Placeholder geometry matches the loaded surface dimensions to avoid jarring content shifts.
              </p>
            </Card>
            <Card padding="lg" className="flex flex-col justify-center min-h-[260px]">
              <p className="type-overline text-[var(--status-success-text)]">Loaded State</p>
              <h4 className="type-h4 mt-2 text-[var(--text-primary)]">Smooth Shimmer Transition</h4>
              <p className="type-body-sm mt-2 text-[var(--text-secondary)]">
                Skeleton shimmer automatically honours reduced-motion preferences across browsers.
              </p>
            </Card>
          </>
        )}
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
        <EmptyState
          icon={<SearchX size={ICON_SIZES.lg} strokeWidth={ICON_STROKE_WIDTH} />}
          title="No Matching Items"
          description="Try adjusting your search keywords or clearing active filters to see available entries."
          action={<Button size="sm" variant="outline">Clear Filters</Button>}
        />
        <EmptyState
          icon={<FolderOpen size={ICON_SIZES.lg} strokeWidth={ICON_STROKE_WIDTH} />}
          title="Nothing Saved Yet"
          description="Items added in future workspace views will appear organised here."
          action={<Button size="sm" variant="primary">Primary Action</Button>}
        />
      </div>
    </section>
  );
}

