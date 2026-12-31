import React, { createContext, useCallback, useContext, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, CheckCircle2, Info, X, XCircle } from 'lucide-react';
import { cn } from '@/lib/cn';
import { ICON_SIZES, ICON_STROKE_WIDTH } from '@/lib/icons';

export type ToastTone = 'neutral' | 'success' | 'warning' | 'error' | 'info';

export interface ToastInput {
  title: string;
  description?: string;
  tone?: ToastTone;
  duration?: number;
}

interface ToastItem extends ToastInput {
  id: string;
}

interface ToastContextValue {
  push: (toast: ToastInput) => void;
  dismiss: (id: string) => void;
}

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

const TONE_ICON: Record<ToastTone, React.ReactNode> = {
  neutral: <Info size={ICON_SIZES.sm} strokeWidth={ICON_STROKE_WIDTH} className="text-[var(--text-tertiary)]" />,
  success: <CheckCircle2 size={ICON_SIZES.sm} strokeWidth={ICON_STROKE_WIDTH} className="text-[var(--status-success)]" />,
  warning: <AlertTriangle size={ICON_SIZES.sm} strokeWidth={ICON_STROKE_WIDTH} className="text-[var(--status-warning)]" />,
  error: <XCircle size={ICON_SIZES.sm} strokeWidth={ICON_STROKE_WIDTH} className="text-[var(--status-error)]" />,
  info: <Info size={ICON_SIZES.sm} strokeWidth={ICON_STROKE_WIDTH} className="text-[var(--status-info)]" />,
};

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const push = useCallback(
    ({ duration = 4200, tone = 'neutral', ...rest }: ToastInput) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-3), { id, tone, duration, ...rest }]);
      window.setTimeout(() => dismiss(id), duration);
    },
    [dismiss]
  );

  return (
    <ToastContext.Provider value={{ push, dismiss }}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="false"
        className="pointer-events-none fixed bottom-4 right-4 left-4 sm:left-auto sm:w-[360px] z-[var(--z-toast)] flex flex-col gap-2.5"
      >
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              layout
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              role="status"
              className={cn(
                'pointer-events-auto flex items-start gap-3 rounded-[var(--radius-lg)] border border-[var(--border-default)]',
                'bg-[var(--bg-surface-elevated)] p-4 shadow-[var(--shadow-lg)]'
              )}
            >
              <span className="mt-0.5 shrink-0" aria-hidden="true">
                {TONE_ICON[toast.tone ?? 'neutral']}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-[13.5px] font-semibold text-[var(--text-primary)] leading-snug">
                  {toast.title}
                </p>
                {toast.description && (
                  <p className="mt-0.5 text-[12.5px] text-[var(--text-secondary)] leading-relaxed">
                    {toast.description}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => dismiss(toast.id)}
                aria-label="Dismiss notification"
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--radius-xs)] text-[var(--text-muted)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
              >
                <X size={14} strokeWidth={ICON_STROKE_WIDTH} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return ctx;
}

