import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { Logo } from '@/components/brand';
import { ScrollProgressBar } from '@/design-system/animations';
import { useTheme } from '@/hooks';
import { cn } from '@/lib/cn';
import { ICON_SIZES, ICON_STROKE_WIDTH } from '@/lib/icons';

export interface NavSection {
  id: string;
  label: string;
}

export const DESIGN_SYSTEM_SECTIONS: NavSection[] = [
  { id: 'brand', label: 'Identity' },
  { id: 'playful', label: 'Interactive' },
  { id: 'colors', label: 'Palette' },
  { id: 'typography', label: 'Typography' },
  { id: 'motion', label: 'Motion' },
  { id: 'buttons', label: 'Components' },
  { id: 'themes', label: 'Themes' },
];

export function DesignSystemLayout({
  children,
  activeSection,
}: {
  children: React.ReactNode;
  activeSection: string;
}) {
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleJump = (id: string) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)] overflow-x-clip">
      <ScrollProgressBar />

      {/* Sleek floating glass header — Apple / Stripe editorial feel */}
      <header className="fixed top-0 left-0 right-0 z-[var(--z-header)] px-3 sm:px-5 pt-3 pointer-events-none">
        <div className="pointer-events-auto mx-auto max-w-[1240px] h-[62px] rounded-full border border-[var(--border-default)] bg-[var(--bg-glass-strong)] backdrop-blur-xl shadow-[var(--shadow-sm)] px-3.5 sm:px-5 flex items-center justify-between gap-3">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)] rounded-full shrink-0"
          >
            <Logo size="sm" />
          </a>

          {/* Desktop centered pill navigation */}
          <nav
            aria-label="Design system chapters"
            className="hidden lg:flex items-center gap-0.5 rounded-full bg-[var(--bg-surface-sunken)]/70 p-1 border border-[var(--border-subtle)]"
          >
            {DESIGN_SYSTEM_SECTIONS.map((sec) => {
              const isActive = activeSection === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => handleJump(sec.id)}
                  className={cn(
                    'relative px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap',
                    isActive
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-tertiary)] hover:text-[var(--text-primary)]'
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[var(--bg-surface)] shadow-[var(--shadow-xs)] border border-[var(--border-subtle)]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{sec.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
              className={cn(
                'inline-flex h-[40px] items-center gap-1.5 rounded-full border border-[var(--border-default)]',
                'bg-[var(--bg-surface)] px-3.5 text-[12.5px] font-medium text-[var(--text-primary)] shadow-[var(--shadow-xs)]',
                'hover:bg-[var(--bg-surface-hover)] hover:border-[var(--border-strong)] transition-colors cursor-pointer'
              )}
            >
              {theme === 'light' ? (
                <>
                  <Moon size={15} strokeWidth={ICON_STROKE_WIDTH} />
                  <span className="hidden sm:inline">Dark Mode</span>
                </>
              ) : (
                <>
                  <Sun size={15} strokeWidth={ICON_STROKE_WIDTH} />
                  <span className="hidden sm:inline">Light Mode</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className={cn(
                'lg:hidden inline-flex h-[40px] w-[40px] items-center justify-center rounded-full',
                'border border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-primary)]',
                'hover:bg-[var(--bg-surface-hover)] transition-colors cursor-pointer'
              )}
            >
              {mobileMenuOpen ? (
                <X size={ICON_SIZES.sm} strokeWidth={ICON_STROKE_WIDTH} />
              ) : (
                <Menu size={ICON_SIZES.sm} strokeWidth={ICON_STROKE_WIDTH} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile/Tablet dropdown drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Mobile chapters"
              className="pointer-events-auto lg:hidden mx-auto mt-2 max-w-[1240px] rounded-[var(--radius-2xl)] border border-[var(--border-default)] bg-[var(--bg-surface-elevated)] shadow-[var(--shadow-lg)] p-3 grid grid-cols-2 sm:grid-cols-3 gap-1.5"
            >
              {DESIGN_SYSTEM_SECTIONS.map((sec) => {
                const isActive = activeSection === sec.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => handleJump(sec.id)}
                    className={cn(
                      'min-h-[44px] px-3.5 rounded-[var(--radius-md)] text-left text-[13.5px] font-medium transition-colors cursor-pointer',
                      isActive
                        ? 'bg-[var(--brand-primary-soft)] text-[var(--brand-primary-text)]'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)]'
                    )}
                  >
                    {sec.label}
                  </button>
                );
              })}
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* Full-bleed editorial main flow */}
      <main id="top" className="flex-1 w-full">
        {children}
      </main>

      {/* Warm welcoming footer */}
      <footer className="border-t border-[var(--border-default)] bg-[var(--bg-surface)]">
        <div className="ds-container py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-[56ch]">
            <Logo size="md" showTagline />
            <p className="mt-4 text-[13px] leading-[1.55] text-[var(--text-tertiary)]">
              Independent third-party digital learning resource marketplace for Class 10 and Class
              12 students. Not affiliated with, endorsed by, or representing NIOS or any government
              body.
            </p>
          </div>
          <div className="flex flex-col items-start md:items-end gap-1.5 shrink-0">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--pastel-emerald)] text-[var(--status-success-text)] px-3 py-1 text-[12px] font-medium">
              Phase 1 · Design System Showcase
            </span>
            <span className="text-[12px] text-[var(--text-muted)]">
              Ready for review before storefront Phase 2
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
