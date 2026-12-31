import { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { Badge, Modal, SearchInput } from '@/components/ui';
import { SAMPLE_RESOURCES, type SampleResource } from '@/data/homepageData';
import { DocumentCover } from '@/components/marketplace/DocumentCover';

export interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onSelectResource: (resource: SampleResource) => void;
}

export function SearchModal({ open, onClose, onSelectResource }: SearchModalProps) {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SAMPLE_RESOURCES;
    return SAMPLE_RESOURCES.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subject.toLowerCase().includes(q) ||
        item.classLevel.toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Search sample resources"
      description="Filter demonstration resources by class, subject, or type."
      size="lg"
    >
      <SearchInput
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onClear={() => setQuery('')}
        placeholder="Try 'Class 10', 'English', 'TMA', or 'Physics'..."
        autoFocus
      />

      <div className="mt-5 flex flex-col gap-2.5 max-h-[340px] overflow-y-auto pr-1">
        {results.length === 0 ? (
          <div className="py-10 text-center text-[14px] text-[var(--text-tertiary)] flex flex-col items-center gap-2">
            <Search size={22} className="opacity-50" />
            <p>No sample resources matched “{query}”.</p>
          </div>
        ) : (
          results.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onClose();
                onSelectResource(item);
              }}
              className="group w-full flex items-center gap-3.5 rounded-[16px] border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)] p-2.5 text-left hover:border-[var(--brand-primary)] hover:bg-[var(--bg-surface)] transition-all cursor-pointer"
            >
              <div className="shrink-0">
                <DocumentCover
                  variant={item.coverVariant}
                  classLevel={item.classLevel}
                  subjectCode={item.code}
                  type={item.type}
                  title={item.title}
                  size="sm"
                  className="!w-[54px] !h-[70px] !p-1.5 !rounded-[8px] [&_p]:!text-[6px] [&_span]:!hidden"
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <Badge variant="neutral" size="sm">{item.classLevel}</Badge>
                  <span className="text-[11px] font-medium text-[var(--text-muted)]">
                    {item.type} · Sample
                  </span>
                </div>
                <p className="text-[14px] font-semibold text-[var(--text-primary)] truncate">
                  {item.title}
                </p>
                <p className="text-[12px] text-[var(--text-tertiary)] tabular-nums">
                  {item.subject} · ₹{item.price}
                </p>
              </div>
              <ArrowRight
                size={16}
                className="shrink-0 mr-2 text-[var(--text-muted)] group-hover:translate-x-0.5 group-hover:text-[var(--brand-primary)] transition-transform"
              />
            </button>
          ))
        )}
      </div>
    </Modal>
  );
}

