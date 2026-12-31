import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, Info } from 'lucide-react';
import {
  CategorySection,
  ClassSelector,
  FeaturedResources,
  FinalCTA,
  Footer,
  HeroSection,
  HowItWorks,
  Navbar,
  ResourceCraftPreview,
  SearchModal,
  TrustSection,
} from '@/components/homepage';
import { Badge, Button, Modal } from '@/components/ui';
import { KineticMarquee, ScrollProgressBar } from '@/design-system/animations';
import { DocumentCover } from '@/components/marketplace/DocumentCover';
import type { SampleResource } from '@/data/homepageData';

export function HomePage() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [previewItem, setPreviewItem] = useState<SampleResource | null>(null);
  const [activeFilter, setActiveFilter] = useState('All');
  const navigate = useNavigate();

  const handleViewDetails = (resource: SampleResource) => {
    navigate(`/product/${resource.slug}`);
  };

  const handleQuickFilter = (filter: string) => {
    setActiveFilter(filter);
    document.getElementById('featured')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F6F2] text-[#111426] overflow-x-clip">
      <ScrollProgressBar />

      {/* SECTION 1 — PREMIUM NAVIGATION */}
      <Navbar onOpenSearch={() => setSearchOpen(true)} />

      <main className="flex-1 w-full">
        {/* SECTION 2 — CINEMATIC HERO */}
        <HeroSection onQuickFilter={handleQuickFilter} />

        {/* Sleek refined international marquee ribbon */}
        <KineticMarquee
          tone="navy"
          speed={34}
          className="!py-3"
          items={[
            'Class 10 & Class 12 Resources',
            'TMAs & Practical Files',
            'Organised Study Materials',
            'Calm Exam Preparation',
            'Clear Sample Previews',
            'Independent Platform',
          ]}
        />

        {/* SECTION 3 — CHOOSE YOUR CLASS */}
        <ClassSelector />

        {/* SECTION 4 — FEATURED RESOURCES (Live Filter Tabs + Horizontal Carousel) */}
        <FeaturedResources
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          onPreview={(item) => setPreviewItem(item)}
          onViewDetails={handleViewDetails}
        />

        {/* SECTION 5 — EXPLORE BY CATEGORY */}
        <CategorySection />

        {/* Interactive Spread Inspector — Showcasing Document Craft */}
        <ResourceCraftPreview />

        {/* SECTION 6 — HOW IT WORKS */}
        <HowItWorks />

        {/* SECTION 7 — TRUST AND CLARITY */}
        <TrustSection />

        {/* SECTION 8 — FINAL CTA */}
        <FinalCTA />
      </main>

      {/* SECTION 9 — PREMIUM FOOTER */}
      <Footer />

      {/* Live Search Modal */}
      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectResource={(item) => setPreviewItem(item)}
      />

      {/* Interactive Sample Preview Modal */}
      <Modal
        open={Boolean(previewItem)}
        onClose={() => setPreviewItem(null)}
        title={previewItem ? previewItem.title : 'Preview'}
        description={
          previewItem
            ? `${previewItem.classLevel} · ${previewItem.subject} · ${previewItem.session}`
            : undefined
        }
        size="md"
        footer={
          previewItem && (
            <>
              <Button variant="ghost" onClick={() => setPreviewItem(null)}>
                Close
              </Button>
              <Button
                variant="primary"
                className="rounded-full"
                onClick={() => {
                  const target = previewItem;
                  setPreviewItem(null);
                  handleViewDetails(target);
                }}
              >
                View Details Placeholder
              </Button>
            </>
          )
        }
      >
        {previewItem && (
          <div className="flex flex-col sm:flex-row gap-5 items-center sm:items-start">
            <div className="shrink-0">
              <DocumentCover
                variant={previewItem.coverVariant}
                classLevel={previewItem.classLevel}
                subjectCode={previewItem.code}
                type={previewItem.type}
                title={previewItem.title}
                size="sm"
              />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <Badge variant="primary" size="sm">
                  {previewItem.type}
                </Badge>
                <Badge variant="warning" size="sm">
                  Sample Content
                </Badge>
              </div>
              <p className="text-[14px] leading-[1.6] text-[var(--text-secondary)]">
                {previewItem.summary}
              </p>
              <ul className="mt-4 space-y-1.5">
                {previewItem.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-center gap-2 text-[13px] text-[var(--text-primary)]"
                  >
                    <Check size={14} className="text-[#19A087] shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex items-center gap-2 rounded-[12px] bg-[#FEF3E2] px-3 py-2 text-[12px] text-[#915916]">
                <Info size={14} className="shrink-0" />
                <span>
                  Sample price: ₹{previewItem.price}. Checkout arrives in a later phase.
                </span>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
