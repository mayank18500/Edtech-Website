import { Monitor, Smartphone, Tablet } from 'lucide-react';
import { Badge, Card } from '@/components/ui';
import { useBreakpoint } from '@/hooks';
import { SectionHeader } from '../components/SectionHeader';
import { ICON_SIZES, ICON_STROKE_WIDTH } from '@/lib/icons';

const SPECS = [
  {
    key: 'mobile',
    icon: Smartphone,
    label: 'Mobile',
    range: '320px – 767px',
    columns: '1–2 cols',
    notes: 'Single-column forms, stacked CTAs, drawer navigation, 44×44px touch targets.',
  },
  {
    key: 'tablet',
    icon: Tablet,
    label: 'Tablet',
    range: '768px – 1023px',
    columns: '2 cols',
    notes: 'Balanced two-column grids, expanded card padding, adaptive fluid type.',
  },
  {
    key: 'desktop',
    icon: Monitor,
    label: 'Desktop',
    range: '1024px+',
    columns: '3–4+ cols',
    notes: 'Sticky sidebar index, generous editorial whitespace, max 1240px container.',
  },
] as const;

export function ResponsiveSection() {
  const { current } = useBreakpoint();

  return (
    <div>
      <SectionHeader
        eyebrow="Responsive Craft"
        title="Designed to shine on every screen."
        description="Built mobile-first with zero horizontal overflow, generous touch targets, and interactions that feel just as delightful on a phone as on a desktop monitor."
        rightSlot={
          <Badge variant="primary" dot>
            Active Viewport: {current.charAt(0).toUpperCase() + current.slice(1)}
          </Badge>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {SPECS.map(({ key, icon: Icon, label, range, columns, notes }) => {
          const isCurrent = current === key;
          return (
            <Card
              key={key}
              padding="md"
              className={
                isCurrent
                  ? 'border-[var(--brand-primary)] ring-2 ring-[var(--ring-focus)]'
                  : undefined
              }
            >
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] bg-[var(--bg-surface-sunken)] text-[var(--brand-primary)]">
                  <Icon size={ICON_SIZES.md} strokeWidth={ICON_STROKE_WIDTH} />
                </span>
                {isCurrent && <Badge variant="primary" size="sm">Active</Badge>}
              </div>
              <h4 className="type-h4 text-[var(--text-primary)]">{label}</h4>
              <p className="mt-1 font-mono text-[12px] text-[var(--brand-primary-text)] tabular-nums">
                {range} · {columns}
              </p>
              <p className="mt-2.5 text-[13px] leading-[1.5] text-[var(--text-secondary)]">
                {notes}
              </p>
            </Card>
          );
        })}
      </div>

      {/* Responsive Grid Specimen */}
      <Card padding="md" className="mt-5">
        <div className="flex items-center justify-between mb-3.5">
          <p className="text-[13px] font-semibold text-[var(--text-primary)]">
            Live Fluid Grid Specimen (1 → 2 → 4 Columns)
          </p>
          <span className="font-mono text-[11px] text-[var(--text-muted)]">Resize viewport to inspect</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {['01', '02', '03', '04'].map((num) => (
            <div
              key={num}
              className="h-14 rounded-[var(--radius-md)] border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface-subtle)] flex items-center justify-center font-mono text-[12.5px] font-medium text-[var(--text-secondary)] tabular-nums"
            >
              Column Slot {num}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

