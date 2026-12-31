import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Compass,
  FileText,
  Heart,
  Layers,
  Sparkles,
  Star,
  Wand2,
  Zap,
} from 'lucide-react';
import { Badge, Button, ProductCard } from '@/components/ui';
import {
  InteractiveTiltCard,
  MagneticElement,
  ScrollConnectorLine,
  ScrollLinkedSticker,
} from '@/design-system/animations';
import { useToast } from '@/components/ui/Toast';
import { SectionHeader } from '../components/SectionHeader';
import { ICON_STROKE_WIDTH } from '@/lib/icons';

const DECK_CARDS = [
  {
    id: 'discover',
    label: 'Card Slot 01',
    title: 'Playful Stacked Preview',
    subtitle: 'Soft pastel layers glide forward with joyful spring physics as you browse.',
    gradient: 'var(--gradient-aurora-soft)',
    accent: '#7358EB',
    tag: 'Lavender Mist',
    icon: Sparkles,
  },
  {
    id: 'explore',
    label: 'Card Slot 02',
    title: 'Warm Interactive Depth',
    subtitle: 'Tap any pill or step through the deck to preview transitions between future products.',
    gradient: 'var(--gradient-sunset-mist)',
    accent: '#DC942D',
    tag: 'Amber Glow',
    icon: Star,
  },
  {
    id: 'organise',
    label: 'Card Slot 03',
    title: 'Calm & Effortless Flow',
    subtitle: 'Fresh mint accents and clear hierarchy keep exploring genuinely enjoyable.',
    gradient: 'var(--gradient-mint-breeze)',
    accent: '#19A087',
    tag: 'Mint Breeze',
    icon: Compass,
  },
];

const JOURNEY_STEPS = [
  {
    side: 'left' as const,
    step: '01',
    title: 'First Spark',
    copy: 'Pastel product card arrives softly with a playful badge and gentle zoom preview.',
    gradient: 'var(--gradient-aurora-soft)',
    color: '#7358EB',
    icon: Sparkles,
    sticker: 'Fresh Design',
  },
  {
    side: 'right' as const,
    step: '02',
    title: 'Tactile Preview',
    copy: 'As you scroll down, the connecting gradient ribbon draws smoothly straight to the next card.',
    gradient: 'var(--gradient-mint-breeze)',
    color: '#19A087',
    icon: BookOpen,
    sticker: 'Easy to Read',
  },
  {
    side: 'left' as const,
    step: '03',
    title: 'Happy Exploration',
    copy: 'Warm highlights, rounded corners, and bouncy spring hovers turn browsing into a delight.',
    gradient: 'var(--gradient-sunset-mist)',
    color: '#DC942D',
    icon: Heart,
    sticker: 'Built with Care',
  },
];

function MiniPreviewArt({ gradient, accent, icon: Icon }: { gradient: string; accent: string; icon: typeof FileText }) {
  return (
    <div
      className="h-full w-full flex items-center justify-center p-6 relative overflow-hidden"
      style={{ background: gradient }}
    >
      <div
        aria-hidden="true"
        className="absolute -top-6 -right-6 h-24 w-24 rounded-full blur-2xl opacity-55"
        style={{ backgroundColor: accent }}
      />
      <div className="relative flex items-center gap-3 rounded-[18px] bg-white/95 dark:bg-[#171b32] border border-black/6 dark:border-white/10 shadow-[0_18px_36px_-14px_rgba(17,20,38,0.2)] px-5 py-4">
        <span
          className="h-11 w-11 rounded-[14px] flex items-center justify-center text-white shadow-sm"
          style={{ backgroundColor: accent }}
        >
          <Icon size={20} strokeWidth={ICON_STROKE_WIDTH} />
        </span>
        <div className="space-y-2">
          <div className="h-2.5 w-24 rounded-full bg-[#111426]/16 dark:bg-white/25" />
          <div className="h-2 w-16 rounded-full bg-[#111426]/10 dark:bg-white/15" />
        </div>
      </div>
    </div>
  );
}

export function PlayfulScrollSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [liked, setLiked] = useState<Record<string, boolean>>({});
  const prefersReduced = useReducedMotion();
  const { push } = useToast();

  const toggleLike = (id: string) => {
    setLiked((prev) => {
      const next = !prev[id];
      if (next) {
        push({
          title: 'Nice touch!',
          description: 'Playful micro-interaction specimen triggered.',
          tone: 'success',
          duration: 2000,
        });
      }
      return { ...prev, [id]: next };
    });
  };

  return (
    <div>
      <SectionHeader
        eyebrow="Playful Interactive Transitions"
        title="Happy, tactile motion between every product."
        description="Reusable interaction patterns designed specifically for browsing future products — 3D cursor-tilt spotlight cards, an interactive fanned card deck, magnetic buttons, and a scroll-drawn gradient ribbon connecting cards."
        align="center"
      />

      {/* Playful Floating Stickers Strip */}
      <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-12">
        <ScrollLinkedSticker rotateRange={[-5, 3]} drift={8}>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEEBFE] text-[#5C42D4] border border-[#DCD6FC] px-4 py-2 text-[12.5px] font-semibold shadow-[var(--shadow-xs)] cursor-default">
            <Wand2 size={14} /> 3D Tilt Spotlight
          </span>
        </ScrollLinkedSticker>
        <ScrollLinkedSticker rotateRange={[4, -4]} drift={-10}>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D9F6F0] text-[#0F6858] border border-[#B2EBE0] px-4 py-2 text-[12.5px] font-semibold shadow-[var(--shadow-xs)] cursor-default">
            <Zap size={14} /> Spring Hover Physics
          </span>
        </ScrollLinkedSticker>
        <ScrollLinkedSticker rotateRange={[-3, 5]} drift={10}>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF3E2] text-[#915916] border border-[#FCE7C8] px-4 py-2 text-[12.5px] font-semibold shadow-[var(--shadow-xs)] cursor-default">
            <Sparkles size={14} /> Scroll-Drawn Paths
          </span>
        </ScrollLinkedSticker>
      </div>

      {/* 1. 3D Tilt & Sunlit Spotlight Product Specimens */}
      <div className="mb-20">
        <p className="type-overline text-[var(--text-muted)] text-center mb-5">
          Move Your Cursor Over Any Card — 3D Tilt + Sunlit Spotlight
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              id: 't1',
              badge: 'Specimen A',
              variant: 'primary' as const,
              gradient: 'var(--gradient-aurora-soft)',
              accent: '#7358EB',
              glow: 'rgba(115, 88, 235, 0.22)',
              icon: Sparkles,
              title: 'Tilt Card Placeholder',
              desc: 'Follows your pointer gently in 3D space with a soft violet shimmer.',
            },
            {
              id: 't2',
              badge: 'Specimen B',
              variant: 'success' as const,
              gradient: 'var(--gradient-mint-breeze)',
              accent: '#19A087',
              glow: 'rgba(32, 185, 154, 0.24)',
              icon: Compass,
              title: 'Mint Glow Placeholder',
              desc: 'Fresh emerald light reflection paired with crisp hover depth.',
            },
            {
              id: 't3',
              badge: 'Specimen C',
              variant: 'warning' as const,
              gradient: 'var(--gradient-sunset-mist)',
              accent: '#DC942D',
              glow: 'rgba(244, 182, 93, 0.28)',
              icon: Star,
              title: 'Warm Sun Placeholder',
              desc: 'Playful amber spotlight designed to feel cheerful and alive.',
            },
          ].map((item) => (
            <InteractiveTiltCard key={item.id} glowColor={item.glow} maxTilt={8}>
              <ProductCard
                className="h-full"
                badge={<Badge variant={item.variant} size="sm">{item.badge}</Badge>}
                mediaSlot={
                  <MiniPreviewArt gradient={item.gradient} accent={item.accent} icon={item.icon} />
                }
                overline="Interactive Specimen"
                title={item.title}
                description={item.desc}
                price="₹000"
                priceNote="Placeholder slot"
                action={
                  <div className="flex items-center gap-2">
                    <motion.button
                      type="button"
                      onClick={() => toggleLike(item.id)}
                      whileHover={{ scale: 1.12 }}
                      whileTap={{ scale: 0.86 }}
                      aria-label="Toggle playful heart"
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                        liked[item.id]
                          ? 'bg-[#FFE4E6] border-[#FB7185] text-[#E11D48]'
                          : 'bg-[var(--bg-surface)] border-[var(--border-default)] text-[var(--text-muted)] hover:text-[#E11D48]'
                      }`}
                    >
                      <Heart
                        size={15}
                        fill={liked[item.id] ? 'currentColor' : 'none'}
                        strokeWidth={2}
                      />
                    </motion.button>
                    <MagneticElement strength={8}>
                      <Button size="sm" variant="primary" className="rounded-full" rightIcon={<ArrowRight size={13} />}>
                        Try
                      </Button>
                    </MagneticElement>
                  </div>
                }
              />
            </InteractiveTiltCard>
          ))}
        </div>
      </div>

      {/* 2. Interactive Fanned Card Deck Transition */}
      <div className="mb-20 rounded-[var(--radius-3xl)] border border-[var(--border-default)] bg-[var(--bg-surface)] p-6 sm:p-10 lg:p-12 shadow-[var(--shadow-sm)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-5">
            <Badge variant="primary" size="sm" className="mb-4">
              Fanned Deck Transition
            </Badge>
            <h3 className="type-h2 text-[var(--text-primary)]">
              Shuffle cleanly between layered product previews.
            </h3>
            <p className="type-body-sm text-[var(--text-secondary)] mt-3 leading-[1.6]">
              Click any step below to feel how stacked pastel cards fan smoothly with spring physics
              — perfect for featured packs or quick previews in Phase 2.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {DECK_CARDS.map((card, i) => {
                const active = i === activeIndex;
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => setActiveIndex(i)}
                    className={`min-h-[42px] px-4 rounded-full text-[13px] font-semibold transition-all cursor-pointer border ${
                      active
                        ? 'bg-[var(--brand-primary)] text-white border-transparent shadow-[var(--shadow-brand)]'
                        : 'bg-[var(--bg-surface-subtle)] text-[var(--text-secondary)] border-[var(--border-default)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    {card.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7 relative h-[290px] sm:h-[310px] flex items-center justify-center">
            {DECK_CARDS.map((card, i) => {
              const offset = (i - activeIndex + DECK_CARDS.length) % DECK_CARDS.length;
              const Icon = card.icon;
              const rotate = offset === 0 ? 0 : offset === 1 ? 5 : -5;
              const translateX = offset === 0 ? 0 : offset === 1 ? 26 : -26;
              const translateY = offset === 0 ? -6 : offset === 1 ? 14 : 20;
              const scale = offset === 0 ? 1 : offset === 1 ? 0.93 : 0.87;
              const zIndex = DECK_CARDS.length - offset;

              return (
                <motion.button
                  key={card.id}
                  type="button"
                  onClick={() => setActiveIndex(i)}
                  animate={
                    prefersReduced
                      ? { opacity: offset === 0 ? 1 : 0.4, scale: offset === 0 ? 1 : 0.96 }
                      : { x: translateX, y: translateY, rotate, scale, opacity: offset === 2 ? 0.82 : 1 }
                  }
                  whileHover={offset === 0 && !prefersReduced ? { y: -12 } : undefined}
                  transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                  style={{ zIndex, background: card.gradient }}
                  className="absolute w-[90%] sm:w-[390px] rounded-[28px] border border-[var(--border-default)] p-6 sm:p-7 text-left shadow-[0_24px_56px_-18px_rgba(17,20,38,0.22)] cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="inline-flex h-12 w-12 items-center justify-center rounded-[16px] bg-white/95 shadow-sm"
                      style={{ color: card.accent }}
                    >
                      <Icon size={22} strokeWidth={ICON_STROKE_WIDTH} />
                    </span>
                    <span className="rounded-full bg-white/85 px-3 py-1 text-[11px] font-semibold text-[#111426]">
                      {card.tag}
                    </span>
                  </div>
                  <h4 className="type-h3 text-[var(--text-primary)] mt-6">{card.title}</h4>
                  <p className="type-body-sm text-[var(--text-secondary)] mt-2">{card.subtitle}</p>
                  <div className="mt-5 flex items-center justify-between text-[12px] font-semibold" style={{ color: card.accent }}>
                    <span>{card.label}</span>
                    <span className="inline-flex items-center gap-1">
                      Tap to cycle <Layers size={13} />
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3. Scroll-Linked Path Connector Between Product Slots */}
      <div>
        <p className="type-overline text-[var(--text-muted)] text-center mb-10">
          Keep Scrolling — Gradient Path Connects Cards as You Move
        </p>

        <ScrollConnectorLine className="py-4">
          <div className="flex flex-col gap-10 md:gap-12">
            {JOURNEY_STEPS.map((item, idx) => {
              const Icon = item.icon;
              const isLeft = item.side === 'left';
              return (
                <div
                  key={item.step}
                  className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-16 items-center relative"
                >
                  {/* Center glowing milestone dot on desktop */}
                  <motion.div
                    initial={prefersReduced ? false : { scale: 0.7 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ type: 'spring', stiffness: 320, damping: 18, delay: 0.08 }}
                    style={{ backgroundColor: item.color }}
                    className="hidden md:flex absolute left-1/2 -translate-x-1/2 h-11 w-11 rounded-full items-center justify-center text-white font-mono text-[12px] font-bold ring-4 ring-[var(--bg-canvas)] shadow-[var(--shadow-md)] z-10"
                  >
                    {item.step}
                  </motion.div>

                  <div className={isLeft ? 'md:col-start-1' : 'md:col-start-2'}>
                    <InteractiveTiltCard maxTilt={5} glowColor={`${item.color}26`}>
                      <div
                        className="rounded-[24px] border border-[var(--border-default)] p-6 shadow-[var(--shadow-sm)] flex flex-col gap-4"
                        style={{ background: item.gradient }}
                      >
                        <div className="flex items-center justify-between">
                          <span
                            className="inline-flex h-11 w-11 items-center justify-center rounded-[14px] bg-white/95 shadow-xs"
                            style={{ color: item.color }}
                          >
                            <Icon size={20} strokeWidth={ICON_STROKE_WIDTH} />
                          </span>
                          <span className="rounded-full bg-white/85 px-3 py-1 text-[11px] font-semibold text-[#111426]">
                            {item.sticker}
                          </span>
                        </div>
                        <div>
                          <h4 className="type-h4 text-[var(--text-primary)]">{item.title}</h4>
                          <p className="type-body-sm text-[var(--text-secondary)] mt-1.5">
                            {item.copy}
                          </p>
                        </div>
                      </div>
                    </InteractiveTiltCard>
                  </div>

                  {/* Subtle decorative playful pill on opposite column */}
                  <div
                    className={`hidden md:flex ${
                      isLeft ? 'md:col-start-2 justify-start' : 'md:col-start-1 md:row-start-1 justify-end'
                    }`}
                  >
                    <ScrollLinkedSticker rotateRange={idx % 2 === 0 ? [-4, 4] : [4, -4]} drift={16}>
                      <div className="rounded-full bg-[var(--bg-surface)] border border-[var(--border-default)] px-5 py-2.5 shadow-[var(--shadow-xs)] text-[13px] font-medium text-[var(--text-secondary)] inline-flex items-center gap-2">
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: item.color }}
                        />
                        <span>Scroll transition slot {item.step}</span>
                      </div>
                    </ScrollLinkedSticker>
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollConnectorLine>
      </div>
    </div>
  );
}

