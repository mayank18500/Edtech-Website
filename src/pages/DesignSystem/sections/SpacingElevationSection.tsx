import {
  CONTAINER_WIDTHS,
  ELEVATION_SCALE,
  RADIUS_SCALE,
  SPACING_SCALE,
} from '@/design-system/tokens';
import { Card } from '@/components/ui';
import { SectionHeader } from '../components/SectionHeader';

export function SpacingElevationSection() {
  return (
    <section id="spacing" className="scroll-mt-24">
      <SectionHeader
        index="04"
        eyebrow="Layout & Elevation"
        title="4px Spacing Scale, Radii & Depth"
        description="Every gutter, control padding, card radius, and soft layered shadow derives from a predictable 4px geometric foundation."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Spacing scale */}
        <Card padding="md">
          <p className="text-[14px] font-semibold text-[var(--text-primary)] mb-4">Spacing Scale (4px Base)</p>
          <div className="flex flex-col gap-2.5">
            {SPACING_SCALE.map((s) => (
              <div key={s.token} className="flex items-center gap-3">
                <span className="font-mono text-[11px] text-[var(--text-tertiary)] w-[72px] shrink-0">
                  {s.px}px
                </span>
                <div className="flex-1 min-w-0 flex items-center gap-3">
                  <span
                    className="h-3 rounded-full bg-[var(--brand-primary)] shrink-0 opacity-85"
                    style={{ width: `${Math.min(s.px * 1.4, 180)}px` }}
                  />
                  <span className="text-[12px] text-[var(--text-muted)] truncate hidden sm:inline">
                    {s.use}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Radii & Containers */}
        <div className="flex flex-col gap-6">
          <Card padding="md">
            <p className="text-[14px] font-semibold text-[var(--text-primary)] mb-4">Border Radius Scale</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {RADIUS_SCALE.map((r) => (
                <div key={r.token} className="flex flex-col items-center text-center gap-2">
                  <span
                    className="h-14 w-14 border-2 border-[var(--brand-primary)] bg-[var(--brand-primary-soft)]"
                    style={{ borderRadius: r.value }}
                  />
                  <div>
                    <p className="font-mono text-[11px] font-medium text-[var(--text-primary)]">{r.value}</p>
                    <p className="text-[10.5px] text-[var(--text-muted)] leading-tight">{r.token.replace('--radius-', '')}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card padding="md">
            <p className="text-[14px] font-semibold text-[var(--text-primary)] mb-3.5">Container Widths</p>
            <div className="divide-y divide-[var(--border-subtle)]">
              {CONTAINER_WIDTHS.map((c) => (
                <div key={c.token} className="py-2 flex items-center justify-between gap-4 text-[13px]">
                  <span className="font-mono font-medium text-[var(--text-primary)]">{c.token}</span>
                  <span className="tabular-nums text-[var(--text-secondary)]">{c.value}</span>
                  <span className="text-[12px] text-[var(--text-muted)] hidden sm:inline text-right">{c.use}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Elevation */}
      <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {ELEVATION_SCALE.map((el) => (
          <div
            key={el.name}
            className="rounded-[var(--radius-lg)] bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-4 flex flex-col justify-between min-h-[112px]"
            style={{ boxShadow: `var(${el.token})` }}
          >
            <span className="text-[13px] font-semibold text-[var(--text-primary)]">{el.name}</span>
            <div>
              <p className="font-mono text-[10px] text-[var(--brand-primary-text)] truncate">{el.token}</p>
              <p className="text-[11px] text-[var(--text-muted)] mt-0.5 leading-snug">{el.use}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

