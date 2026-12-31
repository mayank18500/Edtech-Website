import { TYPOGRAPHY_SCALE } from '@/design-system/tokens';
import { Card } from '@/components/ui';
import { SectionHeader } from '../components/SectionHeader';

export function TypographySection() {
  return (
    <div>
      <SectionHeader
        eyebrow="Typography"
        title="Expressive Geist Sans hierarchy."
        description="Oversized confident headlines paired with relaxed, legible reading copy. Fluid clamp() scaling adapts effortlessly from pocket screens to wide desktop displays, with Inter as fallback."
      />

      <Card padding="none" className="overflow-hidden divide-y divide-[var(--border-subtle)]">
        {TYPOGRAPHY_SCALE.map((spec) => (
          <div
            key={spec.name}
            className="p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-8"
          >
            <div className="lg:w-[210px] shrink-0">
              <p className="text-[13px] font-semibold text-[var(--text-primary)]">{spec.name}</p>
              <p className="mt-1 font-mono text-[11px] text-[var(--text-muted)] tabular-nums">
                {spec.size} · w{spec.weight} · lh {spec.lineHeight}
              </p>
              <p className="mt-0.5 text-[11.5px] text-[var(--text-tertiary)]">{spec.usage}</p>
            </div>
            <div className="min-w-0 flex-1">
              <p className={`${spec.className} text-[var(--text-primary)] break-words`}>
                {spec.sample}
              </p>
            </div>
          </div>
        ))}
      </Card>

      {/* Tabular Numerals Showcase */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card padding="md">
          <span className="type-overline text-[var(--text-muted)]">Tabular Numerals (Recommended)</span>
          <div className="mt-3 space-y-1.5 font-medium text-[22px] tracking-[-0.02em] text-[var(--text-primary)] tabular-nums">
            <div className="flex justify-between"><span>Specimen A</span><span>₹ 1,111.00</span></div>
            <div className="flex justify-between"><span>Specimen B</span><span>₹ 2,488.50</span></div>
            <div className="flex justify-between"><span>Specimen C</span><span>₹ 9,000.00</span></div>
          </div>
          <p className="mt-3 text-[12px] text-[var(--text-tertiary)]">
            Class: <code className="font-mono text-[var(--brand-primary-text)]">.tabular-nums</code> — columns align precisely for pricing and metrics.
          </p>
        </Card>

        <Card padding="md">
          <span className="type-overline text-[var(--text-muted)]">Font Family Stack</span>
          <div className="mt-3 space-y-2.5 text-[13px]">
            <div>
              <p className="font-semibold text-[var(--text-primary)]">Primary UI & Display</p>
              <p className="font-mono text-[11.5px] text-[var(--text-tertiary)] mt-0.5">
                Geist Sans → Geist → Inter → system-ui
              </p>
            </div>
            <div>
              <p className="font-semibold text-[var(--text-primary)]">Tokens & Code Metadata</p>
              <p className="font-mono text-[11.5px] text-[var(--text-tertiary)] mt-0.5">
                Geist Mono → ui-monospace → Menlo
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

