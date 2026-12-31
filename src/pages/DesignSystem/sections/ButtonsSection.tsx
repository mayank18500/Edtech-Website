import { useState } from 'react';
import { ArrowRight, Bookmark, Download, Plus, Trash2 } from 'lucide-react';
import { Button, Card } from '@/components/ui';
import { SectionHeader } from '../components/SectionHeader';
import { ICON_SIZES, ICON_STROKE_WIDTH } from '@/lib/icons';

export function ButtonsSection() {
  const [simLoading, setSimLoading] = useState(false);

  const handleSim = () => {
    setSimLoading(true);
    window.setTimeout(() => setSimLoading(false), 1800);
  };

  return (
    <div>
      <SectionHeader
        eyebrow="Interactive Controls"
        title="Buttons built to feel crisp and satisfying."
        description="Consistent 44px minimum touch height on default buttons, subtle hover lift, responsive spring press, focus-visible rings, and full icon, loading, and disabled states."
      />

      <div className="grid grid-cols-1 gap-4">
        <Card padding="lg">
          <p className="type-overline text-[var(--text-muted)] mb-5">Core Variants</p>
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary" rightIcon={<ArrowRight size={ICON_SIZES.sm} strokeWidth={ICON_STROKE_WIDTH} />}>
              Primary Action
            </Button>
            <Button variant="secondary">Secondary Action</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive" leftIcon={<Trash2 size={ICON_SIZES.sm} strokeWidth={ICON_STROKE_WIDTH} />}>
              Destructive
            </Button>
          </div>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card padding="lg">
            <p className="type-overline text-[var(--text-muted)] mb-5">Sizes & Icon Buttons</p>
            <div className="flex flex-wrap items-center gap-3">
              <Button size="sm" variant="outline">Small</Button>
              <Button size="md" variant="primary">Medium (44px)</Button>
              <Button size="lg" variant="secondary">Large</Button>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Button size="icon" variant="primary" aria-label="Add item">
                <Plus size={ICON_SIZES.md} strokeWidth={ICON_STROKE_WIDTH} />
              </Button>
              <Button size="icon" variant="secondary" aria-label="Download specimen">
                <Download size={ICON_SIZES.md} strokeWidth={ICON_STROKE_WIDTH} />
              </Button>
              <Button size="icon" variant="outline" aria-label="Bookmark">
                <Bookmark size={ICON_SIZES.md} strokeWidth={ICON_STROKE_WIDTH} />
              </Button>
              <Button size="icon" variant="ghost" aria-label="Remove">
                <Trash2 size={ICON_SIZES.md} strokeWidth={ICON_STROKE_WIDTH} />
              </Button>
            </div>
          </Card>

          <Card padding="lg">
            <p className="type-overline text-[var(--text-muted)] mb-5">Loading & Disabled States</p>
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="primary" loading loadingText="Saving...">
                Save Changes
              </Button>
              <Button variant="outline" loading loadingText="Loading...">
                Fetch
              </Button>
              <Button variant="secondary" onClick={handleSim} loading={simLoading} loadingText="Processing...">
                Click to Test Loading
              </Button>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Button variant="primary" disabled>Disabled Primary</Button>
              <Button variant="outline" disabled>Disabled Outline</Button>
              <Button variant="destructive" disabled>Disabled Destructive</Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

