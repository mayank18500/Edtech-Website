import { useId } from 'react';
import { cn } from '@/lib/cn';

export interface RadioOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

export interface RadioGroupProps {
  name: string;
  label?: string;
  value: string;
  onChange: (value: string) => void;
  options: RadioOption[];
  error?: string;
  orientation?: 'vertical' | 'horizontal';
  className?: string;
}

export function RadioGroup({
  name,
  label,
  value,
  onChange,
  options,
  error,
  orientation = 'vertical',
  className,
}: RadioGroupProps) {
  const groupId = useId();

  return (
    <fieldset className={cn('flex flex-col gap-2.5 border-0 p-0 m-0', className)}>
      {label && (
        <legend className="mb-1 text-[13px] font-medium text-[var(--text-primary)] tracking-[-0.005em]">
          {label}
        </legend>
      )}

      <div
        className={cn(
          'flex gap-3',
          orientation === 'vertical' ? 'flex-col' : 'flex-row flex-wrap'
        )}
      >
        {options.map((opt) => {
          const checked = value === opt.value;
          const optId = `${groupId}-${opt.value}`;
          return (
            <label
              key={opt.value}
              htmlFor={optId}
              className={cn(
                'group inline-flex items-start gap-3 min-h-[32px] select-none',
                opt.disabled ? 'cursor-not-allowed opacity-55' : 'cursor-pointer'
              )}
            >
              <span className="relative mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center">
                <input
                  id={optId}
                  type="radio"
                  name={name}
                  value={opt.value}
                  checked={checked}
                  disabled={opt.disabled}
                  onChange={() => onChange(opt.value)}
                  className="peer sr-only"
                />
                <span
                  className={cn(
                    'flex h-5 w-5 items-center justify-center rounded-full border bg-[var(--bg-surface)] transition-all duration-[var(--duration-micro)] ease-[var(--ease-standard)]',
                    'peer-focus-visible:ring-4 peer-focus-visible:ring-[var(--ring-focus)] peer-focus-visible:border-[var(--border-focus)]',
                    checked
                      ? 'border-[var(--brand-primary)] border-[6px]'
                      : 'border-[var(--border-strong)] group-hover:border-[var(--brand-primary)]'
                  )}
                />
              </span>

              <span className="flex flex-col">
                <span className="text-[14px] font-medium leading-[1.35] text-[var(--text-primary)]">
                  {opt.label}
                </span>
                {opt.description && (
                  <span className="mt-0.5 text-[12.5px] leading-[1.45] text-[var(--text-tertiary)]">
                    {opt.description}
                  </span>
                )}
              </span>
            </label>
          );
        })}
      </div>

      {error && <p className="text-[12px] text-[var(--status-error-text)]">{error}</p>}
    </fieldset>
  );
}
