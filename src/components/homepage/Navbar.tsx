import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { Logo } from '@/components/brand';
import { Button } from '@/components/ui';
import { useToast } from '@/components/ui/Toast';
import { cn } from '@/lib/cn';
import { ICON_SIZES, ICON_STROKE_WIDTH } from '@/lib/icons';

export interface NavbarProps {
  onOpenSearch: () => void;
}

const NAV_LINKS = [
  { label: 'Explore Resources', to: '/explore' },
  { label: 'Class 10', to: '/class-10' },
  { label: 'Class 12', to: '/class-12' },
  { label: 'How It Works', to: '/#how-it-works', isHash: true },
];

export function Navbar({ onOpenSearch }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { push } = useToast();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const handleNavClick = (to: string, isHash?: boolean) => {
    setMobileOpen(false);
    if (isHash) {
      if (pathname === '/') {
        document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
      } else {
        navigate('/');
        window.setTimeout(() => {
          document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      }
      return;
    }
    navigate(to);
  };

  const handleCartClick = () => {
    setMobileOpen(false);
    push({
      title: 'Shopping bag coming soon',
      description: 'Cart functionality will be implemented in a later phase.',
      tone: 'info',
      duration: 3200,
    });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-[var(--z-header)] px-3 sm:px-5 pt-3 transition-all duration-300">
      <div
        className={cn(
          'mx-auto max-w-[1280px] h-[64px] rounded-full px-3.5 sm:px-5 flex items-center justify-between gap-3 transition-all duration-300',
          scrolled || mobileOpen
            ? 'bg-[#F7F6F2]/88 backdrop-blur-xl border border-[#111426]/10 shadow-[0_12px_32px_-12px_rgba(17,20,38,0.14)]'
            : 'bg-white/40 backdrop-blur-md border border-white/50 shadow-[0_2px_12px_-4px_rgba(17,20,38,0.05)]'
        )}
      >
        {/* Left: Brand Logo */}
        <Link
          to="/"
          onClick={() => {
            if (pathname === '/') window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)] shrink-0"
        >
          <Logo size="sm" tone="dark" />
        </Link>

        {/* Centre: Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleNavClick(item.to, item.isHash)}
              className="px-4 py-2 rounded-full text-[13.5px] font-medium text-[#2A3154] hover:text-[#111426] hover:bg-[#111426]/[0.055] transition-colors cursor-pointer whitespace-nowrap"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right: Search, Bag, Sign In */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search resources"
            className="inline-flex h-[40px] w-[40px] items-center justify-center rounded-full text-[#111426] hover:bg-[#111426]/[0.06] transition-colors cursor-pointer"
          >
            <Search size={18} strokeWidth={ICON_STROKE_WIDTH} />
          </button>

          <button
            type="button"
            onClick={handleCartClick}
            aria-label="Shopping bag"
            className="relative inline-flex h-[40px] w-[40px] items-center justify-center rounded-full text-[#111426] hover:bg-[#111426]/[0.06] transition-colors cursor-pointer"
          >
            <ShoppingBag size={18} strokeWidth={ICON_STROKE_WIDTH} />
            <span
              aria-hidden="true"
              className="absolute top-2 right-2 h-2 w-2 rounded-full bg-[#7358EB] ring-2 ring-[#F7F6F2]"
            />
          </button>

          <Button
            size="sm"
            variant="secondary"
            onClick={() => navigate('/sign-in')}
            className="hidden sm:inline-flex rounded-full min-h-[38px] px-4.5 ml-1 bg-[#111426] text-white hover:bg-[#1E233E]"
          >
            Sign In
          </Button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex h-[42px] w-[42px] items-center justify-center rounded-full border border-[#111426]/12 bg-white/80 text-[#111426] hover:bg-white transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <X size={ICON_SIZES.sm} strokeWidth={ICON_STROKE_WIDTH} />
            ) : (
              <Menu size={ICON_SIZES.sm} strokeWidth={ICON_STROKE_WIDTH} />
            )}
          </button>
        </div>
      </div>

      {/* MobileNavigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Mobile navigation"
            className="lg:hidden mx-auto mt-2.5 max-w-[1280px] rounded-[26px] border border-[#111426]/10 bg-[#FCFBF8]/96 backdrop-blur-xl shadow-[0_24px_60px_-16px_rgba(17,20,38,0.22)] p-4 flex flex-col gap-1.5"
          >
            {NAV_LINKS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item.to, item.isHash)}
                className="flex items-center justify-between min-h-[48px] px-4 rounded-[14px] text-left text-[15px] font-medium text-[#111426] hover:bg-[#111426]/[0.05] transition-colors cursor-pointer"
              >
                <span>{item.label}</span>
              </button>
            ))}

            <div className="my-2 border-t border-[#111426]/8" />

            <div className="grid grid-cols-2 gap-2.5">
              <Button
                variant="outline"
                fullWidth
                className="rounded-full"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenSearch();
                }}
                leftIcon={<Search size={15} />}
              >
                Search
              </Button>
              <Button
                variant="primary"
                fullWidth
                className="rounded-full"
                onClick={() => {
                  setMobileOpen(false);
                  navigate('/sign-in');
                }}
              >
                Sign In
              </Button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

