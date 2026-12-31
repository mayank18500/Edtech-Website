import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import {
  Avatar,
  Badge,
  Breadcrumbs,
  Button,
  Card,
  Divider,
  Pagination,
  StatusIndicator,
  Tag,
  Tooltip,
} from '@/components/ui';
import { SectionHeader } from '../components/SectionHeader';

const INITIAL_TAGS = ['Tokenized', 'Geist Sans', 'Mobile-First', 'WCAG AA'];

export function FeedbackDataSection() {
  const [tags, setTags] = useState(INITIAL_TAGS);
  const [page, setPage] = useState(2);

  return (
    <section id="feedback" className="scroll-mt-24">
      <SectionHeader
        index="08"
        eyebrow="UI Primitives"
        title="Badges, Status, Avatars, Tooltips & Navigation"
        description="Compact supporting primitives that keep dense layouts scannable, structured, and accessible across every breakpoint."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card padding="md">
          <p className="type-overline text-[var(--text-muted)] mb-4">Badges</p>
          <div className="flex flex-wrap gap-2">
            <Badge variant="neutral">Neutral</Badge>
            <Badge variant="primary" icon={<Sparkles size={12} />}>Primary</Badge>
            <Badge variant="secondary">Midnight</Badge>
            <Badge variant="success" dot>Success</Badge>
            <Badge variant="warning" dot>Warning</Badge>
            <Badge variant="error" dot>Error</Badge>
            <Badge variant="info" dot>Info</Badge>
          </div>

          <Divider className="my-5" label="Removable Tags" />
          <div className="flex flex-wrap items-center gap-2">
            {tags.map((tag, idx) => (
              <Tag
                key={tag}
                active={idx === 0}
                onRemove={() => setTags((prev) => prev.filter((t) => t !== tag))}
              >
                {tag}
              </Tag>
            ))}
            {tags.length < INITIAL_TAGS.length && (
              <Button size="sm" variant="ghost" onClick={() => setTags(INITIAL_TAGS)}>
                Reset Tags
              </Button>
            )}
          </div>
        </Card>

        <Card padding="md">
          <p className="type-overline text-[var(--text-muted)] mb-4">Status Indicators</p>
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            <StatusIndicator status="operational" label="Operational" pulse />
            <StatusIndicator status="active" label="Active" />
            <StatusIndicator status="pending" label="Pending Review" />
            <StatusIndicator status="issue" label="Attention" />
            <StatusIndicator status="offline" label="Inactive" />
          </div>

          <Divider className="my-5" label="Avatars & Sizes" />
          <div className="flex flex-wrap items-center gap-4">
            <Avatar initials="NS" size="xl" tone="navy" status="online" />
            <Avatar initials="AS" size="lg" tone="violet" status="away" />
            <Avatar initials="RK" size="md" tone="emerald" />
            <Avatar initials="MP" size="sm" tone="amber" status="offline" />
          </div>
        </Card>

        <Card padding="md">
          <p className="type-overline text-[var(--text-muted)] mb-4">Breadcrumbs & Dividers</p>
          <Breadcrumbs
            items={[
              { label: 'Design System', href: '#top' },
              { label: 'UI Primitives', href: '#feedback' },
              { label: 'Breadcrumbs' },
            ]}
          />
          <Divider className="my-5" />
          <Divider label="Labelled Separator" />
          <p className="mt-4 text-[12.5px] text-[var(--text-tertiary)]">
            Clean hairline rules adapt automatically across light and dark surface tokens.
          </p>
        </Card>

        <Card padding="md" className="flex flex-col justify-between gap-6">
          <div>
            <p className="type-overline text-[var(--text-muted)] mb-4">Tooltips (Hover or Focus)</p>
            <div className="flex flex-wrap items-center gap-3">
              <Tooltip content="Appears above trigger" placement="top">
                <Button size="sm" variant="outline">Top Tooltip</Button>
              </Tooltip>
              <Tooltip content="Bottom aligned notice" placement="bottom">
                <Button size="sm" variant="outline">Bottom Tooltip</Button>
              </Tooltip>
            </div>
          </div>

          <div>
            <p className="type-overline text-[var(--text-muted)] mb-3">Pagination</p>
            <Pagination currentPage={page} totalPages={5} onPageChange={setPage} />
          </div>
        </Card>
      </div>
    </section>
  );
}

