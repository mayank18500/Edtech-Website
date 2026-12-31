import { ShieldCheck, Sparkles, BookOpen, Layers, Accessibility, Eye } from 'lucide-react';
import { Logo } from '@/components/brand';
import { Badge, Card, InfoCard } from '@/components/ui';
import { SectionHeader } from '../components/SectionHeader';
import { ICON_SIZES, ICON_STROKE_WIDTH } from '@/lib/icons';

const PILLARS = [
  { icon: ShieldCheck, title: 'Trust', desc: 'Independent clarity without institutional mimicry.' },
  { icon: Sparkles, title: 'Simplicity', desc: 'Reduced friction for students and self-learners.' },
  { icon: Eye, title: 'Clarity', desc: 'Balanced typography and calm visual hierarchy.' },
  { icon: Accessibility, title: 'Accessibility', desc: 'Contrast-safe palettes and touch-ready controls.' },
  { icon: Layers, title: 'Premium Quality', desc: 'Refined craft comparable to modern global software.' },
  { icon: BookOpen, title: 'Academic Reliability', desc: 'Organised presentation built for focus and study.' },
];

export function BrandSection() {
  return (
    <div>
      <SectionHeader
        eyebrow="Brand Identity"
        title="Logo lockups & independent voice."
        description="NIOS Study Store is a calm, joyful, independent digital marketplace for Class 10 and Class 12 learners. Our geometric open-pages mark feels modern and approachable — distinct from official emblems."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card padding="lg" className="bg-[#F7F6F2] border-[#E4E1D6] flex flex-col justify-between min-h-[196px]">
          <div className="flex items-center justify-between">
            <span className="type-overline text-[#565F85]">Primary on Warm Ivory</span>
            <Badge variant="neutral" size="sm" className="bg-white/80 text-[#3D456B] border-[#E4E1D6]">
              Light Canvas
            </Badge>
          </div>
          <div className="py-6">
            <Logo size="xl" tone="dark" showTagline />
          </div>
          <p className="text-[12px] text-[#565F85] font-mono">Background: #F7F6F2</p>
        </Card>

        <Card padding="lg" className="bg-[#111426] border-[#1E233E] flex flex-col justify-between min-h-[196px]">
          <div className="flex items-center justify-between">
            <span className="type-overline text-[#9BA3C0]">Inverted on Midnight Navy</span>
            <Badge variant="neutral" size="sm" className="bg-white/10 text-[#E2E5EF] border-white/15">
              Dark Surface
            </Badge>
          </div>
          <div className="py-6">
            <Logo size="xl" tone="light" showTagline />
          </div>
          <p className="text-[12px] text-[#9BA3C0] font-mono">Background: #111426</p>
        </Card>

        <Card padding="md" className="flex flex-col justify-center min-h-[120px]">
          <span className="type-overline text-[var(--text-muted)] block mb-3">Brand Mark Only</span>
          <div className="flex flex-wrap items-center gap-4">
            <Logo variant="mark" size="xl" />
            <Logo variant="mark" size="lg" />
            <Logo variant="mark" size="md" />
            <Logo variant="mark" size="sm" />
          </div>
        </Card>

        <Card padding="md" className="flex flex-col justify-center min-h-[120px]">
          <span className="type-overline text-[var(--text-muted)] block mb-3">Monochrome Lockup</span>
          <Logo size="lg" tone="mono" />
        </Card>
      </div>

      {/* Brand Attributes */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {PILLARS.map(({ icon: Icon, title, desc }) => (
          <div
            key={title}
            className="rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 flex items-start gap-3.5"
          >
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--bg-surface-sunken)] text-[var(--brand-primary)]">
              <Icon size={ICON_SIZES.sm} strokeWidth={ICON_STROKE_WIDTH} />
            </span>
            <div>
              <p className="text-[14px] font-semibold text-[var(--text-primary)]">{title}</p>
              <p className="mt-0.5 text-[12.5px] text-[var(--text-secondary)] leading-[1.45]">{desc}</p>
            </div>
          </div>
        ))}
      </div>

      <InfoCard
        className="mt-6"
        tone="warning"
        icon={<ShieldCheck size={ICON_SIZES.md} strokeWidth={ICON_STROKE_WIDTH} />}
        title="Independence Disclosure Principle"
        description="NIOS Study Store is an independent third-party digital resource marketplace. No interface surface, colour seal, emblem, or copy should imply official NIOS or government affiliation."
      />
    </div>
  );
}

