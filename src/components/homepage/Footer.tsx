import { Link } from 'react-router-dom';
import { Globe, Instagram, Mail, Youtube } from 'lucide-react';
import { Logo } from '@/components/brand';
import { ICON_STROKE_WIDTH } from '@/lib/icons';

const FOOTER_NAV = [
  { label: 'Home', to: '/' },
  { label: 'Explore Resources', to: '/explore' },
  { label: 'Class 10', to: '/class-10' },
  { label: 'Class 12', to: '/class-12' },
  { label: 'About Us', to: '/about' },
  { label: 'FAQs', to: '/faqs' },
];

const FOOTER_SUPPORT = [
  { label: 'Contact', to: '/contact' },
  { label: 'Help Centre', to: '/help' },
];

const FOOTER_LEGAL = [
  { label: 'Privacy Policy', to: '/privacy' },
  { label: 'Terms and Conditions', to: '/terms' },
  { label: 'Refund Policy', to: '/refund' },
];

export function Footer() {
  return (
    <footer className="relative bg-[#111426] text-[#F7F6F2] overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-80 w-80 rounded-full blur-3xl opacity-20"
        style={{ background: 'radial-gradient(circle, #7358EB, transparent 70%)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-64 w-64 rounded-full blur-3xl opacity-15"
        style={{ background: 'radial-gradient(circle, #20B99A, transparent 70%)' }}
      />

      <div className="ds-container relative z-10 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <Logo size="lg" tone="light" showTagline />
            <p className="mt-5 text-[14px] leading-[1.65] text-[#C3C8DB] max-w-[38ch]">
              Organised digital learning resources for NIOS Class 10 and Class 12 students — built
              for simplicity, clarity, and calmer preparation.
            </p>

            {/* Social Media Placeholders */}
            <div className="mt-6 flex items-center gap-2.5">
              {[
                { icon: Youtube, label: 'YouTube (placeholder)' },
                { icon: Instagram, label: 'Instagram (placeholder)' },
                { icon: Mail, label: 'Email (placeholder)' },
                { icon: Globe, label: 'Website (placeholder)' },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#footer-social"
                  onClick={(e) => e.preventDefault()}
                  aria-label={label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-[#C3C8DB] hover:bg-white/12 hover:text-white transition-colors"
                >
                  <Icon size={17} strokeWidth={ICON_STROKE_WIDTH} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.09em] text-[#9BA3C0] mb-4">
              Navigation
            </p>
            <ul className="space-y-2.5 text-[14px]">
              {FOOTER_NAV.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-[#E2E5EF] hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div className="md:col-span-2">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.09em] text-[#9BA3C0] mb-4">
              Support
            </p>
            <ul className="space-y-2.5 text-[14px]">
              {FOOTER_SUPPORT.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-[#E2E5EF] hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="md:col-span-2">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.09em] text-[#9BA3C0] mb-4">
              Legal
            </p>
            <ul className="space-y-2.5 text-[14px]">
              {FOOTER_LEGAL.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-[#E2E5EF] hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Independent Disclaimer */}
        <div className="pt-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <p className="text-[12.5px] leading-[1.6] text-[#9BA3C0] max-w-[74ch]">
            NIOS Study Store is an independent educational resource platform and is not affiliated
            with or endorsed by the National Institute of Open Schooling or any government
            organisation.
          </p>
          <p className="text-[12.5px] text-[#757EA3] shrink-0">
            © 2026 NIOS Study Store
          </p>
        </div>
      </div>
    </footer>
  );
}

