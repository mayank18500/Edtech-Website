import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Compass,
  Layers,
  MoveHorizontal,
  RotateCcw,
  Sparkles,
  Wand2,
} from 'lucide-react';
import { Badge, Button, Card } from '@/components/ui';
import {
  HorizontalStoryTrack,
  MOTION_DURATION,
  ParallaxLayer,
  fadeInVariants,
  fadeUpVariants,
  scaleInVariants,
  staggerContainerVariants,
  staggerItemVariants,
} from '@/design-system/animations';
import { SectionHeader } from '../components/SectionHeader';

const STORY_PANELS = [
  {
    step: '01',
    title: 'Calm First Impressions',
    copy: 'Warm ivory canvases greet learners with optimism instead of clutter or dark dashboards.',
    gradient: 'var(--gradient-aurora-soft)',
    icon: Sparkles,
    accent: '#7358EB',
  },
  {
    step: '02',
    title: 'Effortless Discovery',
    copy: 'Scroll-linked reveals and horizontal storytelling rails guide attention naturally without hijacking scroll.',
    gradient: 'var(--gradient-mint-breeze)',
    icon: Compass,
    accent: '#19A087',
  },
  {
    step: '03',
    title: 'Warm Interactive Depth',
    copy: 'Layered cards lift smoothly, media breathes with subtle zoom, and buttons give crisp tactile feedback.',
    gradient: 'var(--gradient-sunset-mist)',
    icon: Layers,
    accent: '#DC942D',
  },
  {
    step: '04',
    title: 'Polished Restraint',
    copy: 'Every animation finishes briskly within natural easing curves and honours prefers-reduced-motion.',
    gradient: 'var(--gradient-aurora-soft)',
    icon: Wand2,
    accent: '#7358EB',
  },
];

const DURATION_TABLE = [
  { label: 'Micro-interactions', range: '150–200ms', example: 'Button press, hover lift, tooltip' },
  { label: 'Standard transitions', range: '200–300ms', example: 'Modal, dropdown, tab glide' },
  { label: 'Editorial reveals', range: '450–620ms', example: 'Masked headings, story panels' },
  { label: 'Ambient float', range: '7.5–12s', example: 'Soft background drift & mockups' },
];

export function MotionSection() {
  const [replayKey, setReplayKey] = useState(0);
  const prefersReduced = useReducedMotion();

  return (
    <div>
      <SectionHeader
        eyebrow="Scroll & Motion Language"
        title="Smooth choreography that feels alive."
        description="Powered by Framer Motion scroll progress, parallax depth, masked text reveals, and native-feeling horizontal story tracks. Zero scroll hijacking — fast, fluid, and reduced-motion safe."
        rightSlot={
          <Button
            size="sm"
            variant="outline"
            leftIcon={<RotateCcw size={14} />}
            onClick={() => setReplayKey((k) => k + 1)}
          >
            Replay Entrances
          </Button>
        }
      />

      {prefersReduced && (
        <div className="mb-6">
          <Badge variant="warning" dot>
            prefers-reduced-motion is active — motion is gracefully simplified.
          </Badge>
        </div>
      )}

      {/* Horizontal Storytelling Track Showcase */}
      <div className="mb-10">
        <div className="flex items-center justify-between gap-3 mb-4">
          <p className="type-overline text-[var(--text-muted)]">
            Horizontal Storytelling Rail — Scroll or Swipe Sideways
          </p>
          <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[var(--text-tertiary)]">
            <MoveHorizontal size={15} />
            Native snap track
          </span>
        </div>

        <HorizontalStoryTrack>
          {STORY_PANELS.map((panel) => {
            const Icon = panel.icon;
            return (
              <div
                key={panel.step}
                className="snap-start shrink-0 w-[84vw] sm:w-[360px] lg:w-[380px] rounded-[var(--radius-3xl)] border border-[var(--border-default)] p-6 sm:p-7 flex flex-col justify-between min-h-[250px] shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-md)] transition-shadow"
                style={{ background: panel.gradient }}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="inline-flex h-11 w-11 items-center justify-center rounded-[14px] bg-white/90 shadow-xs"
                    style={{ color: panel.accent }}
                  >
                    <Icon size={20} strokeWidth={1.75} />
                  </span>
                  <span className="font-mono text-[12px] font-semibold text-[var(--text-tertiary)] tabular-nums">
                    {panel.step}
                  </span>
                </div>
                <div className="mt-8">
                  <h4 className="type-h3 text-[var(--text-primary)]">{panel.title}</h4>
                  <p className="type-body-sm mt-2 text-[var(--text-secondary)]">{panel.copy}</p>
                  <span
                    className="mt-4 inline-flex items-center gap-1 text-[12.5px] font-semibold"
                    style={{ color: panel.accent }}
                  >
                    Reusable scroll pattern <ArrowRight size={13} />
                  </span>
                </div>
              </div>
            );
          })}
        </HorizontalStoryTrack>
      </div>

      {/* Live Replayable Motion Primitives */}
      <div key={replayKey} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card padding="md" className="overflow-hidden rounded-[var(--radius-2xl)]">
          <p className="type-caption text-[var(--text-muted)] mb-3">Fade In</p>
          <motion.div
            variants={fadeInVariants}
            initial={prefersReduced ? 'visible' : 'hidden'}
            animate="visible"
            className="h-24 rounded-[14px] bg-[var(--brand-primary-soft)] border border-[var(--brand-primary-border)] flex items-center justify-center text-[13px] font-medium text-[var(--brand-primary-text)]"
          >
            Opacity 0 → 1
          </motion.div>
        </Card>

        <Card padding="md" className="overflow-hidden rounded-[var(--radius-2xl)]">
          <p className="type-caption text-[var(--text-muted)] mb-3">Fade Up</p>
          <motion.div
            variants={fadeUpVariants}
            initial={prefersReduced ? 'visible' : 'hidden'}
            animate="visible"
            className="h-24 rounded-[14px] bg-[var(--status-success-soft)] border border-[var(--status-success-border)] flex items-center justify-center text-[13px] font-medium text-[var(--status-success-text)]"
          >
            y: 18px → 0
          </motion.div>
        </Card>

        <Card padding="md" className="overflow-hidden rounded-[var(--radius-2xl)]">
          <p className="type-caption text-[var(--text-muted)] mb-3">Scale In</p>
          <motion.div
            variants={scaleInVariants}
            initial={prefersReduced ? 'visible' : 'hidden'}
            animate="visible"
            className="h-24 rounded-[14px] bg-[var(--status-warning-soft)] border border-[var(--status-warning-border)] flex items-center justify-center text-[13px] font-medium text-[var(--status-warning-text)]"
          >
            0.95 → 1.00
          </motion.div>
        </Card>

        <Card padding="md" className="overflow-hidden rounded-[var(--radius-2xl)]">
          <p className="type-caption text-[var(--text-muted)] mb-3">Staggered Reveal</p>
          <motion.div
            variants={staggerContainerVariants}
            initial={prefersReduced ? 'visible' : 'hidden'}
            animate="visible"
            className="h-24 grid grid-cols-3 gap-2"
          >
            {[0, 1, 2].map((idx) => (
              <motion.div
                key={idx}
                variants={staggerItemVariants}
                className="rounded-[10px] bg-[var(--brand-secondary)] text-[var(--text-inverse)] flex items-center justify-center font-mono text-[12px] font-medium"
              >
                0{idx + 1}
              </motion.div>
            ))}
          </motion.div>
        </Card>
      </div>

      {/* Scroll Parallax Live Row + Timing Guidelines */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Card padding="lg" className="rounded-[var(--radius-2xl)]">
          <p className="type-overline text-[var(--text-muted)] mb-4">Duration & Easing Guidelines</p>
          <div className="divide-y divide-[var(--border-subtle)]">
            {DURATION_TABLE.map((row) => (
              <div
                key={row.label}
                className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-3 text-[13.5px]"
              >
                <span className="font-medium text-[var(--text-primary)]">{row.label}</span>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-mono text-[12px] text-[var(--brand-primary-text)] tabular-nums">
                    {row.range}
                  </span>
                  <span className="text-[12px] text-[var(--text-muted)] hidden md:inline text-right">
                    {row.example}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card
          padding="lg"
          className="rounded-[var(--radius-2xl)] relative overflow-hidden flex flex-col justify-between min-h-[230px]"
          style={{ background: 'var(--gradient-mint-breeze)' }}
        >
          <div className="flex items-center justify-between gap-2">
            <p className="type-overline text-[var(--text-secondary)]">Scroll Parallax Depth</p>
            <Badge variant="neutral" size="sm" className="bg-white/80">
              {MOTION_DURATION.ambient}s ambient
            </Badge>
          </div>
          <div className="my-5 flex items-center justify-center gap-4">
            <ParallaxLayer offset={16}>
              <div className="h-16 w-24 rounded-[16px] bg-white/95 dark:bg-[#171b32] border border-black/8 dark:border-white/12 shadow-[var(--shadow-md)] flex items-center justify-center text-[11px] font-semibold text-[#7358EB]">
                +16px
              </div>
            </ParallaxLayer>
            <ParallaxLayer offset={-18}>
              <div className="h-20 w-28 rounded-[18px] bg-[#111426] text-white shadow-[var(--shadow-lg)] flex items-center justify-center text-[11.5px] font-semibold">
                -18px drift
              </div>
            </ParallaxLayer>
            <ParallaxLayer offset={12}>
              <div className="h-16 w-24 rounded-[16px] bg-white/95 dark:bg-[#171b32] border border-black/8 dark:border-white/12 shadow-[var(--shadow-md)] flex items-center justify-center text-[11px] font-semibold text-[#19A087]">
                +12px
              </div>
            </ParallaxLayer>
          </div>
          <p className="text-[12.5px] text-[var(--text-secondary)]">
            Scroll past this card to feel subtle opposing depth layers glide smoothly.
          </p>
        </Card>
      </div>
    </div>
  );
}
