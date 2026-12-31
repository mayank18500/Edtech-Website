import {
  ArrowRight,
  BookOpen,
  Compass,
  FileText,
  Info,
  Layers,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  Badge,
  Button,
  CategoryCard,
  FeatureCard,
  GlassSurface,
  InfoCard,
  ProductCard,
  StatCard,
} from '@/components/ui';
import { EditorialReveal } from '@/design-system/animations';
import { SectionHeader } from '../components/SectionHeader';
import { ICON_SIZES, ICON_STROKE_WIDTH } from '@/lib/icons';

function PastelDocMockup({
  gradient,
  accent,
  label,
}: {
  gradient: string;
  accent: string;
  label: string;
}) {
  return (
    <div
      className="h-full w-full flex items-center justify-center p-6 relative overflow-hidden"
      style={{ background: gradient }}
    >
      <div className="relative w-32 rounded-[14px] bg-white/95 dark:bg-[#171b32] border border-black/6 dark:border-white/10 shadow-[0_14px_30px_-10px_rgba(17,20,38,0.18)] p-3.5 flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span
            className="h-6 w-6 rounded-[7px] flex items-center justify-center text-white"
            style={{ backgroundColor: accent }}
          >
            <FileText size={13} strokeWidth={ICON_STROKE_WIDTH} />
          </span>
          <span className="text-[9px] font-semibold uppercase tracking-[0.06em] text-[#565F85] dark:text-[#9BA3C0]">
            {label}
          </span>
        </div>
        <div className="space-y-1.5 mt-1">
          <div className="h-2 w-full rounded-full bg-[#111426]/14 dark:bg-white/20" />
          <div className="h-2 w-4/5 rounded-full bg-[#111426]/10 dark:bg-white/15" />
          <div className="h-2 w-2/3 rounded-full bg-[#111426]/8 dark:bg-white/12" />
        </div>
      </div>
    </div>
  );
}

export function CardsSection() {
  return (
    <div>
      <SectionHeader
        eyebrow="Surfaces & Card Craft"
        title="Soft, tactile foundations built to invite clicks."
        description="Rounded editorial cards with subtle pastel previews, gentle hover image zoom, and layered elevation. Labels below use neutral design-system placeholders — no fake storefront catalogue data."
      />

      {/* Rich Product Card Specimens + Glass */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <EditorialReveal delay={0}>
          <ProductCard
            badge={<Badge variant="primary" size="sm">Specimen A</Badge>}
            mediaSlot={
              <PastelDocMockup
                gradient="var(--gradient-aurora-soft)"
                accent="#7358EB"
                label="Sheet"
              />
            }
            overline="Product Card Foundation"
            title="Resource Title Placeholder"
            description="Subtle pastel preview zooms gently on hover while keeping typography calm and scannable."
            meta={
              <div className="flex items-center gap-2">
                <Badge variant="neutral" size="sm">Tag Slot</Badge>
                <Badge variant="success" size="sm" dot>Ready</Badge>
              </div>
            }
            price="₹000"
            priceNote="Tabular numeral slot"
            action={
              <Button size="sm" variant="primary" rightIcon={<ArrowRight size={14} />}>
                Preview
              </Button>
            }
          />
        </EditorialReveal>

        <EditorialReveal delay={0.07}>
          <ProductCard
            badge={<Badge variant="warning" size="sm">Specimen B</Badge>}
            mediaSlot={
              <PastelDocMockup
                gradient="var(--gradient-sunset-mist)"
                accent="#DC942D"
                label="Guide"
              />
            }
            overline="Alternate Warm Wash"
            title="Study Pack Placeholder"
            description="Amber-to-lavender wash adds warmth and optimism without overwhelming contrast."
            meta={
              <div className="flex items-center gap-2">
                <Badge variant="neutral" size="sm">Module</Badge>
                <Badge variant="warning" size="sm">Warm Tone</Badge>
              </div>
            }
            price="₹000"
            priceNote="Tabular numeral slot"
            action={
              <Button size="sm" variant="secondary" rightIcon={<ArrowRight size={14} />}>
                Explore
              </Button>
            }
          />
        </EditorialReveal>

        <EditorialReveal delay={0.14}>
          <GlassSurface
            padding="lg"
            className="h-full relative overflow-hidden rounded-[var(--radius-2xl)] flex flex-col justify-between min-h-[320px]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-12 -right-12 h-44 w-44 rounded-full blur-3xl opacity-55"
              style={{ background: 'radial-gradient(circle, #7358EB 0%, transparent 70%)' }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-10 -left-10 h-40 w-40 rounded-full blur-3xl opacity-50"
              style={{ background: 'radial-gradient(circle, #20B99A 0%, transparent 70%)' }}
            />
            <div className="relative z-10">
              <Badge variant="neutral" size="sm">Glass Surface</Badge>
              <h4 className="type-h3 mt-5 text-[var(--text-primary)]">
                Translucent depth over sunlit washes.
              </h4>
              <p className="type-body-sm mt-2.5 text-[var(--text-secondary)]">
                Pairs frosted backdrop blur with hairline highlights for sticky navigation bars and floating callouts.
              </p>
            </div>
            <div className="relative z-10 mt-6 flex items-center gap-2 text-[12px] font-medium text-[var(--brand-primary-text)]">
              <Sparkles size={15} />
              <span>Uses semantic --bg-glass</span>
            </div>
          </GlassSurface>
        </EditorialReveal>
      </div>

      {/* Category Cards */}
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <CategoryCard
          icon={<BookOpen size={ICON_SIZES.md} strokeWidth={ICON_STROKE_WIDTH} />}
          title="Category Slot A"
          subtitle="Secondary level structure"
          countLabel="00 items slot"
          accentColor="violet"
        />
        <CategoryCard
          icon={<Layers size={ICON_SIZES.md} strokeWidth={ICON_STROKE_WIDTH} />}
          title="Category Slot B"
          subtitle="Senior secondary structure"
          countLabel="00 items slot"
          accentColor="emerald"
        />
        <CategoryCard
          icon={<Compass size={ICON_SIZES.md} strokeWidth={ICON_STROKE_WIDTH} />}
          title="Category Slot C"
          subtitle="Guided planning layout"
          countLabel="00 items slot"
          accentColor="amber"
        />
        <CategoryCard
          icon={<ShieldCheck size={ICON_SIZES.md} strokeWidth={ICON_STROKE_WIDTH} />}
          title="Category Slot D"
          subtitle="High-contrast neutral"
          countLabel="00 items slot"
          accentColor="navy"
        />
      </div>

      {/* Feature + Stats + Callouts */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-5">
        <FeatureCard
          icon={<Sparkles size={ICON_SIZES.lg} strokeWidth={ICON_STROKE_WIDTH} />}
          tag={<Badge variant="success" size="sm" dot>Polished</Badge>}
          title="Feature Card Foundation"
          description="Balanced editorial spacing, crisp Lucide icon container, and clear contrast across light and dark modes."
        />
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatCard label="Stat Specimen A" value="0,000" delta="+0.0%" deltaDirection="up" hint="Positive trend slot" />
          <StatCard label="Stat Specimen B" value="00.0%" delta="0.0%" deltaDirection="neutral" hint="Neutral baseline" />
          <StatCard label="Stat Specimen C" value="₹0,000" delta="-0.0%" deltaDirection="down" hint="Decline slot" />
          <div className="sm:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-4">
            <InfoCard
              tone="info"
              icon={<Info size={ICON_SIZES.md} strokeWidth={ICON_STROKE_WIDTH} />}
              title="Informational Callout"
              description="Friendly notice container for helpful student guidance and tips."
            />
            <InfoCard
              tone="success"
              icon={<ShieldCheck size={ICON_SIZES.md} strokeWidth={ICON_STROKE_WIDTH} />}
              title="Success Callout"
              description="Fresh emerald surface for positive confirmations and readiness badges."
            />
          </div>
        </div>
      </div>
    </div>
  );
}
