import { Moon, Sun } from 'lucide-react';
import { Logo } from '@/components/brand';
import { Badge, Button } from '@/components/ui';
import { useTheme } from '@/hooks';
import { SectionHeader } from '../components/SectionHeader';

function ThemeSpecimenCard({ mode }: { mode: 'light' | 'dark' }) {
  return (
    <div
      data-theme={mode}
      className={
        mode === 'dark'
          ? 'dark rounded-[var(--radius-2xl)] border border-[var(--border-default)] bg-[var(--bg-canvas)] text-[var(--text-primary)] p-6 shadow-[var(--shadow-md)]'
          : 'rounded-[var(--radius-2xl)] border border-[var(--border-default)] bg-[var(--bg-canvas)] text-[var(--text-primary)] p-6 shadow-[var(--shadow-md)]'
      }
    >
      <div className="flex items-center justify-between gap-2 pb-5 border-b border-[var(--border-subtle)]">
        <Logo size="sm" />
        <Badge variant="primary" size="sm" icon={mode === 'light' ? <Sun size={11} /> : <Moon size={11} />}>
          {mode === 'light' ? 'Warm Ivory Light' : 'Midnight Navy Dark'}
        </Badge>
      </div>

      <div className="mt-5 rounded-[var(--radius-xl)] border border-[var(--border-default)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-xs)]">
        <p className="type-overline text-[var(--brand-primary-text)]">Scoped Token Preview</p>
        <h4 className="type-h4 mt-1.5 text-[var(--text-primary)]">
          Identical markup, dual visual harmony.
        </h4>
        <p className="type-body-sm mt-1.5 text-[var(--text-secondary)]">
          Every surface, border, text layer, and accent token resolves dynamically through{' '}
          <code className="font-mono text-[11.5px] text-[var(--brand-primary-text)]">
            data-theme="{mode}"
          </code>
          .
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          <Badge variant="success" size="sm" dot>Emerald</Badge>
          <Badge variant="warning" size="sm" dot>Amber</Badge>
          <Badge variant="neutral" size="sm">Neutral</Badge>
        </div>

        <div className="mt-5 flex flex-wrap gap-2.5">
          <Button size="sm" variant="primary">Primary CTA</Button>
          <Button size="sm" variant="outline">Secondary</Button>
        </div>
      </div>
    </div>
  );
}

export function ThemeComparisonSection() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div>
      <SectionHeader
        eyebrow="Light & Dark Harmony"
        title="Light-first warmth, dark-mode calm."
        description="Warm Ivory welcomes visitors by default. Midnight Navy provides a tranquil, glare-free reading mode while preserving the exact same joyful violet, emerald, and amber identity."
        rightSlot={
          <Button
            size="sm"
            variant="secondary"
            leftIcon={theme === 'light' ? <Moon size={14} /> : <Sun size={14} />}
            onClick={toggleTheme}
          >
            Toggle Page Theme ({theme === 'light' ? 'Light' : 'Dark'})
          </Button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ThemeSpecimenCard mode="light" />
        <ThemeSpecimenCard mode="dark" />
      </div>
    </div>
  );
}

