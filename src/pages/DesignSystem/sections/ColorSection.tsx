import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import {
  ACCENT_SCALES,
  CORE_BRAND_COLORS,
  CURATED_PAIRINGS,
  NEUTRAL_SCALE,
  SEMANTIC_TOKENS,
} from '@/design-system/tokens';
import { Card } from '@/components/ui';
import { EditorialReveal } from '@/design-system/animations';
import { useToast } from '@/components/ui/Toast';
import { SectionHeader } from '../components/SectionHeader';

export function ColorSection() {
  const [copied, setCopied] = useState<string | null>(null);
  const { push } = useToast();

  const copyValue = (value: string, label: string) => {
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopied(value);
    push({
      title: 'Copied colour token',
      description: `${label} (${value})`,
      tone: 'success',
      duration: 2200,
    });
    window.setTimeout(() => setCopied((prev) => (prev === value ? null : prev)), 1500);
  };

  return (
    <div>
      <SectionHeader
        eyebrow="Colour & Atmosphere"
        title="Sunlit warm ivory, joyful accents."
        description="Built light-first around Warm Ivory, Midnight Navy, Electric Violet, Emerald, and Amber — softened with pastel washes and curated Stripe-inspired pairings. Click any swatch to copy."
      />

      {/* Core 5 Brand Poster Swatches */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {CORE_BRAND_COLORS.map((color, idx) => {
          const isCopied = copied === color.hex;
          return (
            <EditorialReveal key={color.hex} delay={idx * 0.05}>
              <button
                type="button"
                onClick={() => copyValue(color.hex, color.name)}
                className="group w-full h-full text-left rounded-[var(--radius-2xl)] border border-[var(--border-default)] bg-[var(--bg-surface)] overflow-hidden shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-lg)] hover:-translate-y-1 transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--ring-focus)] flex flex-col"
              >
                <div
                  className="h-36 w-full p-4 flex items-end justify-between border-b border-black/5"
                  style={{ backgroundColor: color.hex }}
                >
                  <span
                    className={`font-mono text-[12px] font-medium ${
                      color.onDark ? 'text-white/90' : 'text-[#111426]/85'
                    }`}
                  >
                    {color.hex}
                  </span>
                  <span
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-full backdrop-blur-sm transition-all ${
                      color.onDark ? 'bg-black/20 text-white' : 'bg-white/70 text-[#111426]'
                    } ${isCopied ? 'opacity-100 scale-100' : 'opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100'}`}
                  >
                    {isCopied ? <Check size={14} /> : <Copy size={14} />}
                  </span>
                </div>
                <div className="p-4 flex-1">
                  <p className="text-[15px] font-semibold tracking-[-0.015em] text-[var(--text-primary)]">
                    {color.name}
                  </p>
                  <p className="mt-1 text-[12.5px] leading-[1.45] text-[var(--text-secondary)]">
                    {color.role}
                  </p>
                </div>
              </button>
            </EditorialReveal>
          );
        })}
      </div>

      {/* Curated Pastel & Gradient Pairings */}
      <div className="mt-10">
        <p className="type-overline text-[var(--text-muted)] mb-4">
          Curated Gradient & Pastel Atmospheres
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {CURATED_PAIRINGS.map((pair, idx) => {
            const isDark = 'dark' in pair && pair.dark;
            return (
              <EditorialReveal key={pair.name} delay={idx * 0.06}>
                <div
                  className="group relative h-full min-h-[210px] rounded-[var(--radius-2xl)] border border-[var(--border-default)] p-5 flex flex-col justify-between shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-md)] hover:-translate-y-1 transition-all duration-300"
                  style={{ background: `var(${pair.cssVar})` }}
                >
                  <div>
                    <div className="flex items-center gap-1.5 mb-3">
                      {pair.chips.map((hex) => (
                        <span
                          key={hex}
                          className="h-4 w-4 rounded-full border border-black/10 shadow-xs"
                          style={{ backgroundColor: hex }}
                          title={hex}
                        />
                      ))}
                    </div>
                    <h4
                      className={`text-[17px] font-semibold tracking-[-0.02em] ${
                        isDark ? 'text-[#F7F6F2]' : 'text-[var(--text-primary)]'
                      }`}
                    >
                      {pair.name}
                    </h4>
                    <p
                      className={`mt-0.5 text-[11px] font-medium uppercase tracking-[0.06em] ${
                        isDark ? 'text-[#C2B6F8]' : 'text-[var(--brand-primary-text)]'
                      }`}
                    >
                      {pair.mood}
                    </p>
                  </div>

                  <p
                    className={`mt-5 text-[12.5px] leading-[1.5] ${
                      isDark ? 'text-[#C3C8DB]' : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    {pair.description}
                  </p>
                </div>
              </EditorialReveal>
            );
          })}
        </div>
      </div>

      {/* Accent Ramps */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-4">
        {ACCENT_SCALES.map((scale) => (
          <Card key={scale.name} padding="md" className="rounded-[var(--radius-2xl)]">
            <p className="text-[13.5px] font-semibold text-[var(--text-primary)] mb-3.5">
              {scale.name} Scale
            </p>
            <div className="grid grid-cols-7 gap-1.5">
              {scale.shades.map((shade) => (
                <button
                  key={shade.step}
                  type="button"
                  title={`${scale.name} ${shade.step}: ${shade.hex}`}
                  onClick={() => copyValue(shade.hex, `${scale.name} ${shade.step}`)}
                  className="group flex flex-col items-center gap-1.5 cursor-pointer"
                >
                  <span
                    className="h-12 w-full rounded-[10px] border border-black/5 transition-transform duration-200 group-hover:scale-105 group-hover:-translate-y-0.5"
                    style={{ backgroundColor: shade.hex }}
                  />
                  <span className="font-mono text-[10px] text-[var(--text-muted)] tabular-nums">
                    {shade.step}
                  </span>
                </button>
              ))}
            </div>
          </Card>
        ))}
      </div>

      {/* Warm Neutral Scale */}
      <Card padding="md" className="mt-6 rounded-[var(--radius-2xl)]">
        <p className="text-[13.5px] font-semibold text-[var(--text-primary)] mb-4">
          Neutral Scale — Warm Ivory to Midnight Navy
        </p>
        <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-12 gap-2">
          {NEUTRAL_SCALE.map((item) => (
            <button
              key={item.name}
              type="button"
              onClick={() => copyValue(item.hex, item.name)}
              className="group flex flex-col text-left cursor-pointer"
            >
              <span
                className="h-12 w-full rounded-[10px] border border-[var(--border-subtle)] transition-transform group-hover:-translate-y-0.5"
                style={{ backgroundColor: item.hex }}
              />
              <span className="mt-1.5 text-[10.5px] font-medium text-[var(--text-primary)] truncate">
                {item.name}
              </span>
              <span className="font-mono text-[9.5px] text-[var(--text-muted)]">{item.hex}</span>
            </button>
          ))}
        </div>
      </Card>

      {/* Semantic Tokens */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        {SEMANTIC_TOKENS.map((group) => (
          <Card key={group.group} padding="md" className="rounded-[var(--radius-2xl)]">
            <p className="text-[13.5px] font-semibold text-[var(--text-primary)] mb-4">
              {group.group}
            </p>
            <div className="flex flex-col gap-3.5">
              {group.items.map((tok) => (
                <div key={tok.cssVar} className="flex items-center gap-3">
                  <span
                    className="h-9 w-9 rounded-[10px] border border-[var(--border-default)] shrink-0 shadow-[var(--shadow-xs)]"
                    style={{ backgroundColor: `var(${tok.cssVar})` }}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-medium text-[var(--text-primary)] leading-snug">
                      {tok.label}
                    </p>
                    <p className="font-mono text-[10.5px] text-[var(--text-tertiary)] truncate mt-0.5">
                      {tok.cssVar}
                    </p>
                    <p className="text-[11px] text-[var(--text-muted)] leading-snug mt-0.5">
                      {tok.usage}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
