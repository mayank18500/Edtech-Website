import { useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui';
import { MagneticElement, ParallaxLayer } from '@/design-system/animations';
import { ICON_STROKE_WIDTH } from '@/lib/icons';

export function FinalCTA() {
  const navigate = useNavigate();

  return (
    <section className="py-16 md:py-24 bg-[#F7F6F2] overflow-x-clip">
      <div className="ds-container">
        <div
          className="relative overflow-hidden rounded-[36px] p-10 sm:p-14 lg:p-20 text-center text-white shadow-[0_28px_72px_-20px_rgba(115,88,235,0.42)]"
          style={{
            background:
              'radial-gradient(circle at 12% 18%, rgba(244,182,93,0.48) 0%, transparent 40%), radial-gradient(circle at 88% 82%, rgba(32,185,154,0.5) 0%, transparent 42%), linear-gradient(135deg, #7358EB 0%, #5236C9 52%, #1E233E 100%)',
          }}
        >
          {/* Floating playful soft decorative pills */}
          <ParallaxLayer offset={18} className="hidden md:block absolute top-8 left-10">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/16 backdrop-blur-md border border-white/20 px-3.5 py-1.5 text-[12px] font-medium text-white -rotate-6">
              <Sparkles size={13} /> Class 10 & 12
            </span>
          </ParallaxLayer>
          <ParallaxLayer offset={-18} className="hidden md:block absolute bottom-10 right-12">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/16 backdrop-blur-md border border-white/20 px-3.5 py-1.5 text-[12px] font-medium text-white rotate-6">
              Organised & Simple
            </span>
          </ParallaxLayer>

          <div className="relative z-10 max-w-[60ch] mx-auto">
            <h2 className="text-[clamp(2.25rem,5vw,3.75rem)] font-semibold tracking-[-0.035em] leading-[1.06] text-white">
              Ready to make learning simpler?
            </h2>
            <p className="mt-5 text-[17.5px] sm:text-[19px] leading-[1.6] text-white/88">
              Find the resources you need and take the next step in your NIOS journey.
            </p>

            <div className="mt-9 flex justify-center">
              <MagneticElement strength={12}>
                <Button
                  size="lg"
                  onClick={() => navigate('/explore')}
                  className="rounded-full min-h-[56px] px-9 bg-white text-[#111426] hover:bg-[#F7F6F2] shadow-[0_14px_34px_-10px_rgba(17,20,38,0.45)] font-semibold"
                  rightIcon={<ArrowRight size={18} strokeWidth={ICON_STROKE_WIDTH} />}
                >
                  Explore Resources
                </Button>
              </MagneticElement>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

