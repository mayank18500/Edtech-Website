import { motion, useReducedMotion } from 'framer-motion';
import { BookOpen, CheckCircle2, FileText, Layers, Sparkles, Star } from 'lucide-react';
import { ParallaxLayer } from '@/design-system/animations';
import { ICON_STROKE_WIDTH } from '@/lib/icons';

/**
 * Abstract, joyful floating document & resource mockups for the editorial showcase.
 * Pure visual design specimens — no fake product catalogues or fake pricing APIs.
 */
export function HeroFloatingComposition() {
  const prefersReduced = useReducedMotion();

  return (
    <div className="relative w-full h-[380px] sm:h-[440px] lg:h-[500px] select-none" aria-hidden="true">
      {/* Soft organic colour blobs behind mockups */}
      <div
        className="absolute top-6 right-8 h-52 w-52 rounded-full blur-3xl opacity-55"
        style={{ background: 'radial-gradient(circle, rgba(115,88,235,0.42), transparent 72%)' }}
      />
      <div
        className="absolute bottom-8 left-4 h-48 w-48 rounded-full blur-3xl opacity-55"
        style={{ background: 'radial-gradient(circle, rgba(32,185,154,0.38), transparent 72%)' }}
      />
      <div
        className="absolute top-1/2 left-1/3 h-44 w-44 rounded-full blur-3xl opacity-50"
        style={{ background: 'radial-gradient(circle, rgba(244,182,93,0.44), transparent 72%)' }}
      />

      {/* Main layered study guide mockup */}
      <ParallaxLayer offset={24} className="absolute top-[12%] left-1/2 -translate-x-1/2 w-[256px] sm:w-[292px] z-20">
        <motion.div
          initial={prefersReduced ? false : { y: 14, rotate: -3 }}
          animate={{ y: 0, rotate: -2 }}
          transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
          whileHover={prefersReduced ? undefined : { y: -6, rotate: 0 }}
          className="rounded-[24px] bg-white dark:bg-[#171b32] border border-black/8 dark:border-white/10 p-4 shadow-[0_24px_60px_-18px_rgba(17,20,38,0.22)] transition-shadow hover:shadow-[0_32px_70px_-16px_rgba(115,88,235,0.28)]"
        >
          {/* Pastel preview cover */}
          <div
            className="h-32 rounded-[16px] p-4 flex flex-col justify-between relative overflow-hidden"
            style={{ background: 'var(--gradient-aurora-soft)' }}
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1 rounded-full bg-white/85 px-2.5 py-1 text-[10.5px] font-semibold text-[#5C42D4] shadow-xs">
                <Sparkles size={11} strokeWidth={2} />
                Visual Specimen
              </span>
              <span className="h-7 w-7 rounded-full bg-white/85 flex items-center justify-center text-[#19A087] shadow-xs">
                <BookOpen size={14} strokeWidth={ICON_STROKE_WIDTH} />
              </span>
            </div>
            <div className="space-y-1.5">
              <div className="h-2.5 w-24 rounded-full bg-[#111426]/80" />
              <div className="h-2 w-36 rounded-full bg-[#111426]/25" />
            </div>
          </div>

          {/* Clean skeleton lines representing structured chapters */}
          <div className="mt-4 space-y-2.5 px-1">
            {[
              { w: 'w-4/5', dot: '#7358EB' },
              { w: 'w-3/5', dot: '#20B99A' },
              { w: 'w-11/12', dot: '#F4B65D' },
            ].map((row, i) => (
              <div key={i} className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full shrink-0" style={{ backgroundColor: row.dot }} />
                <span className={`h-2 ${row.w} rounded-full bg-[#E4E1D6] dark:bg-white/15`} />
              </div>
            ))}
          </div>

          <div className="mt-5 pt-3.5 border-t border-black/6 dark:border-white/10 flex items-center justify-between px-1">
            <span className="text-[11px] font-medium text-[#565F85] dark:text-[#9BA3C0]">
              Clean Hierarchy
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#111426] dark:bg-[#7358EB] text-white px-2.5 py-1 text-[10.5px] font-semibold">
              Preview
            </span>
          </div>
        </motion.div>
      </ParallaxLayer>

      {/* Secondary floating amber highlight note (bottom-left) */}
      <ParallaxLayer offset={-26} rotate={2} className="hidden sm:block absolute bottom-[8%] left-[2%] lg:left-[0%] w-[195px] z-30">
        <div className="animate-float-slow rounded-[20px] bg-white/95 dark:bg-[#1e233e]/95 backdrop-blur-md border border-black/8 dark:border-white/12 p-3.5 shadow-[0_18px_42px_-14px_rgba(17,20,38,0.18)]">
          <div className="flex items-center gap-2.5">
            <span className="h-9 w-9 rounded-[12px] bg-[#FEF3E2] dark:bg-[#F4B65D]/20 text-[#B9751D] dark:text-[#F7C77E] flex items-center justify-center shrink-0">
              <Star size={16} strokeWidth={2} />
            </span>
            <div>
              <p className="text-[12px] font-semibold text-[#111426] dark:text-[#F7F6F2] leading-tight">
                Warm & Welcoming
              </p>
              <p className="text-[10.5px] text-[#565F85] dark:text-[#9BA3C0] mt-0.5">
                Light-first identity
              </p>
            </div>
          </div>
        </div>
      </ParallaxLayer>

      {/* Tertiary floating emerald chip (top-right) */}
      <ParallaxLayer offset={-18} rotate={-2} className="hidden sm:block absolute top-[2%] right-[-2%] lg:right-[-5%] w-[180px] z-30">
        <div className="animate-float-delayed rounded-[20px] bg-white/95 dark:bg-[#1e233e]/95 backdrop-blur-md border border-black/8 dark:border-white/12 p-3.5 shadow-[0_18px_42px_-14px_rgba(17,20,38,0.18)]">
          <div className="flex items-center gap-2.5">
            <span className="h-9 w-9 rounded-[12px] bg-[#D9F6F0] dark:bg-[#20B99A]/20 text-[#0F6858] dark:text-[#48CBB0] flex items-center justify-center shrink-0">
              <CheckCircle2 size={16} strokeWidth={2} />
            </span>
            <div>
              <p className="text-[12px] font-semibold text-[#111426] dark:text-[#F7F6F2] leading-tight">
                Clarity First
              </p>
              <p className="text-[10.5px] text-[#565F85] dark:text-[#9BA3C0] mt-0.5">
                Built for easy focus
              </p>
            </div>
          </div>
        </div>
      </ParallaxLayer>

      {/* Floating layered mini sheet (bottom-right) */}
      <ParallaxLayer offset={32} className="hidden md:block absolute bottom-[12%] right-[6%] w-[150px] z-10">
        <div
          className="rounded-[18px] border border-white/60 dark:border-white/10 p-3.5 shadow-[0_16px_36px_-14px_rgba(17,20,38,0.14)] backdrop-blur-lg"
          style={{ background: 'var(--gradient-mint-breeze)' }}
        >
          <div className="flex items-center gap-2 text-[#111426] dark:text-[#F7F6F2]">
            <FileText size={14} strokeWidth={ICON_STROKE_WIDTH} className="text-[#7358EB]" />
            <span className="text-[11px] font-semibold">Module Layer</span>
          </div>
          <div className="mt-2.5 space-y-1.5">
            <div className="h-1.5 w-full rounded-full bg-[#111426]/12 dark:bg-white/20" />
            <div className="h-1.5 w-2/3 rounded-full bg-[#111426]/10 dark:bg-white/15" />
          </div>
        </div>
      </ParallaxLayer>

      {/* Subtle accent icon pill (mid-left) */}
      <ParallaxLayer offset={16} className="hidden md:block absolute top-[26%] left-[4%] z-10">
        <div className="h-12 w-12 rounded-[16px] bg-white dark:bg-[#1e233e] border border-black/8 dark:border-white/12 shadow-[0_12px_28px_-10px_rgba(115,88,235,0.28)] flex items-center justify-center text-[#7358EB] -rotate-6">
          <Layers size={20} strokeWidth={ICON_STROKE_WIDTH} />
        </div>
      </ParallaxLayer>
    </div>
  );
}
