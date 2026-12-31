import { useState } from 'react';
import { Bell, CheckCircle2, ChevronDown, Copy, Layers, Settings, Trash2 } from 'lucide-react';
import {
  Accordion,
  Button,
  Card,
  Dropdown,
  Modal,
  Tabs,
} from '@/components/ui';
import { useToast } from '@/components/ui/Toast';
import { SectionHeader } from '../components/SectionHeader';
import { ICON_SIZES, ICON_STROKE_WIDTH } from '@/lib/icons';

export function DisclosureOverlaySection() {
  const [pillTab, setPillTab] = useState('overview');
  const [lineTab, setLineTab] = useState('principles');
  const [modalOpen, setModalOpen] = useState(false);
  const { push } = useToast();

  return (
    <section id="overlays" className="scroll-mt-24">
      <SectionHeader
        index="09"
        eyebrow="Disclosure & Overlays"
        title="Tabs, Accordions, Modals, Dropdowns & Toasts"
        description="Keyboard-accessible overlays and animated disclosure controls powered by Framer Motion shared layout indicators."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card padding="md">
          <p className="type-overline text-[var(--text-muted)] mb-4">Tabs — Pill & Underline</p>
          <Tabs
            variant="pill"
            activeId={pillTab}
            onChange={setPillTab}
            items={[
              {
                id: 'overview',
                label: 'Overview',
                content: (
                  <p className="text-[13.5px] text-[var(--text-secondary)]">
                    Shared Framer Motion <code className="font-mono text-[var(--brand-primary-text)]">layoutId</code> glides the active surface between tabs cleanly.
                  </p>
                ),
              },
              {
                id: 'tokens',
                label: 'Tokens',
                badge: 12,
                content: (
                  <p className="text-[13.5px] text-[var(--text-secondary)]">
                    Every color, border, radius, and shadow inherits semantic CSS custom properties.
                  </p>
                ),
              },
              {
                id: 'a11y',
                label: 'A11y',
                content: (
                  <p className="text-[13.5px] text-[var(--text-secondary)]">
                    ARIA tablist, tab, and tabpanel roles with keyboard-accessible focus states.
                  </p>
                ),
              },
            ]}
          />

          <div className="mt-7">
            <Tabs
              variant="underline"
              activeId={lineTab}
              onChange={setLineTab}
              items={[
                {
                  id: 'principles',
                  label: 'Principles',
                  content: (
                    <p className="text-[13.5px] text-[var(--text-secondary)]">
                      Underline tabs suit page-level sub-navigation without adding heavy pill chrome.
                    </p>
                  ),
                },
                {
                  id: 'usage',
                  label: 'Usage',
                  content: (
                    <p className="text-[13.5px] text-[var(--text-secondary)]">
                      Maintain horizontal scroll safety on narrow mobile viewports.
                    </p>
                  ),
                },
              ]}
            />
          </div>
        </Card>

        <Card padding="md" className="flex flex-col justify-between gap-6">
          <div>
            <p className="type-overline text-[var(--text-muted)] mb-4">Interactive Triggers</p>
            <div className="flex flex-wrap gap-3">
              <Button variant="primary" onClick={() => setModalOpen(true)}>
                Open Modal Dialog
              </Button>

              <Dropdown
                trigger={
                  <Button
                    variant="outline"
                    rightIcon={<ChevronDown size={ICON_SIZES.sm} strokeWidth={ICON_STROKE_WIDTH} />}
                  >
                    Dropdown Menu
                  </Button>
                }
                items={[
                  {
                    id: 'copy',
                    label: 'Copy Token Reference',
                    description: 'Copies example token name',
                    icon: <Copy size={15} strokeWidth={ICON_STROKE_WIDTH} />,
                    onSelect: () => push({ title: 'Copied', description: 'Token reference copied.', tone: 'info' }),
                  },
                  {
                    id: 'layers',
                    label: 'Inspect Surface Layer',
                    icon: <Layers size={15} strokeWidth={ICON_STROKE_WIDTH} />,
                    onSelect: () => push({ title: 'Surface layer', description: '--bg-surface-elevated active.', tone: 'neutral' }),
                  },
                  {
                    id: 'settings',
                    label: 'Preferences',
                    icon: <Settings size={15} strokeWidth={ICON_STROKE_WIDTH} />,
                    disabled: true,
                  },
                  {
                    id: 'delete',
                    label: 'Destructive Action',
                    icon: <Trash2 size={15} strokeWidth={ICON_STROKE_WIDTH} />,
                    danger: true,
                    onSelect: () => push({ title: 'Warning triggered', description: 'Example destructive menu item.', tone: 'error' }),
                  },
                ]}
              />
            </div>
          </div>

          <div>
            <p className="type-overline text-[var(--text-muted)] mb-3">Toast Notifications</p>
            <div className="flex flex-wrap gap-2">
              <Button
                size="sm"
                variant="outline"
                leftIcon={<CheckCircle2 size={14} className="text-[var(--status-success)]" />}
                onClick={() => push({ title: 'Action completed', description: 'Saved cleanly to state.', tone: 'success' })}
              >
                Success
              </Button>
              <Button
                size="sm"
                variant="outline"
                leftIcon={<Bell size={14} className="text-[var(--status-info)]" />}
                onClick={() => push({ title: 'Information notice', description: 'Design system token update.', tone: 'info' })}
              >
                Info
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => push({ title: 'Attention required', description: 'Review contrast token pairing.', tone: 'warning' })}
              >
                Warning
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => push({ title: 'Validation error', description: 'Example error notification toast.', tone: 'error' })}
              >
                Error
              </Button>
            </div>
          </div>
        </Card>
      </div>

      {/* Accordion */}
      <div className="mt-6">
        <Accordion
          defaultOpenIds={['q1']}
          items={[
            {
              id: 'q1',
              title: 'Why is Geist Sans chosen as the primary typeface?',
              subtitle: 'Typography architecture',
              content:
                'Geist Sans balances razor-sharp geometric clarity with warm editorial proportions at large display sizes, while remaining exceptionally legible in compact interface labels and tabular prices.',
            },
            {
              id: 'q2',
              title: 'How do light and dark themes stay synchronized?',
              subtitle: 'Semantic token layer',
              content:
                'Every component consumes semantic CSS custom properties such as --bg-surface, --text-primary, and --border-default rather than hard-coded hex values. Switching data-theme updates the entire hierarchy instantaneously.',
            },
            {
              id: 'q3',
              title: 'Are reduced-motion preferences respected?',
              subtitle: 'Accessibility standard',
              content:
                'Yes. Both our CSS stylesheet and Framer Motion primitives honor prefers-reduced-motion, keeping motion smooth for users who want it and instant for users who prefer stillness.',
            },
          ]}
        />
      </div>

      {/* Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Modal Dialog Specimen"
        description="Demonstrates entrance/exit transitions, backdrop blur, Escape key dismissal, and responsive padding."
        footer={
          <>
            <Button variant="ghost" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                setModalOpen(false);
                push({ title: 'Dialog confirmed', description: 'Modal closed cleanly.', tone: 'success' });
              }}
            >
              Confirm Action
            </Button>
          </>
        }
      >
        <p className="type-body-sm text-[var(--text-secondary)]">
          Dialogs stay centered with comfortable spacing on mobile and desktop screens. Press{' '}
          <kbd className="rounded border border-[var(--border-strong)] bg-[var(--bg-surface-sunken)] px-1.5 py-0.5 font-mono text-[11px] text-[var(--text-primary)]">
            Esc
          </kbd>{' '}
          or click outside to close.
        </p>
      </Modal>
    </section>
  );
}

