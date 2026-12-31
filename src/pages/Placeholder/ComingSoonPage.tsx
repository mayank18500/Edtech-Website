import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { Footer, Navbar, SearchModal } from '@/components/homepage';
import { Button } from '@/components/ui';

export interface ComingSoonPageProps {
  title: string;
  description: string;
  phaseNote?: string;
}

export function ComingSoonPage({
  title,
  description,
  phaseNote = 'Planned for an upcoming phase',
}: ComingSoonPageProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F6F2] text-[#111426]">
      <Navbar onOpenSearch={() => setSearchOpen(true)} />

      <main
        className="flex-1 flex items-center justify-center px-4 pt-28 pb-20"
        style={{ background: 'var(--gradient-hero-warm)' }}
      >
        <div className="max-w-[540px] w-full rounded-[32px] border border-[#111426]/8 bg-white/90 backdrop-blur-md p-8 sm:p-12 text-center shadow-[var(--shadow-md)]">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEEBFE] text-[#5C42D4] px-3.5 py-1.5 text-[12px] font-semibold mb-5">
            <Sparkles size={13} />
            {phaseNote}
          </span>
          <h1 className="type-h1 text-[#111426]">{title}</h1>
          <p className="mt-3 text-[16px] leading-[1.6] text-[#3D456B]">{description}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button
              variant="primary"
              className="rounded-full px-6"
              leftIcon={<ArrowLeft size={16} />}
              onClick={() => navigate('/')}
            >
              Back to Homepage
            </Button>
            <Button
              variant="outline"
              className="rounded-full px-6"
              onClick={() => navigate('/design-system')}
            >
              View Design System
            </Button>
          </div>
        </div>
      </main>

      <Footer />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectResource={(item) => navigate(`/product/${item.slug}`)}
      />
    </div>
  );
}

