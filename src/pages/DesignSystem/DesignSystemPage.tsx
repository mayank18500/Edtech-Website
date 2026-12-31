import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Sun,
} from 'lucide-react';
import { DesignSystemLayout, DESIGN_SYSTEM_SECTIONS } from '@/layouts/DesignSystemLayout';
import { Badge, Button, Divider } from '@/components/ui';
import {
  EditorialReveal,
  KineticMarquee,
  MagneticElement,
  ThemeBand,
  WavyDivider,
} from '@/design-system/animations';
import { HeroFloatingComposition } from './components/FloatingMockups';
import { SectionHeader } from './components/SectionHeader';
import { BrandSection } from './sections/BrandSection';
import { ColorSection } from './sections/ColorSection';
import { TypographySection } from './sections/TypographySection';
import { SpacingElevationSection } from './sections/SpacingElevationSection';
import { ButtonsSection } from './sections/ButtonsSection';
import { FormsSection } from './sections/FormsSection';
import { CardsSection } from './sections/CardsSection';
import { FeedbackDataSection } from './sections/FeedbackDataSection';
import { DisclosureOverlaySection } from './sections/DisclosureOverlaySection';
import { StatesSection } from './sections/StatesSection';
import { MotionSection } from './sections/MotionSection';
import { PlayfulScrollSection } from './sections/PlayfulScrollSection';
import { ThemeComparisonSection } from './sections/ThemeComparisonSection';
import { ResponsiveSection } from './sections/ResponsiveSection';
import { ICON_SIZES, ICON_STROKE_WIDTH } from '@/lib/icons';

export function DesignSystemPage() {
  const [activeSection, setActiveSection] = useState('brand');
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const ids = DESIGN_SYSTEM_SECTIONS.map((s) => s.id);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0.05 }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <DesignSystemLayout activeSection={activeSection}>
      {/* 1. SUNLIT FULL-BLEED EDITORIAL HERO */}
      <section
        className="relative w-full overflow-x-clip border-b border-[var(--border-subtle)]"
        style={{ background: 'var(--gradient-hero-warm)' }}
      >
        <div className="ds-container pt-28 pb-16 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Hero Copy */}
            <motion.div
              initial={prefersReduced ? false : { y: 14 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              <div className="flex flex-wrap items-center gap-2.5 mb-6">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/85 dark:bg-white/10 backdrop-blur-md border border-[var(--border-default)] px-3.5 py-1.5 text-[12px] font-medium text-[var(--brand-primary-text)] shadow-[var(--shadow-xs)]">
                  <Sparkles size={13} strokeWidth={2} />
                  NIOS Study Store · Design System
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--pastel-emerald)] px-3 py-1.5 text-[12px] font-medium text-[var(--status-success-text)]">
                  <Sun size={13} strokeWidth={2} />
                  Light-First Identity
                </span>
              </div>

              <h1 className="type-display-xl text-[var(--text-primary)] tracking-[-0.04em]">
                Your learning journey,{' '}
                <span className="text-gradient-vibrant">made simpler.</span>
              </h1>

              <p className="type-body-lg text-[var(--text-secondary)] mt-6 max-w-[54ch] text-[18px] sm:text-[19.5px] leading-[1.58]">
                A warm, optimistic, and thoughtfully crafted visual foundation for an independent
                digital learning marketplace — designed to feel calm, trustworthy, and genuinely
                exciting to explore.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <MagneticElement strength={10}>
                  <Button
                    size="lg"
                    variant="primary"
                    rightIcon={<ArrowDown size={ICON_SIZES.sm} strokeWidth={ICON_STROKE_WIDTH} />}
                    onClick={() => scrollTo('playful')}
                    className="rounded-full px-7"
                  >
                    Try Interactive Scroll
                  </Button>
                </MagneticElement>
                <MagneticElement strength={8}>
                  <Button
                    size="lg"
                    variant="outline"
                    onClick={() => scrollTo('colors')}
                    className="rounded-full px-7 bg-white/80 dark:bg-transparent backdrop-blur-sm"
                  >
                    Explore Palette
                  </Button>
                </MagneticElement>
              </div>

              {/* Calm trust cues */}
              <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-[13px] font-medium text-[var(--text-secondary)]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={15} className="text-[#19A087]" />
                  Geist Sans Typography
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={15} className="text-[#7358EB]" />
                  Smooth Scroll Choreography
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={15} className="text-[#DC942D]" />
                  Independent Platform
                </span>
              </div>
            </motion.div>

            {/* Floating Resource Mockup Composition */}
            <div className="lg:col-span-5">
              <HeroFloatingComposition />
            </div>
          </div>
        </div>
      </section>

      {/* Playful Infinite Ribbon Marquee right beneath Hero */}
      <KineticMarquee
        tone="violet"
        speed={30}
        items={[
          'Warm & Optimistic',
          'Class 10 & Class 12 Focused',
          'Interactive 3D Cards',
          'Smooth Scroll Choreography',
          'Light-First Simplicity',
          'Independent Platform',
        ]}
      />

      {/* Organic Wave directly out of Electric Violet Marquee into Crisp White */}
      <div className="bg-[#7358EB] -mt-px">
        <WavyDivider fill="var(--bg-surface)" />
      </div>

      {/* 2. BRAND IDENTITY (Crisp White Band) */}
      <ThemeBand id="brand" tone="surface" className="py-16 md:py-24 !border-t-0">
        <div className="ds-container">
          <BrandSection />
        </div>
      </ThemeBand>

      {/* Organic Wave into Playful Scroll Showcase */}
      <div className="bg-[var(--bg-surface)]">
        <WavyDivider fill="var(--bg-canvas)" />
      </div>

      {/* 2.5 PLAYFUL INTERACTIVE SCROLL BETWEEN PRODUCTS */}
      <ThemeBand id="playful" tone="ivory" className="py-16 md:py-24">
        <div className="ds-container">
          <PlayfulScrollSection />
        </div>
      </ThemeBand>

      {/* 3. VIBRANT PALETTE & CURATED PAIRINGS (Warm Ivory) */}
      <ThemeBand id="colors" tone="surface" className="py-20 md:py-28">
        <div className="ds-container">
          <ColorSection />
        </div>
      </ThemeBand>

      {/* 4. EDITORIAL TYPOGRAPHY (Soft Aurora Pastel Band) */}
      <ThemeBand id="typography" tone="aurora" className="py-20 md:py-28">
        <div className="ds-container">
          <TypographySection />
        </div>
      </ThemeBand>

      {/* 5. SCROLL CHOREOGRAPHY & MOTION (Warm Ivory) */}
      <ThemeBand id="motion" tone="ivory" className="py-20 md:py-28">
        <div className="ds-container">
          <MotionSection />
        </div>
      </ThemeBand>

      {/* Subtle Playful Wave into Midnight Navy Contrast Band */}
      <div className="bg-[var(--bg-canvas)]">
        <WavyDivider fill="#171b32" />
      </div>

      {/* 6. STRATEGIC MIDNIGHT NAVY CONTRAST BAND */}
      <ThemeBand tone="navy" className="py-20 md:py-28 !border-t-0">
        <div className="ds-container">
          <SectionHeader
            eyebrow="Visual Rhythm"
            title="Strategic dark bands elevate the light."
            description="Instead of making the whole interface dark, Midnight Navy appears selectively to create cinematic contrast, anchor key highlights, and showcase luminous Violet, Emerald, and Amber accents."
            tone="inverse"
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                badge: 'Optimism',
                title: 'Light leads 80% of the journey',
                copy: 'Warm ivory keeps reading effortless and inviting across every page.',
                accent: '#F4B65D',
              },
              {
                badge: 'Contrast',
                title: 'Navy creates calm focal moments',
                copy: 'Used purposefully for storytelling highlights, announcements, and footers.',
                accent: '#876FF0',
              },
              {
                badge: 'Clarity',
                title: 'Independent & unmistakably modern',
                copy: 'Editorial typography and glowing restraint — never generic coaching templates.',
                accent: '#20B99A',
              },
            ].map((item, idx) => (
              <EditorialReveal key={item.badge} delay={idx * 0.08}>
                <div className="h-full rounded-[var(--radius-2xl)] border border-white/12 bg-white/[0.04] backdrop-blur-md p-7 flex flex-col justify-between">
                  <div>
                    <span
                      className="inline-block h-2.5 w-2.5 rounded-full mb-5"
                      style={{ backgroundColor: item.accent }}
                    />
                    <p className="type-overline text-[#9BA3C0]">{item.badge}</p>
                    <h3 className="type-h3 text-[#F7F6F2] mt-2">{item.title}</h3>
                    <p className="type-body-sm text-[#C3C8DB] mt-2.5">{item.copy}</p>
                  </div>
                  <div className="mt-6 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#C2B6F8]">
                    <span>Design principle</span>
                    <ArrowRight size={13} />
                  </div>
                </div>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </ThemeBand>

      {/* 7. COMPONENTS STUDIO (Warm Ivory) */}
      <ThemeBand id="buttons" tone="ivory" className="py-20 md:py-28">
        <div className="ds-container flex flex-col gap-20 md:gap-24">
          <ButtonsSection />
          <Divider />
          <FormsSection />
          <Divider />
          <div id="cards" className="scroll-mt-24">
            <CardsSection />
          </div>
          <Divider />
          <SpacingElevationSection />
          <Divider />
          <FeedbackDataSection />
          <Divider />
          <DisclosureOverlaySection />
          <Divider />
          <StatesSection />
        </div>
      </ThemeBand>

      {/* 8. SIDE-BY-SIDE LIGHT & DARK THEMES (Mint Breeze Pastel Band) */}
      <ThemeBand id="themes" tone="mint" className="py-20 md:py-28">
        <div className="ds-container">
          <ThemeComparisonSection />
        </div>
      </ThemeBand>

      {/* 9. RESPONSIVE CRAFT (Warm Ivory) */}
      <ThemeBand id="responsive" tone="ivory" className="py-20 md:py-28">
        <div className="ds-container">
          <ResponsiveSection />

          {/* Closing Trust Callout */}
          <EditorialReveal className="mt-16">
            <div
              className="rounded-[var(--radius-3xl)] border border-[var(--border-default)] p-8 sm:p-12 text-center flex flex-col items-center shadow-[var(--shadow-sm)]"
              style={{ background: 'var(--gradient-sunset-mist)' }}
            >
              <Badge variant="neutral" className="bg-white/85 dark:bg-white/10 mb-5" icon={<ShieldCheck size={13} />}>
                Phase 1 Ready for Approval
              </Badge>
              <h3 className="type-display-lg !text-[clamp(1.75rem,3vw,2.5rem)] text-[var(--text-primary)] max-w-[22ch]">
                Warm, clear, and ready for Phase 2.
              </h3>
              <p className="type-body-md text-[var(--text-secondary)] mt-3 max-w-[52ch]">
                Every token, pastel atmosphere, scroll primitive, and component foundation is ready
                to power the storefront once you approve this visual direction.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Button
                  variant="primary"
                  className="rounded-full px-6"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                >
                  Back to Top
                </Button>
              </div>
            </div>
          </EditorialReveal>
        </div>
      </ThemeBand>
    </DesignSystemLayout>
  );
}
